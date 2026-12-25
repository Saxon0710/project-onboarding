// Prototype: JSON spec -> standalone SVG. Node 18+, no third-party packages.
// Usage: node render.mjs <spec.json> <out.svg>   (prints a validation report as JSON)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const SANS = "'Segoe UI','PingFang SC','Microsoft YaHei',system-ui,sans-serif";
const MONO = "'Cascadia Mono',Consolas,'SF Mono',Menlo,monospace";
const BG = '#fbf8f2', INK = '#2b2a28', MUTED = '#6f6a63', LINE = '#8a8f99';
const TYPES = {
  frontend: ['#e0f0fb', '#2b7fc0'], backend: ['#dff5ea', '#1f9d6b'], database: ['#e9e2fb', '#7a52c7'],
  cloud: ['#fdf1d8', '#c98a1b'], security: ['#fde4e6', '#c8323f'], messagebus: ['#fdebd5', '#d9822b'],
  external: ['#eef0f3', '#5b6470'],
};
const TONES = { gray: LINE, green: '#0f8a6a', red: '#c8323f', purple: '#7a52c7', orange: '#d9822b' };
const GROUP_KIND = { region: ['#c98a1b', 'rgba(253,241,216,0.45)'], security: ['#c8323f', 'rgba(253,228,230,0.4)'] };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isWide = (ch) => ch.charCodeAt(0) > 0x2e7f;
const textW = (s, size) => [...String(s)].reduce((w, ch) => w + size * (isWide(ch) ? 1 : 0.58), 0);
const r = (n) => Math.round(n * 10) / 10;
const color = (e) => TONES[e.tone || 'gray'];

function defs() {
  const markers = Object.entries(TONES).map(([name, c]) =>
    `<marker id="f-${name}" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="10" markerHeight="10" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M0.5,0.5 L9.5,5 L0.5,9.5 Z" fill="${c}"/></marker>` +
    `<marker id="o-${name}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="10" markerHeight="10" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M1,1 L9,5 L1,9" fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></marker>`).join('');
  return `<defs>${markers}<style>
text{font-family:${SANS};fill:${INK}}
.t-title{font-size:18px;font-weight:700}
.t-node{font-size:13px;font-weight:600;text-anchor:middle}
.t-sub{font-size:11px;font-family:${MONO};fill:${MUTED};text-anchor:middle}
.t-edge{font-size:11px;font-family:${MONO};text-anchor:middle;fill:${MUTED}}
.t-edge-start{font-size:11px;font-family:${MONO};text-anchor:start;fill:${MUTED}}
.t-group{font-size:11px;font-weight:600}
.t-legend{font-size:11px;fill:${MUTED}}
.t-part{font-size:13px;font-weight:600;text-anchor:middle}
.box{stroke-width:1.4}
.edge{fill:none;stroke-width:1.6}
.dashed{stroke-dasharray:6 5}
.life{stroke:#b9b3aa;stroke-dasharray:4 5;stroke-width:1.2}
.act{fill:#efe7d9;stroke:#b9a98e;stroke-width:1}
</style></defs>`;
}

function frame(title, W, H, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${r(W)}" height="${r(H)}" viewBox="0 0 ${r(W)} ${r(H)}" role="img">` +
    `${defs()}<rect width="100%" height="100%" fill="${BG}"/>` +
    `<circle cx="48" cy="30" r="5" fill="#0f8a6a"/><text x="62" y="35" class="t-title">${esc(title)}</text>` +
    `${body}</svg>\n`;
}

const labelOn = (x, y, text, w) =>
  `<rect x="${r(x - w / 2 - 4)}" y="${r(y - 10)}" width="${r(w + 8)}" height="15" rx="3" fill="${BG}"/>` +
  `<text x="${r(x)}" y="${r(y + 1)}" class="t-edge">${esc(text)}</text>`;

// A label placed beside a vertical line, to the right of it, so that the line stays whole.
const labelBeside = (x, y, text, w) =>
  `<rect x="${r(x + 3)}" y="${r(y - 10)}" width="${r(w + 6)}" height="15" rx="3" fill="${BG}"/>` +
  `<text x="${r(x + 7)}" y="${r(y + 1)}" class="t-edge-start">${esc(text)}</text>`;

