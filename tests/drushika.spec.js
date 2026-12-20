import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'mobile-320x568', width: 320, height: 568 },
  { name: 'mobile-360x800', width: 360, height: 800 },
  { name: 'mobile-375x812', width: 375, height: 812 },
  { name: 'mobile-390x844', width: 390, height: 844 },
  { name: 'mobile-414x896', width: 414, height: 896 },
  { name: 'mobile-430x932', width: 430, height: 932 },
  { name: 'tablet-600x960', width: 600, height: 960 },
  { name: 'tablet-768x1024', width: 768, height: 1024 },
  { name: 'tablet-820x1180', width: 820, height: 1180 },
  { name: 'tablet-1024x768', width: 1024, height: 768 },
  { name: 'desktop-1280x720', width: 1280, height: 720 },
  { name: 'desktop-1366x768', width: 1366, height: 768 },
  { name: 'desktop-1440x900', width: 1440, height: 900 },
  { name: 'desktop-1600x900', width: 1600, height: 900 },
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
  { name: 'desktop-2560x1440', width: 2560, height: 1440 },
  { name: 'desktop-mode-android-980x1700', width: 980, height: 1700, hasTouch: true },
  { name: 'desktop-mode-ios-1024x1366', width: 1024, height: 1366, hasTouch: true },
];

