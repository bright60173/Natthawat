// ตอนที่ 4 — แม่พระแห่งตะเกียง (ส่วน A: ฉาก 41–43). Subtitle order must match voice_lines.json.
'use strict';
const T4 = (lines, o) => titleCard(lines, Object.assign({ blur: 18, glow: 'rgba(255,200,100,0.6)' }, o));
const E = Math.PI / 2, Wd = -Math.PI / 2, N = Math.PI;
const MG = (base, ov = {}) => { const r = {}; for (const k in base) r[k] = Object.assign({}, base[k], ov[k] || {}); for (const k in ov) if (!(k in base)) r[k] = ov[k]; return r; };
const HT = { ren: 1.5, mira: 1.5, jax: 1.2, theo: 1.65, sol: 1.78, el: 0.95, ves: 1.8, marta: 1.4, pip: 0.9, gran: 1.2, v0: 1.55, v1: 1.5, v2: 1.5, v4: 1.5, v5: 1.5, lw0: 1.5, lw1: 1.4, col: 1.6, her: 1.8 };
const Dl = (txt, x = 0) => +Math.max(3.2, [...txt].length * 0.115 + 1.8 + x).toFixed(1);
// camera from a static layout: in front of target t, on the side of f
const mkCam = (base, o) => { const [tx, tz] = base[o.t].p, [fx, fz] = base[o.f].p; let ux = fx - tx, uz = fz - tz; const Ln = Math.hypot(ux, uz) || 1; ux /= Ln; uz /= Ln;
  const d = Math.min(o.d, Ln * 0.7), s = o.s, px = -uz, pz = ux, hl = o.hl == null ? (HT[o.t] || 1.4) : o.hl, h = o.h == null ? hl + 0.03 : o.h, dr = o.dr == null ? 0.07 : o.dr;
  const p = [tx + ux * d + px * s, h, tz + uz * d + pz * s]; const ty = o.ty == null ? (base[o.t].y || 0) : o.ty;
  return { p: [p[0], p[1] + ty, p[2]], p2: [p[0] - ux * dr + px * dr * 0.5, p[1] + ty + 0.01, p[2] - uz * dr + pz * dr * 0.5], l: [tx, hl + ty, tz], fov: o.fov || 28 }; };
// camera styles for dialogue: 'c' close-up, 'o' over the listener's shoulder, 't' two-shot from the side, 'w' wider front shot
const clampP = (p, b) => b ? [Math.max(b[0], Math.min(b[1], p[0])), p[1], Math.max(b[2], Math.min(b[3], p[2]))] : p;
const mkCam2 = (base, o) => { const st = o.st || 'c'; if (st === 'c') return mkCam(base, o);
  const [tx, tz] = base[o.t].p, [fx, fz] = base[o.f].p; const Ln = Math.hypot(fx - tx, fz - tz) || 1; let ux = (fx - tx) / Ln, uz = (fz - tz) / Ln; const px = -uz, pz = ux; const ty = base[o.t].y || 0, hl = o.hl == null ? (HT[o.t] || 1.4) : o.hl;
  if (st === 'o') { const d = 1.7 + 0.2 * (o.k || 0), s = (o.s > 0 ? 1 : -1) * 0.85; const p = clampP([fx + ux * d + px * s, hl + 0.12 + ty, fz + uz * d + pz * s], o.bnd); if (Math.hypot(p[0] - fx, p[2] - fz) < 0.7) return mkCam(base, Object.assign({}, o, { st: 'c' })); return { p, p2: [p[0] + ux * 0.1, p[1], p[2] + uz * 0.1], l: [tx, hl - 0.05 + ty, tz], fov: o.fov || 30 }; }
  const mx = (tx + fx) / 2, mz = (tz + fz) / 2, dd = Math.max(2.4, Ln * 1.15) * (st === 'w' ? 1.5 : 1); const a = [mx + px * dd, mz + pz * dd], b = [mx - px * dd, mz - pz * dd]; const sel = Math.hypot(a[0], a[1]) < Math.hypot(b[0], b[1]) ? a : b;
  const p = clampP([sel[0], 1.45 + ty, sel[1]], o.bnd); return { p, p2: [p[0] - ux * 0.25, p[1] + 0.02, p[2] - uz * 0.25], l: [mx, 1.3 + ty, mz], fov: (o.fov || 28) + (st === 'w' ? 8 : 6) }; };
