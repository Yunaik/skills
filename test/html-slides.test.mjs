import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const chrome = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', chromium.executablePath()].find(path => path && existsSync(path));

async function save(page, folder, name) {
  const started = page.waitForEvent('download');
  await page.getByRole('button', { name, exact: true }).click();
  const file = join(folder, name + '.html');
  await (await started).saveAs(file);
  return file;
}

for (const theme of ['draft', 'field', 'relay']) {
  test(theme + ' keeps edits and separates the review from the audience copy', async t => {
    if (!chrome) return t.skip('Set CHROME_PATH for the browser checks');
    const folder = mkdtempSync(join(tmpdir(), 'slides-'));
    t.after(() => rmSync(folder, { recursive: true }));
    const browser = await chromium.launch({ executablePath: chrome });
    t.after(() => browser.close());
    const page = await browser.newPage({ offline: true });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => { if (/^https?:/.test(request.url())) errors.push(request.url()); });
    page.setDefaultTimeout(4000);
    await page.goto(new URL('../skills/html-slides/assets/' + theme + '.html', import.meta.url).href);
    assert.equal(await page.locator('section.slide').count(), 5);
    await page.keyboard.press('e');
    await page.locator('h1').fill('Edited headline');
    await page.keyboard.press('Escape');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('n');
    const note = 'Private note </textarea> & "quotes"';
    await page.getByLabel('Slide note').fill(note);
    await page.getByLabel('Comment', { exact: true }).fill('Private comment');
    await page.getByLabel('Reply').fill('Private reply');
    const draft = await save(page, folder, 'Draft');
    const slides = await save(page, folder, 'Slides only');
    assert.doesNotMatch(readFileSync(slides, 'utf8'), /Private (note|comment|reply)/);
    for (const file of [slides, draft]) {
      await page.goto(pathToFileURL(file).href);
      assert.equal(await page.locator('h1').innerText(), 'Edited headline');
      await page.keyboard.press('n');
      assert.equal(await page.getByLabel('Slide note').inputValue(), '');
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.getByLabel('Slide note').inputValue(), file === draft ? note : '');
      assert.equal(await page.getByLabel('Reply').inputValue(), file === draft ? 'Private reply' : '');
      assert.match(await page.locator('.active [data-ref]').textContent(), /Fictional example/);
    }
    assert.deepEqual(errors, []);
  });
}
