import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const [name, id, flag] = process.argv.slice(2);
if (!readdirSync('skills').includes(name)) throw new Error('Unknown skill. Specify a directory in skills/.');
const root = join('skills', name, 'evals');
const cases = readdirSync(root);
if (!id) {
  console.log(cases.join('\n'));
  process.exit(0);
}
if (!cases.includes(id)) throw new Error('Unknown case for ' + name);
const dir = join(root, id);
if (flag === '--rubric') {
  const graders = join(dir, 'graders');
  for (const file of readdirSync(graders)) console.log(file, readFileSync(join(graders, file), 'utf8'));
} else {
  if (flag) throw new Error('Expected --rubric or no flag');
  const fixtures = join(dir, 'fixtures');
  if (existsSync(fixtures)) console.log('Supply these fixtures separately:', fixtures);
  console.log(readFileSync(join(dir, 'prompt.md'), 'utf8').replace(/^---\n[\s\S]*?\n---\n/, ''));
}