test.describe('Drushika Real Estate — Claude Design + Colour System QA', () => {
  test('verifies loader, hero, statement, about, pinned projects, trust, 4 amenities, blog, YouTube embeds, and 404', async ({
    page,
  }) => {
    test.setTimeout(120000);
    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const txt = msg.text();
        if (!txt.includes('status of 404')) consoleErrors.push(txt);
      }
    });
    page.on('response', (res) => {
      if (res.status() === 404 && res.url().startsWith('http://localhost')) {
        consoleErrors.push(`404:${res.url()}`);
      }
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    // 1. Loader -> Hero ready
    await page.waitForFunction(() => document.body.classList.contains('ready'), null, {
      timeout: 15000,
    });
    await page.waitForFunction(
      () => {
        const el = document.querySelector('.hero-frame .hv.on');
        return Boolean(el && el.readyState >= 2 && !el.paused && el.videoWidth >= 1920);
      },
      null,
      { timeout: 20000 }
    );
    await page.screenshot({ path: 'test-results/screenshots/claude-hero-1440.png' });

    // 2. About section (.ab-media video + story1 still)
    await page.locator('.ab-media').scrollIntoViewIfNeeded();
    await page.waitForFunction(
      () => {
        const el = document.querySelector('.ab-media video');
        return Boolean(el && el.readyState >= 2 && !el.paused && el.videoWidth >= 1920);
      },
      null,
      { timeout: 20000 }
    );
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'test-results/screenshots/claude-about-1440.png' });

    // 3. Pinned horizontal Projects track (all 5 projects)
    await expect(page.locator('#projects .x-card')).toHaveCount(5);
    const projectsTop = await page.evaluate(() => {
      const el = document.getElementById('projects');
      return el ? el.getBoundingClientRect().top + window.scrollY : 0;
    });
    await page.evaluate((y) => window.scrollTo(0, y + 80), projectsTop);
    await page.waitForFunction(
      () => {
        const el = document.querySelector('#projects .x-card.act video');
        return Boolean(el && el.readyState >= 2 && !el.paused && el.videoWidth >= 1920);
      },
      null,
      { timeout: 20000 }
    );
    await page.screenshot({ path: 'test-results/screenshots/claude-projects-1440.png' });

    // Scroll horizontal track to card #4 (Drushika Vrindavan, index 3) and verify playback
    const projectsHeight = await page.evaluate(
      () => document.getElementById('projects')?.offsetHeight || 6300
    );
    await page.evaluate(
      ({ y, h }) => window.scrollTo(0, y + ((h - window.innerHeight) * 3) / 4),
      { y: projectsTop, h: projectsHeight }
    );
    await page.waitForFunction(
      () => {
        const el = document.querySelector('#projects .x-card[data-i="3"] video');
        return Boolean(
          document.querySelector('#projects .x-card[data-i="3"]')?.classList.contains('act') &&
            el &&
            el.readyState >= 2 &&
            !el.paused &&
            el.videoWidth >= 1920
        );
      },
      null,
      { timeout: 25000 }
    );

    // 4. Deep Teal Trust & Transparency tabbed scene
    const trustTop = await page.evaluate(() => {
      const el = document.getElementById('trust');
      return el ? el.getBoundingClientRect().top + window.scrollY : 0;
    });
    await page.evaluate((y) => window.scrollTo(0, y + 120), trustTop);
    await expect(page.locator('#trust .x-tabs span.on')).toHaveCount(1);
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'test-results/screenshots/claude-trust-1440.png' });

    // 5. Amenities 4-panel expanding accordion
    await expect(page.locator('#amenities .x-it')).toHaveCount(4);
    const amTop = await page.evaluate(() => {
      const el = document.getElementById('amenities');
      return el ? el.getBoundingClientRect().top + window.scrollY : 0;
    });
    await page.evaluate((y) => window.scrollTo(0, y + 120), amTop);
    await page.waitForTimeout(700);
    await page.screenshot({ path: 'test-results/screenshots/claude-amenities-1440.png' });

    // 6. Footer, Contact form validation/submission, & Studio Namba wordmark reveal
    await page.locator('#visit').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.locator('#form button[type="submit"]').click();
    await expect(page.locator('#ok')).toContainText('Please enter your name and contact number.');
    await page.fill('#form input[name="name"]', 'Test Visitor');
    await page.fill('#form input[name="phone"]', '9111928668');
    await page.locator('#form button[type="submit"]').click();
    await expect(page.locator('#ok')).toContainText('send by email');
    await page.screenshot({ path: 'test-results/screenshots/claude-footer-1440.png' });

    // 7. Client-side Navbar Link navigation to /blog -> /blog/[slug] + dynamic navbar scroll test
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.locator('#nav a[href="/blog"]').first().click();
    await page.waitForURL('**/blog');
    await expect(page.locator('.blog-card')).toHaveCount(58);
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(300);
    await expect(page.locator('#nav')).toHaveClass(/\bhide\b/);
    await page.evaluate(() => window.scrollTo(0, 100));
    await page.waitForTimeout(300);
    await expect(page.locator('#nav')).not.toHaveClass(/\bhide\b/);
    await page.screenshot({ path: 'test-results/screenshots/claude-blog-1440.png' });

    await page.locator('.blog-card h2 a').first().click();
    await page.waitForURL('**/blog/**');
    await expect(page.locator('.article-content')).toBeVisible();
    await page.screenshot({ path: 'test-results/screenshots/claude-article-1440.png' });

    // 8. Projects listing & all 5 YouTube project detail embeds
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
        await page.evaluate(() => window.scrollTo(0, 400));
        await page.waitForTimeout(300);
        await expect(page.locator('#nav')).toHaveClass(/\bhide\b/);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(300);
        await expect(page.locator('#nav')).not.toHaveClass(/\bhide\b/);
        await page.screenshot({ path: 'test-results/screenshots/claude-project-detail-1440.png' });
      }
    }

    await page.goto('/blog?category=Plot%20Buying%20Guide', { waitUntil: 'domcontentloaded' });
    expect(await page.locator('.blog-card').count()).toBeGreaterThan(0);

    await page.goto('/sitemap.xml', { waitUntil: 'domcontentloaded' });
    expect(await page.content()).toContain('drushikarealestate.com');
    await page.goto('/robots.txt', { waitUntil: 'domcontentloaded' });
    expect(await page.content()).toContain('sitemap.xml');

    await page.goto('/coming-soon', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.coming-card')).toHaveCount(3);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);

    await page.goto('/non-existent-test-route-404', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1')).toContainText('404 — Page Not Found');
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
      expect(metrics.waRight).toBeLessThanOrEqual(metrics.innerWidth + 1);
      expect(metrics.waBottom).toBeLessThanOrEqual(metrics.innerHeight + 1);

      if (vp.hasTouch && vp.width >= 900) {
        await page.locator('#ddb').click();
        await expect(page.locator('.dd')).toHaveClass(/\bopen\b/);
        await page.locator('#ddb').click();
      }

      if (
        [
          'mobile-390x844',
          'tablet-768x1024',
          'desktop-1366x768',
          'desktop-2560x1440',
          'desktop-mode-android-980x1700',
        ].includes(vp.name)
      ) {
        await page.screenshot({ path: `test-results/screenshots/resp-${vp.name}.png` });
      }
    });
  }
});
