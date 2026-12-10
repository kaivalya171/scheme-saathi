import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const PORT = 4176;
const BASE_URL = `http://127.0.0.1:${PORT}/`;

function assert(condition, message) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry until Vite is listening
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for Vite server at ${url}`);
}

async function launchBrowser() {
  try {
    return await chromium.launch({ headless: true });
  } catch {
    const candidates = [
      path.join(
        os.homedir(),
        'Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
      ),
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    ];
    const executablePath = candidates.find((p) => existsSync(p));
    if (!executablePath) {
      throw new Error('No Chromium/Chrome executable found for Playwright.');
    }
    return chromium.launch({ headless: true, executablePath });
  }
}

async function verifyRendered(page, label) {
  const rootInfo = await page.evaluate(() => {
    const root = document.getElementById('root');
    if (!root) return { exists: false, textLen: 0, height: 0 };
    const rect = root.getBoundingClientRect();
    return {
      exists: true,
      textLen: (root.innerText || '').trim().length,
      height: rect.height,
    };
  });
  assert(rootInfo.exists, `${label}: #root element missing`);
  assert(rootInfo.textLen > 100, `${label}: rendered text unexpectedly short (${rootInfo.textLen})`);
  assert(rootInfo.height > 200, `${label}: #root height too small (${rootInfo.height})`);
}

