import 'dotenv/config';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import multer from 'multer';
import { apiRouter } from './server/routes.ts';

const PORT = Number(process.env.PORT || '3000');
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);

  app.set('trust proxy', 1);

  app.use(
    helmet({
      // Allow Google AI Studio preview iframe & Google Maps embed while keeping security headers
      frameguard: false,
      contentSecurityPolicy: false,
    }),
  );

  app.use(express.json({ limit: '250kb' }));
  app.use(express.urlencoded({ extended: true, limit: '250kb' }));

  app.use('/api', apiRouter);

  let viteInstance: { close: () => Promise<void> } | null = null;

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: hmrDisabled ? false : { server: httpServer },
      },
      appType: 'spa',
    });
    viteInstance = vite;
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexHtml = path.join(distDir, 'index.html');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir, { index: false }));
      app.get('*', (req, res, next) => {
        if (req.path.startsWith('/api/')) {
          next();
          return;
        }
        res.sendFile(indexHtml);
      });
    }
  }

  // Centralized error handler (clean JSON errors, no stack traces leaked)
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        res.status(400).json({ error: 'Each photo must be 5 MB or smaller.' });
        return;
      }
      if (err.code === 'LIMIT_FILE_COUNT') {
        res.status(400).json({ error: 'You can attach up to 5 photos per estimate request.' });
        return;
      }
      res.status(400).json({ error: 'Invalid photo upload.' });
      return;
    }

    if (err instanceof Error && err.message.includes('Only JPG, PNG, and WebP')) {
      res.status(400).json({ error: err.message });
      return;
    }

    console.error('Unhandled server error:', err instanceof Error ? err.message : String(err));
    res.status(500).json({ error: 'Internal server error.' });
  });

  const shutdown = async () => {
    if (viteInstance) {
      await viteInstance.close().catch(() => undefined);
    }
    httpServer.close(() => {
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 1500).unref();
  };

  process.on('SIGINT', () => {
    void shutdown();
  });
  process.on('SIGTERM', () => {
    void shutdown();
  });

  httpServer.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Stop the existing process and retry.`);
      process.exit(1);
    }
    throw err;
  });

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Alpha Team server listening on http://localhost:${PORT} (${IS_PRODUCTION ? 'production' : 'development'})`,
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