const STY = ['c', 'o', 't', 'c', 'o', 'w'];
// dialogue rows -> shots. row: [who, txt, to, camOpts, actorOverrides, shotOverrides]
const DLG = (base, rows, sd = {}, key = [0xffd890, 1.5]) => rows.map((r, i) => { const [who, txt, to, co = {}, ov = {}, so = {}] = r; const id = co.t || who.replace(/^@/, ''); const vs = ((i % 2) ? 1 : -1) * (0.32 + 0.13 * (i % 3));
  const cam = mkCam2(base, Object.assign({ t: id, f: to, d: 1.25 + 0.3 * (i % 3), s: vs, fov: 26 + 2 * (i % 4), st: STY[(i + (sd.sty || 0)) % STY.length], k: i % 3, bnd: sd.bnd || ((sd.shot || {}).set === 'lamphouse' ? [-5.8, 5.8, -4.5, 4.5] : [-60, 100, -5.3, 5.3]) }, co)); const A = MG(base, ov); if (sd.extra) for (const k in sd.extra) if (!(k in A)) A[k] = sd.extra[k];
  if (A[id]) { const o2 = ov[id] || {}; /* speaker talks, faces the listener by coordinates (no mutual id references) */ A[id] = Object.assign({}, A[id], { a: o2.a || 'talk', f: o2.f != null ? o2.f : base[to].p }); }
  if (A[to] && !(ov[to] && ov[to].f != null)) A[to] = Object.assign({}, A[to], { f: id });
  return Object.assign({ d: Dl(txt), set: 'valen', L: 'valen', Lk: 0.7, m: 'tension', st: { dust: 1 }, sub: [[who, txt, 0.6]], A, cam,
    fx: (F, lt) => { F.light(0, key[0], key[1], cam.p[0], cam.p[1] + 0.35, cam.p[2], 9); if (sd.fx) sd.fx(F, lt); } }, sd.shot || {}, so); });
const LP = x => LAMPS4.find(l => Math.abs(l.x - x) < 0.1);
const LB4 = LP(-3.5), LA4 = LP(-10), LC4 = LP(-16.5), LD4 = LP(-23), LE4 = LP(3), LF4 = LP(9.5);
const HITF = (F, lt, t0, x, y, z, o) => FX.impact(F, V3(x, y, z), lt, t0, o);

