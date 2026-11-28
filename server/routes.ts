import crypto from 'node:crypto';
import fs from 'node:fs';
import fsPromises from 'node:fs/promises';
import path from 'node:path';
import express from 'express';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import { z } from 'zod';
import {
  consumeResetTokenAndUpdatePassword,
  createEstimate,
  createPasswordResetToken,
  deleteEstimate,
  getAdminPasswordHash,
  getAdminStats,
  listEstimates,
  setInitialAdminPasswordHash,
  updateAdminPasswordAndRotateSessions,
  updateEstimate,
} from './db.ts';
import type { EstimateStatus } from './db.ts';
import {
  isSmtpConfigured,
  sendAdminPasswordResetEmail,
  sendEstimateNotification,
} from './mailer.ts';
import {
  getEnvAdminPasscode,
  getTrustedAppBaseUrl,
  hashClientIp,
  hashPassword,
  hashResetToken,
  issueAdminToken,
  requireAdminAuth,
  resolveSafeUploadPath,
  UPLOAD_DIR,
  verifyConstantTimeSecret,
  verifyImageMagicBytes,
  verifyPasswordHash,
} from './security.ts';

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const EXT_TO_CONTENT_TYPE: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

const upload = multer({
  storage: multer.diskStorage({
    destination(_req, _file, cb) {
      cb(null, UPLOAD_DIR);
    },
    filename(_req, file, cb) {
      const ext = MIME_TO_EXT[file.mimetype.toLowerCase()] || '.jpg';
      cb(null, `${crypto.randomUUID()}${ext}`);
    },
  }),
  limits: {
    files: 5,
    fileSize: 5 * 1024 * 1024, // 5 MB per photo
  },
  fileFilter(_req, file, cb) {
    if (!MIME_TO_EXT[file.mimetype.toLowerCase()]) {
      cb(new Error('Only JPG, PNG, and WebP images are permitted.'));
      return;
    }
    cb(null, true);
  },
});

const estimateFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  phone: z
    .string()
    .trim()
    .refine((val) => val.replace(/\D/g, '').length >= 10, 'Please enter a valid 10-digit phone number.')
    .refine((val) => val.length <= 30, 'Phone number is too long.'),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  city: z.string().trim().max(80).optional().default(''),
  service: z.string().trim().max(100).optional().default(''),
  urgency: z.enum(['standard', 'soon', 'emergency']).optional().default('standard'),
  preferredContact: z.enum(['phone', 'email']).optional().default('phone'),
  message: z
    .string()
    .trim()
    .min(10, 'Please describe your drywall project (at least 10 characters).')
    .max(3000),
  website: z.string().optional().default(''), // Honeypot field
});

const adminPasswordSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters.').max(128),
});

const adminLoginSchema = z.object({
  password: z.string().min(1, 'Password is required.').max(128),
});

const adminChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.').max(128),
  newPassword: z.string().min(8, 'New password must be at least 8 characters.').max(128),
});

const adminResetPasswordSchema = z.object({
  token: z.string().regex(/^[a-f0-9]{64}$/, 'Invalid or malformed reset token.'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters.').max(128),
});

const adminUpdateSchema = z.object({
  status: z.enum(['new', 'contacted', 'quoted', 'scheduled', 'archived']).optional(),
  internalNotes: z.string().max(2000).optional(),
});

const estimateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many estimate submissions. Please wait a few minutes or call (503) 607-5440.' },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts. Please wait 15 minutes and try again.' },
});

const resetLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many password reset requests. Please wait 15 minutes and try again.' },
});

async function cleanupUploadedFiles(files: Express.Multer.File[]): Promise<void> {
  await Promise.all(
    files.map(async (f) => {
      const safePath = resolveSafeUploadPath(f.filename);
      if (safePath) {
        await fsPromises.unlink(safePath).catch(() => undefined);
      }
    }),
  );
}

export const apiRouter = express.Router();

apiRouter.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'alphateam-api' });
});

