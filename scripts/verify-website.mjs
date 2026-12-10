import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const PORT = 4177;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOT_PATH =
  process.env.WEBSITE_SHOT_PATH ||
  '/Users/kaivalya/.gemini/antigravity/brain/0a2b00c6-4f2a-4ad5-b924-b3b3181b700a/website_home.png';
const MOBILE_SCREENSHOT_PATH =
  process.env.WEBSITE_MOBILE_SHOT_PATH ||
  '/Users/kaivalya/.gemini/antigravity/brain/0a2b00c6-4f2a-4ad5-b924-b3b3181b700a/website_mobile.png';

function assert(condition, message) {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

async function assertNoEmDash(page, contextLabel) {
  const bodyText = await page.locator('body').innerText();
  assert(
    !bodyText.includes('—'),
    `Unexpected em dash (\u2014) found in rendered text on ${contextLabel}`
  );
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 350));
  }
  throw new Error(`Timed out waiting for Vite dev server at ${url}`);
}

async function launchChromium() {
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
      throw new Error('No Chromium/Chrome executable found.');
    }
    console.log(`Using local Chromium: ${executablePath}`);
    return await chromium.launch({ headless: true, executablePath });
  }
}

async function main() {
  await fs.mkdir(path.dirname(SCREENSHOT_PATH), { recursive: true });

  console.log(`Starting Vite dev server on port ${PORT}...`);
  const server = spawn('npx', ['vite', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], {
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
    console.log('Vite server ready. Launching Playwright Chromium...');
    const browser = await launchChromium();

    try {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2,
      });
      const page = await context.newPage();

      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          const loc = msg.location()?.url ? ` [${msg.location().url}]` : '';
          consoleErrors.push(`${msg.text()}${loc}`);
        }
      });
      page.on('pageerror', (err) => {
        pageErrors.push(err.message || String(err));
      });
      page.on('response', (res) => {
        if (res.status() >= 400) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      });

      // 1. Load real website at /
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => {
        localStorage.clear();
      });
      await page.reload({ waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      await page.waitForTimeout(250);

      // Verify clean civic website header & NO pitch-deck clutter on /
      const nav = page.locator('header nav[aria-label="Primary Navigation"]');
      const expectedTabs = [
        'Find Schemes',
        'Documents',
        'My Applications',
        'Rules & Circulars',
        'e-Mitra Desk',
      ];
      for (const tabLabel of expectedTabs) {
        const tabBtn = nav.getByRole('button', { name: new RegExp(tabLabel) });
        assert(await tabBtn.isVisible(), `Header nav missing tab: ${tabLabel}`);
      }

      const headerText = await page.locator('header').innerText();
      assert(headerText.includes('Scheme Saathi'), 'Header missing Scheme Saathi brand');
      assert(
        !/pitch\s*deck|shot\s*runner|slide\s*\d+/i.test(headerText),
        `Unexpected pitch-deck text in header: ${headerText}`
      );
      const mainText = await page.locator('main').innerText();
      assert(
        !/slide\s*deck|phone\s*mockup/i.test(mainText),
        'Unexpected pitch-deck clutter in main / view'
      );

      // Save desktop screenshot of real website home
      await page.screenshot({ path: SCREENSHOT_PATH, fullPage: false });
      console.log(`Saved desktop screenshot to ${SCREENSHOT_PATH}`);

      await assertNoEmDash(page, 'Find Schemes');

      // Test Notification Bell & Popover
      const bellBtn = page.locator('header button[aria-label="Notifications"]');
      assert(await bellBtn.isVisible(), 'Notification Bell button missing in navbar');
      const unreadBadge = bellBtn.locator('[data-testid="unread-notification-count"]');
      await unreadBadge.waitFor({ state: 'visible' });
      const initialUnread = Number((await unreadBadge.innerText()).trim());
      assert(initialUnread > 0, `Expected unread notification count > 0, got ${initialUnread}`);

      await bellBtn.click();
      const notifDialog = page.locator('[role="dialog"][aria-label="Citizen Alerts and Reminders"]');
      await notifDialog.waitFor({ state: 'visible' });
      const firstNotifBtn = notifDialog.locator('div.divide-y > button').first();
      await firstNotifBtn.waitFor({ state: 'visible' });
      await firstNotifBtn.click();
      await notifDialog.waitFor({ state: 'hidden' });

      const afterUnread = (await unreadBadge.count()) > 0 ? Number((await unreadBadge.innerText()).trim()) : 0;
      assert(
        afterUnread === initialUnread - 1,
        `Expected unread count to decrement from ${initialUnread} to ${initialUnread - 1}, got ${afterUnread}`
      );
      console.log(`Verified Notification Bell (${initialUnread} -> ${afterUnread} unread on click).`);

      // Check zero em dashes on Documents & Rules & Circulars too, then return to Find Schemes
      await nav.getByRole('button', { name: /Documents/i }).click();
      await assertNoEmDash(page, 'Documents');
      await nav.getByRole('button', { name: /Rules & Circulars/i }).click();
      await assertNoEmDash(page, 'Rules & Circulars');
      await nav.getByRole('button', { name: /Find Schemes/i }).click();

      // 2. Type Hinglish query in Find Schemes intake bar -> verify profile extracts & schemes recompute
      const intakeInput = page.getByLabel('Describe your situation in Hindi, Hinglish, or English');
      await intakeInput.fill('Main Jaipur ka chhota kisan hoon, beti college ja rahi hai, income 120000');
      await page.getByRole('button', { name: /Check Schemes/i }).click();

      const incomeInput = page.locator('#profile-income');
      await incomeInput.waitFor({ state: 'visible' });
      assert((await incomeInput.inputValue()) === '120000', 'Expected extracted income 120000');

      const kisanCard = page.locator('article[data-scheme-id="kisan-support"]');
      await kisanCard.waitFor({ state: 'visible' });
      const initialOutcome = await kisanCard.getAttribute('data-outcome');
      assert(
        initialOutcome === 'NOT_CURRENTLY_MATCHED',
        `Expected kisan-support to be NOT_CURRENTLY_MATCHED at 120000, got ${initialOutcome}`
      );
      console.log('Verified Hinglish extraction (income=120000 -> Kisan Support NOT_CURRENTLY_MATCHED).');

      // 3. Change income to 85000 -> verify Kisan Support flips to ELIGIBLE
      await incomeInput.fill('85000');
      await page.waitForFunction(() => {
        const el = document.querySelector('article[data-scheme-id="kisan-support"]');
        return el?.getAttribute('data-outcome') === 'ELIGIBLE';
      });
      console.log('Verified income=85000 flips Kisan Support to ELIGIBLE.');

      // 4. Click Proceed to Apply -> grant Consent -> submit application
      await kisanCard.getByRole('button', { name: /Proceed to Apply/i }).click();
      const dialog = page.getByRole('dialog');
      await dialog.waitFor({ state: 'visible' });
      assert(
        (await dialog.innerText()).includes('GovPortal (Simulated)'),
        'Consent modal missing GovPortal (Simulated)'
      );
      await dialog.getByRole('button', { name: /Approve & Submit/i }).click();

      // Wait for simulated 503 retry + verified receipt
      const viewAppsBtn = dialog.getByRole('button', { name: /View in My Applications/i });
      await viewAppsBtn.waitFor({ state: 'visible', timeout: 10000 });
      const receiptText = await dialog.innerText();
      const refMatch = receiptText.match(/SYN-REF-\d{4}-\d+/);
      const caseMatch = receiptText.match(/SYN-CASE-\d{4}-\d+/);
      assert(Boolean(refMatch && caseMatch), `Expected reference & case ID in receipt: ${receiptText}`);
      const submittedRefId = refMatch[0];
      const submittedCaseId = caseMatch[0];
      console.log(`Submitted Kisan Support application: ${submittedCaseId} (${submittedRefId}).`);

      await viewAppsBtn.click();

      // 5. Verify it appears in My Applications
      const myAppArticle = page.locator(`article[data-case-id="${submittedCaseId}"]`);
      await myAppArticle.waitFor({ state: 'visible' });
      const myAppText = await myAppArticle.innerText();
      assert(myAppText.includes('Kisan Support Scheme (DEMO)'), 'My Applications missing Kisan Support');
      assert(myAppText.includes(submittedRefId), `My Applications missing ref ${submittedRefId}`);
      assert(myAppText.includes('Status: Submitted'), 'Expected initial status Submitted in My Applications');
      await assertNoEmDash(page, 'My Applications');
      console.log('Verified submitted application appears in My Applications.');

      // 6. Verify it appears in e-Mitra Desk & update status to Ready
      await nav.getByRole('button', { name: /e-Mitra Desk/i }).click();
      await page.getByText('Operator view: identifiers masked').waitFor({ state: 'visible' });
      await assertNoEmDash(page, 'e-Mitra Desk');

      const queueBtn = page.locator('aside button', { hasText: submittedCaseId });
      await queueBtn.waitFor({ state: 'visible' });
      await queueBtn.click();

      // Update status to Ready in Counter Workflow Status
      const workflowBox = page.locator('h3', { hasText: 'Counter Workflow Status' }).locator('..').locator('..');
      await workflowBox.getByRole('button', { name: /^Ready$/ }).click();
      await workflowBox.getByText('Current: Ready').waitFor({ state: 'visible' });
      console.log(`Updated ${submittedCaseId} status to Ready on e-Mitra Desk.`);

      // Confirm live sync back in My Applications
      await nav.getByRole('button', { name: /My Applications/i }).click();
      await page.locator(`article[data-case-id="${submittedCaseId}"]`).getByText('Status: Ready').waitFor({
        state: 'visible',
      });
      console.log('Verified live status sync (Ready) in My Applications.');

      // 7. Run SHA-256 Audit Chain verification (and tamper + restore check)
      await nav.getByRole('button', { name: /e-Mitra Desk/i }).click();
      await page.getByRole('button', { name: /Verify Chain/i }).click();
      await page.getByText('SHA-256 VERIFIED').waitFor({ state: 'visible' });
      const verifiedBanner = await page.locator('[role="status"]').innerText();
      assert(verifiedBanner.includes('Chain Verified'), `Expected Chain Verified banner, got: ${verifiedBanner}`);

      await page.getByRole('button', { name: /Test Tamper Detection/i }).click();
      await page.getByText('INTEGRITY FAILED').waitFor({ state: 'visible' });
      await page.getByRole('button', { name: /Restore Chain/i }).click();
      await page.getByRole('button', { name: /Verify Chain/i }).click();
      await page.getByText('SHA-256 VERIFIED').waitFor({ state: 'visible' });
      console.log('Verified SHA-256 Audit Chain verification + tamper detection + restore.');

      // 8. Check /gallery still loads cleanly
      const galleryRes = await page.goto(`${BASE_URL}/gallery`, { waitUntil: 'networkidle' });
      assert(galleryRes && galleryRes.ok(), `Expected /gallery HTTP 200, got ${galleryRes?.status()}`);
      const galleryText = await page.locator('body').innerText();
      assert(galleryText.trim().length > 100, '/gallery rendered unexpectedly empty content');
      console.log('Verified /gallery loads cleanly.');

      await context.close();

      // 9. Mobile 390x844 responsive verification
      const mobileContext = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
      });
      const mPage = await mobileContext.newPage();

      mPage.on('console', (msg) => {
        if (msg.type() === 'error') {
          const loc = msg.location()?.url ? ` [${msg.location().url}]` : '';
          consoleErrors.push(`[mobile] ${msg.text()}${loc}`);
        }
      });
      mPage.on('pageerror', (err) => {
        pageErrors.push(`[mobile] ${err.message || String(err)}`);
      });
      mPage.on('response', (res) => {
        if (res.status() >= 400) {
          failedRequests.push(`[mobile] ${res.status()} ${res.url()}`);
        }
      });

      await mPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
      await mPage.evaluate(() => {
        localStorage.clear();
      });
      await mPage.reload({ waitUntil: 'networkidle' });
      await mPage.evaluate(async () => {
        await document.fonts.ready;
      });
      await mPage.waitForTimeout(250);

      // Save mobile screenshot of home page
      await mPage.screenshot({ path: MOBILE_SCREENSHOT_PATH, fullPage: false });
      console.log(`Saved mobile screenshot to ${MOBILE_SCREENSHOT_PATH}`);

      // Verify sticky mobile bottom navigation bar is visible and desktop nav is hidden
      const mobileNav = mPage.locator('nav[aria-label="Mobile Bottom Navigation"]');
      assert(await mobileNav.isVisible(), 'Sticky Mobile Bottom Navigation bar is not visible at 390x844');
      assert(
        !(await mPage.locator('header nav[aria-label="Primary Navigation"]').isVisible()),
        'Desktop Primary Navigation should be hidden at 390x844'
      );

      const mobileTabs = ['Schemes', 'Docs', 'Status', 'Rules', 'Desk'];
      for (const tabName of mobileTabs) {
        const btn = mobileNav.getByRole('button', { name: new RegExp(tabName) });
        assert(await btn.isVisible(), `Mobile bottom nav missing tab: ${tabName}`);
        await btn.click();
        await mPage.waitForTimeout(150);

        const overflow = await mPage.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        assert(
          overflow.scrollWidth <= overflow.innerWidth,
          `Horizontal overflow on mobile tab "${tabName}": scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`
        );
        await assertNoEmDash(mPage, `mobile ${tabName}`);
      }
      console.log('Verified sticky mobile bottom nav + zero horizontal overflow across all 5 tabs at 390x844.');

      // Return to Schemes tab & verify Alerts popover fits cleanly inside 390px viewport
      await mobileNav.getByRole('button', { name: /Schemes/i }).click();
      const mBell = mPage.locator('header button[aria-label="Notifications"]');
      await mBell.click();
      const mNotifDialog = mPage.locator('[role="dialog"][aria-label="Citizen Alerts and Reminders"]');
      await mNotifDialog.waitFor({ state: 'visible' });
      const box = await mNotifDialog.boundingBox();
      assert(box !== null, 'Mobile Alerts popover boundingBox is null');
      assert(
        box.x >= 0 && box.x + box.width <= 390,
        `Mobile Alerts popover clipped outside 390px viewport: x=${box.x}, width=${box.width}`
      );
      await mBell.click();
      await mNotifDialog.waitFor({ state: 'hidden' });
      console.log(`Verified mobile Alerts popover fits cleanly within 390px (x=${Math.round(box.x)}, w=${Math.round(box.width)}).`);

      // Verify Apply Consent bottom sheet opens and submits cleanly on 390x844
      const mIncome = mPage.locator('#profile-income');
      await mIncome.fill('85000');
      await mPage.waitForFunction(() => {
        const el = document.querySelector('article[data-scheme-id="kisan-support"]');
        return el?.getAttribute('data-outcome') === 'ELIGIBLE';
      });
      const mKisanCard = mPage.locator('article[data-scheme-id="kisan-support"]');
      await mKisanCard.getByRole('button', { name: /Proceed to Apply/i }).click();

      const mDialog = mPage.getByRole('dialog');
      await mDialog.waitFor({ state: 'visible' });
      const dialogBox = await mDialog.boundingBox();
      assert(
        dialogBox !== null && dialogBox.x >= 0 && dialogBox.x + dialogBox.width <= 390,
        `Mobile consent sheet exceeded 390px width: ${JSON.stringify(dialogBox)}`
      );
      await mDialog.getByRole('button', { name: /Approve & Submit/i }).click();
      const mViewAppsBtn = mDialog.getByRole('button', { name: /View in My Applications/i });
      await mViewAppsBtn.waitFor({ state: 'visible', timeout: 10000 });
      const mReceiptText = await mDialog.innerText();
      const mCaseMatch = mReceiptText.match(/SYN-CASE-\d{4}-\d+/);
      assert(Boolean(mCaseMatch), `Expected mobile case ID in receipt: ${mReceiptText}`);
      await mViewAppsBtn.click();
      await mPage.locator(`article[data-case-id="${mCaseMatch[0]}"]`).waitFor({ state: 'visible' });
      console.log(`Verified mobile Apply Consent bottom sheet submission (${mCaseMatch[0]}) on 390x844.`);

      await mobileContext.close();

      // 10. Confirm zero console/page errors and zero HTTP >=400 responses
      assert(failedRequests.length === 0, `HTTP >=400 responses: ${failedRequests.join(' | ')}`);
      assert(consoleErrors.length === 0, `Console errors observed: ${consoleErrors.join(' | ')}`);
      assert(pageErrors.length === 0, `Page errors observed: ${pageErrors.join(' | ')}`);
      console.log('PASS: Zero console errors, zero page errors, zero HTTP 404s, zero em dashes (desktop + 390x844 mobile).');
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
