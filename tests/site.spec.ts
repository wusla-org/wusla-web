import { test, expect, type Page } from '@playwright/test';

const work = [
  ['/work/bewingo-india', 'BeWingo India'],
  ['/work/muzari', 'Muzari Exports'],
  ['/work/wafy-sports', 'WAFY Sports'],
  ['/work/pg-campus', 'PG Campus Kalikav'],
] as const;

const services = ['web-applications', 'mobile-apps', 'business-websites', 'desktop-software', 'product-design'].map(slug => `/services/${slug}`);

const main = ['/', '/products/hams', '/work', '/services', '/studio', '/open-source', '/start'];
const pages = [...main, ...work.map(([path]) => path), ...services];

test('every route renders one visible heading, no broken images and no script errors', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const path of pages) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.locator('h1'), path).toHaveCount(1);
    await expect(page.locator('h1'), path).toBeVisible();
    for (const image of await page.locator('img').all()) {
      // Panels that are closed (the home starting-point tabs) keep their
      // images hidden; those only need to exist on the server.
      if (!(await image.evaluate(el => el.checkVisibility()))) {
        const src = (await image.getAttribute('src'))!;
        expect((await request.get(src)).status(), `${path} ${src}`).toBe(200);
        continue;
      }
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), path).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test('each case study renders its own page', async ({ page }) => {
  for (const [path, name] of work) {
    await page.goto(path);
    await expect(page).toHaveTitle(new RegExp(`^${name}: .* · WUSLA$`));
    await expect(page.locator('h1')).toHaveText(name);
  }
});

