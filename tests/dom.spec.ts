import { test, expect } from '@playwright/test';

test.describe('NABIZ Web Application DOM Test Suite', () => {
  test('Complete Navigation & Interactive DOM Elements Verification', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', err => consoleErrors.push(err.toString()));

    // 1. Initial Page Load
    await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
    console.log('[DOM TEST 1] Loaded http://localhost:4173/');

    // Verify Title & Header Logo
    const logoText = page.locator('nav').getByText('NABIZ');
    await expect(logoText).toBeVisible();
    console.log('[DOM TEST 2] NABIZ Brand logo rendered in DOM.');

    // 2. Test Dashboard Screen DOM
    const dashboardHeading = page.getByRole('heading', { level: 1 }).first();
    await expect(dashboardHeading).toBeVisible();
    console.log(`[DOM TEST 3] Dashboard Heading: "${await dashboardHeading.textContent()}"`);

    // Check Metrics Cards & SVG Charts
    const svgCount = await page.locator('svg').count();
    console.log(`[DOM TEST 4] Rendered SVG Elements (Recharts/Icons): ${svgCount}`);
    expect(svgCount).toBeGreaterThan(0);

    // 3. Test Navigation Tabs: Kullanıcı Bilgileri
    const profileTab = page.locator('nav button').filter({ hasText: 'Kullanıcı Bilgileri' });
    await profileTab.click();
    await page.waitForTimeout(300);
    const profileHeading = page.getByRole('heading', { level: 2 }).first();
    await expect(profileHeading).toBeVisible();
    console.log('[DOM TEST 5] Navigated to "Kullanıcı Bilgileri" tab successfully.');

    // Check inputs on Profile screen
    const inputs = page.locator('input');
    const inputCount = await inputs.count();
    console.log(`[DOM TEST 6] Profile Form Inputs count: ${inputCount}`);

    // 4. Test Navigation Tabs: Beslenme
    const nutritionTab = page.locator('nav button').filter({ hasText: 'Beslenme' });
    await nutritionTab.click();
    await page.waitForTimeout(300);
    console.log('[DOM TEST 7] Navigated to "Beslenme" tab successfully.');

    // 5. Test Navigation Tabs: Supplement
    const supplementTab = page.locator('nav button').filter({ hasText: 'Supplement' });
    await supplementTab.click();
    await page.waitForTimeout(300);
    console.log('[DOM TEST 8] Navigated to "Supplement" tab successfully.');

    // 6. Test Navigation Tabs: Aktivite
    const activityTab = page.locator('nav button').filter({ hasText: 'Aktivite' });
    await activityTab.click();
    await page.waitForTimeout(300);
    console.log('[DOM TEST 9] Navigated to "Aktivite" tab successfully.');

    // 7. Return to Dashboard
    const dashboardTab = page.locator('nav button').filter({ hasText: 'Dashboard' });
    await dashboardTab.click();
    await page.waitForTimeout(300);
    console.log('[DOM TEST 10] Returned to "Dashboard" tab successfully.');

    // 8. Console Errors Assertion
    expect(consoleErrors).toEqual([]);
    console.log('[PASS SUCCESS] Complete DOM Test Suite passed with 0 console errors!');
  });
});