// ---------------------------------------------------------------- architecture
function renderArchitecture(spec) {
  const issues = [];
  const PAD_X = 48, TITLE_H = 56, NODE_H = 62, ROW_GAP = 48, COL_GAP = 176, TRUNK = 0.62, MIN_W = 128, LEGEND_H = 46;
  const byId = new Map(spec.nodes.map((n) => [n.id, n]));
  for (const e of spec.edges) for (const id of [e.from, e.to]) if (!byId.has(id)) issues.push(`unknown node in edge: ${id}`);

  const layers = [...new Set(spec.nodes.map((n) => n.layer))].sort((a, b) => a - b);
  const cols = layers.map((l) => spec.nodes.filter((n) => n.layer === l));
  const nodeW = (n) => Math.max(MIN_W, Math.ceil(Math.max(textW(n.label, 13), textW(n.sublabel || '', 11)) + 30));
  const colW = cols.map((c) => Math.max(...c.map(nodeW)));
  const colX = [];
  let cx = PAD_X;
  for (const w of colW) { colX.push(cx); cx += w + COL_GAP; }
  let W = cx - COL_GAP + PAD_X;

  const layerOf = (id) => byId.get(id).layer;
  // Adjacent columns get right-angle routes; nodes in one column get a vertical line;
  // only edges that skip a column or go backwards travel through a lane above the diagram.
  const isLane = (e) => Math.abs(layerOf(e.to) - layerOf(e.from)) > 1;
  const lanes = spec.edges.filter(isLane).sort((a, b) => layerOf(a.from) - layerOf(b.from));
  const LANE_H = lanes.length ? 24 + lanes.length * 18 : 0;
  const top = TITLE_H + LANE_H + 8;
  const colH = cols.map((c) => c.length * NODE_H + (c.length - 1) * ROW_GAP);
  const contentH = Math.max(...colH);

  // Place nodes. A single-node column is centred on its predecessors so the main path runs level.
  const pos = new Map();
  cols.forEach((col, ci) => {
    const y0 = top + (contentH - colH[ci]) / 2;
    const put = (n, y, row) => pos.set(n.id, { x: colX[ci] + (colW[ci] - nodeW(n)) / 2, y, w: nodeW(n), h: NODE_H, cy: y + NODE_H / 2, col: ci, row });
    if (col.length === 1) {
      const prev = spec.edges.filter((e) => e.to === col[0].id && !isLane(e)).map((e) => pos.get(e.from)).filter(Boolean);
      let cy = prev.length ? prev.reduce((s, p) => s + p.cy, 0) / prev.length : y0 + NODE_H / 2;
      cy = Math.min(Math.max(cy, top + NODE_H / 2), top + contentH - NODE_H / 2);
      put(col[0], cy - NODE_H / 2, 0);
    } else col.forEach((n, ri) => put(n, y0 + ri * (NODE_H + ROW_GAP), ri));
  });

  // Groups: bounding box of members, grown to hold nested groups.
  const pad = (b) => ({ x: b.x - 16, y: b.y - 30, r: b.r + 16, b: b.b + 16 });
  const groups = spec.groups.map((g) => {
    const ps = g.nodes.map((id) => pos.get(id));
    return { ...g, bb: { x: Math.min(...ps.map((p) => p.x)), y: Math.min(...ps.map((p) => p.y)), r: Math.max(...ps.map((p) => p.x + p.w)), b: Math.max(...ps.map((p) => p.y + p.h)) } };
  });
  for (const g of groups) for (const c of groups) {
    if (c === g || !c.nodes.every((id) => g.nodes.includes(id))) continue;
    const p = pad(c.bb);
    g.bb = { x: Math.min(g.bb.x, p.x + 16), y: Math.min(g.bb.y, p.y + 30), r: Math.max(g.bb.r, p.r - 16), b: Math.max(g.bb.b, p.b - 16) };
  }
  for (const g of groups) g.rect = pad(g.bb);
  const hits = (a, b) => a.x < b.r && b.x < a.r && a.y < b.b && b.y < a.b;
  for (let i = 0; i < groups.length; i++) for (let j = i + 1; j < groups.length; j++) {
    const [a, b] = [groups[i], groups[j]];
    const nested = a.nodes.every((id) => b.nodes.includes(id)) || b.nodes.every((id) => a.nodes.includes(id));
    if (!nested && hits(a.rect, b.rect)) issues.push(`groups overlap: ${a.label} / ${b.label}`);
  }
  for (const g of groups) {
    for (const n of spec.nodes) {
      const p = pos.get(n.id);
      if (!g.nodes.includes(n.id) && hits(g.rect, p)) issues.push(`group "${g.label}" covers unrelated node ${n.id}`);
    }
  }

  // Ports. Adjacent edges leave/enter the facing side, spread when several share a node.
  const adj = spec.edges.filter((e) => !isLane(e));
  const outs = new Map(), ins = new Map();
  const add = (m, k, v) => m.set(k, [...(m.get(k) || []), v]);
  for (const e of adj) {
    const s = pos.get(e.from), t = pos.get(e.to);
    if (s.col === t.col) { e.vert = true; continue; }
    e.fwd = t.col > s.col;
    add(outs, e.from, e); add(ins, e.to, e);
  }
  for (const [id, list] of outs) {
    list.sort((a, b) => pos.get(a.to).cy - pos.get(b.to).cy);
    const p = pos.get(id);
    list.forEach((e, i) => { e.sy = p.y + p.h * (i + 1) / (list.length + 1); });
  }
  for (const [id, list] of ins) {
    list.sort((a, b) => pos.get(a.from).cy - pos.get(b.from).cy);
    const p = pos.get(id);
    list.forEach((e, i) => { e.ty = p.y + p.h * (i + 1) / (list.length + 1); });
  }
  // Lanes: long or backward edges travel above the diagram and drop onto the target's top.
  const laneOut = new Map(), laneIn = new Map();
  for (const e of lanes) { add(laneOut, e.from, e); add(laneIn, e.to, e); }
  lanes.forEach((e, i) => {
    e.laneY = TITLE_H + 6 + i * 18;
    const s = pos.get(e.from), t = pos.get(e.to);
    const so = laneOut.get(e.from), ti = laneIn.get(e.to);
    e.sx = s.x + s.w * (so.indexOf(e) + 1) / (so.length + 1);
    e.tx = t.x + t.w * (ti.indexOf(e) + 1) / (ti.length + 1);
    e.sy = s.y; e.ty = t.y;
  });

  // Checks
  const ids = spec.nodes.map((n) => n.id);
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
    if (hits(pos.get(ids[i]), pos.get(ids[j]))) issues.push(`nodes overlap: ${ids[i]} / ${ids[j]}`);
  }
  for (const n of spec.nodes) {
    const p = pos.get(n.id);
    if (p.x < 0 || p.x + p.w > W || p.y < top) issues.push(`node outside canvas: ${n.id}`);
  }
  for (const e of lanes) {
    for (const n of spec.nodes) {
      const p = pos.get(n.id);
      if (n.id !== e.from && p.col === pos.get(e.from).col && e.sx > p.x && e.sx < p.x + p.w && p.cy > e.laneY && p.y < e.sy) issues.push(`lane from ${e.from} passes through ${n.id}`);
      if (n.id !== e.to && p.col === pos.get(e.to).col && e.tx > p.x && e.tx < p.x + p.w && p.y > e.laneY && p.y < e.ty) issues.push(`lane to ${e.to} passes through ${n.id}`);
    }
  }
  for (const e of adj) {
    if (!e.vert) continue;
    const s = pos.get(e.from), t = pos.get(e.to);
    const [yTop, yBottom] = s.cy < t.cy ? [s.y + s.h, t.y] : [t.y + t.h, s.y];
    for (const n of spec.nodes) {
      const p = pos.get(n.id);
      if (n.id !== e.from && n.id !== e.to && p.col === s.col && p.y < yBottom && p.y + p.h > yTop) issues.push(`vertical edge ${e.from} to ${e.to} passes through ${n.id}`);
    }
  }

  for (const g of groups) W = Math.max(W, g.rect.r + 16);
  // The legend sits below every group box, never on its border.
  const legendTop = Math.max(top + contentH, ...groups.map((g) => g.rect.b)) + 10;
  const H = legendTop + LEGEND_H + 6;

  // Edge labels are recorded so that a collision with a group label can be reported.
  const labelBoxes = [];
  const putLabel = (x, y, text, w, beside = false) => {
    labelBoxes.push(beside
      ? { text, x0: x + 3, x1: x + 9 + w, y0: y - 10, y1: y + 5 }
      : { text, x0: x - w / 2 - 4, x1: x + w / 2 + 4, y0: y - 10, y1: y + 5 });
    return beside ? labelBeside(x, y, text, w) : labelOn(x, y, text, w);
  };
  const out = [];
  for (const g of [...groups].sort((a, b) => (b.rect.r - b.rect.x) * (b.rect.b - b.rect.y) - (a.rect.r - a.rect.x) * (a.rect.b - a.rect.y))) {
    const [stroke, fill] = GROUP_KIND[g.kind] || GROUP_KIND.region;
    out.push(`<rect x="${r(g.rect.x)}" y="${r(g.rect.y)}" width="${r(g.rect.r - g.rect.x)}" height="${r(g.rect.b - g.rect.y)}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="7 5"/>`);
    out.push(`<text x="${r(g.rect.x + 12)}" y="${r(g.rect.y + 18)}" class="t-group" fill="${stroke}">${esc(g.label)}</text>`);
  }
  const edgeLabels = [];
  for (const e of lanes) {
    out.push(`<path d="M${r(e.sx)},${r(e.sy)} V${r(e.laneY)} H${r(e.tx)} V${r(e.ty)}" stroke="${color(e)}"${e.style === 'dashed' ? ' class="edge dashed"' : ' class="edge"'} marker-end="url(#f-${e.tone || 'gray'})"/>`);
    if (e.label) edgeLabels.push(putLabel((e.sx + e.tx) / 2, e.laneY - 8, e.label, textW(e.label, 11)));
  }
  for (const e of adj) {
    const s = pos.get(e.from), t = pos.get(e.to);
    if (e.vert) {
      const x = s.x + s.w / 2;
      const [y0, y1] = s.cy < t.cy ? [s.y + s.h, t.y] : [s.y, t.y + t.h];
      out.push(`<path d="M${r(x)},${r(y0)} V${r(y1)}" stroke="${color(e)}"${e.style === 'dashed' ? ' class="edge dashed"' : ' class="edge"'} marker-end="url(#f-${e.tone || 'gray'})"/>`);
      // Beside the line next to the source end: clear of a group label above the target.
      if (e.label) edgeLabels.push(putLabel(x, s.cy < t.cy ? y0 + 12 : y1 - 12, e.label, textW(e.label, 11), true));
      continue;
    }
    const sx = e.fwd ? s.x + s.w : s.x, tx = e.fwd ? t.x : t.x + t.w;
    const trunk = sx + (tx - sx) * TRUNK;
    out.push(`<path d="M${r(sx)},${r(e.sy)} H${r(trunk)} V${r(e.ty)} H${r(tx)}" stroke="${color(e)}"${e.style === 'dashed' ? ' class="edge dashed"' : ' class="edge"'} marker-end="url(#f-${e.tone || 'gray'})"/>`);
    if (e.label) {
      const w = textW(e.label, 11), first = Math.abs(trunk - sx), last = Math.abs(tx - trunk);
      const seg = w + 12 <= first ? [sx, trunk] : w + 12 <= last ? [trunk, tx] : null;
      if (!seg) issues.push(`label "${e.label}" (${Math.ceil(w)}px) does not fit on its segments (${Math.ceil(first)} / ${Math.ceil(last)}px)`);
      const [a, b] = seg || [sx, trunk];
      edgeLabels.push(putLabel((a + b) / 2, e.fwd ? e.sy - 8 : e.ty - 8, e.label, w));
    }
  }
  out.push(...edgeLabels);
  for (const g of groups) {
    const gx = g.rect.x + 12, gy = g.rect.y + 8, gw = textW(g.label, 11);
    for (const box of labelBoxes) {
      if (box.x0 < gx + gw && gx < box.x1 && box.y0 < gy + 13 && gy < box.y1) issues.push(`label "${box.text}" overlaps group label "${g.label}"`);
    }
  }
  for (const n of spec.nodes) {
    const p = pos.get(n.id);
    const [fill, stroke] = TYPES[n.type] || TYPES.external;
    out.push(`<rect x="${r(p.x)}" y="${r(p.y)}" width="${r(p.w)}" height="${r(p.h)}" rx="8" fill="${fill}" stroke="${stroke}" class="box"/>`);
    out.push(`<text x="${r(p.x + p.w / 2)}" y="${r(p.cy + (n.sublabel ? -2 : 5))}" class="t-node">${esc(n.label)}</text>`);
    if (n.sublabel) out.push(`<text x="${r(p.x + p.w / 2)}" y="${r(p.cy + 17)}" class="t-sub">${esc(n.sublabel)}</text>`);
  }
  // Legend
  const counts = new Map();
  for (const n of spec.nodes) counts.set(n.type, (counts.get(n.type) || 0) + 1);
  let lx = PAD_X;
  const ly = legendTop + 34;
  out.push(`<text x="${r(lx)}" y="${r(ly - 17)}" style="font-size:13px;font-weight:700">图例</text>`);
  for (const [type, count] of counts) {
    const [fill, stroke] = TYPES[type] || TYPES.external;
    const name = spec.typeNames?.[type] || type;
    out.push(`<rect x="${r(lx)}" y="${r(ly - 9)}" width="16" height="11" rx="2.5" fill="${fill}" stroke="${stroke}"/>` +
      `<text x="${r(lx + 22)}" y="${r(ly + 1)}" class="t-legend">${esc(name)} ${count}</text>`);
    lx += 22 + textW(`${name} ${count}`, 11) + 26;
  }
  return { svg: frame(spec.title, W, H, out.join('')), report: { type: 'architecture', canvas: [r(W), r(H)], nodes: spec.nodes.length, edges: spec.edges.length, groups: groups.length, issues } };
}

