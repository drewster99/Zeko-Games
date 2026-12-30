// Run in an isolated Playwright browser to exercise reloads without changing real saves.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const game = pathToFileURL(path.resolve(__dirname, '../index.html')).href;

async function review() {
    const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
    const failures = [];
    try {
        const page = await browser.newPage();
        page.on('pageerror', error => failures.push(error.message));
        await page.goto(game);
        await page.getByText('Design your bean', { exact: true }).click();
        const canvas = await page.locator('#gameCanvas').boundingBox();
        const colors = ['#ff4fa3', '#1e90ff'];
        for (const color of colors) {
            await page.locator('[data-color="' + color + '"]').click();
            await page.mouse.click(canvas.x + canvas.width * 307 / 1200, canvas.y + canvas.height * 157 / 800);
            await page.locator('#beanPlayerButton').click();
        }
        await page.reload();
        assert.deepEqual(await page.evaluate(() => beanDesigns.map(d => d.wearing && d.pixels[0])), colors);
        await page.getByText('Start game', { exact: true }).click();
        await page.keyboard.press('2');
        for (const number of [1, 5, 10, 100]) {
            await page.evaluate(n => {
                currentLevel = n;
                score = 125;
                coins = 8;
                saveGame();
            }, number);
            await page.reload();
            await page.locator('#continueButton').click();
            assert.deepEqual(await page.evaluate(() => [currentLevel, score, coins, players.length]), [number, 125, 8, 2]);
            const mini = await page.locator('#miniGameWarning').isVisible();
            const battle = await page.locator('#bossWarning').isVisible();
            if (mini !== (number === 5) || battle !== (number % 10 === 0)) failures.push('Incorrect status on resume at ' + number);
        }
        await page.evaluate(() => { currentLevel = 4; nextLevel(); showGameOver(); });
        await page.getByText('TRY AGAIN', { exact: true }).click();
        if (await page.locator('#miniGameWarning').isVisible()) failures.push('Stale mini-game warning on restart');
        await page.close();

        for (const mode of ['unavailable', 'compile', 'link']) {
            const test = await browser.newPage();
            test.on('pageerror', error => failures.push(error.message));
            await test.addInitScript(failure => {
                const get = HTMLCanvasElement.prototype.getContext;
                HTMLCanvasElement.prototype.getContext = function(type, ...args) {
                    if (type.includes('webgl') && failure === 'unavailable') return null;
                    const result = get.call(this, type, ...args);
                    if (type === 'webgl' && result) {
                        if (failure === 'compile') result.getShaderParameter = () => false;
                        if (failure === 'link') result.getProgramParameter = () => false;
                    }
                    return result;
                };
            }, mode);
            await test.goto(game);
            await test.getByText('Start game', { exact: true }).click();
            await test.evaluate(() => Promise.all([atlas.decode(), branch.decode()]));
            await test.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
            if (!await test.evaluate(() => gameTime > 0 && !shaderProgram && getComputedStyle(bgCanvas).filter.includes('brightness'))) {
                failures.push('Missing static lighting or game loop after ' + mode);
            }
            await test.close();
        }
        assert.deepEqual(failures, []);
    } finally {
        await browser.close();
    }
}
review();
