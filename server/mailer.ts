import nodemailer from 'nodemailer';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    (process.env.SMTP_HOST || '').trim() &&
      (process.env.SMTP_USER || '').trim() &&
      (process.env.SMTP_PASS || '').trim(),
  );
}

function createSmtpTransport() {
  const host = (process.env.SMTP_HOST || '').trim();
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').trim();
  const port = Number(process.env.SMTP_PORT || '587');
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  return {
    transporter: nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    }),
    from: (process.env.SMTP_FROM || user).trim(),
    recipient: (process.env.NOTIFY_EMAIL || 'alphateamor@gmail.com').trim(),
  };
}

export interface EstimateNotificationPayload {
  referenceCode: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  urgency: string;
  preferredContact: string;
  message: string;
  photoCount: number;
}

export async function sendEstimateNotification(
  payload: EstimateNotificationPayload,
): Promise<{ sent: boolean; skipped?: boolean }> {
  if (!isSmtpConfigured()) {
    return { sent: false, skipped: true };
  }

  const { transporter, from, recipient } = createSmtpTransport();

  const subject = `[${payload.referenceCode}] New Drywall Estimate Request — ${
    payload.service || 'General Inquiry'
  }${payload.city ? ` (${payload.city})` : ''}`;

  const text = [
    `Reference: ${payload.referenceCode}`,
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    `City: ${payload.city || 'Not specified'}`,
    `Service: ${payload.service || 'Not specified'}`,
    `Urgency: ${payload.urgency}`,
    `Preferred Contact: ${payload.preferredContact}`,
    `Uploaded Photos: ${payload.photoCount}`,
    '',
    'Project Description:',
    payload.message,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #162235; max-width: 620px;">
      <h2 style="margin-bottom: 6px;">New Estimate Request (${escapeHtml(payload.referenceCode)})</h2>
      <p style="color: #546375; margin-top: 0;">Alpha Team Installers &amp; Finishers LLC</p>
      <table style="border-collapse: collapse; width: 100%; font-size: 14px; margin: 16px 0;">
        <tr><td style="padding: 6px 8px; font-weight: bold;">Name</td><td style="padding: 6px 8px;">${escapeHtml(payload.fullName)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold;">Phone</td><td style="padding: 6px 8px;">${escapeHtml(payload.phone)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold;">Email</td><td style="padding: 6px 8px;">${escapeHtml(payload.email)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold;">City</td><td style="padding: 6px 8px;">${escapeHtml(payload.city || 'Not specified')}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold;">Service</td><td style="padding: 6px 8px;">${escapeHtml(payload.service || 'Not specified')}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold;">Urgency</td><td style="padding: 6px 8px;">${escapeHtml(payload.urgency)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold;">Preferred Contact</td><td style="padding: 6px 8px;">${escapeHtml(payload.preferredContact)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold;">Uploaded Photos</td><td style="padding: 6px 8px;">${payload.photoCount} (view in Admin Portal)</td></tr>
      </table>
      <h3 style="margin-bottom: 6px;">Project Details</h3>
      <p style="white-space: pre-wrap; background: #F3F6FA; padding: 12px; border-radius: 8px; border: 1px solid #DCE4EE;">${escapeHtml(payload.message)}</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from,
      to: recipient,
      replyTo: payload.email,
      subject,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error('Failed to send estimate notification email:', (err as Error).message);
    return { sent: false };
  }
}

export async function sendAdminPasswordResetEmail(resetUrl: string): Promise<boolean> {
  if (!isSmtpConfigured()) {
    return false;
  }

  const { transporter, from, recipient } = createSmtpTransport();
  const safeUrl = escapeHtml(resetUrl);

  const text = [
    'Alpha Team Installers & Finishers LLC — Admin Password Reset',
    '',
    'A password reset was requested for the Estimator Lead Portal (/admin/).',
    'This single-use link expires in 15 minutes:',
    resetUrl,
    '',
    'If you did not request this reset, you can safely ignore this email.',
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #162235; max-width: 580px;">
      <h2>Reset Estimator Portal Password</h2>
      <p>A password reset was requested for the Alpha Team Estimator Lead Portal.</p>
      <p>Click the link below within <strong>15 minutes</strong> to choose a new password (single-use):</p>
      <p style="margin: 22px 0;">
        <a href="${safeUrl}" style="display: inline-block; padding: 12px 24px; background: #365E84; color: #ffffff; text-decoration: none; border-radius: 999px; font-weight: bold;">
          Reset Admin Password
        </a>
      </p>
      <p style="font-size: 12px; color: #546375;">If the button does not open, copy this link: ${safeUrl}</p>
      <p style="font-size: 12px; color: #546375;">If you did not request this, ignore this email—your current password remains unchanged.</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from,
      to: recipient,
      subject: 'Reset Estimator Lead Portal Password — Alpha Team',
      text,
      html,
    });
    return true;
  } catch (err) {
    console.error('Failed to send admin password reset email:', (err as Error).message);
    return false;
  }
}
