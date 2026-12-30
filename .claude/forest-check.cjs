// Run with Playwright and Chrome installed. The temporary browser profile keeps saves isolated.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

async function checkForest() {
    const browser = await chromium.launch({ channel: 'chrome', headless: true });
    try {
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.goto(pathToFileURL(path.join(__dirname, '../index.html')).href);
        await page.evaluate(() => Promise.all([atlas.decode(), branch.decode()]));
        await page.getByRole('button', { name: 'Controls' }).click();
        await page.locator('#controls p').first().click();
        if (await page.evaluate(() => gameState !== 'START')) errors.push('Clicking instructions starts gameplay');
        await page.keyboard.press('Escape');
        await page.evaluate(() => openBeanEditor());
        for (const width of [1440, 960, 768, 390]) {
            await page.setViewportSize({ width, height: 850 });
            const overlap = await page.evaluate(() => {
                const bar = document.getElementById('beanEditorBar').getBoundingClientRect();
                const canvas = gameCanvas.getBoundingClientRect();
                return bar.bottom > canvas.top + (BEAN_EDITOR_GRID_TOP - 42) * canvas.height / HEIGHT;
            });
            if (overlap) errors.push('Palette covers designer heading at width ' + width);
        }
        const descriptionGap = await page.evaluate(() => {
            const textPositions = new Map();
            const fillText = ctx.fillText;
            ctx.fillText = (text, x, y) => textPositions.set(text, y);
            try {
                drawShopOverlay();
                return textPositions.get(SHOP_ITEMS[shopIndex].desc) - textPositions.get(SHOP_ITEMS.at(-1).name);
            } finally {
                ctx.fillText = fillText;
            }
        });
        if (!(descriptionGap > 30)) errors.push('Shop description overlaps last item');
        assert.deepEqual(errors, []);
    } finally {
        await browser.close();
    }
}
checkForest();
