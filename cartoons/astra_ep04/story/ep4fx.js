// ตอนที่ 4 — ส่วนเพิ่มศึก: ฉาก 42 (ตาทุกดวง) และฉาก 45 (ระฆังเช้า) ให้ระดับเดียวกับศึกโกรน
// ชื่อท่า, เฟรมกระแทก, สโลว์โม, กล้องวนรอบ/ไล่ตาม, คลื่นกระแทก, ลำแสงจากตะเกียง, ฝนแสง
// ไม่แตะบทพูด (ลำดับเสียงพากย์คงเดิม)
'use strict';
(() => {
  const ORB = (cx, cz, r, a0, a1, h0, h1, ly, fov = 40) => (lt, u) => { const a = lerp(a0, a1, ease(clamp(u))); return { p: [cx + Math.cos(a) * r, lerp(h0, h1, u), cz + Math.sin(a) * r], l: [cx, ly, cz], fov }; };
  const SLOW = (t0, t1, f) => lt => lt < t0 ? lt : lt < t1 ? t0 + (lt - t0) * f : t0 + (t1 - t0) * f + (lt - t1);
  const GOLD = 0xfff0b8, SUN = 0xffe090, VIO = 0x8a40ff;
  const SHOCK = (F, lt, t0, x, y, z, big = 1, col = SUN) => { FX.ring(F, 'sk1' + t0, V3(x, 0.12, z), lt, t0, { r: 6 * big, life: 0.55, col, a: 0.9 }); FX.ring(F, 'sk2' + t0, V3(x, 0.12, z), lt, t0 + 0.12, { r: 9 * big, life: 0.7, col: 0xffffff, a: 0.6 });
    FX.burst(F, 'skb' + t0, V3(x, y, z), lt, t0, { n: 80, col, speed: 11 * big, size: 0.1, life: 0.55, grav: 7 }); };
  const STR = (F, lt, t0, big = 1) => { const k = lt - t0; F.shake = k > 0 && k < 0.45 ? 0.07 * big * (1 - k / 0.45) : (F.shake || 0); };
  const OUT = (lt, a, b) => clamp((lt - a) / 0.12) * clamp(1 - (lt - b) / 0.3);
  const F42 = (o = {}) => Object.assign({ set: 'valen', L: 'valen', Lk: 0.95, m: 'battle', keep: 1, st: { dust: 1, street: 1 } }, o);
  const RN0 = [-8.0, 0.4];
  const LAMPSALL = () => [LA4, LB4, LC4, LD4, LE4, LF4];
  const lampBeam = (F, lt, key, lamp, to, a, b) => FX.beam(F, key, lamp, to, OUT(lt, a, b), 0xfff4d0, 8);

  // -------- ฉาก 42: ศึกแรก — โซเลนวาร์ปตามตะเกียง รุมล้อมเรน --------
  const S42 = STORY[1].shots;
  // ปรับช็อตเดิมให้หนักขึ้น
  S42[0].imp = [0.2];
  S42[3].name = [0.2, 'เปลวเพลิงดำ', 'หมัดทะลวงแสง', 1.3, '#9a60ff']; S42[3].tw = SLOW(0.25, 0.5, 0.25);
  S42[5].tw = SLOW(0.4, 0.7, 0.3); S42[5].imp = [0.45];
  const idxHit = S42.findIndex(s => s.imp && s.imp[0] === 1.0 && s.d === 3.6);   // ช็อตเรนโดนเต็ม ๆ ล้มลง
  if (idxHit >= 0) { const s = S42[idxHit]; s.name = [0.2, 'พลังแสง', 'ฝนตะวันแผดเผา', 1.8, '#ffd060']; s.tw = SLOW(0.95, 1.35, 0.2); s.d += 0.8;
    const f0 = s.fx; s.fx = (F, lt) => { f0(F, lt); SHOCK(F, lt, 1.0, -8.2, 1.2, 0.3, 1.2); STR(F, lt, 1.0, 1.4); F.lines = lt > 0.9 && lt < 1.5 ? 0.35 : 0; }; }

  const STRIKE = (sp, lamp, ren, cam, hitAt = 0.4, o = {}) => F42(Object.assign({ d: 1.4, imp: [hitAt], tw: SLOW(hitAt - 0.05, hitAt + 0.18, 0.22), sfx: [[0.02, 'flare', 0.8], [0.15, 'whoosh', 0.9], [hitAt, 'slash', 1], [hitAt + 0.04, 'impact', 0.8]],
    A: { sol: { p: sp, a: [[0, 'stance'], [hitAt - 0.2, 'slash2']], f: RN0 }, ren: Object.assign({ p: RN0, a: 'stance', f: sp, eye: 'gold' }, ren) }, cam,
    fx: (F, lt) => { const a = actor('sol'); if (a) a.g.visible = lt > 0.05; FX.glow(F, 'inl', lamp, 4 * clamp(1 - Math.abs(lt - 0.05) / 0.3), 0xfff4d0, 0.9); FX.beam(F, 'tr', lamp, V3(sp[0], 1.3, sp[1]), OUT(lt, 0.0, 0.3), 0xfff4d0, 6);
      FX.sol(F, lt, 1); FX.sword(F, lt, clamp((lt - 0.1) / 0.15)); FX.renArm(F, lt, 0.8); const rp = F.joint('ren', 'torso'); F.light(0, VIO, 1.6, rp.x, rp.y + 0.4, rp.z, 6);
      const mx = (sp[0] + RN0[0]) / 2, mz = (sp[1] + RN0[1]) / 2; FX.arc(F, 'ar', V3(mx, 1.4, mz), 1.6, lt, hitAt - 0.1, { col: SUN, tilt: [-0.4, 0.3, 0.9], life: 0.3 }); HITF(F, lt, hitAt, mx, 1.3, mz, { col: GOLD, gcol: SUN, r: 9, g: 3, shake: 0.3 }); F.lines = lt > hitAt - 0.1 && lt < hitAt + 0.1 ? 0.3 : 0; } }, o));
  const insertAt = S42.findIndex(s => s.sub && s.sub[0][1].startsWith('น้ำของฉันตามไม่ทัน'));
  const M42 = [
    // 1) ตะเกียงทุกดวงยิงลำแสงรวมที่เรน กล้องวนรอบ
    F42({ d: 3.0, flash: [[0.5, 0.35, '#fff2c8']], name: [0.7, 'พลังแสง', 'เนตรพันดวง', 1.8, '#ffd060'], imp: [0.55], sfx: [[0.1, 'riser', 0.8], [0.5, 'flare', 1], [0.55, 'boom', 0.9], [1.6, 'crack', 0.6]],
      A: { ren: { p: RN0, a: [[0, 'stance'], [0.55, 'guard']], f: [-5.4, 1.4], eye: 'gold' }, sol: { p: [-4.6, 1.6], a: 'castup', f: RN0 }, mira: { p: MR, a: 'cast2', f: RN0, R: 'staff' } },
      cam: ORB(-8.0, 0.4, 3.4, 0.3, 1.9, 1.0, 2.4, 1.3, 44),
      fx: (F, lt) => { FX.sol(F, lt, 1); LAMPSALL().forEach((l, i) => lampBeam(F, lt, 'mb' + i, l, V3(-8.0, 1.3, 0.4), 0.3 + i * 0.07, 3.0)); FX.glow(F, 'ctr', V3(-8.0, 1.3, 0.4), 9 * OUT(lt, 0.5, 1.6), 0xffffff, 0.9); SHOCK(F, lt, 0.55, -8.0, 1.3, 0.4, 1.1); STR(F, lt, 0.55, 1);
        FX.renArm(F, lt, 0.9); F.rays = lt > 0.45 && lt < 1.2 ? 0.5 : 0; F.raysAt = [960, 540]; F.raysCol = '#fff2c8'; F.light(0, 0xfff0c0, 3 * OUT(lt, 0.5, 1.6), -8.0, 2.0, 0.4, 10); } }),
    // 2-5) โซเลนวาร์ปฟัน 4 ทิศ — ตัดเร็ว
    STRIKE([-10.4, -2.3], LA4, { a: [[0, 'stance'], [0.3, 'dodge']] }, { p: [-6.0, 1.4, 2.4], p2: [-6.6, 1.4, 2.0], l: [-9.2, 1.3, -0.9], fov: 40 }, 0.4),
    STRIKE([-5.6, 2.5], LB4, { a: [[0, 'stance'], [0.35, 'block']] }, { p: [-11.0, 1.1, -1.6], p2: [-10.2, 1.2, -1.2], l: [-6.8, 1.3, 1.4], fov: 38 }, 0.42),
    STRIKE([-10.8, 2.4], LC4, { a: [[0, 'stance'], [0.3, 'duck']] }, { p: [-5.4, 0.9, -1.8], p2: [-6.0, 1.0, -1.4], l: [-9.4, 1.2, 1.4], fov: 38 }, 0.38),
    STRIKE([-5.4, -2.2], LA4, { a: [[0, 'stance'], [0.3, 'block']] }, { p: [-12.4, 1.7, 1.8], p2: [-11.6, 1.7, 1.4], l: [-6.8, 1.2, -0.9], fov: 40 }, 0.4, { sfx: [[0.02, 'flare', 0.8], [0.4, 'slash', 1], [0.45, 'impact', 1]] }),
    // 6) ปะทะดาบแสงกับกำปั้นไฟดำ สโลว์โม คลื่นกระแทก
    F42({ d: 3.2, imp: [0.75], tw: SLOW(0.7, 1.7, 0.2), name: [0.35, 'เปลวเพลิงดำ × ดาบตะวัน', 'ปะทะ!', 1.7, '#ffd060'], flash: [[0.75, 0.3, '#ffffff']],
      sfx: [[0.1, 'dash', 0.9], [0.3, 'riser', 0.8], [0.75, 'boom', 1], [0.78, 'impact', 1], [0.8, 'shatter', 0.5], [1.4, 'ring', 0.6]],
      A: { ren: { p: [-8.0, 0.4], p2: [-7.4, 0.7], t: [0.1, 0.7], a: [[0, 'stance'], [0.1, 'dash'], [0.7, 'punch']], f: [-6.6, 1.0], eye: 'gold' }, sol: { p: [-6.4, 1.1], a: [[0, 'stance'], [0.4, 'slash']], f: RN0 } },
      cam: ORB(-7.2, 0.7, 3.4, 1.0, 2.4, 1.3, 1.9, 1.35, 34),
      fx: (F, lt) => { FX.sol(F, lt, 1); FX.sword(F, lt, 1); FX.renArm(F, lt, 1.1); const cx = -7.1, cz = 0.8; HITF(F, lt, 0.75, cx, 1.4, cz, { col: 0xffffff, gcol: GOLD, r: 16, g: 6, shake: 0.5 }); SHOCK(F, lt, 0.75, cx, 1.4, cz, 1.6); SHOCK(F, lt, 0.95, cx, 1.4, cz, 1.0, VIO); STR(F, lt, 0.75, 1.6);
        FX.glow(F, 'clash', V3(cx, 1.4, cz), 7 * OUT(lt, 0.72, 1.9), 0xffffff, 0.9); LAMPSALL().forEach((l, i) => lampBeam(F, lt, 'cb' + i, l, V3(cx, 1.4, cz), 0.6, 1.6)); F.light(0, 0xfff6d8, 4 * OUT(lt, 0.72, 1.8), cx, 1.8, cz, 10);
        FX.arc(F, 'ca', V3(cx, 1.4, cz), 2.0, lt, 0.7, { col: 0xffffff, tilt: [0.2, 0.4, 1.1], life: 0.4 }); F.lines = lt > 0.7 && lt < 1.1 ? 0.4 : 0; } }),
  ];
  if (insertAt >= 0) S42.splice(insertAt, 0, ...M42);

  // -------- ฉาก 45: ศึกในความมืด — ฟังไฟแทนตา --------
  const S45 = STORY[4].shots;
  const dk = (o) => Object.assign({ set: 'valen', L: 'alley', Lk: 1.1, m: 'battle', keep: 1, st: { dust: 1, street: 0, off: [[-100, 100]] } }, o);
  const solFx = (F, lt, s = 3) => { FX.sol(F, lt, 1, { s }); BOT(F, lt, 0.8, 12); };
  const iBoom = S45.findIndex(s => s.flash && s.flash[0][2] === '#ffffff' && s.d === 4);
  if (iBoom >= 0) { const s = S45[iBoom]; s.name = [0.5, 'พลังแสง', 'ขวดตะวันพันดวง', 1.9, '#ffd060']; s.imp = [0.3]; const f0 = s.fx; s.fx = (F, lt) => { f0(F, lt); SHOCK(F, lt, 0.3, -5.4, 1.5, 1.4, 1.6); STR(F, lt, 0.3, 1.6); F.rays = lt > 0.28 && lt < 1.2 ? 0.7 : 0; F.raysAt = [960, 540]; F.raysCol = '#fffbe0'; }; }
  const iConc = S45.findIndex(s => s.sfx && s.sfx.some(c => c[1] === 'flameloop') && s.d === 4.2);   // เรนรวมสมาธิฟังไฟ
  const CL = [-6.6, 0.9];
  const M45 = [
    // ฝนดาบแสง — เรนหลบด้วยเสียงไฟ กล้องวนกว้าง
    dk({ d: 3.2, name: [0.4, 'พลังแสง', 'ฝนดาบตะวัน', 1.7, '#ffd060'], sfx: [[0.1, 'riser', 0.7], [0.5, 'flare', 0.8], [0.9, 'slash', 0.8], [1.3, 'slash', 0.8], [1.7, 'slash', 0.8], [2.1, 'slash', 0.8]],
      A: { sol: { p: SL5, a: [[0, 'castup'], [0.5, 'spread']], f: RN5 }, ren: { p: RN5, p2: [-8.8, -0.3], t: [0.8, 2.6], a: [[0, 'stance'], [0.8, 'dodge'], [1.4, 'dash'], [2.0, 'dodge']], f: SL5, eye: 'gold' } }, cam: ORB(-7.5, 0.5, 3.6, 3.5, 4.4, 2.8, 1.3, 1.1, 46),
      fx: (F, lt) => { solFx(F, lt, 3.2); FX.renArm(F, lt, 0.7); const rp = F.joint('ren', 'torso'); F.light(0, VIO, 1.8, rp.x, rp.y + 0.4, rp.z, 6);
        for (let i = 0; i < 7; i++) { const t0 = 0.8 + i * 0.28, x = -9.6 + (i * 1.1) % 4.5, z = -1.8 + (i * 1.7) % 3.4; const k = OUT(lt, t0 - 0.2, t0 + 0.1); FX.beam(F, 'rn' + i, V3(x, 6, z), V3(x, 0.2, z), k, 0xfff0c0, 9); if (lt >= t0 && lt < t0 + 0.05) FX.glow(F, 'rg' + i, V3(x, 0.4, z), 3, 0xffffff, 0.9); HITF(F, lt, t0, x, 0.3, z, { col: GOLD, gcol: SUN, r: 5, g: 2, shake: 0.12 }); }
        F.lines = lt > 0.5 && lt < 2.6 ? 0.1 : 0; } }),
    // เรนพุ่งเข้าหา ไล่ตามด้านข้าง
    dk({ d: 1.3, sfx: [[0.05, 'dash', 1], [0.3, 'runsteps', 0.8]], A: { ren: { p: RN5, p2: [-6.9, 0.8], t: [0.05, 0.6], a: [[0, 'stance'], [0.05, 'dash']], f: SL5, eye: 'gold' }, sol: { p: SL5, a: 'stance', f: RN5 } },
      cam: { p: [-9.5, 0.7, 2.6], p2: [-6.4, 0.8, 2.4], l: [-7.4, 1.1, 0.8], fov: 40 }, fx: (F, lt) => { solFx(F, lt); FX.renArm(F, lt, 1.2); const h = F.joint('ren', 'handR'); FX.blackFlame(F, 'tr', [h], lt, { h: 1.2, w: 0.5 }); const rp = F.joint('ren', 'torso'); F.light(0, VIO, 2.6, rp.x, rp.y + 0.4, rp.z, 7); F.lines = 0.35; } }),
    // โซเลนรับด้วยดาบ — ปะทะกลางอากาศ
    dk({ d: 1.6, imp: [0.35], tw: SLOW(0.3, 0.55, 0.25), sfx: [[0.1, 'whoosh', 0.9], [0.35, 'boom', 1], [0.38, 'shatter', 0.6]], A: { ren: { p: [-6.9, 0.8], a: [[0, 'dash'], [0.3, 'punch']], f: SL5, eye: 'gold' }, sol: { p: SL5, a: [[0, 'stance'], [0.15, 'block']], f: RN5 } },
      cam: ORB(-6.1, 1.1, 3.0, 0.3, 1.2, 1.2, 1.5, 1.4, 36), fx: (F, lt) => { solFx(F, lt); FX.sword(F, lt, 1); FX.renArm(F, lt, 1.2); SHOCK(F, lt, 0.35, -6.1, 1.4, 1.1, 1.3, VIO); STR(F, lt, 0.35, 1.2); HITF(F, lt, 0.35, -6.1, 1.4, 1.1, { col: 0xc8a0ff, gcol: VIO, r: 10, g: 4, shake: 0.3 }); } }),
    // ท่าไม้ตายของเรน: หมัดไร้เสียง ทะลวงแสงขาว สโลว์โม
    dk({ d: 3.0, name: [0.3, 'เปลวเพลิงดำ', 'กำปั้นไร้เสียง', 1.8, '#9a60ff'], imp: [1.1], tw: SLOW(1.0, 1.8, 0.2), flash: [[1.1, 0.4, '#8a40ff']], sfx: [[0.2, 'heartbeat', 0.8], [0.6, 'riser', 0.9], [1.1, 'boom', 1], [1.15, 'crystal', 0.8], [1.2, 'crack', 0.9]],
      A: { ren: { p: [-7.1, 0.9], a: [[0, 'cast'], [0.7, 'punch']], f: SL5, eye: 'gold' }, sol: { p: SL5, a: [[0, 'castup'], [0.9, 'hurt']], f: RN5 } }, cam: ORB(-6.2, 1.15, 3.2, 2.7, 1.6, 1.2, 1.6, 1.4, 32),
      fx: (F, lt) => { solFx(F, lt, 3.4 + 2 * OUT(lt, 0.3, 1.0)); const k = clamp(lt / 1.0); FX.renArm(F, lt, 0.8 + 1.6 * k); const h = F.joint('ren', 'handR'); FX.glow(F, 'fist', h, (1 + 2 * k) * 1, VIO === 0 ? 0 : 0xb080ff, 0.9); const rp = F.joint('ren', 'torso'); F.light(0, VIO, 2 + 3 * k, rp.x, rp.y + 0.4, rp.z, 8);
        HITF(F, lt, 1.1, -5.9, 1.4, 1.3, { col: 0xc8a0ff, gcol: VIO, r: 16, g: 6, shake: 0.5 }); SHOCK(F, lt, 1.1, -5.9, 1.4, 1.3, 1.7, 0xb080ff); STR(F, lt, 1.1, 1.8); FX.glow(F, 'drk', V3(-5.9, 1.4, 1.3), -0, 0x000000, 0); F.lines = lt > 1.0 && lt < 1.5 ? 0.45 : 0; } }),
  ];
  if (iConc >= 0) S45.splice(iConc + 1, 0, ...M45);
})();