apiRouter.post(
  '/estimates',
  estimateLimiter,
  upload.array('photos', 5),
  async (req, res) => {
    const uploadedFiles = (req.files as Express.Multer.File[] | undefined) || [];

    try {
      const parsed = estimateFormSchema.safeParse(req.body);
      if (!parsed.success) {
        await cleanupUploadedFiles(uploadedFiles);
        res.status(400).json({
          error: parsed.error.issues[0]?.message || 'Please check the form fields.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
        return;
      }

      // Silently accept honeypot bot submissions without storing or emailing
      if (parsed.data.website.trim().length > 0) {
        await cleanupUploadedFiles(uploadedFiles);
        res.status(201).json({
          ok: true,
          referenceCode: 'AT-RECEIVED',
          createdAt: new Date().toISOString(),
          photoCount: 0,
          emailNotified: false,
        });
        return;
      }

      // Verify true image magic bytes for every uploaded file
      for (const file of uploadedFiles) {
        const safePath = resolveSafeUploadPath(file.filename);
        const ext = path.extname(file.filename);
        const validImage = safePath ? await verifyImageMagicBytes(safePath, ext) : false;
        if (!validImage) {
          await cleanupUploadedFiles(uploadedFiles);
          res.status(400).json({
            error: 'One or more uploaded files is not a valid JPG, PNG, or WebP image.',
          });
          return;
        }
      }

      const data = parsed.data;
      const saved = createEstimate({
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        city: data.city,
        service: data.service,
        urgency: data.urgency,
        preferredContact: data.preferredContact,
        message: data.message,
        ipHash: hashClientIp(req.ip || ''),
        photos: uploadedFiles.map((file) => ({
          storedFilename: file.filename,
          originalName: path.basename(file.originalname).slice(0, 140),
          mimeType: file.mimetype.toLowerCase(),
          sizeBytes: file.size,
        })),
      });

      const mailResult = await sendEstimateNotification({
        referenceCode: saved.referenceCode,
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        city: data.city,
        service: data.service,
        urgency: data.urgency,
        preferredContact: data.preferredContact,
        message: data.message,
        photoCount: uploadedFiles.length,
      });

      res.status(201).json({
        ok: true,
        referenceCode: saved.referenceCode,
        createdAt: saved.createdAt,
        photoCount: uploadedFiles.length,
        emailNotified: mailResult.sent,
      });
    } catch (err) {
      await cleanupUploadedFiles(uploadedFiles);
      console.error('Error creating estimate request:', (err as Error).message);
      res.status(500).json({
        error: 'Unable to save estimate request right now. Please call (503) 607-5440.',
      });
    }
  },
);

apiRouter.get('/admin/bootstrap-status', (_req, res) => {
  const envConfigured = getEnvAdminPasscode().length > 0;
  const dbHashConfigured = Boolean(getAdminPasswordHash());
  res.json({
    requiresSetup: !envConfigured && !dbHashConfigured,
    envPasscodeConfigured: envConfigured,
    emailResetAvailable: !envConfigured && dbHashConfigured && isSmtpConfigured(),
  });
});

apiRouter.post('/admin/setup', authLimiter, async (req, res) => {
  if (getEnvAdminPasscode().length > 0 || getAdminPasswordHash()) {
    res.status(403).json({
      error: 'Admin password is already configured. Please sign in instead.',
    });
    return;
  }

  const parsed = adminPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid password.',
    });
    return;
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const claimed = setInitialAdminPasswordHash(passwordHash);
  if (!claimed) {
    res.status(409).json({
      error: 'Admin password was already claimed. Please sign in.',
    });
    return;
  }

  const session = issueAdminToken();
  res.status(201).json({
    ok: true,
    token: session.token,
    expiresInSeconds: session.expiresInSeconds,
  });
});

apiRouter.post('/admin/login', authLimiter, async (req, res) => {
  const parsed = adminLoginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Password is required.' });
    return;
  }

  const envPasscode = getEnvAdminPasscode();
  const dbHash = getAdminPasswordHash();

  if (!envPasscode && !dbHash) {
    res.status(409).json({
      error: 'Admin account setup is required first.',
      requiresSetup: true,
    });
    return;
  }

  let valid = false;
  if (envPasscode) {
    valid = verifyConstantTimeSecret(parsed.data.password, envPasscode);
  } else if (dbHash) {
    valid = await verifyPasswordHash(parsed.data.password, dbHash);
  }

  if (!valid) {
    res.status(401).json({ error: 'Incorrect password.' });
    return;
  }

  const session = issueAdminToken();
  res.json({
    ok: true,
    token: session.token,
    expiresInSeconds: session.expiresInSeconds,
  });
});

apiRouter.post(
  '/admin/change-password',
  requireAdminAuth,
  authLimiter,
  async (req, res) => {
    if (getEnvAdminPasscode().length > 0) {
      res.status(409).json({
        error:
          'Password is currently managed by the ADMIN_PASSCODE environment variable on the server. Update ADMIN_PASSCODE in .env or hosting Secrets to change it.',
      });
      return;
    }

    const dbHash = getAdminPasswordHash();
    if (!dbHash) {
      res.status(409).json({ error: 'Admin password has not been configured yet.' });
      return;
    }

    const parsed = adminChangePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Please check your password fields.',
      });
      return;
    }

    const currentValid = await verifyPasswordHash(parsed.data.currentPassword, dbHash);
    if (!currentValid) {
      res.status(401).json({ error: 'Current password is incorrect.' });
      return;
    }

    if (parsed.data.currentPassword === parsed.data.newPassword) {
      res.status(400).json({ error: 'New password must be different from your current password.' });
      return;
    }

    const nextHash = await hashPassword(parsed.data.newPassword);
    const nextTokenVersion = updateAdminPasswordAndRotateSessions(nextHash);
    const refreshedSession = issueAdminToken(nextTokenVersion);

    res.json({
      ok: true,
      token: refreshedSession.token,
      expiresInSeconds: refreshedSession.expiresInSeconds,
      message: 'Admin password updated and all other active sessions were signed out.',
    });
  },
);

