// Parts-based mascot rigs. Each rig draws one original reference character on a
// 200x200 canvas from named parts,
// so a pose is a set of part choices and an animation moves whole parts.
// Copy a rig as the starting point for a new mascot; give the new mascot its own body, tell and palette.

let uid = 0;
const id = (p) => `${p}${++uid}`;
export const svg = (inner, label = '', cls = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${label}" class="${cls}">${inner}</svg>`;
const shadow = (c = '#1d1d1f', rx = 50, cy = 180) =>
  `<ellipse class="shadow" cx="100" cy="${cy}" rx="${rx}" ry="5" fill="${c}" opacity=".12"/>`;
// Each rig's `lines` token holds its stroke widths by weight: outline, limb (limbs and other heavy
// single strokes such as stems and sheen bands) and detail (faces and small marks). The Pebbles have
// no outline and name their face line `face`; the gang adds `sticker`, its 16 px white border.
const S = (d, c, w, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---------------------------------------------------------------------------
// A. Animal with a tell: a chaotic animal whose one
// signature feature shows the app's state. Here: Pidge, a city pigeon whose
// pupils pin to dots when it is overstimulated. Signature motion: the head bob.
export const PIDGE = {
  ink: '#2B2D42', body: '#AEB8D6', shade: '#8E99BE', light: '#D6DCEF',
  teal: '#35B89F', magenta: '#C2589B', coral: '#F08A5D', beak: '#5B617D',
  lines: { outline: 3, limb: 4, detail: 2.5 },
};
export function pidge({ eye = 'normal', puff = 0, prop = null, sit = false } = {}) {
  const P = PIDGE, k = 1 + 0.08 * puff;
  const feet = sit ? '' : [88, 112].map((x) =>
    S(`M${x} 160 L${x} 172`, P.coral, P.lines.limb) +
    S(`M${x - 8} 176 L${x} 171 L${x + 8} 176 M${x} 171 L${x} 178`, P.coral, P.lines.limb)).join('');
  const ruffle = puff > 0.5 ? S('M48 108 l-8 -4 M46 124 l-9 0 M150 104 l8 -5 M153 122 l9 -1', P.ink, P.lines.detail) : '';
  let e;
  if (eye === 'pinned') e = `<circle cx="124" cy="62" r="11" fill="#FFE9A8" stroke="${P.ink}" stroke-width="${P.lines.detail}"/><circle class="pupil" cx="124" cy="62" r="1.8" fill="${P.ink}"/>` + S('M108 44 L104 37 M118 40 L118 32 M129 42 L134 35', P.ink, P.lines.detail);
  else if (eye === 'happy') e = S('M115 65 Q124 54 133 65', P.ink, P.lines.outline);
  else if (eye === 'sleep') e = S('M115 62 Q124 69 133 62', P.ink, P.lines.outline);
  else e = `<g class="blink" style="transform-origin:124px 62px"><circle cx="124" cy="62" r="9" fill="${P.coral}" stroke="${P.ink}" stroke-width="${P.lines.detail}"/><circle cx="124" cy="62" r="4.2" fill="${P.ink}"/><circle cx="126.5" cy="59.5" r="1.6" fill="#fff"/></g>`;
  let propBack = '', propFront = '';
  if (prop === 'phone') propFront =
    `<g class="phone"><rect x="134" y="98" width="26" height="42" rx="5" fill="${P.ink}"/><rect x="138" y="103" width="18" height="30" rx="2" fill="#7FE0F0"/>` +
    S('M147 92 l0 -6 M157 95 l4 -5 M137 95 l-4 -5', '#7FE0F0', P.lines.detail) + `</g>` +
    S('M120 128 Q136 132 140 122', P.ink, P.lines.outline);
  if (prop === 'crumb') propFront =
    `<rect x="152" y="66" width="18" height="12" rx="3" fill="#E9B872" stroke="${P.ink}" stroke-width="${P.lines.detail}" transform="rotate(-12 161 72)"/>` +
    `<circle cx="160" cy="92" r="2" fill="#E9B872"/><circle cx="168" cy="98" r="1.6" fill="#E9B872"/>`;
  const z = sit && eye === 'sleep' ? `<g class="zz">${S('M150 34 h9 l-9 10 h9', P.ink, P.lines.detail)}${S('M166 20 h7 l-7 8 h7', P.ink, P.lines.detail)}</g>` : '';
  return shadow(P.ink, 52) + `<g class="bodyg">` + propBack + feet +
    S('M58 130 L24 146 Q22 156 32 156 L66 146 Z', P.ink, P.lines.outline, `fill="${P.shade}"`).replace('fill="none" ', '') +
    `<ellipse cx="100" cy="${sit ? 132 : 124}" rx="${50 * k}" ry="${42 * k}" fill="${P.body}" stroke="${P.ink}" stroke-width="${P.lines.outline}"/>` +
    `<ellipse cx="112" cy="${sit ? 144 : 136}" rx="26" ry="18" fill="${P.light}"/>` +
    `<path d="M62 112 Q98 98 126 122 Q112 150 74 146 Q58 132 62 112Z" fill="${P.shade}" stroke="${P.ink}" stroke-width="${P.lines.outline}" stroke-linejoin="round"/>` +
    S('M80 128 L100 124 M84 138 L104 134', P.ink, P.lines.outline) + ruffle +
    `<path d="M88 98 Q112 112 138 96 Q140 86 134 80 L92 84 Q86 90 88 98Z" fill="${P.teal}" stroke="${P.ink}" stroke-width="${P.lines.outline}" stroke-linejoin="round"/>` +
    S('M91 92 Q112 104 136 90', P.magenta, P.lines.limb) +
    `</g><g class="head">` +
    `<circle cx="114" cy="68" r="28" fill="${P.body}" stroke="${P.ink}" stroke-width="${P.lines.outline}"/>` +
    `<path d="M139 64 L158 71 L139 78 Z" fill="${P.beak}" stroke="${P.ink}" stroke-width="${P.lines.outline}" stroke-linejoin="round"/>` +
    `<ellipse cx="141" cy="64" rx="4" ry="3" fill="#F3F0F7" stroke="${P.ink}" stroke-width="${P.lines.detail}"/>` +
    e + propFront + `</g>` + z;
}

// ---------------------------------------------------------------------------
// B. Object with a decay scale: a soft simple object,
// tonal outlines (darker shade of the fill, never black), stub limbs, one prop
// per variant, and a visible health scale. Here: Sprig, a potted sprout that
// wilts. The pot never changes; the decay lives in the part that can change.
export const SPRIG = {
  pot: '#E8875F', potShade: '#D46F49', potLine: '#A9502F', rim: '#F2A07A',
  leaf: '#86C66F', leafLine: '#4C8F45', mid: '#B9B85C', midLine: '#7E7C33',
  dry: '#CFA35F', dryLine: '#8C6A33', soil: '#6B4A3A', face: '#5A2E22', blush: '#F7B49B',
  lines: { outline: 3, limb: 4, detail: 2 },
};
export function sprig({ h = 1, prop = null, arms = 'down' } = {}) {
  const P = SPRIG;
  const [lf, ll] = h > 0.55 ? [P.leaf, P.leafLine] : h > 0.25 ? [P.mid, P.midLine] : [P.dry, P.dryLine];
  const tipX = 100 + (1 - h) * 42, tipY = 70 - 52 * h + (1 - h) * 4;
  const cx = 100 + (1 - h) * 6, cy = 84 - 64 * h - 14 * (1 - h);
  const mx = 0.25 * 100 + 0.5 * cx + 0.25 * tipX, my = 0.25 * 84 + 0.5 * cy + 0.25 * tipY;
  const ang = -38 + (1 - h) * 88;
  const leaf = (flip) => `<g transform="translate(${mx} ${my}) scale(${flip} 1) rotate(${ang})">` +
    `<path d="M0 0 Q14 -16 36 -7 Q17 9 0 0Z" fill="${lf}" stroke="${ll}" stroke-width="${P.lines.outline}" stroke-linejoin="round"/>` +
    S('M4 -1 Q17 -5 29 -6', ll, P.lines.detail) + `</g>`;
  const bud = h > 0.75 ? `<g transform="translate(${tipX} ${tipY})">` +
    [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-7" rx="4.5" ry="6.5" fill="#FFD166" stroke="#C9952B" stroke-width="${P.lines.detail}" transform="rotate(${a})"/>`).join('') +
    `<circle r="4.5" fill="#F08A5D" stroke="#B85F36" stroke-width="${P.lines.detail}"/></g>`
    : `<ellipse cx="${tipX}" cy="${tipY}" rx="5" ry="4" fill="${lf}" stroke="${ll}" stroke-width="${P.lines.detail}"/>`;
  const fallen = h < 0.25 ? `<path d="M140 176 Q150 166 164 172 Q152 182 140 176Z" fill="${P.dry}" stroke="${P.dryLine}" stroke-width="${P.lines.detail}"/>` : '';
  // face
  let eyes, mouth, extra = '';
  const dot = (x) => `<circle cx="${x}" cy="124" r="5" fill="${P.face}"/><circle cx="${x + 1.8}" cy="122" r="1.6" fill="#fff"/>`;
  if (prop === 'shades') {
    eyes = `<rect x="76" y="116" width="20" height="13" rx="5" fill="${P.face}"/><rect x="104" y="116" width="20" height="13" rx="5" fill="${P.face}"/>` + S('M96 120 L104 120', P.face, P.lines.outline) + S('M80 119 l6 0', '#fff', P.lines.detail);
    mouth = S('M92 139 Q101 145 110 137', P.face, P.lines.outline);
  } else if (h > 0.75) { eyes = dot(86) + dot(114); mouth = `<path d="M91 135 Q100 146 109 135 Z" fill="${P.face}" stroke="${P.face}" stroke-width="${P.lines.detail}" stroke-linejoin="round"/>`; }
  else if (h > 0.5) { eyes = dot(86) + dot(114); mouth = S('M93 137 Q100 142 107 137', P.face, P.lines.outline); }
  else if (h > 0.25) {
    eyes = dot(86) + dot(114) + `<rect x="78" y="114" width="16" height="7" fill="${P.pot}"/><rect x="106" y="114" width="16" height="7" fill="${P.pot}"/>` + S('M79 121 L93 121 M107 121 L121 121', P.face, P.lines.outline);
    mouth = S('M94 139 L106 139', P.face, P.lines.outline);
    extra = `<path d="M128 102 Q133 110 128 114 Q123 110 128 102Z" fill="#8FD3F4" stroke="#3E8DB5" stroke-width="${P.lines.detail}"/>`;
  } else {
    eyes = S('M80 120 L91 124 M120 120 L109 124', P.face, P.lines.outline) + `<circle cx="86" cy="128" r="3.5" fill="${P.face}"/><circle cx="114" cy="128" r="3.5" fill="${P.face}"/>`;
    mouth = S('M93 142 Q100 136 107 142', P.face, P.lines.outline);
    extra = S('M122 100 L116 114 L122 120 L118 132', P.potLine, P.lines.detail);
  }
  const blush = h > 0.5 && prop !== 'shades' ? `<ellipse cx="75" cy="133" rx="6" ry="3.5" fill="${P.blush}"/><ellipse cx="125" cy="133" rx="6" ry="3.5" fill="${P.blush}"/>` : '';
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="${P.pot}" stroke="${P.potLine}" stroke-width="${P.lines.outline}"/>`;
  let armsSvg;
  if (arms === 'up') armsSvg = S('M66 118 Q48 108 46 88', P.potLine, P.lines.limb) + hand(46, 86) + S('M134 118 Q152 108 154 88', P.potLine, P.lines.limb) + hand(154, 86);
  else if (arms === 'water') armsSvg = S('M66 122 Q50 132 54 146', P.potLine, P.lines.limb) + hand(54, 148) + S('M134 116 Q156 100 152 74', P.potLine, P.lines.limb) +
    `<g transform="translate(150 56) rotate(-28)"><rect x="-12" y="-8" width="24" height="20" rx="4" fill="#6FB7E9" stroke="#2F7DB3" stroke-width="${P.lines.outline}"/>${S('M-12 0 L-26 -8', '#2F7DB3', P.lines.limb)}${S('M6 -8 Q10 -18 -2 -16', '#2F7DB3', P.lines.detail)}</g>` + hand(152, 72) +
    `<g class="drops">${[[118, 46], [112, 58], [124, 60]].map(([x, y]) => `<path d="M${x} ${y} q3 5 0 7 q-3 -2 0 -7z" fill="#8FD3F4" stroke="#3E8DB5" stroke-width="${P.lines.detail}"/>`).join('')}</g>`;
  else armsSvg = S('M66 122 Q50 132 54 146', P.potLine, P.lines.limb) + hand(54, 148) + S('M134 122 Q150 132 146 146', P.potLine, P.lines.limb) + hand(146, 148);
  const potPath = 'M62 96 L138 96 L128 158 Q126 164 120 164 L80 164 Q74 164 72 158 Z';
  return shadow(P.potLine, 44) + fallen + `<g class="bodyg">` +
    S('M86 160 L84 172 M114 160 L116 172', P.potLine, P.lines.limb) +
    `<ellipse cx="82" cy="174" rx="8" ry="4.5" fill="${P.potLine}"/><ellipse cx="118" cy="174" rx="8" ry="4.5" fill="${P.potLine}"/>` +
    `<g class="plant">` + S(`M100 84 Q${cx} ${cy} ${tipX} ${tipY}`, ll, P.lines.limb) + leaf(1) + leaf(-1) + bud + `</g>` +
    `<ellipse cx="100" cy="86" rx="36" ry="5" fill="${P.soil}" stroke="${P.potLine}" stroke-width="${P.lines.detail}"/>` +
    `<path d="${potPath}" fill="${P.pot}"/><path d="M70 148 L130 148 L128 158 Q126 164 120 164 L80 164 Q74 164 72 158Z" fill="${P.potShade}"/>` +
    `<path d="${potPath}" fill="none" stroke="${P.potLine}" stroke-width="${P.lines.outline}" stroke-linejoin="round"/>` +
    `<rect x="56" y="84" width="88" height="18" rx="6" fill="${P.rim}" stroke="${P.potLine}" stroke-width="${P.lines.outline}"/>` +
    S('M64 90 L84 90', '#FFD2BC', P.lines.outline) +
    blush + `<g class="blink" style="transform-origin:100px 124px">${eyes}</g>` + mouth + extra + armsSvg + `</g>`;
}

// ---------------------------------------------------------------------------
// C. Family where the face does the talking: no outline,
// flat base + one shade + one highlight, dot eyes with a glint, and a family of
// shapes that share the face. Here: the Pebbles, for a sleep or calm app.
export const PEBBLES = {
  eye: '#24202B',
  lines: { face: 3, detail: 2 },
  members: {
    round: { fill: '#6C9BD2', shade: '#5583BC', hi: '#A9C7EA', d: 'M100 72 C140 72 156 102 154 132 C152 162 128 174 100 174 C70 174 46 162 46 132 C44 100 62 72 100 72Z', face: [100, 126] },
    tall: { fill: '#F2B134', shade: '#DC9A1E', hi: '#F9D58A', d: 'M100 44 C126 44 136 80 136 118 C136 156 124 174 100 174 C76 174 64 156 64 118 C64 80 74 44 100 44Z', face: [100, 104] },
    flat: { fill: '#E87A90', shade: '#D2627A', hi: '#F5B3C0', d: 'M100 120 C146 116 170 140 166 158 C162 172 140 175 100 175 C60 175 36 172 34 158 C30 140 54 124 100 120Z', face: [100, 146] },
    small: { fill: '#7BC47F', shade: '#62AD67', hi: '#B5E0B7', d: 'M100 112 C120 112 132 126 132 144 C132 164 118 175 100 175 C82 175 68 164 68 144 C68 126 80 112 100 112Z', face: [100, 144] },
    point: { fill: '#B79CE0', shade: '#9C80CC', hi: '#D9CBF2', d: 'M100 78 C112 78 158 150 156 162 C154 173 140 175 100 175 C60 175 46 173 44 162 C42 150 88 78 100 78Z', face: [100, 140] },
  },
};
function pebbleFace(x, y, ex, c, lid) {
  const E = (dx) => `<ellipse cx="${x + dx}" cy="${y}" rx="5.5" ry="7" fill="${c}"/><circle cx="${x + dx + 2}" cy="${y - 2.6}" r="1.9" fill="#fff"/>`;
  const L = (dx) => `<ellipse cx="${x + dx}" cy="${y}" rx="5.5" ry="7" fill="${c}"/>`;
  const sm = (w, dy = 14) => S(`M${x - w} ${y + dy} Q${x} ${y + dy + w * 0.8} ${x + w} ${y + dy}`, c, PEBBLES.lines.face);
  const heart = (dx) => `<path d="M${x + dx} ${y + 5} C${x + dx - 9} ${y - 1} ${x + dx - 7} ${y - 9} ${x + dx} ${y - 4} C${x + dx + 7} ${y - 9} ${x + dx + 9} ${y - 1} ${x + dx} ${y + 5}Z" fill="#E5484D"/>`;
  switch (ex) {
    case 'content': return S(`M${x - 17} ${y + 1} Q${x - 11} ${y - 6} ${x - 5} ${y + 1} M${x + 5} ${y + 1} Q${x + 11} ${y - 6} ${x + 17} ${y + 1}`, c, PEBBLES.lines.face) + sm(6);
    case 'surprised': return `<ellipse cx="${x - 11}" cy="${y}" rx="6.5" ry="8.5" fill="${c}"/><ellipse cx="${x + 11}" cy="${y}" rx="6.5" ry="8.5" fill="${c}"/><circle cx="${x - 9}" cy="${y - 3}" r="2.2" fill="#fff"/><circle cx="${x + 13}" cy="${y - 3}" r="2.2" fill="#fff"/><ellipse cx="${x}" cy="${y + 17}" rx="4" ry="5" fill="${c}"/>`;
    case 'smug': return L(-11) + L(11) + `<rect x="${x - 18}" y="${y - 8}" width="36" height="7" fill="${lid}"/>` + S(`M${x - 17} ${y - 1} L${x - 5} ${y - 1} M${x + 5} ${y - 1} L${x + 17} ${y - 1}`, c, PEBBLES.lines.face) + S(`M${x - 4} ${y + 15} Q${x + 3} ${y + 18} ${x + 9} ${y + 12}`, c, PEBBLES.lines.face);
    case 'sad': return E(-11) + E(11) + S(`M${x - 17} ${y - 11} L${x - 7} ${y - 14} M${x + 17} ${y - 11} L${x + 7} ${y - 14}`, c, PEBBLES.lines.face) + S(`M${x - 6} ${y + 18} Q${x} ${y + 13} ${x + 6} ${y + 18}`, c, PEBBLES.lines.face) + `<path d="M${x - 15} ${y + 8} q3 6 0 8 q-3 -2 0 -8z" fill="#8FD3F4"/>`;
    case 'cross': return E(-11) + E(11) + S(`M${x - 18} ${y - 14} L${x - 6} ${y - 9} M${x + 18} ${y - 14} L${x + 6} ${y - 9}`, c, PEBBLES.lines.face) + S(`M${x - 6} ${y + 16} L${x + 6} ${y + 16}`, c, PEBBLES.lines.face);
    case 'love': return heart(-11) + heart(11) + sm(6);
    case 'sleepy': return S(`M${x - 17} ${y} Q${x - 11} ${y + 5} ${x - 5} ${y} M${x + 5} ${y} Q${x + 11} ${y + 5} ${x + 17} ${y}`, c, PEBBLES.lines.face) + `<ellipse cx="${x}" cy="${y + 15}" rx="3" ry="3.5" fill="${c}"/>`;
    default: return `<g class="blink" style="transform-origin:${x}px ${y}px">${E(-11) + E(11)}</g>` + `<path d="M${x - 7} ${y + 12} Q${x} ${y + 22} ${x + 7} ${y + 12}Z" fill="${c}" stroke="${c}" stroke-width="${PEBBLES.lines.detail}" stroke-linejoin="round"/>`;
  }
}
export function pebble({ member = 'round', ex = 'happy' } = {}) {
  const m = PEBBLES.members[member], c = id('pb');
  return shadow('#24202B', 54) + `<g class="bodyg"><clipPath id="${c}"><path d="${m.d}"/></clipPath>` +
    `<path d="${m.d}" fill="${m.shade}"/><g clip-path="url(#${c})"><path d="${m.d}" fill="${m.fill}" transform="translate(-7 -7)"/></g>` +
    `<g clip-path="url(#${c})"><ellipse cx="${m.face[0] - 30}" cy="${m.face[1] - 30}" rx="12" ry="7" fill="${m.hi}" transform="rotate(-35 ${m.face[0] - 30} ${m.face[1] - 30})"/></g>` +
    pebbleFace(m.face[0], m.face[1], ex, PEBBLES.eye, m.fill) + `</g>`;
}

// ---------------------------------------------------------------------------
// D. Abstract business object as a character: black line at three fixed
// weights, white fill, one brand colour used once per scene, stick limbs, a
// pale tint blob behind. Here: Stomp, a rubber stamp for an approvals or admin
// product. The round knob is the head; the red is the ink.
export const STOMP = { ink: '#151515', accent: '#E5484D', tint: '#FDE4E2', paper: '#FFFFFF', lines: { outline: 6, limb: 4, detail: 2.5 } };
export function stomp({ pose = 'wave' } = {}) {
  const P = STOMP, { outline: O, limb: Lw, detail: D } = P.lines;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${P.ink}"/>`;
  const legs = S('M88 152 L86 170 M112 152 L114 170', P.ink, Lw) +
    `<ellipse cx="81" cy="174" rx="8" ry="4" fill="${P.ink}"/><ellipse cx="119" cy="174" rx="8" ry="4" fill="${P.ink}"/>`;
  const body =
    `<rect x="88" y="86" width="24" height="26" fill="${P.paper}" stroke="${P.ink}" stroke-width="${O}" stroke-linejoin="round"/>` +
    `<rect x="50" y="108" width="100" height="34" rx="6" fill="${P.paper}" stroke="${P.ink}" stroke-width="${O}"/>` +
    `<rect x="56" y="141" width="88" height="11" rx="2" fill="${P.ink}"/>` +
    S('M62 118 L84 118 M126 132 L138 132', P.ink, D) +
    `<circle cx="100" cy="62" r="28" fill="${P.paper}" stroke="${P.ink}" stroke-width="${O}"/>` +
    `<g class="blink" style="transform-origin:100px 60px"><circle cx="90" cy="60" r="6" fill="#fff" stroke="${P.ink}" stroke-width="${D}"/><circle cx="110" cy="60" r="6" fill="#fff" stroke="${P.ink}" stroke-width="${D}"/><circle cx="91.5" cy="61" r="2.8" fill="${P.ink}"/><circle cx="111.5" cy="61" r="2.8" fill="${P.ink}"/></g>` +
    S('M83 48 Q89 44 95 47 M105 47 Q111 44 117 48', P.ink, D);
  let arms = '', scene = '', mouth = S('M92 73 Q100 80 108 73', P.ink, D);
  const blob = 'M28 118 C28 70 78 30 120 38 C168 48 184 100 176 140 C168 180 104 192 64 180 C38 172 28 148 28 118Z';
  if (pose === 'wave') arms = S('M50 124 Q34 134 34 150', P.ink, Lw) + hand(34, 152) +
    `<g class="wave" style="transform-origin:150px 124px">${S('M150 124 Q168 114 170 94', P.ink, Lw)}${hand(170, 92)}${S('M178 84 l6 -5 M181 95 l8 0', P.ink, D)}</g>`;
  if (pose === 'stamp') {
    scene = `<g transform="rotate(-4 40 172)"><rect x="12" y="152" width="54" height="38" rx="3" fill="${P.paper}" stroke="${P.ink}" stroke-width="${D}"/>` +
      S('M24 172 L34 182 L54 160', P.accent, Lw) + `</g>`;
    arms = S('M50 124 Q34 112 34 92', P.ink, Lw) + hand(34, 90) + S('M150 124 Q166 112 166 92', P.ink, Lw) + hand(166, 90);
    mouth = `<path d="M91 71 Q100 84 109 71Z" fill="${P.ink}" stroke="${P.ink}" stroke-width="${D}" stroke-linejoin="round"/>`;
  }
  if (pose === 'folder') {
    scene = `<rect x="138" y="134" width="40" height="46" rx="3" fill="${P.paper}" stroke="${P.ink}" stroke-width="${D}" transform="rotate(6 158 157)"/>` +
      `<path d="M132 144 L150 144 L154 138 L178 138 L178 182 L132 182Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="${D}" stroke-linejoin="round"/>`;
    arms = S('M50 124 Q34 134 34 150', P.ink, Lw) + hand(34, 152) + S('M150 124 Q160 132 152 148', P.ink, Lw) + hand(152, 150);
  }
  return `<path d="${blob}" fill="${P.tint}"/>` + shadow(P.ink, 44, 178) + `<g class="bodyg">` + legs + arms + body + mouth + `</g>` + scene;
}

// ---------------------------------------------------------------------------
// E. Rubber-hose sticker gang: everyday objects with hose
// limbs, white gloves, big shoes, a heavy black outline, a white sticker
// border, halftone shading, and a palette of black and white plus two loud
// colours. Here: Tape, Cone and Dice, a gang for a creative tool.
export const GANG = { ink: '#141414', white: '#FFFFFF', coral: '#FF5A4E', acid: '#E4F24A', lines: { outline: 5, limb: 6, detail: 2, sticker: 16 } };
const halftone = (pid) => `<pattern id="${pid}" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.3" fill="${GANG.ink}"/></pattern>`;
const glove = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="${GANG.white}" stroke="${GANG.ink}" stroke-width="${GANG.lines.outline}"/>${S(`M${x - 4} ${y - 2} l0 5 M${x + 1} ${y - 3} l0 5`, GANG.ink, GANG.lines.detail)}`;
const shoe = (x, y, flip = 1) => `<path d="M${x - 12 * flip} ${y} Q${x - 12 * flip} ${y - 12} ${x + 2 * flip} ${y - 11} Q${x + 18 * flip} ${y - 10} ${x + 18 * flip} ${y} Z" fill="${GANG.ink}" stroke="${GANG.ink}" stroke-width="${GANG.lines.outline}" stroke-linejoin="round"/>${S(`M${x - 11 * flip} ${y - 3} L${x + 17 * flip} ${y - 3}`, GANG.white, GANG.lines.detail)}`;
function hose(body, { arms, legs, sticker }) {
  // sticker border: the whole silhouette stroked thick in white underneath
  return `<g class="sticker" stroke="${GANG.white}" stroke-width="${GANG.lines.sticker}" stroke-linejoin="round" stroke-linecap="round" fill="${GANG.white}">${sticker}</g>` +
    `<g class="legs">${legs}</g><g class="arms">${arms}</g>` + body;
}
export function gang({ who = 'tape' } = {}) {
  const G = GANG, hid = id('ht'), cid = id('gc');
  const L = (d) => S(d, G.ink, GANG.lines.limb);
  let out;
  if (who === 'tape') {
    const shape = '<rect x="46" y="66" width="108" height="72" rx="9"/>';
    const body = `<defs>${halftone(hid)}<clipPath id="${cid}">${shape}</clipPath></defs>` +
      `<rect x="46" y="66" width="108" height="72" rx="9" fill="${G.acid}"/>` +
      `<g clip-path="url(#${cid})"><rect x="128" y="60" width="40" height="90" fill="url(#${hid})"/></g>` +
      `<rect x="46" y="66" width="108" height="72" rx="9" fill="none" stroke="${G.ink}" stroke-width="${GANG.lines.outline}"/>` +
      `<rect x="58" y="74" width="84" height="14" rx="3" fill="${G.coral}" stroke="${G.ink}" stroke-width="${GANG.lines.detail}"/>` +
      `<rect x="62" y="94" width="76" height="22" rx="11" fill="${G.ink}"/>` +
      `<g class="blink" style="transform-origin:100px 105px"><circle cx="82" cy="105" r="9" fill="${G.white}"/><circle cx="118" cy="105" r="9" fill="${G.white}"/><circle cx="84" cy="106" r="4" fill="${G.ink}"/><circle cx="120" cy="106" r="4" fill="${G.ink}"/></g>` +
      `<path d="M72 138 L78 122 L122 122 L128 138" fill="${G.white}" stroke="${G.ink}" stroke-width="${GANG.lines.outline}" stroke-linejoin="round"/>` +
      `<path d="M92 126 Q100 135 108 126Z" fill="${G.ink}" stroke="${G.ink}" stroke-width="${GANG.lines.detail}" stroke-linejoin="round"/>`;
    out = hose(body, {
      sticker: shape + '<path d="M46 104 Q28 110 30 128 M154 104 Q174 96 172 78 M84 138 Q82 156 76 170 M116 138 Q118 156 124 170"/>',
      arms: L('M46 104 Q28 110 30 128') + glove(30, 130) + `<g class="wave" style="transform-origin:154px 104px">${L('M154 104 Q174 96 172 78')}${glove(172, 76)}</g>`,
      legs: L('M84 138 Q82 156 76 170') + L('M116 138 Q118 156 124 170') + shoe(76, 176, -1) + shoe(124, 176, 1),
    });
  } else if (who === 'cone') {
    const shape = '<path d="M100 36 L136 146 L64 146 Z"/><rect x="50" y="140" width="100" height="14" rx="4"/>';
    const body = `<defs>${halftone(hid)}<clipPath id="${cid}"><path d="M100 36 L136 146 L64 146 Z"/></clipPath></defs>` +
      `<path d="M100 36 L136 146 L64 146 Z" fill="${G.coral}" stroke="${G.coral}" stroke-width="${GANG.lines.limb}" stroke-linejoin="round"/>` +
      `<g clip-path="url(#${cid})"><rect x="54" y="82" width="100" height="20" fill="${G.white}"/><rect x="54" y="118" width="100" height="14" fill="${G.white}"/><rect x="112" y="30" width="40" height="120" fill="url(#${hid})"/></g>` +
      `<path d="M100 36 L136 146 L64 146 Z" fill="none" stroke="${G.ink}" stroke-width="${GANG.lines.outline}" stroke-linejoin="round"/>` +
      `<rect x="50" y="140" width="100" height="14" rx="4" fill="${G.coral}" stroke="${G.ink}" stroke-width="${GANG.lines.outline}"/>` +
      `<g class="blink" style="transform-origin:100px 92px"><ellipse cx="92" cy="92" rx="4.5" ry="6" fill="${G.ink}"/><ellipse cx="108" cy="92" rx="4.5" ry="6" fill="${G.ink}"/></g>` +
      S('M92 110 Q100 116 108 110', G.ink, GANG.lines.outline);
    out = hose(body, {
      sticker: shape + '<path d="M80 108 Q60 104 52 86 M120 108 Q140 114 146 130 M86 154 Q84 164 80 172 M114 154 Q116 164 120 172"/>',
      arms: `<g class="wave" style="transform-origin:80px 108px">${L('M80 108 Q60 104 52 86')}${glove(52, 84)}</g>` + L('M120 108 Q140 114 146 130') + glove(146, 132),
      legs: L('M86 154 Q84 164 80 172') + L('M114 154 Q116 164 120 172') + shoe(80, 178, -1) + shoe(120, 178, 1),
    });
  } else {
    const shape = '<rect x="58" y="62" width="84" height="84" rx="18"/>';
    const body = `<defs>${halftone(hid)}<clipPath id="${cid}">${shape}</clipPath></defs>` +
      `<rect x="58" y="62" width="84" height="84" rx="18" fill="${G.white}"/>` +
      `<g clip-path="url(#${cid})"><rect x="118" y="56" width="30" height="96" fill="url(#${hid})"/></g>` +
      `<rect x="58" y="62" width="84" height="84" rx="18" fill="none" stroke="${G.ink}" stroke-width="${GANG.lines.outline}"/>` +
      `<g class="blink" style="transform-origin:100px 96px"><circle cx="84" cy="96" r="8" fill="${G.ink}"/><circle cx="116" cy="96" r="8" fill="${G.ink}"/><circle cx="86.5" cy="93.5" r="2.5" fill="${G.white}"/><circle cx="118.5" cy="93.5" r="2.5" fill="${G.white}"/></g>` +
      `<path d="M88 116 Q100 134 112 116Z" fill="${G.coral}" stroke="${G.ink}" stroke-width="${GANG.lines.outline}" stroke-linejoin="round"/>`;
    out = hose(body, {
      sticker: shape + '<path d="M58 110 Q40 100 40 80 M142 110 Q160 120 160 138 M86 146 Q84 160 80 170 M114 146 Q116 160 120 170"/>',
      arms: `<g class="wave" style="transform-origin:58px 110px">${L('M58 110 Q40 100 40 80')}${glove(40, 78)}</g>` + L('M142 110 Q160 120 160 138') + glove(160, 140),
      legs: L('M86 146 Q84 160 80 170') + L('M114 146 Q116 160 120 170') + shoe(80, 176, -1) + shoe(120, 176, 1),
    });
  }
  return shadow(G.ink, 50, 182) + `<g class="bodyg">${out}</g>`;
}
