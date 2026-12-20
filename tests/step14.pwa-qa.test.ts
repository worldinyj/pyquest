import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { COPY } from '@/data/copy.ko';

const ROOT = path.resolve(import.meta.dirname, '..');

function readPngDimensions(filePath: string): { width: number; height: number } {
  const buf = fs.readFileSync(filePath);
  // PNG signature: 89 50 4E 47 0D 0A 1A 0A
  expect(buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe(true);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  return { width, height };
}

describe('Step 14: QA, Design-Token & PWA Compliance Checks', () => {
  it('provides compliant SVG and PNG icons at exact required resolutions', () => {
    const svgPath = path.join(ROOT, 'public', 'icon.svg');
    expect(fs.existsSync(svgPath)).toBe(true);
    expect(fs.readFileSync(svgPath, 'utf-8')).toContain('<svg');

    expect(readPngDimensions(path.join(ROOT, 'public', 'apple-touch-icon.png'))).toEqual({
      width: 180,
      height: 180,
    });
    expect(readPngDimensions(path.join(ROOT, 'public', 'pwa-192x192.png'))).toEqual({
      width: 192,
      height: 192,
    });
    expect(readPngDimensions(path.join(ROOT, 'public', 'pwa-512x512.png'))).toEqual({
      width: 512,
      height: 512,
    });
    expect(readPngDimensions(path.join(ROOT, 'public', 'pwa-maskable-512x512.png'))).toEqual({
      width: 512,
      height: 512,
    });
  });

  it('syncs index.html metadata with metadata.json and includes iOS/Android PWA head tags', () => {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf-8');
    const meta = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'metadata.json'), 'utf-8'),
    ) as { name: string; description: string };

    expect(html).toContain(`<title>${meta.name}</title>`);
    expect(html).toContain(meta.description);
    expect(html).toContain('name="theme-color"');
    expect(html).toContain('name="mobile-web-app-capable" content="yes"');
    expect(html).toContain('name="apple-mobile-web-app-capable" content="yes"');
    expect(html).toContain('rel="apple-touch-icon" href="/apple-touch-icon.png"');
    expect(html).toContain('rel="icon" type="image/svg+xml" href="/icon.svg"');
  });

  it('configures VitePWA with complete manifest, separate maskable purpose, and devOptions enabled', () => {
    const viteCfg = fs.readFileSync(path.join(ROOT, 'vite.config.ts'), 'utf-8');
    expect(viteCfg).toContain('VitePWA');
    expect(viteCfg).toContain("id: '/'");
    expect(viteCfg).toContain("start_url: '/'");
    expect(viteCfg).toContain("scope: '/'");
    expect(viteCfg).toContain("display: 'standalone'");
    expect(viteCfg).toContain("short_name: '파이 탐험대'");
    expect('파이 탐험대'.length).toBeLessThanOrEqual(12);
    expect(viteCfg).toContain("purpose: 'any'");
    expect(viteCfg).toContain("purpose: 'maskable'");
    expect(viteCfg).not.toContain('any maskable');
    expect(viteCfg).toContain('enabled: true');
  });

  it('has clean 365-day copy with no outdated partial-curriculum strings', () => {
    expect(COPY.lesson.notFoundBody).toContain('365');
    expect(COPY.lesson.notFoundBody).not.toContain('Day 1~56');
    expect(COPY.pwa.installBtn.length).toBeGreaterThan(0);
    expect(COPY.pwa.offlineBanner.length).toBeGreaterThan(0);
  });

  it('boots server.ts in production mode and serves health, SPA routes, and PWA assets with proper headers', async () => {
    const { createApp } = await import('../server.ts');
    const app = await createApp({ isProd: true });
    const server = await new Promise<import('node:http').Server>((resolve) => {
      const srv = app.listen(0, '127.0.0.1', () => resolve(srv));
    });

    try {
      const addr = server.address();
      expect(addr && typeof addr === 'object').toBe(true);
      const port = (addr as import('node:net').AddressInfo).port;
      const base = `http://127.0.0.1:${port}`;

      const healthRes = await fetch(`${base}/api/health`);
      expect(healthRes.status).toBe(200);
      expect(await healthRes.json()).toEqual({ ok: true });

      const rootRes = await fetch(`${base}/`);
      expect(rootRes.status).toBe(200);
      expect(rootRes.headers.get('cache-control')).toBe('no-cache');
      const rootHtml = await rootRes.text();
      expect(rootHtml).toContain('파이 탐험대 (PyQuest)');

      const spaRes = await fetch(`${base}/roadmap`);
      expect(spaRes.status).toBe(200);
      expect(await spaRes.text()).toContain('파이 탐험대 (PyQuest)');

      const manifestRes = await fetch(`${base}/manifest.webmanifest`);
      expect(manifestRes.status).toBe(200);
      expect(manifestRes.headers.get('cache-control')).toBe('no-cache');
      const manifest = (await manifestRes.json()) as {
        short_name: string;
        display: string;
      };
      expect(manifest.short_name).toBe('파이 탐험대');
      expect(manifest.display).toBe('standalone');

      const swRes = await fetch(`${base}/sw.js`);
      expect(swRes.status).toBe(200);
      expect(swRes.headers.get('cache-control')).toBe('no-cache');

      const tutorBadRes = await fetch(`${base}/api/tutor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      expect(tutorBadRes.status).toBe(400);
    } finally {
      await new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
    }
  });
});
