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

async function openBrowser(t) {
  const folder = mkdtempSync(join(tmpdir(), 'slides-'));
  t.after(() => rmSync(folder, { recursive: true }));
  const browser = await chromium.launch({ executablePath: chrome });
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => { if (/^https?:/.test(request.url())) errors.push(request.url()); });
  page.setDefaultTimeout(4000);
  return { page, folder, errors };
}

for (const theme of ['draft', 'field', 'relay']) {
  test(theme + ' keeps edits and separates the review from the audience copy', async t => {
    if (!chrome) return t.skip('Set CHROME_PATH for the browser checks');
    const { page, folder, errors } = await openBrowser(t);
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

test('viewer shares edits across themes and omits review text from audience copies', async t => {
  if (!chrome) return t.skip('Set CHROME_PATH for the browser checks');
  const { page, folder, errors } = await openBrowser(t);
  await page.goto(new URL('../skills/html-slides/assets/viewer.html', import.meta.url).href);
  const title = page.locator('#canvas h1');
  const button = name => page.getByRole('button', { name, exact: true });
  await button('Edit text').click();
  await title.fill('Edited headline');
  await page.locator('#canvas .sub').fill('Line one\nLine two');
  await button('Field').click();
  assert.equal(await title.innerText(), 'Edited headline');
  await button('Edit text').click();
  assert.equal(await page.locator('#canvas .sub').innerText(), 'Line one\nLine two');
  await button('Notes').click();
  const note = 'Private note </textarea> & "quotes"';
  const speaker = page.getByLabel('Speaker note');
  await speaker.fill(note);
  await button('Next slide').click();
  await page.getByLabel('Comment', { exact: true }).fill('Private comment');
  await button('Add comment').click();
  await page.getByLabel('Reply').fill('Private reply');
  await button('Relay').click();
  await button('Export').click();
  const draft = await save(page, folder, 'Review draft HTML with notes, comments and replies');
  await page.goto(pathToFileURL(draft).href);
  assert.equal(await button('Relay').getAttribute('aria-pressed'), 'true');
  await button('Notes').click();
  assert.equal(await speaker.inputValue(), note);
  await button('Next slide').click();
  assert.equal(await page.getByLabel('Reply').inputValue(), 'Private reply');
  assert.equal(await page.locator('#posted').innerText(), 'Private comment');
  await button('Export').click();
  const slides = await save(page, folder, 'Slides only HTML without notes or comments');
  assert.doesNotMatch(readFileSync(slides, 'utf8'), /Private (note|comment|reply)/);
  await page.goto(pathToFileURL(slides).href);
  assert.equal(await title.innerText(), 'Edited headline');
  await button('Notes').click();
  assert.equal(await speaker.inputValue(), '');
  await button('Next slide').click();
  assert.equal(await page.getByLabel('Comment', { exact: true }).inputValue(), '');
  assert.match(await page.locator('#canvas .active [data-ref]').innerText(), /Fictional example/i);
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('#canvas section.slide:visible').count(), 5);
  assert.equal(await speaker.isVisible(), false);
  await page.emulateMedia({ media: 'screen' });
  await button('Close notes').click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.thumb').nth(3).click();
  assert.match(await page.locator('#reader table').innerText(), /17/);
  await button('Present').click();
  await page.keyboard.press('End');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#position').innerText(), '5 / 5');
  assert.equal(await button('Next slide').isDisabled(), true);
  assert.deepEqual(errors, []);
});

test('viewer numbers and navigates a custom deck on a phone', async t => {
  if (!chrome) return t.skip('Set CHROME_PATH for the browser checks');
  const { page, errors } = await openBrowser(t);
  const template = new URL('../skills/html-slides/assets/viewer.html', import.meta.url);
  const deck = await page.evaluate(source => {
    const doc = new DOMParser().parseFromString(source, 'text/html');
    const stage = doc.getElementById('stage');
    const sample = stage.lastElementChild;
    stage.replaceChildren(...Array.from({ length: 12 }, () => sample.cloneNode(true)));
    return '<!doctype html>' + doc.documentElement.outerHTML;
  }, readFileSync(template, 'utf8'));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.setContent(deck);
  await page.keyboard.press('End');
  assert.equal(await page.locator('#position').innerText(), '12 / 12');
  assert.equal(await page.locator('#stage .active [data-number]').innerText(), '12 / 12');
  const last = await page.locator('.thumb').last().boundingBox();
  assert.ok(last.x >= 0 && last.x + last.width <= 390);
  await page.keyboard.press('Home');
  assert.equal(await page.locator('#position').innerText(), '1 / 12');
  assert.deepEqual(errors, []);
});

const gallery = new URL('../skills/html-slides/assets/templates/index.html', import.meta.url);

test('the offline picker previews every slide and returns the selected template to the user', async t => {
  if (!chrome) return t.skip('Set CHROME_PATH for the browser checks');
  const { page, errors } = await openBrowser(t);
  await page.goto(gallery.href);
  const button = name => page.getByRole('button', { name, exact: true });
  const preview = page.getByRole('dialog');
  assert.equal(await page.locator('article:visible').count(), 20);
  await button('Pitch').click();
  assert.equal(await page.locator('article:visible').count(), 4);
  await button('Preview Orbit').click();
  assert.match(await preview.innerText(), /Growers get/i);
  await page.keyboard.press('ArrowRight');
  assert.match(await preview.innerText(), /single weather station/i);
  await button('Slide 5').click();
  assert.match(await preview.innerText(), /ten orchards/i);
  await button('Use Orbit').click();
  assert.equal(await preview.isVisible(), false);
  assert.match(await page.getByLabel('Instruction for chat').inputValue(), /Orbit/);
  await button('Business').click();
  await button('Preview Harbor').click();
  await page.keyboard.press('Escape');
  assert.equal(await button('Preview Harbor').evaluate(b => b === document.activeElement), true);
  assert.match(await page.getByLabel('Instruction for chat').inputValue(), /Orbit/);
  await button('Preview Harbor').click();
  await button('Use Harbor').click();
  assert.match(await page.getByLabel('Instruction for chat').inputValue(), /Harbor/);
  await button('Clear selection').click();
  assert.equal(await page.getByLabel('Instruction for chat').isVisible(), false);
  assert.deepEqual(errors, []);
});

test('each gallery preview downloads the corresponding standalone deck on a phone', async t => {
  if (!chrome) return t.skip('Set CHROME_PATH for the browser checks');
  const { page, errors } = await openBrowser(t);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(gallery.href);
  const names = new Set();
  for (const card of await page.locator('article').all()) {
    await card.getByRole('button').click();
    const modal = page.getByRole('dialog');
    for (let i = 1; i <= 5; i++) {
      await modal.getByRole('button', { name: 'Slide ' + i, exact: true }).click();
      assert.match(await modal.locator('#caption').textContent(), new RegExp('^' + i + ' / 5 · .+'));
      assert.ok(await modal.locator('#display .slide.active').isVisible());
    }
    const download = page.waitForEvent('download');
    await modal.getByRole('link', { name: 'Download HTML' }).click();
    const file = await download;
    const name = file.suggestedFilename();
    names.add(name);
    assert.equal(readFileSync(await file.path(), 'utf8'), readFileSync(new URL(name, gallery), 'utf8'));
    assert.equal(await modal.evaluate(d => d.scrollWidth <= d.clientWidth), true);
    await page.keyboard.press('Escape');
  }
  assert.equal(names.size, 20);
  assert.deepEqual(errors, []);
});

test('the picker opens an editable deck and selects the instruction when clipboard access fails', async t => {
  if (!chrome) return t.skip('Set CHROME_PATH for the browser checks');
  const { page, errors } = await openBrowser(t);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async () => { throw new DOMException('Denied', 'NotAllowedError'); } }
    });
  });
  await page.goto(gallery.href);
  await page.getByRole('button', { name: 'Preview Kiln' }).click();
  const opened = page.waitForEvent('popup');
  await page.getByRole('link', { name: /Open editor/ }).click();
  const editor = await opened;
  await editor.getByRole('button', { name: 'Edit text' }).click();
  await editor.locator('#stage h1').fill('Revised cover');
  assert.equal(await editor.locator('#stage h1').innerText(), 'Revised cover');
  await editor.close();
  await page.getByRole('button', { name: 'Use Kiln' }).click();
  await page.getByRole('button', { name: 'Copy for chat' }).click();
  const selection = await page.getByLabel('Instruction for chat').evaluate(input =>
    input.value.substring(input.selectionStart, input.selectionEnd));
  assert.equal(selection, 'Use the Kiln template for my slides.');
  assert.deepEqual(errors, []);
});
