import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SHOTS = [
  { id: 's01-hero', width: 1920, height: 1080 },
  { id: 's03-composite', width: 1920, height: 1080 },
  { id: 's03a-intake', width: 390, height: 844 },
  { id: 's03a-intake-slide', width: 1920, height: 1080 },
  { id: 's03b-shortlist', width: 390, height: 844 },
  { id: 's03b-shortlist-slide', width: 1920, height: 1080 },
  { id: 's03c-conflict', width: 1440, height: 900 },
  { id: 's03d-documents', width: 390, height: 844 },
  { id: 's03d-documents-slide', width: 1920, height: 1080 },
  { id: 's03e-consent', width: 390, height: 844 },
  { id: 's03e-consent-slide', width: 1920, height: 1080 },
  { id: 's04-architecture', width: 1920, height: 1080 },
  { id: 's05-workflow', width: 1920, height: 1080 },
  { id: 's05a-tracking', width: 390, height: 844 },
  { id: 's05a-tracking-slide', width: 1920, height: 1080 },
  { id: 's05b-operator', width: 1440, height: 900 },
  { id: 's07a-audit-verified', width: 1440, height: 900 },
  { id: 's07a-audit-tampered', width: 1440, height: 900 },
  { id: 's07b-safety', width: 1440, height: 900 },
  { id: 's08-composite', width: 1920, height: 1080 },
  { id: 's09-eval', width: 1440, height: 900 },
  { id: 's10-filmstrip', width: 1920, height: 1080 },
  { id: 'ps-coverage', width: 1920, height: 1080 },
];

const BASE_URL = 'http://127.0.0.1:4175';
const OUT_DIR = path.resolve(process.cwd(), 'screenshots');

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for dev server at ${url}`);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  console.log('Starting Vite dev server on port 4175...');
  const server = spawn('npx', ['vite', '--host', '127.0.0.1', '--port', '4175', '--strictPort'], {
    stdio: 'pipe',
    env: { ...process.env },
  });

  server.stderr.on('data', (chunk) => {
    const text = chunk.toString();
    if (text.toLowerCase().includes('error')) {
      process.stderr.write(text);
    }
  });

  try {
    await waitForServer(BASE_URL);
    console.log('Dev server ready. Launching Playwright Chromium...');

    let browser;
    try {
      browser = await chromium.launch({ headless: true });
    } catch {
      const candidates = [
        path.join(
          os.homedir(),
          'Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
        ),
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      ];
      const executablePath = candidates.find((p) => existsSync(p));
      if (!executablePath) throw new Error('No Chromium/Chrome executable found.');
      console.log(`Using local Chromium: ${executablePath}`);
      browser = await chromium.launch({ headless: true, executablePath });
    }

    try {
      for (const shot of SHOTS) {
        const context = await browser.newContext({
          viewport: { width: shot.width, height: shot.height },
          deviceScaleFactor: 2,
        });
        const page = await context.newPage();
        const url = `${BASE_URL}/shot/${shot.id}?shot=1`;
        await page.goto(url, { waitUntil: 'networkidle' });
        await page.evaluate(async () => {
          await document.fonts.ready;
        });
        await page.waitForTimeout(250);

        const outPath = path.join(OUT_DIR, `${shot.id}.png`);
        await page.screenshot({ path: outPath, fullPage: false });
        console.log(`Captured ${shot.id}.png (${shot.width}x${shot.height} @2x)`);
        await context.close();
      }
    } finally {
      await browser.close();
    }
  } finally {
    server.kill('SIGTERM');
  }

  console.log(`All ${SHOTS.length} screenshots saved to ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