apiRouter.post('/admin/forgot-password', resetLimiter, async (_req, res) => {
  if (getEnvAdminPasscode().length > 0) {
    res.status(409).json({
      error:
        'Password is managed by the ADMIN_PASSCODE environment variable on the server. Update ADMIN_PASSCODE in .env or hosting Secrets.',
    });
    return;
  }

  if (!isSmtpConfigured()) {
    res.status(400).json({
      error:
        'Email password reset requires SMTP settings in .env. Update ADMIN_PASSCODE in .env or configure SMTP to enable email resets.',
    });
    return;
  }

  if (getAdminPasswordHash()) {
    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = hashResetToken(rawToken);
    createPasswordResetToken(tokenHash, 15 * 60 * 1000); // 15 minutes

    const resetUrl = `${getTrustedAppBaseUrl()}/admin/?resetToken=${rawToken}`;
    await sendAdminPasswordResetEmail(resetUrl);
  }

  res.json({
    ok: true,
    message:
      'If email delivery is configured for this site, a 15-minute reset link has been sent to the business administrator email.',
  });
});

apiRouter.post('/admin/reset-password', resetLimiter, async (req, res) => {
  if (getEnvAdminPasscode().length > 0) {
    res.status(409).json({
      error:
        'Password is managed by the ADMIN_PASSCODE environment variable on the server. Update ADMIN_PASSCODE in .env or hosting Secrets.',
    });
    return;
  }

  const parsed = adminResetPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid reset request.',
    });
    return;
  }

  const tokenHash = hashResetToken(parsed.data.token);
  const nextHash = await hashPassword(parsed.data.newPassword);
  const consumed = consumeResetTokenAndUpdatePassword(tokenHash, nextHash);

  if (!consumed) {
    res.status(400).json({
      error: 'This password reset link is invalid, already used, or expired. Please request a new one.',
    });
    return;
  }

  res.json({
    ok: true,
    message: 'Password updated successfully. All active sessions have been signed out—please sign in with your new password.',
  });
});

apiRouter.get('/admin/estimates', requireAdminAuth, (req, res) => {
  const rawStatus = typeof req.query.status === 'string' ? req.query.status.trim() : '';
  const validStatuses: EstimateStatus[] = ['new', 'contacted', 'quoted', 'scheduled', 'archived'];
  const status = validStatuses.includes(rawStatus as EstimateStatus)
    ? (rawStatus as EstimateStatus)
    : undefined;
  const search = typeof req.query.q === 'string' ? req.query.q : '';

  const estimates = listEstimates({ status, search });
  const stats = getAdminStats();
  res.json({ stats, estimates });
});

apiRouter.patch('/admin/estimates/:id', requireAdminAuth, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid estimate ID.' });
    return;
  }

  const parsed = adminUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid update payload.' });
    return;
  }

  const updated = updateEstimate(id, parsed.data);
  if (!updated) {
    res.status(404).json({ error: 'Estimate request not found.' });
    return;
  }

  res.json({ ok: true, estimate: updated });
});

apiRouter.delete('/admin/estimates/:id', requireAdminAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid estimate ID.' });
    return;
  }

  const removedPhotos = deleteEstimate(id);
  if (removedPhotos === null) {
    res.status(404).json({ error: 'Estimate request not found.' });
    return;
  }

  await Promise.all(
    removedPhotos.map(async (photo) => {
      const safePath = resolveSafeUploadPath(photo.storedFilename);
      if (safePath) {
        await fsPromises.unlink(safePath).catch(() => undefined);
      }
    }),
  );

  res.json({ ok: true });
});

apiRouter.get('/admin/uploads/:filename', requireAdminAuth, async (req, res) => {
  const safePath = resolveSafeUploadPath(req.params.filename || '');
  if (!safePath) {
    res.status(404).json({ error: 'File not found.' });
    return;
  }

  try {
    await fsPromises.access(safePath, fs.constants.R_OK);
  } catch {
    res.status(404).json({ error: 'File not found.' });
    return;
  }

  const ext = path.extname(safePath).toLowerCase();
  res.setHeader('Content-Type', EXT_TO_CONTENT_TYPE[ext] || 'application/octet-stream');
  res.setHeader('Content-Disposition', 'inline');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'private, no-store');
  res.sendFile(safePath);
});