// ============ ฉาก 41: ข้อเสนอของแม่พระ ============
const B41 = { ren: { p: [-8.2, 0.2], a: 'stance', f: [-5.4, 1.4] }, el: { p: [-8.9, -0.2], a: 'cower', R: 'lantern' }, sol: { p: [-5.4, 1.4], a: 'idle', f: [-8.2, 0.2] } };
const beamsR = (F, k) => { const p = F.joint('ren', 'torso'); p.y += 0.3; FX.beam(F, 'ba', LA4, p, k); FX.beam(F, 'bb', LB4, p, k); FX.beam(F, 'bc', LC4, p, k); };
const fx41 = (F, lt) => { beamsR(F, 0.55); FX.sol(F, lt, 0.8); };
const BX41 = Object.assign({}, B41, { mira: { p: [-12.6, -1.8], a: 'idle', f: E }, jax: { p: [-13.8, 1.4], a: 'idle', f: E }, theo: { p: [-12.2, 2.6], a: 'idle', f: E, R: 'pole' } });
const S41 = { bnd: [-60, 100, -3.4, 4.2], fx: fx41, shot: { st: { dust: 1, street: 0.15 }, Lk: 0.7, m: 'villain' } };
const R41 = DLG(B41, [
  ['ren', 'ผมไม่เคยยืมอะไรจากคุณเลยครับ', 'sol', { d: 1.5, fov: 28 }],
  ['sol', 'เจ้าไม่ได้ยืม เจ้าเกิดมาแล้วทิ้งภาระไว้ให้คนอื่นแบก', 'ren', { d: 1.6, fov: 28 }],
  ['sol', 'สิบเจ็ดปี ข้าเดินออกไปนอกเมืองทุกวัน เก็บแดดใส่ขวดกลับมา ให้เด็ก ๆ ที่นี่ได้มีแสงดู', 'ren', { d: 1.9, fov: 30 }],
  ['sol', 'ข้าไม่เอาเงินเจ้าหรอก ข้าขอแค่ให้เจ้าออกไปจากเมืองนี้ก่อนรุ่งเช้า', 'ren', { d: 1.7, fov: 26 }],
  ['ren', 'คุณไม่ได้จะจับผมส่งให้ราชันเงาหรือครับ', 'sol', { d: 1.4, fov: 28 }],
  ['sol', 'ราชันเงาก็เป็นลูกค้าของข้าคนหนึ่ง ข้าไม่สนว่าเจ้าจะไปไหน ขอแค่ไม่ใช่ที่นี่', 'ren', { d: 1.8, fov: 28 }],
  ['ren', 'คุณกลัวว่าถ้าตะวันกลับมา เมืองนี้จะไม่ต้องการคุณอีก ใช่ไหมครับ', 'sol', { d: 1.3, fov: 24, dr: 0.12 }],
  ['sol', 'ข้าไม่ได้กลัว ข้ากำลังคิดบัญชี', 'ren', { d: 1.4, fov: 24, dr: 0.12 }, {}, { m: 'dread' }],
], S41);
scene({ id: 41, title: 'ข้อเสนอของแม่พระ', shots: [
  { d: 6.5, set: 'valen', L: 'valen', Lk: 0.7, m: 'villain', fadeIn: 1, keep: 1, st: { dust: 1, street: 0.15 }, sfx: [[0, 'nightwind', 0.5], [0.6, 'choir', 0.4]],
    A: { ren: B41.ren, el: B41.el, sol: B41.sol }, cam: { p: [-12.5, 4.2, -2.4], p2: [-11.6, 3.7, -2.0], l: [-6.8, 1.2, 0.8], fov: 40 }, fx: (F, lt) => { beamsR(F, 1); FX.sol(F, lt, 1); },
    title: T4([['ต่อจากตอนที่แล้ว', 38, '#e8e0d8', 330, 500]], { at: 0.6 }) },
  R41[0], R41[1], R41[2],
  { d: 5, set: 'valen', L: 'valen', Lk: 0.7, m: 'villain', keep: 1, st: { dust: 1, street: 0.15 }, sfx: [[0.8, 'cloth', 0.4]],
    A: MG(B41, { el: { a: [[0, 'cower'], [1.2, 'hold']], look: 'sol' } }), cam: { p: [-8.2, 0.85, -1.7], p2: [-8.3, 0.85, -1.6], l: [-8.9, 0.8, -0.2], fov: 30 }, fx: fx41 },
  R41[3], R41[4], R41[5], R41[6],
  { d: 4.5, set: 'valen', L: 'valen', Lk: 0.7, m: 'dread', keep: 1, st: { dust: 1, street: 0.15 }, sfx: [[0.4, 'heartbeat', 0.6]],
    A: MG(B41, { sol: { a: 'idle', hx: 0.12 } }), cam: mkCam(B41, { t: 'sol', f: 'ren', d: 1.2, s: -0.35, hl: 1.7, fov: 22 }), fx: fx41 },
  R41[7],
  { d: 5, set: 'valen', L: 'valen', Lk: 0.7, m: 'tension', keep: 1, st: { dust: 1, street: 0.15 }, sfx: [[0.2, 'steps', 0.6], [0.4, 'runsteps', 0.7], [2.6, 'bell', 0.5]],
    A: { ren: Object.assign({}, B41.ren, { f: Wd }), el: B41.el, sol: B41.sol, mira: { p: [-19, -1.8], p2: [-12.6, -1.8], t: [0, 3.2], a: [[0, 'run'], [3.2, 'idle']], f: E }, jax: { p: [-20, 1.4], p2: [-13.8, 1.4], t: [0, 3.6], a: [[0, 'run'], [3.6, 'idle']], f: E, ph: 2 }, theo: { p: [-19.5, 2.6], p2: [-12.2, 2.6], t: [0, 4], a: [[0, 'walk'], [4, 'idle']], f: E, R: 'pole' } },
    cam: { p: [-6.5, 1.5, -1.8], p2: [-6.8, 1.5, -1.6], l: [-14, 1.2, 0.6], fov: 38 }, fx: fx41 },
  ...DLG(BX41, [
    ['mira', 'เรน! อย่าไปตอบเธอ ถอยออกมาก่อน', 'ren', { t: 'mira', f: 'ren', d: 1.5 }, { mira: { a: 'talk' }, jax: { a: 'idle' } }],
    ['jax', 'บอกแล้วไงว่าอย่ายุ่งกับย่านนี้ ตะเกียงทุกดวงที่นี่เป็นของแม่พระ', 'ren', { d: 1.4 }, {}, {}],
    ['theo', 'โซเลน ในย่านนี้มีเด็กนอนอยู่ ถ้าจะสู้ก็ไปสู้ที่อื่น', 'sol', { d: 1.7, fov: 30 }],
    ['sol', 'ธีโอ ข้าให้แสงเจ้ามาสิบเจ็ดปี เจ้าอยากให้ข้าเก็บคืนหรือ', 'theo', { d: 2.2, fov: 32 }],
    ['theo', 'ข้าจ่ายแสงของเจ้าครบทุกเดือน อย่ามาพูดเรื่องบุญคุณกับข้า', 'sol', { d: 1.7, fov: 28 }],
  ], S41),
  { d: 4, set: 'valen', L: 'valen', Lk: 0.7, m: 'tension', keep: 1, st: { dust: 1, street: 0.15 }, sfx: [[0.3, 'cloth', 0.4], [0.9, 'runsteps', 0.5]],
    A: MG(BX41, { el: { p: [-8.9, -0.2], p2: [-12.4, 2.0], t: [0.4, 2.6], a: [[0, 'cower'], [0.4, 'run']], f: Wd, R: 'lantern' }, mira: { a: 'idle', f: 'sol' }, jax: { a: 'idle', f: 'sol' } }),
    cam: { p: [-10.6, 1.0, 0.2], p2: [-11.4, 1.0, 0.8], l: [-12.2, 0.8, 1.8], fov: 34 }, fx: fx41 },
  ...DLG(BX41, [
    ['sol', 'งั้นก็ยืนดูให้ดี เด็กไฟดำ เมืองนี้ไม่มีมุมไหนที่ข้ามองไม่เห็น', 'ren', { d: 1.9, fov: 28 }, { sol: { a: [[0, 'talk'], [3.0, 'castup']] } }, { sfx: [[3.4, 'flare', 0.8], [3.5, 'boom', 0.6]], fadeOut: 0.4, keep: 1 }],
  ], S41),
] });

