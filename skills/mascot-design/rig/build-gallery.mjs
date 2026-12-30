// Builds references/gallery.html: one reference character per archetype,
// animated, with its rules and spec.
// Run: node rig/build-gallery.mjs   (from the skill folder)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as R from './rigs.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

// Each figure gets its own blink offset; golden-ratio steps keep nearby figures apart.
let poseCount = 0;
const blinkDelay = () => `--bd:-${(((poseCount++ * 0.618034) % 1) * 4).toFixed(2)}s`;
const pose = (inner, label, caption, cls = '', bg = '') =>
  `<figure class="pose ${cls}" style="${blinkDelay()}${bg ? `;background:${bg}` : ''}">${R.svg(inner, label)}<figcaption><b>${label}</b><span>${caption}</span></figcaption></figure>`;
const lineNote = (o) => Object.entries(o.lines).map(([k, v]) => `${k} ${v} px`).join(', ');
const swatches = (obj) => `<div class="sw">${Object.entries(obj).filter(([, v]) => typeof v === 'string' && v.startsWith('#'))
  .map(([k, v]) => `<span title="${k} ${v}"><i style="background:${v}"></i>${v}</span>`).join('')}</div>`;

const sections = [
  {
    key: 'A', title: 'Animal with a tell', when: 'the product fights a habit; the joke is on the animal, not the user',
    lesson: ['Pick an animal whose nature is the product’s problem (pigeons peck at anything shiny), so it can show the habit without blaming the user.',
      'Give it one signature feature that changes with app state (pinned pupils = too much scrolling).',
      'One outline colour (dark, never pure black) and a pastel world around it.'],
    ours: 'Pidge, a city pigeon. The tell: pupils pin to dots when it is overstimulated. Signature motion: the head bob, which says “pigeon” in one second.',
    spec: R.PIDGE, specNote: `Lines: ${lineNote(R.PIDGE)} · ink #2B2D42 · head 0.55 of body width · one shade tone · teal and magenta neck sheen is the only gloss`,
    watch: 'The tell must read at 48 px: pupils shrink to dots, they do not just change colour.',
    poses: [
      pose(R.pidge(), 'Strut', 'idle · 0.9 s head-bob move · body holds', 'strut'),
      pose(R.pidge({ eye: 'pinned', prop: 'phone' }), 'Doomscrolling', 'state · pinned pupils jitter, screen glow', 'pinned'),
      pose(R.pidge({ eye: 'happy', puff: 1, prop: 'crumb' }), 'Found a crumb', 'reward · 3.5 s breathe, puffed chest', 'breathe'),
      pose(R.pidge({ eye: 'sleep', sit: true, puff: 1 }), 'Nap', 'offline · slow breathe, z drift', 'breathe sleep'),
    ],
  },
  {
    key: 'B', title: 'Object with a decay scale', when: 'one number goes up and down and the user should want to protect it',
    lesson: ['A soft, simple object, stylised enough to be friendly but still recognisable.',
      'Tonal outlines: the line is a darker shade of the fill, not black, so it reads cute, not harsh.',
      'A visible health scale the user wants to protect, plus many variants: same body, one prop each.'],
    ours: 'Sprig, a potted sprout. The pot (the face) never changes; the plant wilts from flowering to dry leaves. Drag the slider.',
    spec: R.SPRIG, specNote: `Lines: ${lineNote(R.SPRIG)} · each line in the darker tone of its part · face sits on the pot, never on the plant`,
    watch: 'Each step of the scale changes the silhouette, not only the colour, so it still reads when small.',
    slider: true,
    poses: [
      pose(R.sprig({ h: 1 }), 'Thriving', '100 % · flower, leaves up', 'sway'),
      pose(R.sprig({ h: 0.62 }), 'Fine', '62 % · bud closes', 'sway'),
      pose(R.sprig({ h: 0.38 }), 'Droopy', '38 % · lids drop, sweat', 'sway'),
      pose(R.sprig({ h: 0.1 }), 'Wilted', '10 % · dry, cracked, a leaf falls', ''),
      pose(R.sprig({ h: 0.9, prop: 'shades', arms: 'up' }), 'Sunbathing', 'variant · one prop: shades', 'hop'),
      pose(R.sprig({ h: 0.7, arms: 'water' }), 'Self-care', 'variant · one prop: watering can', 'drip'),
    ],
    sliderDelay: blinkDelay(),
  },
  {
    key: 'C', title: 'Family where the face does the talking', when: 'many features or categories each need a character',
    lesson: ['Simplify the shape until the face carries everything.',
      'No outline at all: flat base, one darker shade, one highlight, dark dot eyes with a white glint.',
      'One face recipe shared by a whole family of shapes and colours.'],
    ours: 'The Pebbles, for a sleep or calm app: five stones, one face recipe, eight expressions.',
    spec: { eye: R.PEBBLES.eye, ...Object.fromEntries(Object.entries(R.PEBBLES.members).map(([k, m]) => [k, m.fill])) },
    specNote: `No outline; face lines: ${lineNote(R.PEBBLES)} · shade = base shifted 7 px up-left inside a clip · eye 11×14, spacing 22 · highlight top-left at −35°`,
    watch: 'Keep the face at the same size relative to every body, or the family stops reading as one.',
    poses: [
      ...['round', 'tall', 'flat', 'small', 'point'].map((m, i) =>
        pose(R.pebble({ member: m, ex: ['happy', 'content', 'sleepy', 'surprised', 'smug'][i] }), m[0].toUpperCase() + m.slice(1), ['happy', 'content', 'sleepy', 'surprised', 'smug'][i] + ' · 2.4 s rock move', 'rock', '')),
      ...['sad', 'cross', 'love'].map((e) => pose(R.pebble({ ex: e }), e[0].toUpperCase() + e.slice(1), 'expression sheet', '')),
    ],
  },
  {
    key: 'D', title: 'Abstract business object as a character', when: 'B2B, or a serious subject that is hard to picture',
    lesson: ['An abstract service becomes concrete when the mascot acts out one literal metaphor per scene.',
      'Black line at three fixed weights, white fill, exactly one brand colour, a pale tint blob behind each scene.',
      'Stick limbs; the object’s own shape is the body, its roundest part is the face.'],
    ours: 'Stomp, a rubber stamp for an approvals or admin product. The knob is the head, the block is the body; red appears once per scene, as the ink.',
    spec: R.STOMP, specNote: `Lines: ${lineNote(R.STOMP)} · accent only on the one object that carries the message`,
    watch: 'The accent colour appears on one thing per scene; used twice, it stops pointing at the message.',
    poses: [
      pose(R.stomp(), 'Hello', 'onboarding · 0.8 s wave move', 'waving'),
      pose(R.stomp({ pose: 'stamp' }), 'Approved', 'success · 1 s squash-and-hop one-shot, shown on repeat', 'hop'),
      pose(R.stomp({ pose: 'folder' }), 'Filed', 'feature spot · 3.5 s breathe', 'breathe'),
    ],
  },
  {
    key: 'E', title: 'Rubber-hose sticker gang', when: 'a creative or playful brand that needs lots of stickers',
    lesson: ['Everyday objects with 1930s rubber-hose limbs, white gloves and big shoes.',
      'Heavy black outline, a white sticker border, halftone dots instead of soft shading.',
      'Black and white plus two loud colours, so dozens of stickers still feel like one set.'],
    ours: 'Tape, Cone and Dice, a gang for a creative tool. Cassette reels and dice pips become eyes.',
    spec: R.GANG, specNote: `Lines: ${lineNote(R.GANG)} (the sticker border is white, under everything) · halftone 6 px grid, right side only`,
    watch: 'Every member uses the same kit (gloves, shoes, line, border); a new member that skips one breaks the set.',
    dark: true,
    poses: [
      pose(R.gang({ who: 'tape' }), 'Tape', '0.6 s bounce-walk move', 'gangwalk', '#232323'),
      pose(R.gang({ who: 'cone' }), 'Cone', 'same move, offset 0.1 s', 'gangwalk d2', '#232323'),
      pose(R.gang({ who: 'dice' }), 'Dice', 'same move, offset 0.2 s', 'gangwalk d3', '#232323'),
    ],
  },
];