// ---------------------------------------------------------------- sequence
function renderSequence(spec) {
  const issues = [];
  const PAD_X = 48, BOX_H = 54, GAP = 56, STEP = 42, TITLE_H = 56, LEGEND_H = 42;
  const byId = new Map(spec.participants.map((p) => [p.id, p]));
  for (const m of spec.messages) for (const id of [m.from, m.to]) if (!byId.has(id)) issues.push(`unknown participant in message: ${id}`);
  const boxW = (p) => Math.max(112, Math.ceil(Math.max(textW(p.label, 13), textW(p.sublabel || '', 11)) + 28));
  const x = new Map();
  let cx = PAD_X;
  for (const p of spec.participants) { x.set(p.id, cx + boxW(p) / 2); cx += boxW(p) + GAP; }
  const W = cx - GAP + PAD_X;
  const top = TITLE_H, bottom = top + BOX_H + 24 + spec.messages.length * STEP;
  const H = bottom + LEGEND_H;
  const y = (i) => top + BOX_H + 24 + i * STEP;

  // Activation bars: a synchronous call opens one on the receiver, its return closes it.
  const stack = new Map(spec.participants.map((p) => [p.id, []]));
  const bars = [];
  for (let i = 0; i < spec.messages.length; i++) {
    const m = spec.messages[i];
    if (m.kind === 'sync') { stack.get(m.to).push({ d: stack.get(m.to).length, y0: y(i) }); m.openTo = stack.get(m.to).length; }
    if (m.kind === 'return') {
      const st = stack.get(m.from);
      const b = st.pop();
      if (!b) issues.push(`return without an open call from ${m.from} at message ${i + 1}`);
      else bars.push({ id: m.from, d: b.d, y0: b.y0, y1: y(i) });
    }
  }
  for (const [id, st] of stack) if (st.length) issues.push(`call to ${id} is never returned`);
  const depthAt = (id, i) => { // number of bars open on id at message i
    let d = 0;
    for (const b of bars) if (b.id === id && b.y0 <= y(i) && b.y1 >= y(i)) d++;
    return d;
  };

  const out = [];
  for (const p of spec.participants) {
    const bx = x.get(p.id) - boxW(p) / 2;
    const [fill, stroke] = TYPES[p.type] || TYPES.external;
    out.push(`<line x1="${r(x.get(p.id))}" y1="${r(top + BOX_H)}" x2="${r(x.get(p.id))}" y2="${r(bottom)}" class="life"/>`);
    out.push(`<rect x="${r(bx)}" y="${r(top)}" width="${r(boxW(p))}" height="${BOX_H}" rx="8" fill="${fill}" stroke="${stroke}" class="box"/>`);
    out.push(`<text x="${r(x.get(p.id))}" y="${r(top + 24)}" class="t-part">${esc(p.label)}</text>`);
    if (p.sublabel) out.push(`<text x="${r(x.get(p.id))}" y="${r(top + 41)}" class="t-sub">${esc(p.sublabel)}</text>`);
  }
  for (const b of bars) {
    const bx = x.get(b.id) + b.d * 8 - 5;
    out.push(`<rect x="${r(bx)}" y="${r(b.y0 - 6)}" width="10" height="${r(b.y1 - b.y0 + 12)}" class="act"/>`);
  }
  const labels = [];
  spec.messages.forEach((m, i) => {
    const xf = x.get(m.from), xt = x.get(m.to), dir = xt >= xf ? 1 : -1;
    const dFrom = depthAt(m.from, i), dTo = depthAt(m.to, i) + (m.kind === 'sync' ? 1 : 0);
    const x0 = xf + (dFrom ? (dFrom - 1) * 8 + dir * 5 : 0);
    const x1 = xt + (dTo ? (dTo - 1) * 8 - dir * 5 : 0);
    const open = m.kind !== 'sync';
    out.push(`<line x1="${r(x0)}" y1="${r(y(i))}" x2="${r(x1)}" y2="${r(y(i))}" stroke="${color(m)}"${m.kind === 'return' ? ' class="edge dashed"' : ' class="edge"'} marker-end="url(#${open ? 'o' : 'f'}-${m.tone || 'gray'})"/>`);
    if (m.label) {
      const w = textW(m.label, 11), span = Math.abs(x1 - x0);
      if (w + 10 > span) issues.push(`message label "${m.label}" (${Math.ceil(w)}px) is wider than its arrow (${Math.ceil(span)}px)`);
      labels.push(labelOn((x0 + x1) / 2, y(i) - 8, m.label, w));
    }
  });
  out.push(...labels);
  let lx = PAD_X;
  const ly = bottom + 24;
  const sample = (text, kind) => {
    const open = kind !== 'sync';
    out.push(`<line x1="${r(lx)}" y1="${r(ly - 4)}" x2="${r(lx + 34)}" y2="${r(ly - 4)}" stroke="${LINE}"${kind === 'return' ? ' class="edge dashed"' : ' class="edge"'} marker-end="url(#${open ? 'o' : 'f'}-gray)"/>` +
      `<text x="${r(lx + 42)}" y="${r(ly)}" class="t-legend">${esc(text)}</text>`);
    lx += 42 + textW(text, 11) + 30;
  };
  sample('同步调用', 'sync'); sample('返回', 'return'); sample('异步消息', 'async');
  return { svg: frame(spec.title, W, H, out.join('')), report: { type: 'sequence', canvas: [r(W), r(H)], participants: spec.participants.length, messages: spec.messages.length, issues } };
}

const [specPath, outPath] = process.argv.slice(2);
if (!specPath || !outPath) { console.error('usage: node render.mjs <spec.json> <out.svg>'); process.exit(2); }
const spec = JSON.parse(readFileSync(specPath, 'utf8'));
const result = spec.diagram === 'sequence' ? renderSequence(spec) : renderArchitecture(spec);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, result.svg, 'utf8');
console.log(JSON.stringify({ ...result.report, output: outPath, bytes: Buffer.byteLength(result.svg) }));
process.exit(result.report.issues.length ? 1 : 0);
