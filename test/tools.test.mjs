import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

function run(script, args, folder, extra) {
  const cmd = script.endsWith('.py') ? 'python3' : process.execPath;
  const result = spawnSync(cmd, [resolve('skills', script), ...args], {
    cwd: folder, encoding: 'utf8', timeout: 15000,
    env: { PATH: process.env.PATH, HOME: folder, ...extra }
  });
  assert.ifError(result.error);
  return result;
}

const scratch = () => mkdtempSync(join(tmpdir(), 'skill-test-'));
for (const [script, args, flag] of [
  ['hero-mockups/scripts/heroes.py', ['render', '--project', '.'], '--allow-paid'],
  ['hero-mockups/scripts/heroes.py', ['swipe', '--project', '.'], '--allow-paid'],
  ['hero-mockups/scripts/heroes.py', ['fix', '--project', '.', '--render', 'a', '--note', 'test'], '--allow-paid'],
  ['store-screenshots/scripts/shots.py', ['art', 'test', '--out', 'out.png'], '--allow-paid'],
  ['store-screenshots/scripts/shots.py', ['cutout', 'in.png', 'out.png'], '--allow-paid'],
  ['design-references/kit/refs.py', ['go', 'photo:photo.jpg', '--run', '.'], '--allow-upload'],
  ['design-references/kit/refs.py', ['go', 'like:s1:1', '--run', '.'], '--allow-upload']
]) {
  test(script + ' ' + args.slice(0, 2).join(' ') + ' requires consent', () => {
    const result = run(script, args, scratch(), {});
    assert.match(result.stderr, new RegExp(flag));
    assert.equal(result.status, 2);
  });
}

test('lessons use browser speech even with a provider key', () => {
  const dir = scratch();
  const lesson = { title: 'Light', steps: [{ id: 'one', title: 'Shadow', say: 'Move the lamp.' }] };
  writeFileSync(join(dir, 'lesson.json'), JSON.stringify(lesson));
  const result = run('interactive-lesson/kit/build.py', ['.'], dir, { FAL_KEY: 'test', HTTPS_PROXY: 'http://127.0.0.1:1' });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /narration: none/);
  assert.match(readFileSync(join(dir, 'build/index.html'), 'utf8'), /Move the lamp/);
  const remote = run('interactive-lesson/kit/build.py', ['.', '--tts', 'kokoro'], dir, {});
  assert.match(remote.stderr, /FAL_KEY/);
  assert.equal(remote.status, 1);
});

test('conversion intervals use completed trials', () => {
  const result = run('subscription-analytics/scripts/stats.py', ['wilson', '18', '60'], scratch(), {});
  assert.equal(result.stdout.trim(), '30.0% [19.9%–42.5%] (n=60)');
});

test('contrast measures black against white', () => {
  const result = run('color-analysis/scripts/color.py', ['contrast', '#000000', '#ffffff'], scratch(), {});
  assert.match(result.stdout, /WCAG 21(\.0+)?/);
});

test('mascot checker flags a stroke with no width and accepts a repair', () => {
  const dir = scratch();
  for (const width of ['', 'stroke-width="3"']) {
    writeFileSync(join(dir, 'p.svg'), '<svg><path d="M0 0L1 1" stroke="#111" ' + width + '/></svg>');
    const result = run('mascot-design/rig/checks.mjs', [dir, '--widths', '3'], dir, {});
    assert.equal(result.status, width ? 0 : 1, result.stderr);
    if (!width) assert.match(result.stdout + result.stderr, /stroke-width/);
  }
});

test('a hero dry run accepts an empty batch with no credentials', () => {
  const dir = scratch();
  writeFileSync(join(dir, 'concepts.json'), '{}');
  const args = ['render', '--project', '.'];
  const script = 'hero-mockups/scripts/heroes.py';
  const preview = run(script, [...args, '--dry-run'], dir, {});
  assert.equal(preview.status, 0, preview.stderr);
  const approved = run(script, [...args, '--allow-paid'], dir, {});
  assert.match(approved.stderr, /OPENAI_API_KEY/);
});

test('approved artwork needs an explicit credential', () => {
  const result = run('store-screenshots/scripts/shots.py', ['art', 'test', '--out', 'out.png', '--allow-paid'], scratch(), {});
  assert.equal(result.status, 1);
  assert.match(result.stderr, /OPENAI_API_KEY/);
});

test('an approved photo search checks the input path', () => {
  const result = run('design-references/kit/refs.py', ['go', 'photo:missing.jpg', '--run', '.', '--allow-upload'], scratch(), {});
  assert.match(result.stdout, /FAILED.*missing.jpg/);
});