const others = [
  ['Retro painted', 'Painterly mid-century portraits and spot illustrations as a whole brand world.'],
  ['3D icons and characters', 'Soft clay or dark glossy renders.'],
  ['Mascot plus slogan stickers', 'One mascot carries the brand’s voice; the stickers do the talking.'],
  ['Simple robot in poses', 'A round robot head in a handful of poses, for AI or tech products.'],
];

const rigSource = fs.readFileSync(path.join(here, 'rigs.mjs'), 'utf8').replace(/^export /gm, '');

const css = `
:root{color-scheme:light;--ink:#1d1d1f;--mut:#6b6b70;--line:#e6e4df;--bg:#faf9f6;--card:#fff}
*{box-sizing:border-box}body{margin:0;font:15px/1.6 -apple-system,BlinkMacSystemFont,"Inter","Segoe UI",sans-serif;color:var(--ink);background:var(--bg)}
main{max-width:1180px;margin:0 auto;padding:40px 24px 80px}
h1{font-size:30px;font-weight:600;margin:0 0 6px;letter-spacing:-.01em}h2{font-size:22px;font-weight:600;margin:0}
.lede{color:var(--mut);max-width:760px;margin:0 0 8px}
section{margin-top:48px;padding-top:28px;border-top:1px solid var(--line)}
.head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:16px}.tag{font-size:13px;color:var(--mut)}
.key{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:8px;background:var(--ink);color:#fff;font-size:14px;font-weight:600}
.col{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px}
.col h3{margin:0 0 10px;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--mut)}
.poses{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}
.pose{margin:0;background:#f4f2ee;border-radius:12px;padding:8px 8px 10px}.pose svg{width:100%;display:block}
.pose figcaption{font-size:12px;line-height:1.4}.pose figcaption b{display:block;font-size:13px}.pose figcaption span{color:var(--mut)}
.dark .pose figcaption,.dark .pose figcaption span{color:#ddd}
.ours{margin:0 0 12px}.notes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:14px}
@media(max-width:860px){.notes{grid-template-columns:1fr}}
.notes h4{margin:0 0 4px;font-size:13px}.notes ul{margin:0;padding-left:18px;font-size:13px}.notes p{margin:0;font-size:13px}
.sw{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.sw span{font:11px ui-monospace,Menlo,monospace;color:var(--mut);display:flex;align-items:center;gap:4px}
.sw i{width:14px;height:14px;border-radius:4px;border:1px solid rgba(0,0,0,.12);display:inline-block}
.slider{display:flex;gap:16px;align-items:center;margin-top:12px;background:#f4f2ee;border-radius:12px;padding:10px}
.slider #sprigLive{width:150px;flex:none}.slider label{font-size:13px;flex:1}.slider input{width:100%}
.other{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.other div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:13px}.other b{display:block;font-size:14px}
.motion{font-size:13px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin-top:16px}
svg .blink,svg .head,svg .bodyg,svg .plant,svg .wave,svg .zz,svg .drops,svg .pupil,svg .arms,svg .legs{transform-box:view-box}
@keyframes blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes strut{0%,100%{transform:translateX(0)}38%{transform:translateX(-6px)}48%{transform:translateX(8px)}}
@keyframes jitter{0%{transform:translate(0,0)}50%{transform:translate(.8px,-.6px)}}
@keyframes breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.025,.975)}}
@keyframes floatz{0%{transform:translate(0,0);opacity:0}25%{opacity:1}100%{transform:translate(8px,-14px);opacity:0}}
@keyframes sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes hop{0%,100%{transform:translateY(0) scale(1.06,.92)}20%{transform:translateY(0) scale(.95,1.05)}45%{transform:translateY(-12px) scale(.98,1.02)}70%{transform:translateY(0) scale(1.08,.9)}85%{transform:scale(1)}}
@keyframes drip{0%{transform:translateY(-4px);opacity:0}30%{opacity:1}100%{transform:translateY(10px);opacity:0}}
@keyframes rock{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes wave{0%{transform:rotate(-14deg)}100%{transform:rotate(16deg)}}
@keyframes bounce{0%{transform:translateY(0) scale(1.04,.95)}100%{transform:translateY(-8px) scale(.98,1.02)}}
@keyframes swing{0%{transform:rotate(-6deg)}100%{transform:rotate(6deg)}}
.blink{animation:blink 4s infinite;animation-delay:var(--bd,0s)}
.strut .head{animation:strut .9s ease-in-out infinite}
.pinned .pupil{animation:jitter .14s steps(2) infinite}
.breathe .bodyg{animation:breathe 3.5s ease-in-out infinite;transform-origin:100px 180px}
.sleep .zz{animation:floatz 3s ease-out infinite}
.sway .plant{animation:sway 3s ease-in-out infinite;transform-origin:100px 86px}
.hop .bodyg{animation:hop 1s cubic-bezier(.3,.7,.4,1) infinite;transform-origin:100px 180px}
.drip .drops{animation:drip 1.2s ease-in infinite}
.rock .bodyg{animation:rock 2.4s ease-in-out infinite;transform-origin:100px 176px}
.waving .wave{animation:wave .8s ease-in-out infinite alternate}
.gangwalk .bodyg{animation:bounce .3s ease-in-out infinite alternate;transform-origin:100px 182px}
.gangwalk .wave{animation:swing .3s ease-in-out infinite alternate}
.d2 .bodyg,.d2 .wave{animation-delay:.1s}.d3 .bodyg,.d3 .wave{animation-delay:.2s}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

const sec = (s) => `<section>
<div class="head"><span class="key">${s.key}</span><h2>${s.title}</h2><span class="tag">pick it when ${s.when}</span></div>
<div class="col${s.dark ? ' dark' : ''}"><h3>Reference character</h3><p class="ours">${s.ours}</p>
<div class="poses">${s.poses.join('')}</div>
${s.slider ? `<div class="slider"><div id="sprigLive" style="${s.sliderDelay}"></div><label>Health <b id="hv">70 %</b><input id="h" type="range" min="0" max="100" value="70" step="1"></label></div>` : ''}
<div class="notes"><div><h4>The rules</h4><ul>${s.lesson.map((l) => `<li>${l}</li>`).join('')}</ul></div>
<div><h4>Spec</h4>${swatches(s.spec)}<p>${s.specNote}</p></div>
<div><h4>Watch out</h4><p>${s.watch}</p></div></div>
</div></section>`;

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mascot references</title>
<meta name="claude:search" content="A reference gallery for designing app mascots. Five mascot archetypes, each with an animated reference character, its rules, palette swatches and a spec. Like a style guide or character design sheet."><style>${css}</style></head><body><main>
<h1>Mascot references</h1>
<p class="lede">Five mascot archetypes, each with one reference character drawn from parts in <code>rig/rigs.mjs</code> and animated the way the skill specifies. Start a new mascot from the rig of the nearest archetype, then give it its own body, tell and palette.</p>
${sections.map(sec).join('\n')}
<section><div class="head"><span class="key">+</span><h2>Other directions</h2><span class="tag">no vector rig</span></div>
<p class="lede">These need image or 3D tools, not a vector rig. Offer them when the brief calls for them.</p>
<div class="other">${others.map(([t, c]) => `<div><b>${t}</b>${c}</div>`).join('')}</div>
<div class="motion"><b>Motion targets:</b> 200 × 200 canvas, 60 fps, loops of 3 to 7 s (about 4 s typical), 30 to 50 parts each, so every loop is a rig of separate parts, not redrawn frames. This page plays each move on repeat; a shipped loop file is 3 to 7 s and repeats its moves inside it. Name animations after verbs or moods: idle, thinking, yawning, stretching, running, sleeping, smug, angry.</div>
</section>
</main>
<script>${rigSource}
const live=document.getElementById('sprigLive'),hi=document.getElementById('h'),hv=document.getElementById('hv');
function up(){const v=+hi.value;live.innerHTML=svg(sprig({h:v/100}),'Sprig at '+v+' %','');hv.textContent=Math.round(v)+' %';live.className=v>25?'sway':''}
hi.addEventListener('input',up);up();
</script></body></html>`;

fs.writeFileSync(path.join(root, 'references', 'gallery.html'), html);
console.log('wrote references/gallery.html', Math.round(html.length / 1024) + ' KB');
