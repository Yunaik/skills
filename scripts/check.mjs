import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { parse } from 'yaml';

const root = resolve(process.argv[2] ?? 'skills');
const names = readdirSync(root);
const requireThat = (ok, message) => {
  if (!ok) throw new Error(message);
};

function metadata(dir, name) {
  const text = readFileSync(join(dir, 'SKILL.md'), 'utf8');
  const header = /^---\r?\n([\s\S]+?)\r?\n---\r?\n/.exec(text);
  requireThat(header, name + ' needs front matter');
  const spec = parse(header[1]);
  requireThat(name === spec.name, name + ' declares ' + spec.name);
  requireThat(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) && name.length <= 64, name + ' is invalid');
  requireThat(typeof spec.description === 'string' && spec.description.trim() && spec.description.length <= 1024, name + ' needs a description');
  requireThat(['MIT', 'CC-BY-4.0', 'MIT AND CC-BY-4.0'].includes(spec.license), name + ' needs a known license');
}

function checkLinks(file) {
  for (const [, link] of readFileSync(file, 'utf8').matchAll(/\]\(([^\s)#]+)(?:#[^)]*)?\)/g)) {
    if (/^https?:/.test(link)) continue;
    const target = resolve(dirname(file), link);
    requireThat(existsSync(target), file + ' missing ' + link);
  }
}

function checkCase(dir) {
  requireThat(existsSync(join(dir, 'prompt.md')), dir + ' needs a prompt');
  requireThat(readdirSync(join(dir, 'graders')).some(f => f.endsWith('.md')), dir + ' needs a grader');
}

requireThat(names.length, 'Empty collection');
let total = 0;
for (const name of names) {
  const dir = join(root, name);
  metadata(dir, name);
  for (const file of ['LICENSE', 'README.md']) requireThat(existsSync(join(dir, file)), name + ' needs ' + file);
  for (const path of readdirSync(dir, {recursive: true})) {
    if (path.split(/[\\/]/).includes('node_modules')) continue;
    if (path.endsWith('.md')) checkLinks(join(dir, path));
  }
  const cases = readdirSync(join(dir, 'evals'));
  for (const prefix of ['trigger-', 'no-trigger-', 'outcome-']) {
    requireThat(cases.some(c => c.startsWith(prefix)), name + ' missing ' + prefix + ' case');
  }
  for (const c of cases) checkCase(join(dir, 'evals', c));
  total += cases.length;
}
console.log(names.length + ' skills, ' + total + ' evaluation cases');
