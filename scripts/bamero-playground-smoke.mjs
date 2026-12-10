import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE_PATH ?? 'playwright');

const baseURL = process.env.PLAYGROUND_URL ?? 'http://127.0.0.1:9400';
const outputDir = process.env.PLAYWRIGHT_OUTPUT_DIR ?? 'artifacts/bamero-playground';
const routes = [
	{ name: 'shop', path: '/shop/' },
	{ name: 'product', path: '/product/bamero-playground-product-1/' },
	{ name: 'cart', path: '/cart/' },
	{ name: 'checkout', path: '/checkout/' },
	{ name: 'my-account', path: '/my-account/' },
];

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const failures = [];

try {
	for (const viewport of [
		{ name: 'desktop', width: 1440, height: 1000 },
		{ name: 'tablet', width: 768, height: 1024 },
		{ name: 'mobile', width: 390, height: 844 },
	]) {
		const page = await browser.newPage({ viewport });
		page.on('pageerror', (error) => failures.push(`${viewport.name}: ${error.message}`));

		for (const route of routes) {
			const response = await page.goto(new URL(route.path, baseURL).toString(), {
				waitUntil: 'domcontentloaded',
				timeout: 60_000,
			});

			assert.ok(response, `${route.name} returned a response at ${viewport.name}`);
			assert.equal(response.status(), 200, `${route.name} HTTP status at ${viewport.name}`);

			const documentState = await page.evaluate(() => ({
				lang: document.documentElement.lang,
				dir: document.documentElement.dir,
				width: document.documentElement.clientWidth,
				scrollWidth: document.documentElement.scrollWidth,
			}));

			console.log(`DIAGNOSTIC ${viewport.name} ${route.name}: ${JSON.stringify({ ...documentState, htmlStart: (await page.locator('html').evaluate((element) => element.outerHTML.slice(0, 500))) })}`);

			assert.match(documentState.lang.toLowerCase(), /^fa(?:-|_)/, 'Document language is Persian');
			assert.equal(documentState.dir, 'rtl', 'Document direction is RTL');
			assert.ok(
				documentState.scrollWidth <= documentState.width + 2,
				`No horizontal overflow on ${route.name} at ${viewport.name}: ${JSON.stringify(documentState)}`,
			);

			if (route.name === 'shop') {
				const bodyText = await page.locator('body').innerText();
				assert.ok(bodyText.includes('چسب همه‌کاره آزمایشی'), 'Shop displays the seeded Persian test product');
			}

			await page.screenshot({
				path: join(outputDir, `${viewport.name}-${route.name}.png`),
				fullPage: true,
			});
			console.log(`PASS ${viewport.name} ${route.name}`);
		}

		await page.close();
	}

	assert.deepEqual(failures, [], 'No uncaught browser page errors');
} finally {
	await browser.close();
}

console.log(`Bamero Playground browser smoke passed. Evidence: ${outputDir}`);
