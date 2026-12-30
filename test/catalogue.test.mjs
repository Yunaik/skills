import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';

function invoke(script, ...args) {
  return spawnSync(process.execPath, ['scripts/' + script + '.mjs', ...args], { encoding: 'utf8' });
}

test('the catalogue validates the release and counts every skill', () => {
  const result = invoke('check');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /19 skills/);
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
