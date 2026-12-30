import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';

function invoke(script, ...args) {
  return spawnSync(process.execPath, ['scripts/' + script + '.mjs', ...args], { encoding: 'utf8' });
}

test('the catalogue validates the release and counts every skill', () => {
  const result = invoke('check');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /15 skills/);
});

test('one UI install exposes example requests for all five guides', () => {
  for (const id of ['trigger-card-states', 'trigger-request', 'trigger-dropdown-open', 'trigger-modal-off', 'trigger-ai-landing']) {
    const prompt = invoke('eval', 'ui', id);
    assert.equal(prompt.status, 0, prompt.stderr);
    assert.ok(prompt.stdout.trim());
    assert.match(invoke('eval', 'ui', id, '--rubric').stdout, /"skill"/);
  }
  for (const name of ['ui-design', 'ui-details', 'ui-motion', 'ui-polish', 'ui-redesign']) {
    assert.equal(invoke('eval', name).status, 1);
  }
});

test('a renamed directory cannot silently change the install name', () => {
  const root = mkdtempSync(join(tmpdir(), 'catalogue-'));
  const dir = join(root, 'after');
  mkdirSync(dir);
  writeFileSync(join(dir,'SKILL.md'), '---\nname: before\ndescription: Check one page.\nlicense: MIT\n---\n# Sample');
  const result = invoke('check', root);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /after.*before/);
});

test('an unsupported license identifies the affected skill', () => {
  const root = mkdtempSync(join(tmpdir(), 'catalogue-'));
  const dir = join(root, 'sample');
  mkdirSync(dir);
  writeFileSync(join(dir, 'SKILL.md'), '---\nname: sample\ndescription: Check one page.\nlicense: unknown\n---\n# Sample');
  const result = invoke('check', root);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /sample needs a known license/);
});

test('an evaluation exposes the task before showing the answer key', () => {
  const prompt = invoke('eval', 'subscription-analytics', 'outcome-unfinished-trials');
  assert.equal(prompt.status, 0, prompt.stderr);
  assert.match(prompt.stdout, /trials.csv/);
  assert.doesNotMatch(prompt.stdout, /18 of 60/);
  const answer = invoke('eval', 'subscription-analytics', 'outcome-unfinished-trials', '--rubric');
  assert.equal(answer.status, 0);
  assert.match(answer.stdout, /18 of 60/);
});

test('invalid case paths fail before reading anything outside the skill', () => {
  const result = invoke('eval', '..', 'outcome-abc');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown skill/);
});

test('the offline slide gallery matches the current templates', t => {
  const root = mkdtempSync(join(tmpdir(), 'slide-gallery-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const templates = 'skills/html-slides/assets/templates';
  const script = 'scripts/refresh-slide-gallery.mjs';
  const gallery = join(templates, 'index.html');
  cpSync(templates, join(root, templates), { recursive: true });
  cpSync(script, join(root, script));
  const result = spawnSync(process.execPath, [join(root, script)], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.ok(readFileSync(gallery).equals(readFileSync(join(root, gallery))),
    'Run node scripts/refresh-slide-gallery.mjs to update the template previews and downloads.');
});