// ============ ฉาก 42: ตาทุกดวง (ศึกครั้งแรก — ตะเกียงติดทั้งถนน) ============
const F42 = (o = {}) => Object.assign({ set: 'valen', L: 'valen', Lk: 0.85, m: 'battle', keep: 1, st: { dust: 1, street: (lt) => Math.min(1, 0.15 + lt * 1.5) } }, o);
const RN = [-8.2, 0.2], MR = [-11.6, -1.7], JX = [-12.6, 1.5];
const sIn = (F, lt, t0, lamp) => { const a = actor('sol'); if (a) a.g.visible = lt > t0; FX.glow(F, 'inl', lamp, 4 * clamp(1 - Math.abs(lt - t0) / 0.35), 0xfff4d0, 0.9); };
const BAS42 = { ren: { p: RN, a: 'stance', f: [-5.4, 1.4], eye: 'gold' }, mira: { p: MR, a: 'cast', f: RN, R: 'staff' }, jax: { p: JX, a: 'crouch', f: RN }, theo: { p: [-13.6, 2.7], a: 'guard', f: RN, R: 'pole' } };
scene({ id: 42, title: 'ตาทุกดวง', shots: [
  F42({ d: 5.5, flash: [[0.2, 0.5, '#fff2c8']], sfx: [[0.1, 'flare', 0.9], [0.2, 'boom', 0.7]], sub: [['@โซเลน', 'ตะเกียงทุกดวงบนถนนนี้ คือตาของข้า', 0.6]],
    A: { ren: BAS42.ren, mira: BAS42.mira, jax: BAS42.jax, sol: { p: [-5.4, 1.4], a: 'castup', f: RN } },
    cam: { p: [-14.5, 4.6, 0.2], p2: [-12.5, 4.0, 0.4], l: [-6.5, 1.4, 0.2], fov: 42 }, fx: (F, lt) => { FX.sol(F, lt, 1); FX.lamps(F, 'lm', [LA4, LB4, LC4, LD4, LE4], V3(-7, 1.2, 0.5), clamp(lt / 0.6)); F.shake = lt < 0.5 ? 0.03 : 0; } }),
  F42({ d: 3.5, sfx: [[0.3, 'whoosh', 0.9]], sub: [['mira', 'แยกกัน! อย่ายืนใกล้ตะเกียง', 0.5]], A: MG(BAS42, { mira: { a: 'talk' } }), cam: { p: [-10.2, 1.5, -2.6], p2: [-10.5, 1.5, -2.4], l: [-11.6, 1.5, -1.7], fov: 30 }, fx: F => F.light(0, 0xffd890, 1.5, -10.4, 1.9, -2.6, 8) }),
  F42({ d: 1.7, sfx: [[0.05, 'dash', 1], [0.2, 'runsteps', 0.7]], A: { ren: { p: RN, p2: [-6.0, 1.2], t: [0.05, 0.7], a: [[0, 'stance'], [0.05, 'dash']], f: [-5.4, 1.4], eye: 'gold' }, sol: { p: [-5.4, 1.4], a: 'stance', f: RN } },
    cam: { p: [-9.5, 0.9, 3.4], p2: [-8.0, 0.9, 3.0], l: [-6.2, 1.2, 1.0], fov: 40 }, fx: (F, lt) => { FX.renArm(F, lt, 0.8); FX.sol(F, lt, 0.9); F.lines = 0.25; } }),
  F42({ d: 1.5, imp: [0.3], sfx: [[0.28, 'punch', 0.9], [0.32, 'whoosh', 0.8]], A: { ren: { p: [-6.0, 1.2], a: 'punch', f: [-5.4, 1.4], eye: 'gold' }, sol: { p: [-5.4, 1.4], a: 'stance', f: RN } },
    cam: { p: [-6.6, 1.5, 3.6], p2: [-6.2, 1.5, 3.2], l: [-5.7, 1.5, 1.3], fov: 34 }, fx: (F, lt) => { FX.renArm(F, lt, 1); const a = actor('sol'); if (a) a.g.visible = lt < 0.3; HITF(F, lt, 0.3, -5.5, 1.5, 1.3, { col: 0xfff0b8, gcol: 0xffe090, r: 6 }); FX.glow(F, 'lampd', LB4, 5 * clamp((lt - 0.3) / 0.15) * clamp(1 - (lt - 0.45) / 0.8), 0xfff4d0, 0.9); } }),
  F42({ d: 2.4, sfx: [[0.1, 'whoosh', 0.8], [0.3, 'steps', 0.4]], sub: [['jax', 'พี่! เธอหายไปแล้ว!', 0.2]], A: { ren: { p: [-6.0, 1.2], a: 'stance', f: [-5.4, 1.4], eye: 'gold' }, jax: { p: JX, a: 'talk', f: RN }, sol: { p: [-3.9, 2.7], a: 'idle', f: [-6.0, 1.2] } },
    cam: { p: [-14.0, 1.8, 0.3], p2: [-13.4, 1.8, 0.1], l: [-6.2, 1.3, 1.6], fov: 34 }, fx: (F, lt) => { sIn(F, lt, 0.1, LB4); FX.sol(F, lt, clamp(lt / 0.4)); } }),
  F42({ d: 4.5, flash: [[0.4, 0.4, '#fff2c8']], sfx: [[0.3, 'flare', 0.8], [0.4, 'slash', 0.9]], sub: [['@โซเลน', 'ข้าอยู่ตรงนี้... และตรงนั้น...', 0.2]],
    A: { ren: { p: [-6.0, 1.2], a: [[0, 'stance'], [0.5, 'block']], f: [-3.9, 2.7], eye: 'gold' }, sol: { p: [-3.9, 2.7], a: 'slash', f: [-6.0, 1.2] } },
    cam: { p: [-7.6, 1.2, 4.2], p2: [-7.2, 1.3, 3.8], l: [-4.8, 1.5, 2.1], fov: 36 }, fx: (F, lt) => { FX.renArm(F, lt, 0.7); FX.sol(F, lt, 1); FX.sword(F, lt, clamp((lt - 0.2) / 0.2)); HITF(F, lt, 0.45, -5.2, 1.5, 1.9, { col: 0xfff0b8, gcol: 0xffe090, r: 8, g: 3, shake: 0.2 }); } }),
  F42({ d: 1.4, sfx: [[0.05, 'flare', 0.7], [0.15, 'slash', 0.9]], A: { ren: { p: [-6.0, 1.2], a: 'dodge', f: [-8, -1], eye: 'gold' }, sol: { p: [-9.5, -2.3], a: 'slash2', f: [-6.0, 1.2] } },
    cam: { p: [-4.2, 1.5, -2.8], p2: [-4.8, 1.5, -2.4], l: [-7.2, 1.3, 0.0], fov: 40 }, fx: (F, lt) => { sIn(F, lt, 0.05, LA4); FX.sol(F, lt, 1); FX.sword(F, lt, clamp((lt - 0.1) / 0.1)); FX.arc(F, 'ar', V3(-8, 1.4, -1), 1.4, lt, 0.2, { col: 0xffe090, tilt: [-0.4, 0.3, 0.9], life: 0.3 }); } }),
  F42({ d: 3.5, sfx: [[0.2, 'whoosh', 0.8], [0.4, 'cast', 0.4]], sub: [['mira', 'น้ำของฉันตามไม่ทัน แสงมันเร็วเกินไป', 0.4]],
    A: { mira: { p: MR, a: [[0, 'cast'], [0.3, 'cast2']], f: [-9.5, -2.3], R: 'staff' } }, cam: { p: [-9.6, 1.3, -0.9], p2: [-9.8, 1.4, -1.1], l: [-11.6, 1.4, -1.7], fov: 30 }, fx: (F, lt) => { F.light(0, 0x4ab8ff, 2.4, -11.4, 1.6, -1.6, 7); FX.circle(F, 'ci', V3(MR[0], 0, MR[1]), 1.8, 0x4ab8ff, 0.8, lt * 2); } }),
  F42({ d: 2.0, sfx: [[0.1, 'splash', 0.6], [0.5, 'flare', 0.9], [0.6, 'impact', 0.9]], A: { mira: { p: MR, a: 'cast2', f: [-8, 0], R: 'staff' }, ren: { p: [-8.0, 0.4], a: 'block', f: [-10, 1], eye: 'gold' }, sol: { p: [-16.5, 2.7], a: 'castup', f: [-8, 0.4] } },
    cam: { p: [-12.4, 2.0, -3.4], p2: [-11.2, 1.8, -3.0], l: [-9.6, 1.2, 0.9], fov: 38 }, fx: (F, lt) => { sIn(F, lt, 0.1, LC4); FX.sol(F, lt, 1); FX.lamps(F, 'lm', [LC4], V3(-8.0, 1.2, 0.4), clamp((lt - 0.4) / 0.2)); FX.circle(F, 'ci', V3(-9.6, 0, -1.2), 2.2, 0x4ab8ff, 0.8 * clamp(1 - (lt - 0.5) / 0.5), lt * 2); HITF(F, lt, 0.6, -8.4, 1.3, 0.2, { col: 0xfff0b8, r: 6 }); } }),
  F42({ d: 4.5, sfx: [[0.3, 'gasp', 0.5]], sub: [['ren', 'ผมสู้กับคนที่ไม่มีตัวตนไม่ได้', 0.5]], A: { ren: { p: [-8.0, 0.4], a: 'talk', f: [-16.5, 2.7], eye: 'gold', hx: -0.1 } }, cam: mkCam({ ren: { p: [-8.0, 0.4] }, x: { p: [-11, 1.5] } }, { t: 'ren', f: 'x', d: 1.5, s: 0.4, fov: 24 }), fx: F => F.light(0, 0xffd890, 1.6, -9.6, 1.9, 0.9, 8) }),
  F42({ d: 4.8, sfx: [[0.2, 'laugh', 0.2]], sub: [['@โซเลน', 'เจ้าไม่เคยจับแสงได้ และไม่มีวันจับได้', 0.3]],
    A: { ren: { p: [-8.0, 0.4], a: 'stance', f: [-16.5, 2.7], eye: 'gold' }, sol: { p: [-3.9, 2.7], a: 'talk', f: RN } }, cam: { p: [-6.6, 1.9, 1.0], p2: [-6.3, 1.9, 1.3], l: [-3.9, 1.75, 2.6], fov: 26 }, fx: (F, lt) => { sIn(F, lt, 0.0, LB4); FX.sol(F, lt, 1); } }),
  F42({ d: 3.2, sfx: [[0.4, 'clunk', 0.5], [0.5, 'sizzle', 0.5]], sub: [['jax', 'งั้นก็ขโมยตะเกียงมันซะเลย!', 0.15]],
    A: { jax: { p: [-14.4, -0.5], p2: [-11.2, -2.5], t: [0, 0.9], a: [[0, 'run'], [0.9, 'point']], f: [-10, -3.5] }, ren: { p: [-8.0, 0.4], a: 'stance', f: [-10, -3.5] } }, cam: { p: [-13.6, 1.0, -4.6], p2: [-12.8, 1.1, -4.0], l: [-11.0, 1.4, -2.8], fov: 34 },
    fx: (F, lt) => { const h = F.joint('jax', 'handR'); const k = clamp((lt - 1.0) / 0.2) * clamp(1 - (lt - 1.4) / 0.4); FX.glow(F, 'pk', h, 0.6 * k, 0x40e0c0, 0.7); FX.ring(F, 'pkr', V3(h.x, h.y, h.z), lt, 1.0, { r: 0.8, life: 0.6, col: 0x40e0c0 }); } }),
  F42({ d: 2.2, st: { dust: 1, street: 1, off: [[-10.2, -9.8]] }, sfx: [[0.1, 'whoosh', 0.8], [0.7, 'gasp', 0.5]], sub: [['jax', 'เฮ้ย! ดวงนั้นหายไปแล้ว!', 0.2]],
    A: { jax: { p: [-11.2, -2.5], a: 'talk', f: [-10, -3.5] } }, cam: { p: [-11.8, 1.6, 0.5], p2: [-11.4, 1.7, 0.2], l: [-10.0, 2.7, -3.5], fov: 34 }, fx: F => F.light(0, 0xffd890, 1.4, -12, 2.4, 0.4, 8) }),
  F42({ d: 4.2, sfx: [[0.2, 'flare', 0.8], [1.2, 'flare', 0.6]], sub: [['mira', 'เธอใช้ตะเกียงเป็นประตูเดินทาง!', 0.3]], st: { dust: 1, street: 1, off: [[-10.2, -9.8]] },
    A: { mira: { p: MR, a: 'talk', f: [-10, -3.5], R: 'staff' }, sol: { p: [-3.9, 2.7], a: 'idle', f: RN } }, cam: mkCam({ mira: { p: MR }, x: { p: [-9, 0.5] } }, { t: 'mira', f: 'x', d: 1.4, s: -0.4, fov: 26 }), fx: F => F.light(0, 0xffd890, 1.6, -9.6, 2.0, -1.0, 8) }),
  F42({ d: 3.8, sfx: [[0.3, 'laugh', 0.2], [0.4, 'steps', 0.3]], sub: [['@โซเลน', 'ฉลาดนี่ แต่ถนนนี้มีตะเกียงสองร้อยดวง', 0.3]], st: { dust: 1, street: 1, off: [[-10.2, -9.8]] },
    A: { sol: { p: [-3.9, 2.7], a: 'talk', f: RN } }, cam: { p: [-6.4, 1.85, 0.6], p2: [-6.1, 1.85, 0.9], l: [-3.9, 1.75, 2.6], fov: 26 }, fx: (F, lt) => FX.sol(F, lt, 1) }),
  F42({ d: 3.6, st: { dust: 1, street: 1, off: [[-10.2, -9.8]] }, imp: [1.0], flash: [[1.0, 0.35, '#fff2c8']], sfx: [[0.3, 'flare', 0.9], [0.9, 'boom', 0.8], [1.0, 'impact', 1], [1.6, 'tumble', 0.8]],
    A: { ren: { p: RN, p2: [-10.4, 0.4], t: [1.0, 1.9], a: [[0, 'stance'], [0.9, 'hit'], [1.5, 'fall']], f: [-5, 1], eye: 'gold', e: 'out' }, sol: { p: [-3.9, 2.7], a: 'castup', f: RN } },
    cam: { p: [-12.6, 2.2, -2.2], p2: [-11.4, 2.0, -1.6], l: [-8.0, 1.0, 0.6], fov: 40 }, fx: (F, lt) => { FX.sol(F, lt, 1); FX.lamps(F, 'lm', [LA4, LB4, LC4, LD4, LE4, LF4].filter(l => l !== LA4), V3(-8, 1.2, 0.3), clamp((lt - 0.4) / 0.4) * clamp(1 - (lt - 1.2) / 0.6)); HITF(F, lt, 1.0, -8.2, 1.2, 0.3, { col: 0xfff0b8, gcol: 0xffe090, r: 10, g: 4, shake: 0.35 }); } }),
  F42({ d: 2.6, sfx: [[0.1, 'whoosh', 0.6]], sub: [['mira', 'เรน!', 0.2]], A: { mira: { p: [-10.8, -1.0], a: 'talk', f: [-10.4, 0.4], R: 'staff' }, ren: { p: [-10.4, 0.4], a: 'lie', f: E } }, cam: mkCam({ mira: { p: [-10.8, -1.0] }, x: { p: [-9.5, 1.5] } }, { t: 'mira', f: 'x', d: 1.3, s: 0.4, fov: 26 }), fx: F => F.light(0, 0xffd890, 1.5, -9.6, 2.0, -0.2, 8) }),
  F42({ d: 4.2, sfx: [[0.2, 'cloth', 0.5], [1.2, 'gasp', 0.5]], sub: [['ren', 'ยังไหว... แค่ถูกไหม้นิดหน่อย', 0.6]], A: { ren: { p: [-10.4, 0.4], a: [[0, 'lie'], [0.8, 'situp'], [2.0, 'getup']], f: [-6, 1.5], eye: 'gold', hx: 0.1 }, mira: { p: [-10.8, -1.0], a: 'kneel', f: [-10.4, 0.4], R: 'staff' } },
    cam: { p: [-9.0, 1.3, 1.7], p2: [-9.2, 1.4, 1.5], l: [-10.4, 0.8, 0.4], fov: 32 }, fx: F => F.light(0, 0xffd890, 1.5, -9.0, 2.0, 1.4, 8) }),
  F42({ d: 9, st: { dust: 1, street: 0.6 }, sfx: [[0.3, 'nightwind', 0.4], [6.0, 'flare', 0.6]], sub: [['@โซเลน', 'ข้าให้เวลาเจ้าถึงระฆังเช้า ออกจากเมืองนี้ หรือทั้งย่านจะต้องคืนแสงที่ข้าให้มา', 0.5]],
    A: { sol: { p: [-4.6, 1.6], a: [[0, 'talk'], [6.0, 'castup']], f: [-9, 0.4] }, ren: { p: [-10.4, 0.4], a: 'stance', f: [-4.6, 1.6], eye: 'gold', hx: 0.1 } }, cam: { p: [-7.8, 1.9, 0.4], p2: [-7.5, 2.0, 0.6], l: [-4.6, 1.8, 1.6], fov: 30 },
    fx: (F, lt) => { FX.sol(F, lt, 1 - clamp((lt - 7.0) / 1.2)); const a = actor('sol'); if (a) a.g.visible = lt < 7.1; FX.glow(F, 'lampd', LB4, 4 * clamp(1 - Math.abs(lt - 7.1) / 0.6), 0xfff4d0, 0.9); } }),
  F42({ d: 3, st: { dust: 1, street: 0.35 }, sfx: [[0.5, 'growl', 0.4], [1.5, 'wolfhowl', 0.3]], A: { ren: { p: [-10.4, 0.4], a: 'stance', f: [-4.6, 1.6], eye: 'gold' }, mira: { p: [-11.0, -0.9], a: 'idle', f: [-4.6, 1.6], R: 'staff' }, jax: { p: JX, a: 'idle', f: [-4.6, 1.6] }, theo: { p: [-13.6, 2.7], a: 'idle', f: [-10.4, 0.4], R: 'pole' } },
    cam: { p: [-3.4, 1.6, 1.8], p2: [-4.0, 1.6, 1.6], l: [-11.4, 1.2, 0.5], fov: 38 }, fx: F => F.light(0, 0xffc890, 1.0, -10, 2.2, 0.5, 9) }),
  ...DLG({ theo: { p: [-12.6, 2.4], a: 'idle', f: [-10.4, 0.4], R: 'pole' }, ren: { p: [-10.4, 0.4], a: 'stance', f: [-12.6, 2.4], eye: 'gold' }, mira: { p: [-11.2, -1.0], a: 'idle', f: [-10.4, 0.4], R: 'staff' }, jax: { p: [-13.4, 0.2], a: 'idle', f: [-10.4, 0.4] } }, [
    ['theo', 'นางพูดจริง ทุกบ้านในย่านนี้ใช้ตะวันขวดของนาง ถ้านางเก็บคืน เด็ก ๆ จะอยู่ในความมืดสนิท', 'ren', { d: 1.6, fov: 28 }],
    ['ren', 'งั้นผมต้องออกไปจากเมืองจริง ๆ หรือครับ', 'theo', { d: 1.4, fov: 26 }, {}, { m: 'sad' }],
    ['mira', 'ไม่ ถ้านายออกไปตอนนี้ ราชันเงาก็ได้ตัวนายง่ายขึ้นเท่านั้น', 'ren', { d: 1.5, fov: 28 }, {}, { m: 'tension' }],
    ['jax', 'ฉันขอเสนออะไรอย่างหนึ่งนะ ไปคุยกันที่ที่ไม่มีตะเกียงสักดวงได้ไหม', 'mira', { d: 1.3, fov: 28 }],
  ], { shot: { set: 'valen', L: 'valen', Lk: 0.7, st: { dust: 1, street: 0.35 }, m: 'tension' } }),
] });

