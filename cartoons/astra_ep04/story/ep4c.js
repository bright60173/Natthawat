// ตอนที่ 4 — ส่วน C: ฉาก 46 หลังศึก (+ความทรงจำของโซเลน), 47 ราคาของชัยชนะ, 48 เวสเปอร์ + ท้ายตอน
'use strict';
// ============ ฉาก 46: หลังศึก ============
const SL6 = [-5.4, 1.6];
const B46 = { ren: { p: [-6.5, 0.9], a: 'kneel', f: SL6, eye: 'gold' }, sol: { p: SL6, y: 0.02, a: 'lie', f: E }, mira: { p: [-9.0, -0.4], a: 'idle', f: [-6.5, 0.9], R: 'staff' }, jax: { p: [-8.6, 2.2], a: 'idle', f: [-6.5, 0.9] } };
const S46 = { shot: { set: 'valen', L: 'alley', Lk: 1.15, m: 'aftermath', st: { dust: 1, street: 0, off: [[-100, 100]] } }, fx: (F, lt) => { F.light(1, 0xffe0a0, 0.8, -5.0, 0.6, 1.5, 5); FX.glow(F, 'shg', V3(-5.0, 0.15, 1.5), 0.9, 0xffe0a0, 0.6); } };
const R46a = DLG(B46, [
  ['mira', 'เรน! นายไม่เป็นอะไรใช่ไหม', 'ren', { d: 1.6, fov: 28 }],
  ['ren', 'ผมไม่เป็นไรครับ แต่เธอ...', 'mira', { d: 1.3, fov: 26 }, {}, { m: 'sad' }],
  ['sol', 'ฆ่าข้าเถอะ ถ้าตะวันกลับมา ข้าก็ไม่เหลืออะไรให้เมืองนี้ต้องการอีกแล้ว', 'ren', { d: 1.3, fov: 26, hl: 0.5, h: 1.0 }, { sol: { a: 'lie', f: E } }, { m: 'sad', cam: { p: [-6.2, 1.0, 2.6], l: [-5.4, 0.25, 1.6], fov: 30 } }],
  ['ren', 'ผมไม่ฆ่าคนที่ให้แสงแก่เด็ก ๆ มาสิบเจ็ดปีหรอกครับ', 'sol', { d: 1.3, fov: 24 }, {}, { m: 'warm' }],
], S46, [0xb08cff, 1.1]);
const R46b = DLG(B46, [
  ['mira', 'การเก็บแดดจากนอกเมืองได้ ราชันเงาทำไม่ได้นะ เธอมีของที่เขาไม่มี', 'ren', { d: 1.6, fov: 28 }, {}, { m: 'resolve' }],
  ['ren', 'ถ้าวันหนึ่งตะวันกลับมา คุณก็ไม่ต้องหาแสงให้ใครอีก คุณจะได้เห็นมันด้วยตาของคุณเอง', 'sol', { d: 1.3, fov: 24 }, {}, { m: 'hope' }],
  ['sol', 'ข้า... จะได้เห็นมันจริง ๆ หรือ', 'ren', { d: 1.3, fov: 24, hl: 0.5, h: 1.0 }, { sol: { a: 'lie', f: E } }, { m: 'sad', cam: { p: [-6.2, 1.0, 2.6], l: [-5.4, 0.25, 1.6], fov: 30 } }],
  ['jax', 'นั่นเสี้ยวมงกุฎใช่ไหม ขอฉันแตะนิดเดียวได้ไหม', 'mira', { d: 1.4, fov: 28 }, {}, { m: 'village' }],
  ['mira', 'แตะแล้วแขนหลุดนะ', 'jax', { d: 1.4, fov: 28 }, {}, { m: 'village' }],
], S46, [0xb08cff, 1.1]);
// --- Solen's memory: the ledge, the first jar of sun, the first child who smiled ---
const SLY = { p: [-119.6, 28], a: 'idle', f: E, R: 'sunjar' }; const LY6 = 44;
const FL = (F, lt, k = 1) => { FX.glow(F, 'fsun', V3(-100, LY6 + 6, 14), 12 * k, 0xffd890, 0.7 * k); F.light(0, 0xffd890, 2.0 * k, -118.6, LY6 + 3, 27.4, 12); };
const FLS = (o = {}) => Object.assign({ set: 'valen', L: 'rim', Lk: 1.0, m: 'memory', keep: 1, st: { dust: 1 } }, o);
const flashback = [
  FLS({ d: 7, fadeIn: 0.8, sfx: [[0, 'wind', 0.3], [1.0, 'chime', 0.5]], sub: [['@โซเลน', 'ข้าเคยเป็นแค่คนเก็บแดดธรรมดา เดินออกไปนอกเมืองคนเดียว ที่ขอบแอ่งตรงนั้น', 0.6]],
    A: { sol: Object.assign({}, SLY, { a: [[0, 'idle'], [2.4, 'raise']], R: 'sunjar' }) }, cam: { p: [-116.2, LY6 + 1.7, 25.6], p2: [-116.8, LY6 + 1.7, 26.0], l: [-119.6, LY6 + 1.6, 28], fov: 32 }, fx: (F, lt) => FL(F, lt, 1) }),
  FLS({ d: 4.5, sfx: [[0.3, 'magicreveal', 0.5]], A: { sol: Object.assign({}, SLY, { a: 'raise' }) }, cam: { p: [-117.0, LY6 + 1.2, 26.6], p2: [-117.2, LY6 + 1.2, 26.8], l: [-119.6, LY6 + 1.4, 28], fov: 26 }, fx: (F, lt) => { FL(F, lt, 1); const h = F.joint('sol', 'handR'); FX.glow(F, 'jr', V3(h.x, h.y + 0.1, h.z), 0.9 * clamp(lt / 3), 0xffe89a, 0.9); } }),
  FLS({ d: 8, st: { dust: 1, street: 0.5 }, L: 'valen', Lk: 0.9, sub: [['@โซเลน', 'วันแรกที่ข้าเก็บแดดกลับมาได้ครึ่งขวด เด็กคนหนึ่งยิ้มให้ข้า', 0.6]], sfx: [[0.2, 'steps', 0.4], [2.5, 'laugh', 0.4]],
    A: { sol: { p: [-8.0, 0.4], a: 'hold', f: [-9.4, 0.8], R: 'sunjar' }, pk0: { p: [-9.4, 0.8], a: 'idle', f: [-8.0, 0.4] }, pk1: { p: [-10.0, -0.4], a: 'idle', f: [-8.0, 0.4] } }, cam: { p: [-6.8, 1.0, 1.4], p2: [-7.2, 1.0, 1.2], l: [-9.0, 0.9, 0.5], fov: 34 }, fx: F => { F.light(0, 0xffd890, 2.2, -8.4, 1.2, 0.4, 6); } }),
  FLS({ d: 7.5, st: { dust: 1, street: 0.5 }, L: 'valen', Lk: 0.9, sub: [['@โซเลน', 'เขาเรียกข้าว่าแม่พระ ไม่เคยมีใครเรียกข้าแบบนั้นมาก่อนเลย', 0.6]],
    A: { sol: { p: [-8.0, 0.4], a: 'hold', f: [-9.4, 0.8], R: 'sunjar', hx: 0.1 }, pk0: { p: [-9.4, 0.8], a: 'reach', f: [-8.0, 0.4] } }, cam: mkCam({ sol: { p: [-8.0, 0.4] }, x: { p: [-9.4, 0.8] } }, { t: 'sol', f: 'x', d: 1.2, s: 0.3, fov: 24 }), fx: F => { F.light(0, 0xffd890, 2.4, -8.8, 1.8, 0.8, 6); } }),
  FLS({ d: 8.5, st: { dust: 1, street: 0.3 }, L: 'valen', Lk: 0.8, m: 'sad', sub: [['@โซเลน', 'ข้าเลยกลัวว่า ถ้าวันหนึ่งไม่มีใครต้องการแสงจากข้า ข้าจะเหลืออะไร', 0.6]], sfx: [[0.3, 'nightwind', 0.4]],
    A: { sol: { p: [-8.0, 0.4], a: 'sit', y: 0.02, f: E, hx: 0.2 } }, cam: { p: [-4.4, 3.4, 4.0], p2: [-5.6, 2.9, 3.0], l: [-8.0, 0.6, 0.4], fov: 36 }, fx: (F, lt) => { F.light(0, 0xffd890, 1.4 * clamp(1 - lt / 8), -8.0, 1.6, 0.4, 6); } }),
];
const Th6 = { theo: { p: [-8.9, 2.0], a: 'idle', f: [-6.5, 0.9], R: 'pole' } };
scene({ id: 46, title: 'หลังศึก', shots: [
  { d: 5, set: 'valen', L: 'alley', Lk: 1.15, m: 'aftermath', fadeIn: 1, keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0, 'nightwind', 0.5], [0.6, 'steps', 0.4], [1.2, 'runsteps', 0.5]],
    A: { ren: B46.ren, sol: B46.sol, mira: { p: [-14, -0.4], p2: [-9.0, -0.4], t: [0, 2.6], a: [[0, 'run'], [2.6, 'idle']], f: E, R: 'staff' }, jax: { p: [-14.4, 2.2], p2: [-8.6, 2.2], t: [0, 3.0], a: [[0, 'run'], [3.0, 'idle']], f: E, ph: 2 } },
    cam: { p: [-3.2, 1.6, -2.6], p2: [-3.6, 1.6, -2.2], l: [-9.5, 1.0, 0.8], fov: 40 }, fx: (F, lt) => { F.light(1, 0xffe0a0, 0.8, -5.0, 0.6, 1.5, 5); FX.glow(F, 'shg', V3(-5.0, 0.15, 1.5), 0.9, 0xffe0a0, 0.6); const h = F.joint('ren', 'handR'); FX.glow(F, 'em', h, 0.25, 0xb080ff, 0.5); F.light(0, 0xb08cff, 1.0, -6.5, 1.2, 0.9, 5); } },
  ...R46a.slice(0, 2), R46a[2], R46a[3],
  ...flashback,
  { d: 3.5, set: 'valen', L: 'alley', Lk: 1.15, m: 'aftermath', keep: 1, fadeIn: 1.0, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.4, 'breath', 0.4]],
    A: { ren: B46.ren, sol: B46.sol }, cam: { p: [-6.8, 1.0, 3.0], p2: [-6.4, 1.0, 2.7], l: [-5.6, 0.5, 1.6], fov: 30 }, fx: (F, lt) => { F.light(1, 0xffe0a0, 1.0, -5.0, 0.6, 1.5, 5); F.light(0, 0xb08cff, 0.9, -6.5, 1.2, 0.9, 5); } },
  ...R46b.slice(0, 3),
  { d: 4, set: 'valen', L: 'alley', Lk: 1.15, m: 'sad', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.4, 'cloth', 0.3], [1.2, 'crystal', 0.4]],
    A: { ren: B46.ren, sol: B46.sol }, cam: { p: [-4.2, 1.3, 0.6], p2: [-4.5, 1.3, 0.9], l: [-5.1, 0.1, 1.5], fov: 28 }, fx: (F, lt) => { const k = 0.8 + 0.2 * Math.sin(lt * 5); FX.glow(F, 'shg', V3(-5.0, 0.15, 1.5), 1.1 * k, 0xffe0a0, 0.8); F.light(1, 0xffe0a0, 1.6, -5.0, 0.6, 1.5, 5); F.light(0, 0xb08cff, 0.6, -6.5, 1.2, 0.9, 5); } },
  ...R46b.slice(3, 5),
  ...DLG(Object.assign({}, B46, Th6), [
    ['theo', 'เสียงสัตว์กลืนแสงถึงปลายถนนแล้ว! ทุกคนเข้าโรงตะเกียงเดี๋ยวนี้!', 'ren', { d: 1.7, fov: 30 }, { theo: { p: [-8.9, 2.0], a: 'talk', f: [-6.5, 0.9], R: 'pole' } }, { m: 'dread', sfx: [[0.2, 'growl', 0.5], [1.4, 'wolfhowl', 0.3]] }],
    ['ren', 'ช่วยพาเธอไปด้วยนะครับ เธอไม่ใช่ศัตรูของเมืองนี้', 'theo', { d: 1.3, fov: 26 }, { theo: { p: [-8.9, 2.0], f: [-6.5, 0.9], R: 'pole' } }, { m: 'tension' }],
    ['theo', 'เจ้าเองก็ต้องมากับข้าด้วย', 'ren', { d: 1.6, fov: 28 }, { theo: { p: [-8.9, 2.0], f: [-6.5, 0.9], R: 'pole' } }, { m: 'tension' }],
  ], S46, [0xffc060, 1.2]),
  { d: 5, set: 'valen', L: 'alley', Lk: 1.15, m: 'aftermath', keep: 1, fadeOut: 1.2, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.5, 'steps', 0.4], [1.2, 'cloth', 0.4]],
    A: { ren: { p: [-6.5, 0.9], p2: [-9.6, 0.9], t: [0.5, 3.2], a: [[0, 'idle'], [0.5, 'walk']], f: [[0, SL6], [0.5, Wd]], eye: 'gold' }, sol: { p: [-5.4, 1.6], y: 0.02, a: 'lie', f: E }, mira: { p: [-9.0, -0.4], p2: [-11.4, -0.4], t: [0.6, 3.0], a: [[0, 'idle'], [0.6, 'walk']], f: Wd, R: 'staff' }, jax: { p: [-8.6, 2.2], p2: [-11.0, 2.2], t: [0.6, 3.0], a: [[0, 'idle'], [0.6, 'walk']], f: Wd, ph: 1 } },
    cam: { p: [-4.0, 1.7, 2.8], p2: [-4.6, 1.7, 2.4], l: [-8.4, 0.9, 1.0], fov: 38 }, fx: (F, lt) => { FX.glow(F, 'shg', V3(-5.0, 0.15, 1.5), 1.0, 0xffe0a0, 0.7); F.light(1, 0xffe0a0, 1.2, -5.0, 0.6, 1.5, 5); } },
] });

