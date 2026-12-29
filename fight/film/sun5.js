'use strict';
// Sun king 5, Separus: the law of dimension. EP=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,sun5
window.EPISODE = H => {
  const PU = 0xb040ff, Q = SUNKIT(H, 'k5', { fx: PU, looks: { rift: { gs: [.62, .46, 1.20], gh: [1.0, .90, 1.10], sa: 1.18, ct: .42, sun: .40, hem: .10, back: 1.9, key: .75, dusk: 1, fog: [.045, .025, .10], bm: .06 }, sky: { gs: [.66, .42, 1.25], gh: [1.04, .88, 1.10], sa: 1.22, ct: .40, sun: .60, hem: .16, back: 2.0, key: .40, dusk: 1, fog: [.08, .03, .17], bm: .06 }, void: { gs: [.6, .5, 1.1], gh: [1, .9, 1.1], sa: 1.1, ct: .4, sun: .25, hem: .05, back: 1.8, key: .45, dusk: 1, fog: [0, 0, 0], bm: .06 } } });
  const { on, slow, stop, R1, K, AR, W, look, cam3, near, gate, hit, marks, card, fade, P, ticks, guards, rim, MK, lumps, bake, skinM } = Q, dm = v3(0, 0, 0);
  // ---- poses
  const p = {}; const dp = (n, k) => p[n] = P(k);
  dp('grip', { h: [0, .95, .02], r: [6, 0, 0], s: [8, 0, 0], d: [-4, 0, 0], l: [.10, .46, .46], w: [-.10, .40, .46] });
  dp('pull', { h: [0, .92, .06], r: [4, 0, 0], s: [-4, 0, 0], d: [8, 0, 0], l: [.60, .50, .40], w: [-.60, .44, .40], fl: [.15, 0, .16], fr: [-.16, 0, -.14] });
  dp('step', { h: [0, .96, 0], r: [2, 0, 0], s: [0, 0, 0], d: [8, 0, 0], l: [.42, .02, .16], w: [-.42, .02, .16] });
  dp('stand', { h: [0, .98, 0], r: [0, -10, 0], s: [-4, -4, 0], d: [6, 12, -7], l: [.44, -.02, .10], w: [-.44, .00, .10], fl: [.15, 0, .10], fr: [-.16, 0, -.08] });
  dp('flickW', { h: [0, .97, 0], r: [0, 14, 0], s: [-2, 8, 0], d: [4, -18, -8], l: [.40, -.02, .08], w: [-.26, .46, .30], fl: [.15, 0, .10], fr: [-.16, 0, -.08] });
  dp('flick', { h: [0, .95, .02], r: [4, 24, 0], s: [4, 14, 0], d: [2, -30, -8], l: [.40, -.04, .02], w: [-.10, .46, .62], fl: [.15, 0, .12], fr: [-.16, 0, -.10] });
  dp('callW', { h: [0, .90, 0], r: [6, 0, 0], s: [12, 0, 0], d: [-6, 0, 0], l: [.16, .24, .42], w: [-.16, .24, .42], fl: [.18, 0, .16], fr: [-.18, 0, -.12] });
  dp('call', { h: [0, .98, 0], r: [-4, 0, 0], s: [-14, 0, 0], d: [-6, 0, 8], l: [.74, .52, .18], w: [-.74, .52, .18], fl: [.20, 0, .10], fr: [-.21, 0, -.08] });
  dp('lineW', { h: [0, .92, 0], r: [2, 34, 0], s: [4, 20, 0], d: [2, -34, 0], l: [.38, .02, .06], w: [.34, .24, .42], fl: [.18, 0, .22], fr: [-.18, 0, -.18] });
  dp('line', { h: [0, .92, 0], r: [0, -34, 0], s: [-4, -26, 0], d: [2, 40, 0], l: [.30, .02, .20], w: [-.72, .56, .10], fl: [.18, 0, .22], fr: [-.18, 0, -.18] });
  dp('hang', { h: [0, .98, 0], r: [-6, 0, 0], s: [-10, 0, 0], d: [16, 0, 0], l: [.52, -.02, .02], w: [-.52, -.02, .02], fl: [.10, .10, 0], fr: [-.12, .02, -.10] });
  dp('open', { h: [0, .98, 0], r: [-14, 0, 0], s: [-24, 0, 0], d: [-24, 0, 0], l: [.78, .40, -.10], w: [-.78, .40, -.10], fl: [.16, .10, 0], fr: [-.18, .02, -.12] });

  // ---- arm for the gates, made once in a claw pose
  { K.k(-1, P({ w: [-.18, .45, .78], h: [0, .97, 0] })); K.r(-1, 0, 0); K.show(true); const mo = K.mo, fl = K.flow; K.mo = K.flow = 0; K.sort(); K.update(-1, 0); K.rig.g.updateMatrixWorld(true); Q.makeArms(330); K.mo = mo; K.flow = fl; K.show(false); K.K.length = 0; K.R.length = 0; K.yaw = 0; K.fresh = undefined; K.pp = null; K.jx = null; K.lp0 = null; K.hy = undefined; K.lp = null; K.ft.forEach(f => f.fresh = 1); }

  // ==== 1. an empty ring  0-190
  look(0, 'night', 1); cam3(0, 110, [-9, 15, 27], [-5, 9, 21], [0, 1, -3], [0, 1.5, -2], 46, 44, .05, 0); fade(0, 24, u => 1 - u);
  // ==== 2. a line in the air; claws; it is pulled open  110-400
  const RI = Q.rift(2.6, 4.6, 3, 2); RI.position.set(0, 2.05, 0); [K.rig.mesh.material, ...K.rig.ribbons.map(r => r.mesh.material)].forEach(m => RI.seen(m)); K.rig.u.uRimK.value = 1.7; K.rig.mesh.material.envMapIntensity = 1.1;
  on(78, () => { RI.visible = true; hit(v3(0, 2.1, 0), .5); K.show(true); });
  const wid = [[78, .012], [110, .02], [196, .03], [214, .07], [236, .09], [262, .80], [276, 1], [386, 1], [410, .02]], hgt = [[78, .05], [104, .62], [196, .66], [262, .96], [276, 1], [386, 1], [410, .9]]; ticks.push(t => { if (t < 78) return; const w = curve(wid, t, 1); RI.scale.set(w, curve(hgt, t, 1), 1); if (t > 411) RI.visible = false; rim.position.set(0, 2.2, -1.3); rim.intensity = t < 420 ? 3.6 * w + 1.2 : t < 1452 ? 2.2 : t < 2076 ? Math.max(0, rim.intensity * .96) : 0; });
  look(110, 'rift', .03);
  K.r(0, 0, -.62).r(196, 0, -.62).r(214, 0, -.60).r(240, 0, -.60).r(258, 0, -.42).r(266, 0, -.42).r(290, 0, -.42).r(352, 0, 1.1).r(376, 0, 1.5);
  K.k(0, p.grip, { l: [.10, .44, .10], w: [-.10, .40, .10] }).k(186, p.grip, { l: [.10, .44, .10], w: [-.10, .40, .10] }).k(200, p.grip, { l: [.12, .66, .62], w: [-.12, .46, .62] }).k(238, p.grip, { l: [.14, .66, .60], w: [-.14, .46, .60] }).k(262, p.pull).k(292, p.pull).k(316, p.step).k(372, p.step).k(396, p.stand).k(540, p.stand);
  cam3(110, 192, [.5, 1.7, 5.6], [.2, 1.85, 3.0], [0, 2.1, 0], [0, 2.05, 0], 36, 30, -.05, 0);
  cam3(192, 240, [.42, 1.75, 2.5], [.25, 1.9, 2.0], [0, 1.95, .1], [0, 1.92, .1], 38, 36, .06, .02); on(202, () => { hit(v3(0, 2.05, .1), .35); }); on(240, () => shake(.2));
  cam3(240, 318, [0, .75, 4.6], [0, .8, 5.6], [0, 1.95, 0], [0, 1.9, 0], 44, 46, 0, 0); for (let t = 242; t < 270; t += 3) on(t, () => { shake(.12); E3.arc(() => v3(-RI.scale.x * 1.1, 2 + rnd(-1, 1), .1), () => v3(rnd(-3, -2), rnd(.2, 3.6), rnd(.2, 1)), PU, .022, 8, .3); E3.arc(() => v3(RI.scale.x * 1.1, 2 + rnd(-1, 1), .1), () => v3(rnd(2, 3), rnd(.2, 3.6), rnd(.2, 1)), PU, .022, 8, .3); }); on(262, () => { hit(v3(0, 2.05, 0), 1.5); E3.dust(v3(0, 0, .5), 26, .14); });
  // feet, then the face with the standing eye
  cam3(318, 368, [1.0, .24, 2.7], [.8, .26, 3.2], [0, .25, .5], [0, .32, 1.2], 34, 34, .05, .02); on(338, () => { E3.ring(v3(.1, .04, .8), 1.8, PU, 26, UP, .05); shake(.05); });
  near(368, 438, 'head', [.30, .10, .95], [.10, .12, .74], 28, 26, .10, .05); { const u = K.rig.u; ticks.push(t => { u.uGlow.value = 1 + 1.6 * Math.exp(-Math.pow((t - 404) / 10, 2)); }); }
  // ==== 3. name  438-560
  const MA = marks(5, PU, 1.75, 1.9); on(446, () => { MA.visible = true; }); ticks.push(t => { MA.children.forEach(g => { const a = 446 + g.i * 6, k = clamp((t - a) / 7, 0, 1); g.scale.set(k ? 1 : .001, Math.max(.001, eOut(k)) * (t > 850 ? Math.max(.001, 1 - (t - 850) / 10) : 1), 1); }); MA.position.copy(K.p); if (t > 862) MA.visible = false; }); for (let i = 0; i < 5; i++) on(447 + i * 6, () => shake(.05));
  cam3(438, 560, [-1.5, .42, 6.0], [-.7, .55, 5.2], [.15, 1.55, 1.5], [.1, 1.52, 1.5], 40, 38, -.05, -.01); card(456, 552, 'เซปารัส', 'ตะวันที่ 5 · กฎแห่งมิติ', '#5c1c9c');

  // ==== 4. one small tap  560-760
  const G1 = guards[2], G2 = guards[1], hd = (g, y = 5.35, f = 0) => { g.updateMatrixWorld(true); return g.localToWorld(v3(0, y, f)); }, c1 = hd(G1), a1 = K.p;
  K.k(556, p.stand).k(580, p.flickW).k(612, p.flickW).k(622, p.flick).k(690, p.flick).k(716, p.stand);
  const tapP = () => { const h = K.at('hR'); return h; };
  gate(588, 700, [0, 0, 0], [0, 0, 1], .30, { mv: (g, t) => { if (g.f) return; const y = K.Y || 0, c = K.p; g.p.set(c.x - .12, c.y + 1.66, c.z + .62); g.n.set(-.05, 0, 1).normalize(); g.q.setFromUnitVectors(v3(0, 0, 1), g.n); } });
  cam3(560, 626, [1.55, 1.75, 3.6], [1.25, 1.75, 3.1], [-.1, 1.65, 1.9], [-.1, 1.68, 2.0], 36, 34, .03, 0);
  // the hand arrives at the head of a guard far behind: enormous
  { const R = G1.rotation.y, side = v3(Math.cos(R), .10, -Math.sin(R)), gp = c1.clone().addScaledVector(side, 3.4).add(v3(0, .1, 0)); gate(600, 700, gp, side.clone().negate(), 1.35, { s: 4.2, roll: .4, arm: t => t < 625 ? 0 : t < 632 ? eOut((t - 625) / 7) * .98 : t < 676 ? .98 - .05 * sm((t - 632) / 40) : .93 * (1 - sm((t - 676) / 20)) });
    const f = v3(Math.sin(R), 0, Math.cos(R)), c = c1; cam3(626, 700, [c.x + f.x * 5.4 + side.x * 1.0, 4.6, c.z + f.z * 5.4 + side.z * 1.0], [c.x + f.x * 6.6 + side.x * .4, 4.1, c.z + f.z * 6.6 + side.z * .4], [c.x + side.x * .5, 5.2, c.z + side.z * .5], [c.x - side.x * .2, 4.9, c.z - side.z * .2], 44, 48, -.04, .02);
    on(630, () => { const L = G1.bust(46, null), h = []; L.forEach(m => { if (m.c.y > 4.75) { m.v.copy(side).multiplyScalar(-.22 - R1(m.c.x) * .16); m.v.y = .02 + R1(m.c.z) * .08; m.w.set(rnd(-.1, .1), rnd(-.1, .1), rnd(-.1, .1)); h.push(m); } }); Q.drop(h, () => { }); hit(c.clone(), 1.7, PU, 3); E3.rocks(c.clone(), 26, .24); }); stop(630, 5); }

  // ==== 5. a hundred hands  700-1010
  K.k(722, p.stand).k(738, p.callW).k(770, p.callW).k(782, p.call).k(850, p.call);
  near(700, 790, 'chest', [.9, -.35, 2.8], [.2, -.25, 3.3], 38, 40, .15, -.05); on(780, () => { E3.ring(v3(K.p.x, .05, K.p.z), 5, PU, 26, UP, .04); shake(.22); hit(K.at('chest').add(v3(0, 0, .3)), .7); });
  { const c = v3(G2.position.x, 3.0, G2.position.z), R = G2.rotation.y, f = v3(Math.sin(R), 0, Math.cos(R)), N = 26, T0 = 792; for (let i = 0; i < N; i++) { const a = i * 2.4 + .3, y = 1 - 1.55 * (i + .5) / N, r = Math.sqrt(1 - y * y), d = v3(Math.cos(a) * r, y, Math.sin(a) * r), ds = 3.5 + 1.2 * R1(i), s = 2.4 + 1.8 * R1(i + .4); if (d.dot(f) > .72) continue; const gp = c.clone().addScaledVector(d, ds); if (gp.y < .7) gp.y = .7 + R1(i); const h = T0 + 42 + i * 2.2; gate(T0 + i * .9, 960, gp, c.clone().sub(gp), .34 * s, { s, roll: R1(i + .2) * 6, arm: t => t < h ? (t > h - 9 ? .10 : 0) : t < h + 5 ? eOut((t - h) / 5) : t < 938 ? 1 - .06 * Math.sin((t - h) * .2) * Math.exp(-(t - h) / 12) : 1 - sm((t - 938) / 18) }); on(h + 2, () => { const q = c.clone().addScaledVector(d, .9); E3.star(q, 1.2, PU, 7, 9); E3.sparks(q, 14, .22, PU); E3.rocks(q, 5, .16); shake(.14); FILM.kick = .02; }); }
    // and one from above that ends it
    gate(884, 985, c.clone().add(v3(0, 10.5, 0)), [0, -1, 0], 3.4, { s: 11, roll: .8, arm: t => t < 906 ? .05 * sm((t - 890) / 14) : t < 912 ? lerp(.05, .98, eIn((t - 906) / 6)) : t < 966 ? .98 : 1 - sm((t - 966) / 16) });
    on(910, () => { G2.bust(90, (m, i) => { const q = m.c.clone().sub(c); q.y = 0; q.normalize(); m.v.copy(q).multiplyScalar(.10 + .20 * R1(i)); m.v.y = .04 + .14 * R1(i + .5); m.w.set(rnd(-.12, .12), rnd(-.12, .12), rnd(-.12, .12)); }); hit(c.clone(), 3, PU, 3); E3.ground(v3(c.x, 0, c.z), 6, PU, 2); E3.dust(v3(c.x, 0, c.z), 40, .28); shake(.6); }); stop(911, 7); slow(912, 944, .55, 6);
    cam3(790, 846, [c.x + f.x * 7.4 + 1.5, 1.2, c.z + f.z * 7.4], [c.x + f.x * 8.2 + .8, 1.5, c.z + f.z * 8.2], [c.x, 3.2, c.z], [c.x, 3.4, c.z], 52, 54, .05, .02);
    cam3(846, 884, [c.x + f.x * 5.2 - 2.4, 5.4, c.z + f.z * 5.2 + 1], [c.x + f.x * 5.4 - 1.4, 5.0, c.z + f.z * 5.4 + 1.6], [c.x, 3.2, c.z], [c.x, 3.4, c.z], 52, 50, -.09, -.05);
    cam3(884, 1010, [c.x + f.x * 12, .7, c.z + f.z * 12], [c.x + f.x * 14.5, 1.4, c.z + f.z * 14.5], [c.x, 5.0, c.z], [c.x, 3.2, c.z], 56, 52, .03, -.01); }

  // ==== 6. he draws a line and the world slides along it  1010-1330
  K.r(1000, 0, 1.5).r(1001, 0, 1.5); K.k(1006, p.stand).k(1024, p.lineW).k(1062, p.lineW).k(1078, p.line).k(1180, p.line).k(1220, p.stand).k(1330, p.stand);
  cam3(1010, 1100, [1.4, 1.35, 4.9], [.8, 1.2, 5.6], [0, 1.6, 1.5], [0, 1.7, 1.5], 38, 42, 0, .02); { const L = new THREE.Mesh(new THREE.BoxGeometry(1, .012, .012), new THREE.MeshBasicMaterial({ color: hot(0xffffff, 4), fog: false })), L2 = new THREE.Mesh(new THREE.BoxGeometry(1, .05, .004), new THREE.MeshBasicMaterial({ color: hot(PU, 2.4), fog: false })); L.add(L2); L.visible = false; scene.add(L); const A0 = v3(.95, 1.28, 2.55), D = v3(-2.1, 1.02, 0); ticks.push(t => { if (t < 1066 || t > 1112) { L.visible = false; return; } L.visible = true; const u = eOut((t - 1066) / 12); L.position.copy(A0).addScaledVector(D, u / 2); L.rotation.z = Math.atan2(D.y, D.x); L.scale.set(Math.max(.001, D.length() * u), t > 1098 ? Math.max(.01, 1 - (t - 1098) / 10) : 1, 1); }); }
  // silence, a wide view; then all of it moves
  Q.ease = u => u < .12 ? .02 * sm(u / .12) : .02 + .98 * sm((u - .12) / .88); const CN0 = v3(-.50, 1, .06).normalize(); Q.sever(1142, [CN0.x, CN0.y, CN0.z], 10.5, [24, 0, 0], 120);
  cam3(1100, 1262, [-6, 40, 118], [-2, 34, 128], [2, 13, 0], [6, 17, 0], 44, 46, -.03, .01); on(1142, () => { FILM.imp = [3, 4]; shake(.25); }); for (let t = 1156; t < 1290; t += 6) on(t, () => shake(.10)); stop(1142, 9);
  cam3(1262, 1330, [4.5, .8, 9.5], [3.0, .6, 8.6], [0, 5.0, -6], [1.5, 5.6, -8], 58, 60, .05, .02); for (let i = 0; i < 26; i++) on(1240 + i * 3, () => { const a = rnd(6.28), r = rnd(10, 24); E3.rocks(v3(Math.sin(a) * r, 5, Math.cos(a) * r), 4, .10); });

  // ==== 7. silence, then he comes apart  1330-1620
  K.k(1346, p.hang).k(1440, p.hang).k(1452, p.open).k(1600, p.open); look(1330, 'sky', .02); near(1330, 1400, 'head', [-.34, .02, .92], [-.06, .10, .66], 28, 24, .09, -.05); ticks.push(t => { if (t > 1370 && t < 1452) { const k = (t - 1370) / 82; K.rig.u.uGlow.value = 1 + 5 * k * k; shake(.03 * k); } });
  near(1400, 1452, 'chest', [.2, -.1, 3.6], [.1, -.05, 3.1], 38, 36, .05, .02); let BL = null; const BN = 130; on(1452, () => { K.rig.u.uGlow.value = 1; const g = bake(K), m = skinM(K); BL = lumps(g, BN, m, 5); const c = K.at('chest'); BL.forEach((q, i) => { scene.add(q); const d = q.c.clone().sub(c); d.y *= .7; d.normalize(); q.d = d.add(v3(R1(i) - .5, R1(i + .3) - .4, R1(i + .6) - .3).multiplyScalar(.9)).normalize(); q.L = 1.2 + 2.6 * R1(i + .8); q.ax = v3(R1(i + .1) - .5, R1(i + .2) - .5, R1(i + .4) - .5).normalize(); q.t1 = 1520 + R1(i + .55) * 46; const e = q.c.clone().addScaledVector(q.d, q.L); e.y = .45 + Math.abs(e.y + .3); q.e = e; gate(q.t1 - 10, q.t1 + 5, e.clone().addScaledVector(q.d, .12), q.d.clone().negate(), .13 + q.r * .9, { o: 7, c: 6 }); }); K.show(false); hit(c, 1.6, PU, 3); shake(.3); }); stop(1453, 6); slow(1456, 1500, .7, 6);
  ticks.push(t => { if (!BL || t > 1590) { if (BL && BL[0].visible) BL.forEach(q => q.visible = false); return; } for (const q of BL) { const u = clamp((t - 1452) / 60, 0, 1), k = eOut(u), z = clamp((t - q.t1) / 5, 0, 1); q.position.copy(q.c).lerp(q.e, k * .96 + .04 * z); q.position.y += Math.sin(t * .05 + q.r * 40) * .03 * k; q.setRotationFromAxisAngle(q.ax, k * 2.4 + (t - 1452) * .012); q.scale.setScalar(Math.max(.001, 1 - z)); q.visible = z < 1; } });
  cam3(1452, 1600, [.9, 1.0, 8.2], [-.6, 1.2, 9.6], [0, 1.75, 1.5], [0, 1.8, 1.5], 44, 46, .04, -.01);

  // ==== 8. nothing at all; then look up  1600-1990
  cam3(1600, 1672, [0, 1.0, 14], [0, .9, 13], [0, 1.6, 0], [0, 1.7, 0], 46, 46, 0, 0);
  // the giant face behind a tear in the sky
  const F = new Act(CHARS.findIndex(c => c.id === 'k5'), null, 34); FILM.acts.push(F); F.foe = null; F.show(false); F.k(-1, P({ d: [16, 0, 0], h: [0, .97, 0] })); F.k(3000, P({ d: [16, 0, 0], h: [0, .97, 0] })); F.face(-1, 0); F.r(-1, 0, -90, 20); const SR = Q.rift(2.6, 4.6, 8, 90); SR.position.set(0, 66, -58); SR.rotation.x = .30; SR.seen(F.rig.mesh.material); F.rig.mesh.material.envMapIntensity = 1.4; F.rig.mesh.castShadow = false; F.rig.mesh.material.fog = false; F.rig.ribbons.forEach(r => r.mesh.visible = false);
  on(1700, () => { SR.visible = true; F.show(true); F.rig.ribbons.forEach(r => r.mesh.visible = false); shake(.3); }); ticks.push(t => { if (t < 1700) return; SR.scale.set(17 * curve([[1700, .02], [1726, .05], [1764, 1]], t, 1), 17 * curve([[1700, .05], [1722, 1]], t, 1), 17); const u = F.rig.u; u.uGlow.value = 1.2 + 1.8 * sm((t - 1790) / 20); u.uRimK.value = 2.4; });
  F.r(1764, 0, -90, 20).r(1880, 0, -64, 20);
  // a hundred arms from a hundred gates over the whole sky
  { const N = 150; for (let i = 0; i < N; i++) { const y = .16 + .80 * (i + .5) / N, a = i * 2.39996 + .5, r = Math.sqrt(1 - y * y), D = (i % 3 ? 46 : 33) + 16 * R1(i + .7), d = v3(Math.sin(a) * r, y, Math.cos(a) * r); if (d.z < -.35 && Math.abs(d.x) < .42) continue; const gp = d.clone().multiplyScalar(D), s = 13 + 13 * R1(i + .3), tg = v3((R1(i) - .5) * 22, 6 + R1(i + .2) * 10, (R1(i + .4) - .5) * 22), t0 = 1690 + 70 * R1(i + .9), tA = t0 + 30 + 30 * R1(i + .15); gate(t0, 1964, gp, tg.sub(gp), .21 * s, { o: 16, s, roll: R1(i + .6) * 6.28, tilt: t => [Math.sin(t * .035 + i) * .05, Math.sin(t * .029 + i * 2) * .06, 0], arm: t => t < tA ? 0 : t < 1960 ? .94 * eOut((t - tA) / 46) : .94 * (1 - sm((t - 1960) / 10)) }); } }
  cam3(1672, 1800, [2.0, .35, 17], [1.2, .32, 18], [0, 3, 0], [0, 38, -24], 52, 78, 0, .04); cam3(1800, 1880, [0, 6, 6], [0, 9, 0], [0, 60, -58], [0, 68, -60], 50, 34, 0, 0); cam3(1880, 1968, [0, 1.0, 13], [0, .8, 11], [0, 26, -10], [0, 30, -8], 84, 92, -.06, .06);

  // ==== 9. the hands close  1968-2130
  { const ca = Math.atan2(-92, 118); for (let i = 0; i < 13; i++) { const a = ca + 1.02 + i / 12 * (6.283 - 2.04), R = 86, gp = v3(Math.sin(a) * R, 40 + 12 * R1(i), Math.cos(a) * R), tg = v3(Math.sin(a) * 34, 9, Math.cos(a) * 34); gate(1930, 2300, gp, tg.clone().sub(gp), 12, { o: 20, s: 58, roll: (R1(i + .3) - .5) * .7, arm: t => t < 1966 ? .12 * sm((t - 1945) / 20) : t < 2002 ? lerp(.12, .80, eOut((t - 1966) / 36)) : t < 2056 ? .80 : lerp(.80, 1, eIn((t - 2056) / 10)) }); } }
  cam3(1968, 2056, [-74, 40, 96], [-66, 32, 86], [0, 14, 0], [0, 12, 0], 58, 54, -.04, 0); on(2002, () => { shake(.5); }); for (let t = 2002; t < 2056; t += 9) on(t, () => shake(.12));
  cam3(2056, 2074, [-66, 32, 86], [-62, 29, 81], [0, 12, 0], [0, 10, 0], 54, 48, 0, .02); on(2064, () => { FILM.imp = [3, 6]; shake(.8); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; AR.smash(a, .5, 0); E3.rocks(v3(Math.sin(a) * 40, 10, Math.cos(a) * 40), 10, .8); E3.fire(v3(Math.sin(a) * 34, 6, Math.cos(a) * 34), 16, PU, 26); } });
  FILM.ov.push({ a: 2074, b: 2114, k: 'b', f: () => 1 });
  // ==== 10. one eye in the dark
  on(2076, () => { W.visible = false; if (Q.W2) Q.W2.visible = false; AR.sky.visible = false; SR.visible = false; F.show(false); Q.GA.length = 0; scene.background = new THREE.Color(0, 0, 0); K.show(true); K.fresh = undefined; K.rig.u.uGlow.value = 0; K.pp = null; Q.LU.length = 0; fx.l.length = 0; rim.intensity = 0; }); look(2076, 'void', 1); K.r(2070, 0, 1.5).r(2076, 0, 0).r(2320, 0, 0); K.k(2070, p.hang).k(2076, p.stand, { r: [0, 0, 0], d: [4, 0, 0] }).k(2330, p.stand, { r: [0, 0, 0], d: [4, 0, 0] }); ticks.push(t => { if (t > 2076) { K.rig.u.uGlow.value = 2.2 * sm((t - 2130) / 14); K.rig.u.uRimK.value = .5 + 1.5 * sm((t - 2150) / 30); } }); cam3(2074, 2260, [-.22, 1.98, 1.50], [-.16, 1.98, 1.15], [-.17, 1.98, 0], [-.12, 1.98, 0], 28, 26); card(2150, 2240, 'เซปารัส', 'ตะวันที่ 5 · กฎแห่งมิติ', '#5c1c9c', 'l'); fade(2114, 2126, u => 1 - u); FILM.ov.push({ a: 2240, b: 2262, k: 'b', f: u => sm(u) });
  Q.end(2260); Object.assign(MK, { rift: 110, name: 438, tap: 560, hands: 790, cut: 1010, apart: 1452, sky: 1672, close: 1968, eye: 2114 });
};
