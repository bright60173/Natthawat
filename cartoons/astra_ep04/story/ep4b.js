// ตอนที่ 4 — ส่วน B: ฉาก 44 อพยพ, ฉาก 45 ระฆังเช้า (ศึกในความมืด)
'use strict';
const OFFW = (a, b) => (lt, u) => [[-100, a + (b - a) * clamp(u)]];   // lamps with x <= threshold are dark
const WK = (list, d) => { const A = {}; list.forEach(([id, x0, z0, x1, z1, ph, extra]) => { A[id] = Object.assign({ p: [x0, z0], p2: [x1, z1], t: [0, d], a: 'walk', ph: ph || 0 }, extra || {}); }); return A; };
const bst = (F, t, k = 1, near = 0) => { FX.beast(F, 'b1', V3(-31 + near, 0, -1.2), 0.05, t, { s: 1.0, snarl: 1, ph: 0, k }); FX.beast(F, 'b2', V3(-33 + near, 0, 1.6), 0.3, t, { s: 0.9, snarl: 1, ph: 2, k }); FX.beast(F, 'b3', V3(-36 + near, 0, 0.2), -0.2, t, { s: 1.45, snarl: 1, ph: 4, k }); };
const ST44 = (a, b, o = {}) => Object.assign({ dust: 1, street: 1, off: OFFW(a, b) }, o);