test('unknown case studies and services are real 404s', async ({ request }) => {
  for (const path of ['/work/not-a-project', '/services/not-a-service']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test('old addresses redirect permanently to their new pages', async ({ request }) => {
  const moves: [string, string][] = [
    ['/portfolio', '/work'],
    ['/portfolio/muzari', '/work/muzari'],
    ['/capabilities', '/services'],
    ['/company', '/studio'],
    ['/applications', '/products/hams'],
    ['/projects', '/open-source'],
  ];
  for (const [from, to] of moves) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(301);
    expect(new URL(response.headers().location!, 'http://x').pathname, from).toBe(to);
  }
});

for (const width of [360, 390, 768, 1366, 1920]) {
  test(`layouts fit the viewport at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [...main, work[0][0], services[0]!]) {
      await page.goto(path);
      const size = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
      expect(size.scroll, path).toBeLessThanOrEqual(size.width + 1);
    }
  });
}

test('mobile navigation closes with Escape and navigates to Services', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const menu = page.getByRole('button', { name: 'Menu' });
  const panel = page.getByRole('navigation', { name: 'Mobile navigation' });
  await menu.click();
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(menu).toBeFocused();
  await menu.click();
  await panel.getByRole('link', { name: 'Services' }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(panel).toHaveCount(0);
});

test('the header takes the colour of the chapter under it', async ({ page }) => {
  const ground = (p: Page) => p.locator('header.hd').evaluate(el => getComputedStyle(el).backgroundColor);
  await page.goto('/products/hams');
  await page.waitForLoadState('networkidle');
  const dark = await ground(page);
  await page.goto('/start');
  await page.waitForLoadState('networkidle');
  expect(await ground(page)).not.toBe(dark);
});

test('home is complete without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'You talk. Hams types.' })).toBeVisible();
  await expect(page.locator('main').getByRole('link', { name: 'Download for Mac' }).first()).toHaveAttribute('href', 'https://hams.wusla.co/download');
  // Prerendered HTML carries the launch state of the build: either wording is right.
  await expect(page.getByText(/^(Launching 16 December|Out now) on Mac and Android$/).first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'Start a project' }).first()).toBeAttached();
  // The work list is server-rendered, not fetched after load.
  for (const [path] of work) await expect(page.locator(`main a[href="${path}"]`).first()).toBeAttached();
  await context.close();
});

test('before launch the home page counts down to 16 December', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-14T12:00:00+05:30'));
  await page.goto('/');
  const timer = page.getByRole('timer');
  await expect(timer).toBeVisible();
  await expect(timer).toHaveAttribute('aria-label', '1 days, 12 hours and 0 minutes until Hams launches');
  await expect(page.locator('main').getByRole('link', { name: 'Get it on Android' })).toHaveCount(0);
});

test('from midnight on 16 December in Kerala the site says Hams is out', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-16T00:00:01+05:30'));
  await page.goto('/');
  await expect(page.getByText('Out now on Mac and Android').first()).toBeVisible();
  await expect(page.getByRole('timer')).toHaveCount(0);
  await expect(page.locator('main').getByRole('link', { name: 'Get it on Android' }).first()).toBeVisible();
  await page.goto('/work');
  await expect(page.locator('.lb')).toContainText('Hams is out');
  await page.goto('/products/hams');
  await expect(page.getByText('When did Hams launch?')).toBeVisible();
  await expect(page.getByText('When does Hams launch?')).toHaveCount(0);
});

test('the launch timeline marks today and flips to "Out now" at launch', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-14T12:00:00+05:30'));
  await page.goto('/');
  const road = page.locator('#road');
  await expect(road.getByRole('heading', { level: 2 })).toHaveText('The road to 16 December.');
  await expect(road.locator('li')).toHaveCount(5);
  await expect(road.locator('[aria-current="step"]')).toContainText('Today');
  await expect(road.locator('.road-left')).toHaveText('1 day and 12 hours to go');
  await expect(road.getByRole('link', { name: 'Release notes' })).toHaveCount(2);

  await page.clock.setFixedTime(new Date('2026-12-16T00:00:01+05:30'));
  await page.goto('/products/hams');
  await expect(road.getByRole('heading', { level: 2 })).toHaveText('How Hams got here.');
  await expect(road.locator('li')).toHaveCount(4);
  await expect(road.locator('[aria-current="step"]')).toContainText('Out now');
  await expect(road.locator('.road-left')).toHaveCount(0);
});

test('the Hams FAQ keeps every launch-independent question', async ({ page }) => {
  await page.goto('/products/hams');
  for (const q of ['What is Hams?', 'What does Hams cost?', 'Which Macs does Hams run on?', 'Does Hams work offline?', 'Is there an Android app?', 'Is Hams available for Windows?']) {
    await expect(page.getByText(q, { exact: true }), q).toBeVisible();
  }
});

test('the launch line leads every page except the two that already lead with Hams', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-14T12:00:00+05:30'));
  for (const path of ['/work', '/services', '/studio', '/start', services[0]!]) {
    await page.goto(path);
    await expect(page.locator('.lb'), path).toContainText('Hams launches 16 December');
    await expect(page.locator('.lb'), path).toHaveAttribute('href', '/products/hams');
  }
  for (const path of ['/', '/products/hams']) {
    await page.goto(path);
    await expect(page.locator('.lb'), path).toHaveCount(0);
  }
});

test('the header sends people to Hams', async ({ page }) => {
  await page.goto('/work');
  await page.locator('header.hd > .btn').click();
  await expect(page).toHaveURL(/\/products\/hams#get$/);
  await expect(page.locator('#get')).toBeInViewport();
});

test('scroll reveals leave nothing hidden when motion is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/', '/products/hams', '/studio']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    const faded = await page.locator('.rv, .zm, .ph .g > *').evaluateAll(
      els => els.filter(el => parseFloat(getComputedStyle(el).opacity) < 0.99).length,
    );
    expect(faded, path).toBe(0);
  }
});

test('the Hams demo offers a manual step under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/products/hams');
  await page.waitForLoadState('networkidle');
  const demo = page.getByRole('group', { name: 'Hams demo' }).first();
  const before = await demo.innerText();
  await page.getByRole('button', { name: 'Next example' }).first().click();
  await expect.poll(() => demo.innerText()).not.toBe(before);
});

test('every page carries its search and share metadata', async ({ page }) => {
  for (const path of pages) {
    await page.goto(path);
    const head = await page.evaluate(() => ({
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
      description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
      image: document.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? '',
      card: document.querySelector('meta[name="twitter:card"]')?.getAttribute('content'),
      types: [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
        const data = JSON.parse(s.textContent || '{}');
        return (data['@graph'] ?? [data]).map((n: { '@type': string | string[] }) => n['@type']).flat();
      }),
    }));
    expect(head.canonical, path).toBe(`https://wusla.co${path}`);
    expect(head.description.length, path).toBeGreaterThan(50);
    expect(head.image, path).toMatch(/^https:\/\/wusla\.co\/og\/.+\.png$/);
    expect(head.card, path).toBe('summary_large_image');
    expect(head.types, path).toContain('Organization');
    if (path === '/products/hams') expect(head.types).toContain('SoftwareApplication');
    if (path.startsWith('/services/')) expect(head.types, path).toContain('Service');
    if (path.split('/').length > 2) expect(head.types, path).toContain('BreadcrumbList');
  }
});

test('share images exist for every page that names one', async ({ page, request }) => {
  const images = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    images.add(new URL((await page.locator('meta[property="og:image"]').getAttribute('content'))!).pathname);
  }
  for (const image of images) {
    const response = await request.get(image);
    expect(response.status(), image).toBe(200);
    expect(response.headers()['content-type'], image).toContain('image/png');
  }
});

test('crawler files list the site and welcome AI crawlers', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Sitemap: https://wusla.co/sitemap.xml');
  for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot']) expect(robots).toContain(bot);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of pages.filter(p => p !== '/start')) {
    expect(sitemap, path).toContain(`<loc>https://wusla.co${path === '/' ? '/' : path}</loc>`);
  }
  expect(sitemap).not.toContain('https://wusla.co/start<');

  const llms = await request.get('/llms.txt');
  expect(llms.status()).toBe(200);
  const summary = await llms.text();
  expect(summary).toMatch(/^# WUSLA/);
  expect(summary).toContain('Hams');
  expect(summary).toMatch(/- Launch(ed)?: Mac and Android, 16 December 2026/);
  for (const [, name] of work) expect(summary).toContain(name);

  const full = await (await request.get('/llms-full.txt')).text();
  expect(full.length).toBeGreaterThan(summary.length);
  expect(full).toContain('### Does Hams work offline?');
});