// ============ ฉาก 43: แผนในโรงตะเกียง ============
const B43 = { ren: { p: [-1.0, -1.1], a: 'idle', f: [-1.0, -3.2] }, theo: { p: [-1.0, -3.9], a: 'idle', f: [-1.0, -1.1], R: 'pole' }, mira: { p: [0.9, -2.6], a: 'staff', f: [-2.9, -2.6], R: 'staff' }, jax: { p: [-2.9, -2.6], a: 'idle', f: [0.9, -2.6] }, el: { p: [-3.9, -0.6], y: 0.02, a: 'sit', f: E, R: 'lantern' } };
const S43 = { shot: { set: 'lamphouse', L: 'lampin', Lk: 0.8, m: 'mystery', st: {} }, bnd: [-5.8, 5.8, -4.5, 4.5] };
const R43 = DLG(B43, [
  ['mira', 'เธอไม่ได้แค่เร็ว เธอเดินทางผ่านตะเกียง ตะเกียงทุกดวงคือประตูของเธอ', 'ren', { d: 1.5, fov: 28 }],
  ['jax', 'งั้นฉันเก็บตะเกียงเข้ากระเป๋าให้หมดเลย', 'mira', { d: 1.3, fov: 28 }, {}, { m: 'village' }],
  ['mira', 'ทั้งย่านมีสองร้อยดวง นายเก็บทั้งชีวิตก็ไม่หมด', 'jax', { d: 1.4, fov: 28 }],
  ['theo', 'ไม่ต้องเก็บ ดับก็พอ ตะเกียงที่ดับ เธอเดินผ่านไม่ได้', 'ren', { d: 1.6, fov: 30 }],
  ['ren', 'ดับทั้งย่านเลยหรือครับ', 'theo', { d: 1.3, fov: 26 }],
  ['theo', 'ถ้าดับหมด สัตว์กลืนแสงจะลงมาจากขอบเมืองภายในครึ่งชั่วยาม', 'ren', { d: 1.7, fov: 30 }, {}, { m: 'dread' }],
  ['ren', 'งั้นต้องพาทุกคนออกไปจากย่านนี้ก่อน', 'theo', { d: 1.3, fov: 26 }, {}, { m: 'tension' }],
  ['theo', 'คนในย่านนี้สามร้อยกว่าคน มีคนแก่ มีเด็กป่วย ข้ามีคนจุดตะเกียงแค่สิบสองคน', 'ren', { d: 1.8, fov: 30 }, {}, { m: 'sad' }],
  ['mira', 'แล้วโซเลนล่ะ เธอไม่ปล่อยให้เราดับไฟง่าย ๆ หรอก', 'theo', { d: 1.5, fov: 28 }, {}, { m: 'tension' }],
  ['ren', 'ผมจะยืนอยู่กลางถนน ให้เธอมองแต่ผมคนเดียวจนกว่าจะดับครบ', 'mira', { d: 1.3, fov: 26 }, {}, { m: 'inner' }],
  ['theo', 'ใครยืนต่อหน้านางคืนนี้ ข้าไม่แน่ใจว่าจะรอด', 'ren', { d: 1.7, fov: 30 }, {}, { m: 'dread' }],
  ['ren', 'ผมสัญญาว่าคืนนี้จะไม่มีใครตายครับ', 'theo', { d: 1.2, fov: 24, dr: 0.12 }, {}, { m: 'inner' }],
  ['theo', 'พูดเหมือนคนที่ข้าเคยรู้จักเลย... เอาเถอะ ข้าจะตีระฆังเอง', 'ren', { d: 1.7, fov: 28 }, {}, { m: 'sad' }],
  ['jax', 'ฉันขอเลือกงานดับตะเกียงนะ งานนี้ขโมยง่ายสุด', 'mira', { d: 1.3, fov: 28 }, {}, { m: 'village' }],
  ['mira', 'ฉันจะขึ้นหลังคา ดับตะเกียงตามหลังขบวนคนที่ผ่านไปทีละดวง', 'jax', { d: 1.4, fov: 28 }, {}, { m: 'tension' }],
  ['theo', 'ได้ยินระฆังสามครั้งเมื่อไหร่ ให้ดับดวงสุดท้ายแล้ววิ่งเข้าโรงตะเกียงทันที', 'mira', { d: 1.7, fov: 30 }],
], S43, [0xffc060, 1.4]);
scene({ id: 43, title: 'แผนในโรงตะเกียง', shots: [
  { d: 6, set: 'lamphouse', L: 'lampin', Lk: 0.8, m: 'mystery', fadeIn: 1, keep: 1, sfx: [[0, 'door', 0.5], [0.8, 'steps', 0.4]],
    A: B43, cam: { p: [3.6, 1.9, 1.6], p2: [3.0, 1.8, 1.2], l: [-1.2, 1.0, -2.8], fov: 40 }, fx: F => F.light(0, 0xffc060, 1.6, 0.5, 2.4, -1.0, 10),
    title: T4([['โรงตะเกียง · ก่อนระฆังเช้า', 40, '#e8e0d8', 330, 500]], { at: 0.8 }) },
  ...R43.slice(0, 6),
  { d: 5, set: 'lamphouse', L: 'lampin', Lk: 0.8, m: 'sad', keep: 1, sfx: [[0.6, 'cloth', 0.4]], A: MG(B43, { el: { a: [[0, 'sit'], [1.2, 'raise']] } }), cam: { p: [-1.9, 0.9, 0.5], p2: [-2.1, 0.9, 0.3], l: [-3.9, 0.7, -0.6], fov: 32 }, fx: F => F.light(0, 0xffc060, 1.4, -2, 1.8, 0.8, 8) },
  ...R43.slice(6, 12),
  { d: 5, set: 'lamphouse', L: 'lampin', Lk: 0.8, m: 'inner', keep: 1, sfx: [[0.4, 'heartbeat', 0.5]], A: MG(B43, { theo: { a: 'lookhand' } }), cam: mkCam(B43, { t: 'theo', f: 'ren', d: 1.2, s: -0.3, hl: 1.7, fov: 20 }), fx: F => F.light(0, 0xffc060, 1.5, -1.0, 2.4, -2.2, 8) },
  ...R43.slice(12),
  { d: 4.5, set: 'lamphouse', L: 'lampin', Lk: 0.8, m: 'resolve', keep: 1, fadeOut: 1, sfx: [[0.4, 'bell', 0.8], [1.6, 'bell', 0.6], [2.8, 'bell', 0.5]],
    A: MG(B43, { ren: { a: 'stance', f: E, eye: 'gold' } }), cam: { p: [-4.2, 1.5, 1.5], p2: [-3.6, 1.55, 1.3], l: [-1.0, 1.4, -1.5], fov: 30 }, fx: F => F.light(0, 0xffc060, 1.5, -2, 2.4, 0.5, 10) },
] });