// ============ ฉาก 44: อพยพ ============
const B44a = { theo: { p: [1.6, 0.6], a: 'idle', f: [4, 2.5], R: 'pole' }, v0: { p: [4.2, 3.4], a: 'idle', f: [1.6, 0.6] }, lw0: { p: [3.4, -0.6], a: 'idle', f: [1.6, 0.6] } };
const X44 = { v1: { p: [6.5, -2.0], p2: [8.5, -2.0], t: [0, 6], a: 'walk', f: E, ph: 1 }, v2: { p: [5.6, -1.2], p2: [8.0, -1.2], t: [0, 6], a: 'walk', f: E, ph: 3 }, lw1: { p: [7.2, 2.6], p2: [9.0, 2.6], t: [0, 6], a: 'walk', f: E, ph: 2 } };
const R44a = DLG(B44a, [
  ['theo', 'ทุกบ้านฟังข้า! ปิดประตู หอบของที่จำเป็น แล้วเดินตามระฆังไปโรงตะเกียง!', 'v0', { d: 1.8, fov: 30 }, {}, { sfx: [[0.2, 'bell', 0.8], [1.4, 'bell', 0.6], [2.6, 'bell', 0.5]] }],
  ['v0', 'ดับตะเกียงหรือ ข้าเพิ่งซื้อขวดตะวันมาเมื่อวานเอง', 'theo', { d: 1.5, fov: 28 }],
  ['lw0', 'อย่าถามมากเลยลุง ตะเกียงดับได้ จุดใหม่ได้ แต่ลูกหลานไม่มีตัวสำรอง', 'v0', { d: 1.5, fov: 28 }],
], { shot: { st: ST44(-40, -30), L: 'valen', Lk: 0.8, m: 'tension' }, extra: X44 }, [0xffc060, 1.5]);
const B44b = { ren: { p: [-3.0, 1.2], a: 'idle', f: [-4.4, 2.6] }, gran: { p: [-4.4, 2.6], a: 'cane', f: [-3.0, 1.2], hx: 0.12 }, marta: { p: [-1.2, -0.8], a: 'idle', f: [-3.0, 1.2] }, pip: { p: [-2.0, 0.2], a: 'idle', f: [-3.0, 1.2] }, pk0: { p: [-1.6, -1.6], a: 'idle', f: E }, pk1: { p: [-0.9, 0.4], a: 'idle', f: E } };
const R44b = DLG(B44b, [
  ['gran', 'ห้าสิบปีที่ข้าอยู่บ้านหลังนี้ ข้าไม่เคยออกมาตอนมืดเลยสักครั้ง', 'ren', { d: 1.5, fov: 28 }],
  ['ren', 'ผมจะประคองคุณยายไปเองครับ', 'gran', { d: 1.3, fov: 26 }],
  ['gran', 'เด็กคนนี้เองที่จุดตะเกียงให้ข้าเมื่อวาน ข้าไว้ใจเจ้า', 'ren', { d: 1.5, fov: 26 }, {}, { m: 'warm' }],
  ['marta', 'เด็กป่วยพวกนี้ข้าพาไปเอง เด็กโตจับมือเด็กเล็กไว้ อย่าปล่อยเด็ดขาด', 'pip', { d: 1.6, fov: 28 }, {}, { m: 'tension' }],
  ['pip', 'พี่เรน! พี่จะดับไฟจริง ๆ เหรอ', 'ren', { d: 1.3, fov: 26 }, { ren: { a: 'kneel', f: 'pip' } }, { m: 'sad' }],
  ['ren', 'จริง แต่พี่จะอยู่ข้างหน้าพวกเธอเสมอ', 'pip', { d: 1.2, fov: 26 }, { ren: { a: 'kneel' } }, { m: 'warm' }],
  ['pip', 'ถ้าไม่มีไฟ พิปก็ไม่ได้เห็นตะวันสิ', 'ren', { d: 1.2, fov: 24 }, { ren: { a: 'kneel', f: 'pip' } }, { m: 'sad' }],
  ['ren', 'ตะวันที่พี่สัญญา มันไม่ใช่ไฟพวกนี้ มันคือตะวันจริง ๆ พี่ไม่ลืมแน่นอน', 'pip', { d: 1.2, fov: 24 }, { ren: { a: 'kneel' } }, { m: 'hope' }],
  ['pip', 'งั้นพิปจะไม่กลัวความมืดแล้ว', 'ren', { d: 1.1, fov: 24 }, { ren: { a: 'kneel', f: 'pip' } }, { m: 'warm' }],
], { shot: { st: ST44(-30, -16), L: 'valen', Lk: 0.75, m: 'warm' }, sty: 1 }, [0xffc890, 1.5]);
const OFFL = (id, a, b) => ({ [id]: Object.assign({ a: 'reach' }, a) });
const B44c = { jax: { p: [10.0, -2.2], a: 'reach', f: [9.5, -3.5], hx: -0.3 }, mira: { p: [14.0, 1.8], a: 'cast', f: [13, 3.5], R: 'staff' }, lw1: { p: [11.0, 2.2], a: 'idle', f: [9.5, 3.5] } };
const R44c = DLG(B44c, [
  ['jax', 'ดวงที่หนึ่ง... ดวงที่สอง... ฉันรู้สึกเหมือนกำลังฆ่านางฟ้าทีละองค์', 'mira', { d: 1.5, fov: 28 }, {}, { m: 'village' }],
  ['mira', 'บ่นให้น้อยลงแล้วดับให้เร็วขึ้น', 'jax', { d: 1.5, fov: 26 }, {}, { m: 'tension' }],
  ['lw1', 'ตะเกียงดวงนี้ข้าจุดมาตั้งแต่ลูกข้าเกิด', 'jax', { d: 1.4, fov: 26 }, {}, { m: 'sad' }],
], { shot: { st: ST44(0, 14), L: 'valen', Lk: 0.8, m: 'tension' } }, [0xffc060, 1.5]);
const lampsOut = (F, lt, x, z, t0) => { const k = clamp((lt - t0) / 0.15) * clamp(1 - (lt - t0 - 0.15) / 0.6); FX.glow(F, 'ls' + x, V3(x, 2.7, z), 4 * k, 0xffe9b0, 0.8 * k); };
scene({ id: 44, title: 'อพยพ', shots: [
  { d: 7, set: 'valen', L: 'valen', Lk: 0.8, m: 'tension', fadeIn: 1, keep: 1, st: ST44(-40, -36), sfx: [[0, 'nightwind', 0.4], [0.4, 'bell', 0.7], [2.0, 'bell', 0.6], [3.4, 'bell', 0.5], [1.5, 'crowd', 0.3]],
    A: Object.assign(WK([['v1', -2, -1.5, 5, -1.5, 1], ['v2', -3, 1.6, 4, 1.6, 3], ['lw1', -4, 2.8, 3, 2.8, 2]], 7), { theo: { p: [1.6, 0.6], a: 'idle', f: [4, 2.5], R: 'pole' } }),
    cam: { p: [-14, 5.0, -3.6], p2: [-9, 4.4, -3.2], l: [6, 1.2, 0.6], fov: 42 }, fx: F => bst(F, F._lt, 0.0),
    title: T4([['ย่านล่าง · ก่อนระฆังเช้า ครึ่งชั่วยาม', 40, '#e8e0d8', 330, 500]], { at: 0.8 }) },
  ...R44a,
  { d: 4, set: 'valen', L: 'valen', Lk: 0.8, m: 'tension', keep: 1, st: ST44(-30, -22), sfx: [[0.3, 'crowd', 0.4], [0.5, 'steps', 0.5]],
    A: WK([['v1', 1, -1.6, 8, -1.6, 1], ['v2', 0, 1.2, 7.4, 1.2, 3], ['v4', -1, -0.2, 6, -0.2, 5], ['v5', 2, 2.4, 9, 2.4, 4], ['lw0', 0, -2.4, 7, -2.4, 2]], 4), cam: { p: [10, 1.4, 3.6], p2: [9, 1.4, 3.2], l: [0, 1.2, -0.2], fov: 44 }, fx: F => F.light(0, 0xffc060, 1.2, 4, 2.6, 0, 12) },
  ...R44b.slice(0, 3),
  ...R44b.slice(3, 9),
  { d: 5, set: 'valen', L: 'valen', Lk: 0.8, m: 'warm', keep: 1, st: ST44(-22, -14), sfx: [[0.6, 'cloth', 0.4], [1.0, 'steps', 0.4]],
    A: Object.assign(MG(B44b, { ren: { a: 'idle', f: [-1.0, 0.4] }, gran: { p: [-4.4, 2.6], p2: [-2.0, 2.0], t: [0.4, 4], a: 'walk', f: E } }), WK([['pk0', -1.6, -1.6, 4.4, -1.6, 2], ['pk1', -0.9, 0.4, 5.0, 0.4, 1]], 5)), cam: { p: [-1.6, 1.4, 4.2], p2: [-0.6, 1.5, 4.0], l: [-2.6, 1.0, 1.0], fov: 38 }, fx: F => F.light(0, 0xffc060, 1.4, -2, 2.6, 1.6, 10) },
  { d: 5.5, set: 'valen', L: 'valen', Lk: 0.8, m: 'tension', keep: 1, st: ST44(0, 8), sfx: [[1.2, 'sizzle', 0.5], [2.0, 'sizzle', 0.5]],
    A: B44c, cam: { p: [10.8, 1.4, 1.2], p2: [10.6, 1.5, 0.6], l: [10.0, 1.7, -2.6], fov: 36 }, fx: (F, lt) => { lampsOut(F, lt, 9.5, 3.5, 1.2); F.light(0, 0xffc060, 1.4, 10, 2.8, -0.6, 8); } },
  ...R44c,
  { d: 6, set: 'valen', L: 'valen', Lk: 0.8, m: 'dread', keep: 1, st: ST44(8, 30), sfx: [[0.3, 'sizzle', 0.5], [1.0, 'sizzle', 0.5], [1.8, 'sizzle', 0.5], [2.6, 'sizzle', 0.5], [3.4, 'sizzle', 0.5], [2.2, 'growl', 0.5]],
    A: WK([['v1', 2, -1.6, 14, -1.6, 1], ['v2', 1, 1.2, 13, 1.2, 3], ['lw0', 0, -0.4, 12, -0.4, 2]], 6), cam: { p: [26, 5.0, 3.4], p2: [24, 4.4, 3.0], l: [4, 1.6, 0], fov: 44 }, fx: (F, lt, u, t) => { bst(F, t, clamp(lt / 1.5), 1.2 * lt); } },
  { d: 4, set: 'valen', L: 'valen', Lk: 0.7, m: 'dread', keep: 1, st: ST44(30, 40), sfx: [[0.2, 'growl', 0.8], [1.0, 'wolfhowl', 0.4]],
    A: {}, cam: { p: [-13, 2.0, 2.4], p2: [-14, 2.0, 2.0], l: [-34, 1.4, 0], fov: 36 }, fx: (F, lt, u, t) => { bst(F, t, 1, 4 + lt); } },
  ...DLG({ v1: { p: [3.0, 1.0], a: 'run', f: Wd }, theo: { p: [1.6, -0.6], a: 'idle', f: [3.0, 1.0], R: 'pole' } }, [
    ['v1', 'สัตว์กลืนแสง! อยู่ปลายถนนแล้ว!', 'theo', { d: 1.4, fov: 28 }, { v1: { a: 'point', f: [-30, 0] } }, { m: 'dread', st: ST44(30, 40) }],
    ['theo', 'อย่าหยุด! เดินต่อไป! ตามเสียงระฆัง!', 'v1', { d: 1.5, fov: 28 }, {}, { m: 'dread', sfx: [[0.2, 'bell', 0.7], [1.0, 'bell', 0.6]], st: ST44(30, 40) }],
  ], { shot: { L: 'valen', Lk: 0.7 } }, [0xff9a50, 1.3]),
  { d: 7, set: 'valen', L: 'valen', Lk: 0.65, m: 'inner', keep: 1, fadeOut: 1.2, st: ST44(40, 40), sfx: [[0.3, 'nightwind', 0.5], [0.6, 'heartbeat', 0.5]], sub: [['ren', 'เหลือแค่ถนนสายนี้ เหลือแค่ผมกับเธอ', 1.0]],
    A: { ren: { p: [-8.2, 0.2], a: 'stance', f: [-3.5, 3.0], eye: 'gold' } }, cam: { p: [-12.0, 1.7, -1.8], p2: [-11.0, 1.6, -1.4], l: [-8.2, 1.45, 0.2], fov: 32 }, fx: (F, lt) => { FX.renArm(F, lt, 0.4); F.light(0, 0x8a40ff, 1.6, -8.2, 1.6, 0.4, 6); } },
] });

