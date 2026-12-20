import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createTutorHandler } from './server/tutorHandler.ts';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);

function resolveIsProd(): boolean {
  if (process.env.NODE_ENV === 'production') return true;
  if (process.env.npm_lifecycle_event === 'start') return true;
  if (
    process.env.NODE_ENV === 'development' ||
    process.env.npm_lifecycle_event === 'dev'
  ) {
    return false;
  }
  return true;
}

export async function createApp(options?: { isProd?: boolean }) {
  const isProd = options?.isProd ?? resolveIsProd();
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Strict JSON body limit to prevent oversized payloads
  app.use(express.json({ limit: '16kb' }));

  // Security headers on API responses
  app.use('/api', (_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Server-side AI Tutor proxy (GEMINI_API_KEY stays strictly on server)
  app.post('/api/tutor', createTutorHandler());

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');

    app.use(
      express.static(distDir, {
        setHeaders(res, filePath) {
          if (
            filePath.endsWith('sw.js') ||
            filePath.endsWith('registerSW.js') ||
            filePath.endsWith('.webmanifest') ||
            filePath.endsWith('.html')
          ) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader(
              'Cache-Control',
              'public, max-age=31536000, immutable',
            );
          }
        },
      }),
    );

    // Express 4/5 safe SPA fallback (avoids path-to-regexp wildcard differences)
    app.use((req, res, next) => {
      if (req.method !== 'GET' || req.path.startsWith('/api')) {
        next();
        return;
      }
      if (!fs.existsSync(indexHtmlPath)) {
        res.status(503).send('Build output not found. Run npm run build.');
        return;
      }
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(indexHtmlPath);
    });
  }

  return app;
}

async function startServer() {
  const app = await createApp();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PyQuest server listening on http://0.0.0.0:${PORT}`);
  });
}

function isDirectEntrypoint(): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return (
      fs.realpathSync(path.resolve(entry)) ===
      fs.realpathSync(fileURLToPath(import.meta.url))
    );
  } catch {
    return path.resolve(entry) === fileURLToPath(import.meta.url);
  }
}

if (isDirectEntrypoint()) {
  startServer().catch((err) => {
    console.error('Failed to start PyQuest server:', err);
    process.exit(1);
  });
}
