import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const folder = new URL('../skills/html-slides/assets/templates/', import.meta.url);
const gallery = new URL('index.html', folder);
const source = readFileSync(gallery, 'utf8');
const files = readdirSync(folder).filter(file => /^\d+-.*\.html$/.test(file)).sort();
if (!files.length) throw new Error('No slide templates found');
const entries = files.map(file => {
  const html = readFileSync(new URL(file, folder), 'utf8');
  return JSON.stringify({ file, html }).replaceAll('<', '\\u003c');
});
const marker = /(<script id="templates" type="application\/json">)[\s\S]*?(<\/script>)/;
if (!marker.test(source)) throw new Error('Missing template data block');
const payload = '[\n' + entries.join(',\n') + '\n]\n';
writeFileSync(gallery, source.replace(marker, (_, start, end) => start + '\n' + payload + end));