// ============ ฉาก 45: ระฆังเช้า — ศึกในความมืด ============
const RN5 = [-8.2, 0.2], SL5 = [-5.4, 1.4];
const B45 = { ren: { p: RN5, a: 'stance', f: SL5, eye: 'gold' }, sol: { p: SL5, a: 'idle', f: RN5 } };
const DARK = { L: 'alley', Lk: 1.1, st: { dust: 1, street: 0, off: [[-100, 100]] } };
const fx45 = (kS = 1, kR = 0.5, bt = 0) => (F, lt) => { FX.sol(F, lt, kS, { s: 2.6 }); if (kR) { FX.renArm(F, lt, kR); const p = F.joint('ren', 'torso'); F.light(0, 0x8a40ff, 1.7 * kR + 0.4, p.x, p.y + 0.4, p.z, 6); } };
const R45a = DLG(B45, [
  ['sol', 'ตะเกียงของข้า... ใครกล้าดับตะเกียงของข้าไปทั้งย่าน', 'ren', { d: 1.9, fov: 30 }, {}, { m: 'villain' }],
  ['ren', 'ผมเองครับ ผมขอให้ทุกคนดับ', 'sol', { d: 1.4, fov: 26 }, {}, { m: 'tension' }],
  ['sol', 'เจ้าเด็กโง่ ข้าไม่ต้องใช้ตะเกียงก็ได้ ข้ามีแสงจากทุกขวดที่เก็บมาสิบเจ็ดปี', 'ren', { d: 1.8, fov: 28 }, { sol: { a: 'talk', hx: 0.1 } }, { m: 'villain' }],
], Object.assign({ shot: Object.assign({ m: 'villain' }, DARK), fx: fx45(1, 0.5) }), [0xffd890, 0.9]);
const BOT = (F, lt, k, n = 14) => { const p = F.joint('sol', 'torso'); FX.bottles(F, 'bo', V3(p.x, p.y + 0.1, p.z), k, n, 1.1); };
const WH = (F, lt, t0, k = 1) => { const p = F.joint('sol', 'torso'); FX.glow(F, 'wh', V3(p.x, p.y + 0.3, p.z), 16 * k, 0xffffff, 0.95 * k); F.light(1, 0xfff6d8, 9 * k, p.x, p.y + 0.6, p.z, 20); };
const R45b = DLG({ ren: { p: RN5, a: 'stance', f: SL5, eye: 'gold' }, sol: { p: SL5, a: 'idle', f: RN5 } }, [
  ['sol', 'หนีไปไหนไม่ได้ ข้าเห็นเจ้าทุกซอกมุม!', 'ren', { d: 1.8, fov: 28 }, { sol: { a: 'slash2' } }, { m: 'battle' }],
  ['ren', 'แต่คุณมองไฟของผมไม่เห็นใช่ไหมครับ', 'sol', { d: 1.3, fov: 24 }, {}, { m: 'inner' }],
  ['sol', '...เจ้ารู้ได้ยังไง', 'ren', { d: 1.5, fov: 24, dr: 0.14 }, { sol: { hx: 0.12 } }, { m: 'dread' }],
  ['ren', 'ทุกครั้งที่ผมใช้ไฟ คุณไม่เคยมองมันเลย คุณมองแต่ตัวผม', 'sol', { d: 1.3, fov: 24 }, {}, { m: 'inner' }],
], Object.assign({ shot: Object.assign({ m: 'battle' }, DARK), fx: (F, lt) => { fx45(1, 0.7)(F, lt); } }), [0xffd890, 0.8]);
const R45c = DLG({ ren: { p: [-6.6, 0.9], a: 'stance', f: SL5, eye: 'gold' }, sol: { p: SL5, a: 'idle', f: [-6.6, 0.9] } }, [
  ['sol', 'ขวดตะวันของข้า... แสงของข้าหมดแล้ว!', 'ren', { d: 1.6, fov: 28, hl: 1.15 }, { sol: { a: 'cower', hx: 0.1 } }, { m: 'dread' }],
  ['ren', 'คุณเก็บแดดมาเพื่อใครครับ ไม่ใช่เพื่อเมืองนี้หรือ', 'sol', { d: 1.3, fov: 24 }, {}, { m: 'inner' }],
  ['sol', 'เพื่อข้า! ข้าเป็นคนเดียวที่เมืองนี้รักไงเล่า!', 'ren', { d: 1.6, fov: 26 }, { sol: { a: 'cry' } }, { m: 'sad' }],
], Object.assign({ shot: Object.assign({ m: 'sad' }, DARK), fx: (F, lt) => { FX.sol(F, lt, 0.25, { s: 2 }); FX.renArm(F, lt, 0.6); const p = F.joint('ren', 'torso'); F.light(0, 0x8a40ff, 1.8, p.x, p.y + 0.4, p.z, 6); } }), [0xb08cff, 0.7]);
const IMP5 = (F, lt, t0, x = -5.8, y = 1.4, z = 1.2, c = 0xfff0b8) => HITF(F, lt, t0, x, y, z, { col: c, gcol: c, r: 9, g: 3, shake: 0.25 });
scene({ id: 45, title: 'ระฆังเช้า', shots: [
  { d: 6, set: 'valen', L: 'alley', Lk: 1.1, m: 'dread', fadeIn: 1, keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]], e0: 0 }, sfx: [[0, 'nightwind', 0.5], [0.8, 'heartbeat', 0.6], [3.0, 'bell', 0.5], [4.0, 'bell', 0.5], [5.0, 'bell', 0.5]],
    A: { ren: { p: RN5, a: 'stance', f: [-3.5, 3.0], eye: 'gold' } }, cam: { p: [-20, 6.2, -4.0], p2: [-16, 5.2, -3.4], l: [-6, 1.0, 0.6], fov: 40 }, fx: (F, lt) => { FX.renArm(F, lt, 0.35); F.light(0, 0x8a40ff, 1.5, -8.2, 1.6, 0.4, 6); const k = clamp((lt - 3.2) / 1.5); FX.glow(F, 'lampb', LB4, 5 * k, 0xffe0a0, 0.8 * k); F.light(1, 0xffd890, 2.2 * k, -3.5, 2.5, 2.8, 8); } },
  { d: 4, set: 'valen', L: 'alley', Lk: 1.1, m: 'villain', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, flash: [[0.5, 0.5, '#fff2c8']], sfx: [[0.5, 'flare', 0.9], [0.7, 'magicreveal', 0.7], [1.4, 'steps', 0.4]],
    A: { ren: { p: RN5, a: 'stance', f: [-4.4, 1.5], eye: 'gold' }, sol: { p: [-4.4, 1.5], a: 'idle', f: RN5 } }, cam: { p: [-9.6, 1.4, -1.6], p2: [-9.3, 1.5, -1.3], l: [-4.8, 1.6, 1.6], fov: 36 },
    fx: (F, lt) => { const a = actor('sol'); if (a) a.g.visible = lt > 0.5; FX.glow(F, 'lampb', LB4, 5 * clamp(1 - Math.abs(lt - 0.6) / 0.7), 0xffe0a0, 0.8); FX.sol(F, lt, clamp((lt - 0.5) / 0.4), { s: 2.6 }); FX.renArm(F, lt, 0.4); } },
  R45a[0], R45a[1], R45a[2],
  { d: 4.5, set: 'valen', L: 'alley', Lk: 1.1, m: 'villain', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.3, 'magicreveal', 0.8], [0.4, 'choir', 0.6], [1.5, 'riser', 0.7]],
    A: { ren: { p: RN5, a: 'stance', f: SL5, eye: 'gold' }, sol: { p: SL5, a: [[0, 'idle'], [0.6, 'spread']], f: RN5 } }, cam: { p: [-6.8, 1.2, -1.9], p2: [-6.4, 1.3, -1.6], l: [-5.4, 1.5, 1.4], fov: 40 },
    fx: (F, lt) => { FX.sol(F, lt, 1, { s: 2.8 }); BOT(F, lt, clamp((lt - 0.6) / 0.8)); FX.renArm(F, lt, 0.4); F.light(0, 0x8a40ff, 1.3, -8.2, 1.6, 0.4, 6); } },
  { d: 4, set: 'valen', L: 'valen', Lk: 1.4, m: 'battle', keep: 1, st: { dust: 1, street: 0.3 }, flash: [[0.3, 1.4, '#ffffff']], sfx: [[0.25, 'boom', 1], [0.3, 'flare', 1], [0.35, 'explosion', 0.8], [1.0, 'ring', 0.0]],
    A: { ren: { p: RN5, a: [[0, 'stance'], [0.4, 'flinch']], f: SL5, eye: 'gold' }, sol: { p: SL5, a: 'castup', f: RN5 } }, cam: { p: [-11.0, 1.6, -1.8], p2: [-10.2, 1.7, -1.2], l: [-5.4, 1.6, 1.4], fov: 40 },
    fx: (F, lt) => { FX.sol(F, lt, 1, { s: 3.4 }); BOT(F, lt, 1); const k = clamp((lt - 0.28) / 0.1) * clamp(1 - (lt - 1.2) / 1.6); WH(F, lt, 0.3, k); F.shake = lt > 0.28 && lt < 0.9 ? 0.05 : 0; } },
  { d: 4.5, set: 'valen', L: 'valen', Lk: 1.3, m: 'battle', st: { dust: 1, street: 0.3 }, sub: [['@มีรา', 'เรน! อย่ามองแสง! ฟังไฟของนายแทน!', 0.4]], sfx: [[0.2, 'shout', 0.5]],
    A: { mira: { p: [8.0, 2.0], a: 'shout', f: Wd, R: 'staff' }, ren: { p: RN5, a: 'flinch', f: SL5 }, sol: { p: SL5, a: 'castup', f: RN5 } }, cam: { p: [-12, 1.8, -1.0], p2: [-11.2, 1.8, -0.8], l: [-5, 1.5, 1.0], fov: 38 }, fx: (F, lt) => { FX.sol(F, lt, 1, { s: 3.4 }); BOT(F, lt, 1); WH(F, lt, 0, 0.5); } },
  { d: 5.5, set: 'valen', L: 'alley', Lk: 1.1, m: 'inner', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sub: [['ren', 'หลับตา... แล้วฟังมัน', 0.7]], sfx: [[0.3, 'heartbeat', 0.8], [2.5, 'flameloop', 0.4]],
    A: { ren: { p: RN5, a: 'cast', f: SL5, eye: 'gold', hx: 0.12 } }, cam: { p: [-7.1, 1.55, 0.95], p2: [-7.2, 1.55, 0.85], l: [-8.2, 1.5, 0.2], fov: 22 }, fx: (F, lt) => { const k = clamp(lt / 2.5); FX.renArm(F, lt, 0.4 + 0.7 * k); const p = F.joint('ren', 'torso'); F.light(0, 0x8a40ff, 1.3 + 1.2 * k, p.x, p.y + 0.4, p.z, 6); } },
  { d: 1.6, set: 'valen', L: 'valen', Lk: 1.2, m: 'battle', keep: 1, st: { dust: 1, street: 0.3 }, sfx: [[0.1, 'dash', 1], [0.3, 'slash', 0.9]], A: { sol: { p: [-6.2, 1.0], p2: [-7.7, 0.4], t: [0, 0.5], a: [[0, 'stance'], [0.15, 'slash2']], f: RN5 }, ren: { p: RN5, a: 'dodge', f: [-6.2, 1.0], eye: 'gold' } },
    cam: { p: [-9.6, 1.0, 2.6], p2: [-9.0, 1.1, 2.2], l: [-7.2, 1.3, 0.5], fov: 40 }, fx: (F, lt) => { FX.sol(F, lt, 1, { s: 3 }); FX.sword(F, lt, 1); BOT(F, lt, 0.8, 10); FX.arc(F, 'ar', V3(-7.6, 1.4, 0.4), 1.4, lt, 0.25, { col: 0xffe090, tilt: [-0.4, 0.3, 0.9], life: 0.3 }); } },
  { d: 1.5, set: 'valen', L: 'valen', Lk: 1.2, m: 'battle', keep: 1, st: { dust: 1, street: 0.3 }, imp: [0.4], sfx: [[0.2, 'whoosh', 0.8], [0.4, 'slash', 1], [0.45, 'impact', 0.8]], A: { sol: { p: [-7.7, 0.4], a: 'slash', f: [-8.8, -0.8] }, ren: { p: [-8.8, -0.8], a: [[0, 'stance'], [0.3, 'dodge']], f: [-7.7, 0.4], eye: 'gold' } },
    cam: { p: [-5.8, 1.4, -1.4], p2: [-6.2, 1.4, -1.1], l: [-8.2, 1.2, -0.2], fov: 38 }, fx: (F, lt) => { FX.sol(F, lt, 1, { s: 3 }); FX.sword(F, lt, 1); BOT(F, lt, 0.8, 10); IMP5(F, lt, 0.42, -8.4, 1.2, -0.6); } },
  { d: 1.6, set: 'valen', L: 'valen', Lk: 1.2, m: 'battle', keep: 1, st: { dust: 1, street: 0.3 }, sfx: [[0.1, 'dash', 0.9], [0.3, 'punch', 0.9]], A: { ren: { p: [-8.8, -0.8], p2: [-7.0, 0.6], t: [0.05, 0.45], a: [[0, 'stance'], [0.05, 'dash'], [0.45, 'punch']], f: [-7.7, 0.4], eye: 'gold' }, sol: { p: [-7.7, 0.4], p2: [-6.4, 1.6], t: [0.2, 0.7], a: 'dodge', f: [-8.8, -0.8] } },
    cam: { p: [-10.4, 1.3, 1.6], p2: [-9.6, 1.3, 1.4], l: [-7.5, 1.3, 0.4], fov: 40 }, fx: (F, lt) => { FX.sol(F, lt, 1, { s: 3 }); BOT(F, lt, 0.7, 10); FX.renArm(F, lt, 0.9); const a = actor('ren'); const h = F.joint('ren', 'handR'); FX.arc(F, 'ar', h, 1.0, lt, 0.4, { col: 0x8a40ff, tilt: [-1.57, 0, 0], life: 0.3 }); } },
  R45b[0],
  { d: 4.2, set: 'valen', L: 'alley', Lk: 1.1, m: 'inner', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.5, 'flameloop', 0.5], [0.6, 'sizzle', 0.5], [2.2, 'heartbeat', 0.6]],
    A: { ren: { p: RN5, a: 'cast', f: SL5, eye: 'gold' }, sol: { p: SL5, a: 'idle', f: RN5 } }, cam: { p: [-9.6, 0.8, -1.3], p2: [-9.2, 0.9, -1.0], l: [-6.8, 1.4, 0.8], fov: 36 },
    fx: (F, lt) => { FX.sol(F, lt, 0.9, { s: 2.6 }); BOT(F, lt, 0.8, 12); const k = clamp((lt - 0.4) / 1.2); FX.renArm(F, lt, 1.4 * k); const p = F.joint('ren', 'torso'); F.light(0, 0x8a40ff, 3.0 * k, p.x, p.y + 0.4, p.z, 7); FX.ring(F, 'rg', V3(p.x, 0.1, p.z), lt, 0.6, { r: 2.6, life: 1.2, col: 0x8a40ff }); } },
  R45b[1], R45b[2], R45b[3],
  { d: 5.5, set: 'valen', L: 'alley', Lk: 1.1, m: 'dread', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sub: [['sol', 'หายไปไหน! ข้าไม่เห็นเจ้า!', 0.6]], sfx: [[0.3, 'flare', 0.5], [1.0, 'slash', 0.6], [2.0, 'slash', 0.6]],
    A: { sol: { p: SL5, a: [[0, 'talk'], [1.0, 'slash2'], [2.2, 'slash']], f: [[0, RN5], [1.0, [-6.5, -1]], [2.2, [-7, 3]]] } }, cam: { p: [-3.4, 1.9, 0.0], p2: [-3.8, 1.9, 0.4], l: [-5.4, 1.65, 1.4], fov: 30 }, fx: (F, lt) => { FX.sol(F, lt, 1, { s: 2.8 }); FX.sword(F, lt, clamp((lt - 0.8) / 0.2)); BOT(F, lt, 0.9, 12); } },
  { d: 5, set: 'valen', L: 'alley', Lk: 1.1, m: 'dread', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.3, 'crack', 0.6], [0.6, 'shatter', 0.7], [1.2, 'shatter', 0.7], [1.9, 'shatter', 0.7], [2.6, 'shatter', 0.7], [3.4, 'sizzle', 0.7]],
    A: { sol: { p: SL5, a: 'hurt', f: [-7.5, 0.5] }, ren: { p: [-7.0, 0.6], a: 'stance', f: SL5, eye: 'gold' } }, cam: { p: [-6.2, 1.7, 3.2], p2: [-5.8, 1.7, 2.8], l: [-5.4, 1.5, 1.4], fov: 36 },
    fx: (F, lt) => { const n = Math.floor(14 * clamp(1 - (lt - 0.3) / 3.0)); BOT(F, lt, 0.9, Math.max(0, n)); FX.sol(F, lt, clamp(1 - (lt - 0.3) / 3.4), { s: 2.8 }); FX.renArm(F, lt, 0.7); const p = F.joint('ren', 'torso'); F.light(0, 0x8a40ff, 1.8, p.x, p.y + 0.4, p.z, 6); } },
  R45c[0], R45c[1], R45c[2],
  { d: 3.2, set: 'valen', L: 'alley', Lk: 1.1, m: 'inner', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.3, 'heartbeat', 0.8], [1.2, 'whoosh', 0.5]],
    A: { ren: { p: [-6.6, 0.9], p2: [-6.0, 1.15], t: [0, 1.4], a: [[0, 'stance'], [1.2, 'punch']], f: SL5, eye: 'gold' }, sol: { p: SL5, a: 'cry', f: [-6.6, 0.9] } }, cam: { p: [-5.0, 1.5, -0.6], p2: [-5.2, 1.5, -0.2], l: [-5.9, 1.4, 1.1], fov: 34 }, fx: (F, lt) => { FX.renArm(F, lt, 1.2); const p = F.joint('ren', 'torso'); F.light(0, 0x8a40ff, 2.4, p.x, p.y + 0.4, p.z, 6); } },
  { d: 4, set: 'valen', L: 'alley', Lk: 1.1, m: 'sad', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, imp: [0.2], sfx: [[0.2, 'impact', 0.5], [0.3, 'crystal', 0.8], [0.4, 'crack', 0.9], [1.6, 'breath', 0.5]],
    A: { ren: { p: [-6.0, 1.15], a: 'punch', f: SL5, eye: 'gold' }, sol: { p: SL5, a: 'cower', f: [-6.0, 1.15] } }, cam: { p: [-6.3, 1.7, 2.6], p2: [-6.1, 1.7, 2.2], l: [-5.7, 1.35, 1.3], fov: 28 },
    fx: (F, lt) => { FX.renArm(F, lt, 0.5 * clamp(1 - (lt - 0.8))); const h = F.joint('ren', 'handR'); const k = clamp((lt - 1.0) / 0.6); FX.glow(F, 'em', h, 0.6 * k, 0xb080ff, 0.8 * k); F.light(0, 0xb080ff, 2.0, h.x, h.y, h.z, 5); const tp = F.joint('sol', 'torso'); FX.glow(F, 'sh', V3(tp.x, tp.y + 0.2, tp.z), 1.2 * clamp(1 - (lt - 0.3) / 1.2), 0xffe0a0, 0.8); } },
  { d: 7, set: 'valen', L: 'alley', Lk: 1.1, m: 'sad', st: { dust: 1, street: 0, off: [[-100, 100]] }, sub: [['ren', 'ผมไม่ได้มาเอาแสงของใคร ผมแค่อยากให้ทุกคนข้างนอกนั่นปลอดภัย', 0.8]],
    A: { ren: { p: [-6.0, 1.15], a: 'talk', f: SL5, eye: 'gold', hx: 0.1 }, sol: { p: SL5, a: 'kneel', f: [-6.0, 1.15], hx: 0.2 } }, cam: { p: [-4.7, 1.7, 2.6], p2: [-4.9, 1.7, 2.4], l: [-6.0, 1.45, 1.15], fov: 26 }, fx: (F, lt) => { const h = F.joint('ren', 'handR'); FX.glow(F, 'em', h, 0.5, 0xb080ff, 0.7); F.light(0, 0xb080ff, 1.7, h.x, h.y, h.z + 0.2, 5); F.light(1, 0xffd890, 0.9, -5.4, 1.6, 1.4, 5); } },
  { d: 6, set: 'valen', L: 'alley', Lk: 1.1, m: 'aftermath', keep: 1, fadeOut: 1.2, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.5, 'cloth', 0.4], [1.2, 'thunk', 0.4], [3.0, 'nightwind', 0.5]],
    A: { ren: { p: [-6.0, 1.15], a: 'idle', f: SL5, eye: 'gold', hx: 0.1 }, sol: { p: SL5, a: [[0, 'kneel'], [1.0, 'lie']], f: [-6.0, 1.15] } }, cam: { p: [-9.4, 4.8, -1.4], p2: [-8.0, 4.2, -0.6], l: [-5.7, 0.6, 1.3], fov: 36 },
    fx: (F, lt) => { FX.glow(F, 'shg', V3(-5.0, 0.15, 1.4), 1.0, 0xffe0a0, 0.7); F.light(0, 0xffe0a0, 1.0, -5.0, 0.5, 1.4, 4); const h = F.joint('ren', 'handR'); FX.glow(F, 'em', h, 0.3 * clamp(1 - lt / 2), 0xb080ff, 0.6); } },
] });