test('the home contact band carries the email into the brief', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const band = page.locator('#contact');
  await band.getByRole('textbox').fill('test@example.com');
  await band.getByRole('button', { name: 'Start' }).click();
  await expect(page).toHaveURL(/\/start\?email=test%40example\.com/);
});

test('the brief opens prefilled from the address', async ({ page }) => {
  await page.goto('/start?email=test%40example.com&stage=designs&service=mobile-apps');
  await page.waitForLoadState('networkidle');
  await expect(page.getByText('Mobile apps', { exact: false }).first()).toBeVisible();
  await page.getByRole('textbox', { name: 'Describe the product, problem or opportunity' }).fill('We need a useful application for coordinating our workshop bookings.');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByText('A new software product', { exact: true }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('radio', { name: /Designs or a prototype/ })).toBeChecked();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('textbox', { name: 'Work email' })).toHaveValue('test@example.com');
});

test('an unknown or inherited ?stage leaves the starting point unset', async ({ page }) => {
  await page.goto('/start?stage=constructor');
  await page.waitForLoadState('networkidle');
  await page.getByRole('textbox', { name: 'Describe the product, problem or opportunity' }).fill('We need a useful application for coordinating our workshop bookings.');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByText('A new software product', { exact: true }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('input[name="stage"]:checked')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Continue' })).toBeDisabled();
});

test('arrow keys in the starting-point control move from the focused button', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const group = page.getByRole('group', { name: 'What do you have today?' });
  const buttons = group.getByRole('button');
  await buttons.nth(1).focus();
  await page.keyboard.press('ArrowRight');
  await expect(buttons.nth(2)).toBeFocused();
  await expect(buttons.nth(2)).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('ArrowLeft');
  await expect(buttons.nth(1)).toBeFocused();
});

async function fillBrief(page: Page) {
  await page.goto('/start');
  await page.waitForLoadState('networkidle');
  const next = page.getByRole('button', { name: 'Continue' });
  await expect(next).toBeDisabled();
  await page.getByRole('textbox', { name: 'Describe the product, problem or opportunity' }).fill('We need a useful application for coordinating our workshop bookings.');
  await next.click();
  await page.getByText('A new software product', { exact: true }).click();
  await next.click();
  await page.getByText('An idea or early research', { exact: true }).click();
  await next.click();
  await next.click();
  await page.getByRole('textbox', { name: 'Your name' }).fill('WUSLA Test');
  await page.getByRole('textbox', { name: 'Work email' }).fill('invalid');
  const review = page.locator('.sp-foot').getByRole('button', { name: 'Review your note' });
  await expect(review).toBeDisabled();
  await page.getByRole('textbox', { name: 'Work email' }).fill('test@example.com');
  await review.click();
  await expect(page.getByRole('heading', { name: 'Make sure it sounds like you.' })).toBeVisible();
}

test('the brief keeps answers through review and sends the expected payload', async ({ page }) => {
  let sent: Record<string, string> | undefined;
  await page.route('**/api/contact', (route) => {
    sent = route.request().postDataJSON();
    return route.fulfill({ json: { success: true } });
  });
  await fillBrief(page);
  await page.locator('.sp-review').getByRole('button', { name: 'Edit' }).last().click();
  await expect(page.getByRole('textbox', { name: 'Work email' })).toHaveValue('test@example.com');
  await page.locator('.sp-foot').getByRole('button', { name: 'Review your note' }).click();
  await page.getByRole('button', { name: 'Send to WUSLA' }).click();
  await expect(page.getByRole('heading', { name: 'Your note is with WUSLA.' })).toBeVisible();
  expect(sent?.name).toBe('WUSLA Test');
  expect(sent?.email).toBe('test@example.com');
  expect(sent?.message).toContain('workshop bookings');
  expect(sent?.message).toContain('An idea or early research');
});

test('a failed send keeps the brief and can be retried', async ({ page }) => {
  let attempts = 0;
  await page.route('**/api/contact', (route) => {
    attempts += 1;
    return route.fulfill(attempts === 1 ? { status: 503, json: { message: 'Unavailable' } } : { json: { success: true } });
  });
  await fillBrief(page);
  await page.getByRole('button', { name: 'Send to WUSLA' }).click();
  await expect(page.getByRole('alert')).toContainText("couldn't be sent");
  await expect(page.locator('.sp-review')).toContainText('workshop bookings');
  await page.getByRole('button', { name: 'Send to WUSLA' }).click();
  await expect(page.getByRole('heading', { name: 'Your note is with WUSLA.' })).toBeVisible();
  expect(attempts).toBe(2);
});

test('the contact endpoint rejects malformed input before delivery', async ({ request }) => {
  for (const data of [null, [], { name: {}, email: 'test@example.com', message: 'A sufficiently long test message.' }, { name: 'Test', email: 'invalid', message: 'A sufficiently long test message.' }]) {
    const response = await request.post('/api/contact', { data });
    expect(response.status()).toBe(400);
    expect(response.headers()['cache-control']).toContain('no-store');
  }
});
