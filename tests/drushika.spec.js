import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'mobile-320x568', width: 320, height: 568 },
  { name: 'mobile-360x800', width: 360, height: 800 },
  { name: 'mobile-375x812', width: 375, height: 812 },
  { name: 'mobile-390x844', width: 390, height: 844 },
  { name: 'mobile-414x896', width: 414, height: 896 },
  { name: 'mobile-430x932', width: 430, height: 932 },
  { name: 'tablet-768x1024', width: 768, height: 1024 },
  { name: 'tablet-820x1180', width: 820, height: 1180 },
  { name: 'tablet-1024x768', width: 1024, height: 768 },
  { name: 'desktop-1280x720', width: 1280, height: 720 },
  { name: 'desktop-1366x768', width: 1366, height: 768 },
  { name: 'desktop-1440x900', width: 1440, height: 900 },
  { name: 'desktop-1600x900', width: 1600, height: 900 },
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
];

test.describe('Drushika Real Estate — Final Full-Site QA', () => {
  test('verifies 5 project videos (incl. Vrindavan), 4 amenities, internal blog/projects, 404, and animations', async ({
    page,
  }) => {
    test.setTimeout(90000);
    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('response', (res) => {
      if (res.status() === 404) consoleErrors.push(`404:${res.url()}`);
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    // 1. Loader -> Hero
    await expect(page.locator('.loader')).toBeVisible();
    await page.waitForFunction(() => document.body.classList.contains('ready'), null, {
      timeout: 12000,
    });
    await expect(page.locator('#nav')).not.toHaveClass(/hide/);
    await expect(page.locator('.hero h1')).toHaveClass(/in/);

    // 2. Hero 4K video plays
    await page.waitForFunction(
      () => {
        const el = document.querySelector('video[data-hero]');
        return Boolean(el && el.readyState >= 2 && !el.paused && el.videoWidth === 3840);
      },
      null,
      { timeout: 15000 }
    );

    // 2b. About section's two media containers (.af1, .af2) must be visible and playing
    await page.locator('.ab-media').scrollIntoViewIfNeeded();
    await expect(page.locator('.af1 .ph')).toHaveClass(/\bin\b/, { timeout: 10000 });
    await expect(page.locator('.af2 .ph')).toHaveClass(/\bin\b/, { timeout: 10000 });
    const afBoxes = await page.evaluate(() => {
      const r1 = document.querySelector('.af1 .ph')?.getBoundingClientRect();
      const r2 = document.querySelector('.af2 .ph')?.getBoundingClientRect();
      return { w1: r1?.width || 0, h1: r1?.height || 0, w2: r2?.width || 0, h2: r2?.height || 0 };
    });
    expect(afBoxes.w1).toBeGreaterThan(300);
    expect(afBoxes.h1).toBeGreaterThan(150);
    expect(afBoxes.w2).toBeGreaterThan(200);
    expect(afBoxes.h2).toBeGreaterThan(100);
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'test-results/screenshots/final-about-media-1440.png' });

    // 3. Scroll-triggered project mounting & playback (videos not mounted until approaching viewport)
    expect(await page.locator('.pj1 video').count()).toBe(0);
    for (const prefix of ['.pj1', '.pj2', '.pj3', '.pj5', '.pj6']) {
      await page.locator(`${prefix} .pj-m`).scrollIntoViewIfNeeded();
      await expect(page.locator(`${prefix} .pj-m`)).toHaveClass(/\bin\b/, { timeout: 10000 });
      await page.waitForFunction(
        (sel) => {
          const el = document.querySelector(sel);
          return Boolean(
            el && el.readyState >= 2 && !el.paused && el.videoWidth >= 1920 && !el.error
          );
        },
        `${prefix} video`,
        { timeout: 20000 }
      );
    }

    // 4. 3 Coming Soon entries in Projects section
    await expect(page.locator('#projects .soon-item')).toHaveCount(3);
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({ path: 'test-results/screenshots/final-projects-1440.png' });

    // 5. 4 Amenities categories with scroll-mounted loaded images
    await expect(page.locator('#amenities .am-row')).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      const row = page.locator('#amenities .am-row').nth(i);
      await row.scrollIntoViewIfNeeded();
      const img = row.locator('img');
      await expect(img).toBeVisible({ timeout: 10000 });
      await expect(img).toHaveJSProperty('complete', true, { timeout: 10000 });
      expect(await img.evaluate((el) => el.naturalWidth)).toBeGreaterThan(0);
    }
    await page.locator('#amenities .a2').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({ path: 'test-results/screenshots/final-play-area-1440.png' });
    await page.locator('#amenities .a4').scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await page.screenshot({ path: 'test-results/screenshots/final-amenities-1440.png' });

    // 6. Blog links are internal (/blog, /blog/...)
    const blogHrefs = await page.evaluate(() =>
      [...document.querySelectorAll('#blog a[href]')].map((a) => a.getAttribute('href'))
    );
    expect(blogHrefs.length).toBeGreaterThan(0);
    for (const href of blogHrefs) {
      expect(href).toMatch(/^\/blog/);
    }

    // 7. Replayable scroll animations
    const aboutSplit = page.locator('#about [data-split]').first();
    await aboutSplit.scrollIntoViewIfNeeded();
    await expect(aboutSplit).toHaveClass(/in/);
    await page.locator('#visit').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await expect(aboutSplit).not.toHaveClass(/in/);
    await aboutSplit.scrollIntoViewIfNeeded();
    await expect(aboutSplit).toHaveClass(/in/);

    // 8. Client-side Navbar Link navigation (must not throw React removeChild error)
    await page.locator('#nav a[href="/blog"]').first().click();
    await page.waitForURL('**/blog');
    await expect(page.locator('.blog-card')).toHaveCount(58);
    await page.screenshot({ path: 'test-results/screenshots/final-blog-1440.png' });

    await page.locator('.blog-card h2 a').first().click();
    await page.waitForURL('**/blog/**');
    await expect(page.locator('.article-content')).toBeVisible();
    await page.screenshot({ path: 'test-results/screenshots/final-article-1440.png' });

    await page.goto('/projects', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.proj-list-card')).toHaveCount(5);
    await expect(page.locator('.coming-card')).toHaveCount(3);
    await expect(page.locator('.yt-facade')).toHaveCount(5);

    const expectedYt = [
      ['/projects/drushika-imperial', 'xt2LLy6ZmZY'],
      ['/projects/dahira-residency', 'Rs5FLzZPItg'],
      ['/projects/drushika-premium', 'NOaiHnvSHIY'],
      ['/projects/drushika-vrindavan', 'wiHKKx0L2ns'],
      ['/projects/drushika-ayodhyapuram', 'zd4l6MJJtYo'],
    ];
    for (const [route, ytId] of expectedYt) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      const iframe = page.locator('.project-video-stage iframe');
      await expect(iframe).toBeVisible();
      await expect(iframe).toHaveAttribute('src', new RegExp(ytId));
      if (route === '/projects/drushika-vrindavan') {
        await page.waitForTimeout(500);
        await page.screenshot({ path: 'test-results/screenshots/final-project-detail-1440.png' });
      }
    }

    await page.goto('/coming-soon', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.coming-card')).toHaveCount(3);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);

    await page.goto('/non-existent-test-route-404', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1')).toContainText('404 — Page Not Found');
    await page.screenshot({ path: 'test-results/screenshots/final-404-1440.png' });
  });
});

test.describe('Drushika Real Estate — All-Device Responsive Matrix', () => {
  for (const vp of VIEWPORTS) {
    test(`no horizontal overflow and clean layout at ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.body.classList.contains('ready'), null, {
        timeout: 15000,
      });

      const metrics = await page.evaluate(() => {
        const doc = document.documentElement;
        const wa = document.querySelector('.wa')?.getBoundingClientRect();
        return {
          scrollWidth: doc.scrollWidth,
          innerWidth: window.innerWidth,
          waRight: wa ? wa.right : 0,
          waBottom: wa ? wa.bottom : 0,
          innerHeight: window.innerHeight,
        };
      });

      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);
      expect(metrics.waRight).toBeLessThanOrEqual(metrics.innerWidth);
      expect(metrics.waBottom).toBeLessThanOrEqual(metrics.innerHeight);

      if (vp.width <= 900) {
        const burger = page.locator('#burger');
        await expect(burger).toBeVisible();
        await burger.click();
        await expect(page.locator('#nav')).toHaveClass(/open/);
        await burger.click();
        await expect(page.locator('#nav')).not.toHaveClass(/open/);
      }
    });
  }
});