async function main() {
  const screenshotPath =
    process.env.PITCH_SHOT_PATH ||
    (process.argv.includes('--screenshot')
      ? process.argv[process.argv.indexOf('--screenshot') + 1]
      : '');

  console.log(`Starting Vite dev server on port ${PORT}...`);
  const server = spawn(
    'npx',
    ['vite', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
    {
      stdio: 'pipe',
      env: { ...process.env },
    }
  );

  server.stderr.on('data', (chunk) => {
    const text = chunk.toString();
    if (text.toLowerCase().includes('error')) {
      process.stderr.write(text);
    }
  });

  try {
    await waitForServer(BASE_URL);
    const browser = await launchBrowser();

    try {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2,
      });
      const page = await context.newPage();

      const consoleErrors = [];
      const pageErrors = [];
      const failedResponses = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          const loc = msg.location()?.url || '';
          if (loc.endsWith('/favicon.ico')) return;
          consoleErrors.push(`${msg.text()} (${loc})`);
        }
      });
      page.on('response', (res) => {
        if (res.status() >= 400 && !res.url().endsWith('/favicon.ico')) {
          failedResponses.push(`${res.status()} ${res.url()}`);
        }
      });
      page.on('pageerror', (err) => {
        pageErrors.push(err.message);
      });

      // 1. Open Live Pitch Sandbox
      await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await verifyRendered(page, 'Initial Intake');
      await page.getByText('LIVE PITCH MODE').waitFor({ state: 'visible', timeout: 5000 });

      // 2. Voice Intake: Haan, sahi -> Check Schemes
      await page.getByRole('button', { name: /Haan, sahi/i }).click();
      await page.getByText(/Confirmed · ₹1,20,000/i).waitFor({ state: 'visible', timeout: 5000 });
      await page.getByRole('button', { name: /Check Schemes/i }).click();
      await page.getByText('Eligibility Shortlist (4 Schemes)').waitFor({ state: 'visible', timeout: 5000 });
      await verifyRendered(page, 'Shortlist');

      // 3. Income ₹85,000 preset
      await page.getByRole('button', { name: /Test Income ₹85,000/i }).click();
      await page.getByText(/Declared Income: ₹85,000/i).waitFor({ state: 'visible', timeout: 5000 });
      await page.getByText(/₹85,000 \(synthetic\) is within updated circular ceiling/i).waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await verifyRendered(page, 'Income 85k Shortlist');

      // 4. Docs: Expand Vidya Setu card -> Check Documents -> DigiLocker fetch + e-Mitra renewal
      await page.getByRole('button', { name: /Vidya Setu/i }).click();
      await page.getByRole('button', { name: /Check Documents for Vidya Setu/i }).click();
      await page.getByText('Document Pre-Audit').waitFor({ state: 'visible', timeout: 5000 });
      await page.getByRole('button', { name: /DigiLocker \(Simulated\)/i }).click();
      await page.getByText(/Masked e-KYC synced from DigiLocker/i).waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await page.getByRole('button', { name: /Renew at e-Mitra \(Simulated\)/i }).click();
      await page.getByText(/Income Certificate renewed at e-Mitra/i).waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await verifyRendered(page, 'Documents');

      // 5. Consent: Proceed -> Approve by voice
      await page.getByRole('button', { name: /Proceed to Citizen Consent Gate/i }).click();
      await page.getByText('CONSENT GATE · ZERO-TRUST BOUNDARY').waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await page.getByRole('button', { name: /Approve by voice/i }).click();
      await page.getByText(/Consent Granted by Voice · Signed Token CNS-9914-OK/i).waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await verifyRendered(page, 'Consent Gate');

      // 6. Tracking & Replay 503
      await page.getByRole('button', { name: /^Submit$/i }).click();
      await page.getByText('Submission & Status Tracking').waitFor({ state: 'visible', timeout: 5000 });
      await page.getByRole('button', { name: 'Replay 503', exact: true }).click();
      await page.getByRole('button', { name: /Retrying\.\.\./i }).waitFor({
        state: 'visible',
        timeout: 3000,
      });
      await page.getByText(/Submitted · Ref: SYN-REF-2026-8841/i).waitFor({
        state: 'visible',
        timeout: 6000,
      });
      await verifyRendered(page, 'Tracking 503 Replay');

      // 7. Audit Chain + Tamper check
      await page.getByRole('button', { name: /Audit Chain/i }).click();
      await page.getByText('Hash-Chained, Tamper-Evident Audit Log').waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await page.getByRole('button', { name: /^Verify chain$/i }).click();
      await page.getByText(/Chain broken at row 14/i).waitFor({ state: 'visible', timeout: 5000 });
      await page.getByRole('button', { name: /Verify chain \(Restore & Re-Verify\)/i }).click();
      await page.getByText(/Chain verified/i).waitFor({ state: 'visible', timeout: 5000 });
      await verifyRendered(page, 'Audit Chain');

      // 8. Operator Console + Live Audit Toast + e-Mitra Handoff
      await page.getByRole('button', { name: /Operator Console/i }).click();
      await page.getByText('Scheme Saathi — Operator Console (Simulated)').waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await page.getByRole('button', { name: /Send Handoff Slip to e-Mitra/i }).click();
      await page.getByText(/Handoff slip dispatched to Jaipur Rural e-Mitra desk/i).waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await page.getByText('EMITRA_HANDOFF_SLIP_SENT').first().waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await verifyRendered(page, 'Operator Console');

      // 9. Verify secondary tabs render cleanly
      for (const tabLabel of ['Conflict Check', 'Safety Board', 'Eval Targets', 'Architecture', 'Workflow Loop']) {
        await page.getByRole('button', { name: new RegExp(tabLabel, 'i') }).click();
        await verifyRendered(page, tabLabel);
      }

      // 10. Pitch Tour + Stage Focus Mode + optional live screenshot
      await page.getByRole('button', { name: /Citizen Phone/i }).click();
      await page.getByRole('button', { name: /Guided 60s Pitch Tour/i }).click();
      await page.getByText('Hinglish Stage Line (Speak Aloud)').waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await page.getByRole('button', { name: /Reset Tour to #1/i }).click();
      await page.getByText('1. Voice Intake & Income Read-Back').waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await page.getByRole('button', { name: /Play Next Move/i }).click();
      await page.getByText('2. Deterministic Shortlist & Counterfactuals').waitFor({
        state: 'visible',
        timeout: 5000,
      });
      await page.getByRole('button', { name: /Stage Focus Mode/i }).click();
      await page.getByText('Projector Stage Mode').waitFor({ state: 'visible', timeout: 5000 });
      await page.waitForTimeout(250);
      await verifyRendered(page, 'Pitch Tour + Stage Focus');

      if (screenshotPath) {
        await fs.mkdir(path.dirname(screenshotPath), { recursive: true });
        await page.screenshot({ path: screenshotPath, fullPage: false });
        console.log(`Saved live pitch verification screenshot: ${screenshotPath}`);
      }

      assert(
        consoleErrors.length === 0,
        `Console errors detected: ${consoleErrors.join(' | ')}`
      );
      assert(
        failedResponses.length === 0,
        `HTTP >=400 responses detected: ${failedResponses.join(' | ')}`
      );
      assert(pageErrors.length === 0, `Page errors detected: ${pageErrors.join(' | ')}`);

      console.log('ALL LIVE PITCH INTERACTIONS & SCREENS VERIFIED WITH ZERO CONSOLE/PAGE ERRORS.');
      await context.close();
    } finally {
      await browser.close();
    }
  } finally {
    server.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