// ============ ฉาก 47: ราคาของชัยชนะ (โรงตะเกียง ก่อนรุ่งสาง) ============
const B47 = { ren: { p: [-3.4, 1.4], a: 'idle', f: [-2.2, 2.4] }, pip: { p: [-2.2, 2.4], a: 'sit', y: 0.02, f: [-3.4, 1.4] }, marta: { p: [-1.2, 2.2], a: 'idle', f: [-3.4, 1.4] }, theo: { p: [-0.6, -0.4], a: 'idle', f: [-3.4, 1.4], R: 'pole' }, mira: { p: [-1.8, 0.2], a: 'staff', f: [-3.4, 1.4], R: 'staff' }, v0: { p: [2.6, 1.4], a: 'idle', f: [3.8, 2.6] }, v1: { p: [3.8, 2.6], a: 'idle', f: [2.6, 1.4] }, el: { p: [-2.9, 2.9], y: 0.02, a: 'sit', f: [-3.4, 1.4], R: 'lantern' }, sol: { p: [-5.2, 3.0], y: 0.56, a: 'lie', f: E } };
const S47 = { shot: { set: 'lamphouse', L: 'lampin', Lk: 0.55, m: 'sad', st: {} }, bnd: [-5.8, 5.8, -4.5, 4.5] };
const R47 = DLG(B47, [
  ['v0', 'เด็กไฟดำนั่นแหละที่ดับตะเกียงทั้งย่าน', 'v1', { st: 'c', d: 1.5, fov: 28 }, {}, { m: 'dread' }],
  ['v1', 'ลูกข้าร้องไห้ทั้งคืน เพราะมืดจนมองไม่เห็นหน้าแม่', 'v0', { st: 'c', d: 1.5, fov: 28 }],
  ['v0', 'แต่เมื่อคืนมันยืนขวางโซเลนไว้นะ', 'v1', { st: 'c', d: 1.5, fov: 28 }],
  ['v1', 'ยืนขวางหรือเปล่าไม่รู้ รู้แค่ว่ามันมืด', 'v0', { st: 'c', d: 1.5, fov: 28 }],
  ['theo', 'คนที่เคยยิ้มให้เจ้า ตอนนี้เริ่มหลบตาแล้วนะ', 'ren', { st: 'c', d: 1.6, fov: 28 }, {}, { m: 'sad' }],
  ['ren', 'ผมรู้ครับ', 'theo', { st: 'c', d: 1.3, fov: 24 }, {}, { m: 'sad' }],
  ['theo', 'แต่เด็ก ๆ ปลอดภัยทุกคน ข้าจะจำสิ่งนั้นไว้เป็นอย่างแรก', 'ren', { st: 'c', d: 1.6, fov: 28 }, {}, { m: 'warm' }],
  ['pip', 'พี่เรน... มืดจังเลย', 'ren', { st: 'c', d: 1.2, fov: 26 }, {}, { m: 'sad' }],
  ['ren', 'ดูนี่นะพิป ไฟของพี่ไม่ให้แสง แต่มันให้ความอุ่น', 'pip', { st: 'c', d: 1.3, fov: 26 }, { ren: { a: 'kneel', f: [-2.2, 2.4] } }, { m: 'warm' }],
  ['pip', 'อุ่นจัง... เหมือนมือแม่เลย', 'ren', { st: 'c', d: 1.1, fov: 24 }, { ren: { a: 'kneel', f: [-2.2, 2.4] } }, { m: 'warm' }],
  ['marta', 'มือของเด็กคนนี้อุ่นเหมือนหญิงที่ข้าเคยรับลูกให้เมื่อสิบเจ็ดปีก่อนเลย', 'el', { st: 'c', d: 1.5, fov: 28 }, {}, { m: 'mystery' }],
  ['ren', 'คุณป้าพูดอะไรนะครับ', 'marta', { st: 'c', d: 1.4, fov: 26 }, {}, { m: 'mystery' }],
  ['marta', 'ไม่มีอะไรหรอก ข้าแก่แล้ว ความจำเลอะเลือนไปหมด', 'ren', { st: 'c', d: 1.5, fov: 28 }, {}, { m: 'sad' }],
  ['mira', 'รอบนี้นายรักษาเด็ก ๆ ไว้ได้ แต่ราคาคือชื่อเสียงของนาย', 'ren', { st: 'c', d: 1.6, fov: 28 }, {}, { m: 'tension' }],
  ['ren', 'ถ้าต้องจ่ายอีก ผมจ่ายเองได้ ขอแค่ไม่ใช่คนอื่นที่ต้องจ่ายแทน', 'mira', { st: 'c', d: 1.3, fov: 26 }, {}, { m: 'inner' }],
], S47, [0xffc060, 1.1]);
scene({ id: 47, title: 'ราคาของชัยชนะ', shots: [
  { d: 7, set: 'lamphouse', L: 'lampin', Lk: 0.55, m: 'sad', fadeIn: 1.2, keep: 1, st: {}, sfx: [[0, 'crowd', 0.25], [1.0, 'cry', 0.15], [3.0, 'kidcry', 0.15]],
    A: B47, cam: { p: [4.4, 2.2, 3.8], p2: [3.6, 2.0, 3.4], l: [-1.5, 0.8, 1.0], fov: 44 }, fx: F => F.light(0, 0xffc060, 1.2, 0, 2.4, 1.5, 10),
    title: T4([['โรงตะเกียง · ก่อนรุ่งสาง', 40, '#e8e0d8', 330, 500]], { at: 0.8 }) },
  ...R47.slice(0, 4), ...R47.slice(4, 7),
  { d: 4.5, set: 'lamphouse', L: 'lampin', Lk: 0.55, m: 'warm', keep: 1, sfx: [[0.8, 'flamewhoosh', 0.2], [1.2, 'chime', 0.3]], A: MG(B47, { ren: { a: 'kneel', f: [-2.2, 2.4], eye: 'gold' } }), cam: { p: [-3.2, 0.9, 3.0], p2: [-3.0, 0.9, 2.8], l: [-2.8, 0.7, 2.0], fov: 28 },
    fx: (F, lt) => { const h = F.joint('ren', 'handR'); const k = clamp((lt - 0.6) / 0.6); FX.glow(F, 'em', h, 0.5 * k, 0xb080ff, 0.8 * k); F.light(0, 0xb080ff, 1.8 * k, h.x, h.y, h.z, 4); F.light(1, 0xffc060, 1.0, 0, 2.4, 1.5, 10); } },
  ...R47.slice(7, 11),
  ...R47.slice(11, 13),
  { d: 5, set: 'lamphouse', L: 'lampin', Lk: 0.55, m: 'mystery', keep: 1, sfx: [[0.5, 'heartbeat', 0.4]], A: B47, cam: { p: [-3.8, 1.3, 3.9], p2: [-3.6, 1.3, 3.7], l: [-2.9, 0.8, 2.9], fov: 26 }, fx: F => F.light(0, 0xffc060, 1.4, -2.9, 1.6, 2.0, 6) },
  ...R47.slice(13),
  { d: 4, set: 'lamphouse', L: 'lampin', Lk: 0.55, m: 'dread', keep: 1, fadeOut: 1.2, sfx: [[0.3, 'growl', 0.4], [1.2, 'wolfhowl', 0.3]], A: MG(B47, { ren: { a: 'idle', f: [4.6, 4.2], eye: 'gold' } }), cam: { p: [-1.0, 1.6, 0.4], p2: [-1.2, 1.6, 0.6], l: [-3.4, 1.5, 1.4], fov: 30 }, fx: F => F.light(0, 0xffc060, 1.2, -2, 2.4, 1.5, 10) },
] });

