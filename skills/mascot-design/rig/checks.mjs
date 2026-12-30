// Automatic mascot checks for a delivery folder of .svg and .html files.
// Usage: node rig/checks.mjs <folder> [--widths 3,4]. Reads the .svg and .html files directly in <folder>.
// Reports: baked text, gradients/filters/blur/shadows, strokes with no width
// (a 1 px hairline), stroke widths in use, and the fill/stroke colours in use.
import fs from 'fs';
import path from 'path';

const usage = (why) => { console.error(`${why}\nusage: node rig/checks.mjs <folder> [--widths 3,4]`); process.exit(2); };
const [dir, ...rest] = process.argv.slice(2);
if (!dir) usage('no folder given');
if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) usage(`not a folder: ${dir}`);
const wi = rest.indexOf('--widths'), wv = wi >= 0 ? rest[wi + 1] : null;
if (wi >= 0 && (!wv || wv.startsWith('--'))) usage('--widths needs a comma-separated list, such as 2.5,3,4');
const allowed = wv ? wv.split(',').map(Number) : null;
if (allowed?.some((w) => !(w > 0))) usage(`--widths has a value that is not a positive number: ${wv}`);
const extra = rest.filter((a, i) => a !== '--widths' && rest[i - 1] !== '--widths');
if (extra.length) usage(`unknown argument: ${extra.join(' ')}`);

const TAG = /<(\/?)([\w:-]+)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;
const SHAPES = new Set(['path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'use']);
const USED = new Set(['defs', 'symbol']), INPLACE = new Set(['pattern', 'mask', 'marker']);
const files = fs.readdirSync(dir).filter((f) => /\.(svg|html)$/.test(f));
let failed = 0, svgCount = 0;
const widths = new Map(), colours = new Map();
for (const f of files) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  // only look inside <svg> elements: page captions and tables are allowed text
  const svgs = src.replace(/<!--[\s\S]*?-->/g, '').match(/<svg[\s\S]*?<\/svg>/g) || [];
  svgCount += svgs.length;
  const problems = svgs.length || !f.endsWith('.svg') ? [] : ['no <svg> element'];
  for (const s of svgs) {
    const tags = s.replace(/<style[\s\S]*?<\/style>/gi, '');
    if (/<text[\s>]/i.test(tags)) problems.push('text inside the art');
    if (/<(linearGradient|radialGradient|filter)[\s>]/.test(s)) problems.push('gradient or filter');
    if (/(drop-shadow|blur\()/.test(s)) problems.push('shadow or blur');
    // A <style> block's widths count against --widths; its selectors are not applied to the tags.
    for (const [, css] of s.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g))
      for (const [, w] of css.matchAll(/stroke-width\s*:\s*([\d.]+)/g)) widths.set(+w, (widths.get(+w) || 0) + 1);
    // Walk the tags: stroke and width inherit from parents, attributes take either quote and spaces
    // around =, inline style counts. Clip paths never draw a stroke. <defs> and <symbol> content takes
    // its stroke from the <use> that draws it, so it starts with no stroke but keeps the document's
    // width; <pattern>, <mask> and <marker> content inherits from where it sits in the document tree
    // (ds, dw), which keeps counting inside <defs>. Not seen: what a <use> passes to its target, so
    // set stroke and width together on the shape or on the <use>.
    const stack = [];
    for (const [, close, tag, attrs, self] of tags.matchAll(TAG)) {
      if (close) { stack.pop(); continue; }
      const name = tag.toLowerCase(), top = stack.at(-1) || {}, up = INPLACE.has(name) ? { st: top.ds, w: top.dw } : top;
      const own = attrs.match(/stroke-width(?:\s*=\s*["']|\s*:\s*)([\d.]+)/i)?.[1];
      const ownSt = attrs.match(/(?:^|[\s;"'])stroke(?:\s*=\s*["']|\s*:\s*)([^"';\s]+)/i)?.[1];
      const st = ownSt ?? up.st, w = own ?? up.w, ds = ownSt ?? top.ds, dw = own ?? top.dw;
      const clip = name === 'clippath' || (top.clip && !INPLACE.has(name));
      if (own && +own > 0) widths.set(+own, (widths.get(+own) || 0) + 1);
      const drawn = st && !['none', 'transparent'].includes(st.toLowerCase()) && !(+own === 0 && own !== undefined);
      if (drawn && !w && !clip && SHAPES.has(name)) problems.push(`<${name}> has a stroke but no stroke-width (a 1 px hairline)`);
      if (!self) stack.push(USED.has(name) ? { w: dw, clip, ds, dw } : { st, w, clip, ds, dw });
    }
    for (const [, c] of s.matchAll(/(?:fill|stroke)=["'](#[0-9a-fA-F]{3,6})["']/g)) colours.set(c.toUpperCase(), (colours.get(c.toUpperCase()) || 0) + 1);
  }
  const uniq = [...new Set(problems)];
  if (uniq.length) { failed++; console.log(`FAIL ${f}: ${uniq.join(', ')}`); }
  else console.log(`ok   ${f} (${svgs.length} svg)`);
}
if (!svgCount) { console.log(`FAIL no <svg> found in .svg or .html files at the top of ${dir}`); process.exit(1); }
const ws = [...widths.keys()].sort((a, b) => a - b);
console.log(`\nstroke widths: ${ws.map((w) => `${w}×${widths.get(w)}`).join('  ')}`);
if (allowed) {
  const off = ws.filter((w) => !allowed.includes(w));
  if (off.length) { failed++; console.log(`FAIL stroke widths outside --widths: ${off.join(', ')}`); }
}
console.log(`colours (${colours.size}): ${[...colours.keys()].sort().join(' ')}`);
console.log('\nNot checked here, look at the renders: joints, silhouette at 24 px, the tell at 48 px, originality.');
process.exit(failed ? 1 : 0);