// ============ ฉาก 48: เวสเปอร์ ============
const RV = [-6.0, 1.0], VS = [-1.2, 1.4];
const B48 = { ren: { p: RV, a: 'stance', f: VS, eye: 'gold' }, ves: { p: VS, a: 'kneel', f: [-5.0, 1.5] } };
const fx48 = (kR = 0.6) => (F, lt) => { FX.renArm(F, lt, kR); const p = F.joint('ren', 'torso'); F.light(0, 0x8a40ff, 1.8 * kR + 0.3, p.x, p.y + 0.4, p.z, 6); const v = F.joint('ves', 'torso'); F.light(1, 0x6a3aff, 0.8, v.x, v.y + 0.3, v.z, 5); };
const R48 = DLG({ ren: { p: RV, a: 'stance', f: [-2.0, 1.4], eye: 'gold' }, ves: { p: [-2.0, 1.4], a: 'idle', f: RV } }, [
  ['ren', 'คุณเป็นใคร', 'ves', { d: 1.5, fov: 26 }, {}, { m: 'dread' }],
  ['ves', 'เวสเปอร์ ที่นั่งที่สี่ แห่งเจ็ดมงกุฎเงา', 'ren', { d: 1.6, fov: 26 }, { ves: { a: 'idle' } }, { m: 'villain' }],
  ['ves', 'ขอบใจที่ดับไฟให้ ย่านนี้เป็นของข้าแล้ว', 'ren', { d: 1.6, fov: 24, dr: 0.12 }, { ves: { a: 'talk' } }, { m: 'villain' }],
  ['ren', 'ย่านนี้เป็นของคนที่อาศัยอยู่ ไม่ใช่ของคุณ', 'ves', { d: 1.3, fov: 24 }, {}, { m: 'tension' }],
  ['ves', 'ความมืดไม่เคยเป็นของใคร มันเป็นของคนที่ยังเห็นในที่ที่คนอื่นมองไม่เห็น', 'ren', { d: 1.8, fov: 26 }, {}, { m: 'villain' }],
  ['ren', 'ถอยไป ไม่อย่างนั้นผมจะ...', 'ves', { st: 'w', d: 1.6, fov: 28 }, { ren: { a: 'stance' } }, { m: 'tension', cam: { p: [-4.6, 1.4, -2.6], p2: [-4.4, 1.4, -2.4], l: [-4, 1.2, 1.2], fov: 36 } }],
  ['ves', 'ข้ายังไม่ได้มาเอาอะไรจากเจ้าหรอก ข้าแค่มาเก็บของที่เจ้าทำไว้ให้', 'ren', { d: 1.8, fov: 26 }, {}, { m: 'villain' }],
], { shot: { set: 'valen', L: 'alley', Lk: 1.15, st: { dust: 1, street: 0, off: [[-100, 100]] } }, fx: (F, lt) => { FX.renArm(F, lt, 0.45); const p = F.joint('ren', 'torso'); F.light(1, 0x8a40ff, 1.4, p.x, p.y + 0.4, p.z, 6); const v = F.joint('ves', 'torso'); FX.glow(F, 'vg', V3(v.x, v.y + 0.3, v.z), 1.8, 0x6a3aff, 0.35); } }, [0x9a70ff, 1.2]);
scene({ id: 48, title: 'เวสเปอร์', shots: [
  { d: 6.5, set: 'valen', L: 'alley', Lk: 1.15, m: 'dread', fadeIn: 1.2, keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0, 'nightwind', 0.5], [1.0, 'steps', 0.4], [3.0, 'heartbeat', 0.5]],
    A: { ren: { p: [-12, 0.4], p2: [-6.4, 1.0], t: [0, 5], a: [[0, 'walk'], [5, 'idle']], f: [-5, 1.5], eye: 'gold' } }, cam: { p: [-22, 5.0, -2.4], p2: [-18, 4.4, -1.8], l: [-6, 0.8, 1.2], fov: 40 }, fx: (F, lt) => { FX.renArm(F, lt, 0.3); const p = F.joint('ren', 'torso'); F.light(0, 0x8a40ff, 1.2, p.x, p.y + 0.4, p.z, 6); FX.glow(F, 'shg', V3(-5.0, 0.15, 1.5), 1.0, 0xffe0a0, 0.55); },
    title: T4([['ถนนตะเกียง · ใกล้รุ่งสาง', 40, '#e8e0d8', 330, 500]], { at: 0.8 }) },
  { d: 6, set: 'valen', L: 'alley', Lk: 1.15, m: 'dread', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.5, 'whisper', 0.5], [1.5, 'steps', 0.4], [2.6, 'heartbeat', 0.6]],
    A: { ren: { p: RV, a: 'stance', f: [-4.0, 1.5], eye: 'gold' }, ves: { p: [-2.0, 1.4], a: 'kneel', f: [-3.6, 1.6] } }, cam: { p: [-9.0, 1.2, -1.0], p2: [-8.6, 1.3, -0.7], l: [-2.8, 0.9, 1.4], fov: 38 }, fx: (F, lt) => { FX.renArm(F, lt, 0.4); const p = F.joint('ren', 'torso'); F.light(0, 0x8a40ff, 1.3, p.x, p.y + 0.4, p.z, 6); const v = F.joint('ves', 'torso'); FX.glow(F, 'vg', V3(v.x, v.y + 0.3, v.z), 1.6, 0x6a3aff, 0.35); F.light(1, 0x6a3aff, 0.9, v.x, v.y + 0.3, v.z, 5); FX.glow(F, 'shg', V3(-3.6, 0.15, 1.6), 0.7, 0xffe0a0, 0.6 * clamp(1 - lt / 5)); } },
  { d: 5, set: 'valen', L: 'alley', Lk: 1.15, m: 'villain', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.6, 'crystal', 0.5], [1.2, 'cloth', 0.4]],
    A: { ves: { p: [-2.0, 1.4], a: [[0, 'kneel'], [1.4, 'idle']], f: [-3.6, 1.6], R: 'shard' } }, cam: { p: [-4.4, 1.3, -0.1], p2: [-4.2, 1.3, 0.2], l: [-2.0, 1.45, 1.4], fov: 30 }, fx: (F, lt) => { const v = F.joint('ves', 'torso'); FX.glow(F, 'vg', V3(v.x, v.y + 0.3, v.z), 1.4, 0x6a3aff, 0.3); F.light(1, 0x6a3aff, 0.8, v.x, v.y + 0.3, v.z, 5); F.light(0, 0xffe0a0, 1.0, -2.0, 0.9, 1.0, 4); } },
  ...R48.slice(0, 3),
  { d: 4.5, set: 'valen', L: 'alley', Lk: 1.15, m: 'villain', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.5, 'crack', 0.6], [1.2, 'sizzle', 0.4]],
    A: { ves: { p: [-2.0, 1.4], a: 'idle', f: RV, R: 'shard' }, ren: { p: RV, a: 'stance', f: [-2.0, 1.4], eye: 'gold' } }, cam: { p: [-4.0, 1.4, -0.6], p2: [-4.1, 1.4, -0.3], l: [-2.0, 1.3, 1.4], fov: 28 }, fx: (F, lt) => { const v = F.joint('ves', 'handR'); const k = clamp(1 - lt / 3); FX.glow(F, 'sh', V3(v.x, v.y, v.z + 0.1), 0.5 * k, 0xffe0a0, 0.9 * k); F.light(0, 0xffe0a0, 1.2 * k, v.x, v.y, v.z, 3); F.light(1, 0x6a3aff, 0.9, -2, 1.5, 1.4, 5); } },
  ...R48.slice(3, 7),
  { d: 6, set: 'valen', L: 'alley', Lk: 1.15, m: 'dread', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] }, sfx: [[0.3, 'wolfhowl', 0.5], [1.5, 'growl', 0.5], [3.0, 'riser', 0.6]],
    A: { ves: { p: [-2.0, 1.4], a: 'castup', f: RV }, ren: { p: RV, a: 'stance', f: [-2.0, 1.4], eye: 'gold' } }, cam: { p: [-10.5, 1.5, 2.4], p2: [-9.8, 1.6, 2.2], l: [-3.0, 1.5, 1.2], fov: 36 }, fx: (F, lt) => { FX.renArm(F, lt, 0.6); const p = F.joint('ren', 'torso'); F.light(0, 0x8a40ff, 1.6, p.x, p.y + 0.4, p.z, 6); const v = F.joint('ves', 'torso'); const k = clamp(lt / 3); FX.glow(F, 'vg', V3(v.x, v.y + 0.3, v.z), 2.4 + 2 * k, 0x6a3aff, 0.35 + 0.2 * k); F.light(1, 0x6a3aff, 1.2 + k, v.x, v.y + 0.3, v.z, 6); } },
  { d: 6, set: 'valen', L: 'alley', Lk: 1.05, m: 'theme', keep: 1, fadeOut: 1.8, st: { dust: 1, street: 0, off: [[-100, 100]] }, flash: [[0.3, 0.4, '#6a3aff']], sfx: [[0.3, 'boom', 0.8], [0.5, 'choir', 0.6]],
    A: { ves: { p: [-2.0, 1.4], a: 'castup', f: RV }, ren: { p: RV, a: 'stance', f: [-2.0, 1.4], eye: 'gold' } }, cam: { p: [-8.0, 0.4, -3.0], p2: [-8.0, 0.6, -4.0], l: [-3.0, 1.9, 1.4], fov: 46 },
    fx: (F, lt) => { FX.renArm(F, lt, 0.6); const v = F.joint('ves', 'torso'); FX.glow(F, 'vg', V3(v.x, v.y + 0.3, v.z), 5.5, 0x6a3aff, 0.5); F.light(1, 0x6a3aff, 2.4, v.x, v.y + 0.3, v.z, 8); },
    title: T4([['จบตอนที่ 4', 84, '#ffffff', 0]], { at: 1.6 }) },
  { d: 12, set: 'valen', L: 'alley', Lk: 0, m: 'credits', still: 1, keep: 1, cam: { p: [0, 30, 60], l: [0, 60, 0] }, fx: F => { F.dark = 1; },
    title: T4([['อาณาจักรอัสตรา: เปลวเพลิงไร้นาม', 72, '#ffffff', -150], ['ภาคแรก ตอนที่ 4 — แม่พระแห่งตะเกียง', 44, '#ffc878', -80, 500], ['ภาพ ตัวละคร ฉาก เอฟเฟกต์ และดนตรี สร้างจากโค้ดทั้งหมด', 36, '#e8e0d8', 40, 500], ['ไม่ใช้ AI สร้างภาพหรือวิดีโอ', 36, '#e8e0d8', 100, 500]], { at: 0.5 }) },
  { d: 7, set: 'valen', L: 'alley', Lk: 0, m: 'post', still: 1, keep: 1, cam: { p: [0, 30, 60], l: [0, 60, 0] }, fx: F => { F.dark = 1; }, sfx: [[0.3, 'boom', 0.7]],
    title: T4([['ตอนต่อไป', 44, '#e8e0d8', -50, 500], ['ศึกชิงที่นั่งที่เจ็ด', 96, '#ffffff', 50]], { at: 0.3 }) },
] });
