'use strict';
// The draw for the semi-finals: four winners, four cards in the air. EP=cine,kazechar,asurachar,tourchar,arena,draw
// The pairs come from window.DRAW (set by draw_order.js, written at render time) so the result is not read by accident.
window.EPISODE = H => {
  const ID = id => CHARS.findIndex(c => c.id === id), { on, shot, A: A0, B: B0, CL: CL0 } = H, O = FILM.ov;
  [A0, B0, ...CL0].forEach(a => a.show(false)); CINE.soft = 1; window.CINE0 = 1;
  STAGES.push({ name: '', a: 0x24304c, b: 0xb5603a, c: 0xffb87a, pl: 0x0a1a24, ck: 0xffd9a0, fog: 0x6a4a40, sun: 0xffc890, g: 0x8a6a48, amb: 0x8a7a80, kind: 'ice' }); world.load(STAGES.length - 1); world.group.children.forEach(o => o.visible = false); world.float = []; world.dome.visible = false; scene.fog = new THREE.Fog(0, 22, 140); FILM.deep = 0; cam.far = 900;
  const AR = ARENA(), sd = AR.SD;
  const WHO = { hayate: ['ฮายาเตะ', 'ดาบสายลม', '#3f8fb0', 0xbfe8ff], asura: ['อุมบรา', 'หอกแห่งเงา', '#6a3ab8', 0xb080ff], kala: ['กาลสูญ', 'หมัดเวท', '#b02838', 0xff5068], rainam: ['กราวิส', 'แรงโน้มถ่วง', '#b8781a', 0xffb14a] };
  const ORDER = window.DRAW, IDS = ['hayate', 'asura', 'kala', 'rainam'], SPOT = [[-7.2, -6.2], [-2.6, -8.6], [2.6, -8.6], [7.2, -6.2]];
  const base = mkP(null, { h: [0, .955, 0], r: [0, 0, 0], s: [3, 0, 0], d: [2, 0, 0], l: [.27, .04, .1], w: [-.29, -.05, .06], fl: [.11, 0, .06], fr: [-.13, 0, -.08], b: [0, .3, 1] });
  const P = (o, b = base) => mkP(b, o);
  const IDLE = P({ h: [0, .94, 0], r: [2, 14, 0], s: [4, -8, 0], l: [.28, .10, .14], w: [-.30, .06, .10] });
  const IDLE2 = P({ h: [0, .925, 0], r: [4, -10, 0], s: [8, 8, 0], d: [5, 6, 0], l: [.30, .14, .18], w: [-.28, .10, .12] });
  const READY = P({ h: [0, .80, 0], r: [10, 26, 0], s: [10, -10, 0], d: [-6, -8, 0], l: [.30, .34, .44], w: [-.44, .18, .20], fl: [.17, 0, .36], fr: [-.21, 0, -.34] });
  const PROUD = P({ h: [0, .97, 0], r: [-6, 0, 0], s: [-12, 0, 0], d: [-8, 0, 0], l: [.62, .46, .10], w: [-.62, .46, .10], fl: [.20, 0, .05], fr: [-.22, 0, -.05] });
  const ACT = IDS.map((n, i) => { const a = new Act(ID(n)); a.flow = 1; a.mo = 1; a.turn = .12; a.sway = 1.5; return a; });
  FILM.acts.length = 0; FILM.acts.push(...ACT);
  ACT.forEach((a, i) => { const [x, z] = SPOT[i]; a.foe = null; a.r(-1, x, z); a.face(-1, Math.atan2(-x, 4 - z)); for (let t = -1, k = 0; t < 3400; t += 55, k++) a.k(t, k % 2 ? IDLE2 : IDLE); const lv = a.live; a.live = function (t, dt) { if (this.lp0 === undefined) this.lp0 = this.pos(t).clone(); return lv.call(this, t, dt); }; a.sword = false; });
  // a pose of the moment replaces the idle ones near it
  const pose = (a, t, p, hold = 70) => { a.K = a.K.filter(k => k[0] < t - 30 || k[0] > t + hold + 30); a.k(t, p).k(t + hold, p); };

  // ---- light
  const key = new THREE.DirectionalLight(0xfff0e2, .9); scene.add(key, key.target); key.position.set(3, 8, 10); key.target.position.set(0, 1, -5);
  const sunC = new THREE.Color(0xffc69a); { const wu = world.update.bind(world); world.update = d => { world.sun.position.set(sd.x * 30, 22, sd.z * 30); world.sun.target.position.set(0, 0, -4); wu(d); world.sun.intensity = 1.15; world.hemi.intensity = .34; world.back.intensity = .9; world.sun.color.copy(sunC); }; const s = world.sun.shadow.camera; Object.assign(s, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 70 }); s.updateProjectionMatrix(); world.sun.shadow.bias = -.0009; }
  CINE.L = [{ p: v3(0, 0, 0), k: .45 }]; CINE.gk = 0; let focus = v3(0, 1.4, -5); FILM.sunC = () => focus; FILM.focus = () => focus;
  FILM.moved = s => { CINE.move(s); const c = POST.cu; c.gs.value.set(.76, .84, 1.30); c.gh.value.set(1.08, .99, .92); c.sa.value = 1.14; c.ct.value = .34; c.bm.value = .04; CINE.ray = .03; CINE.streak = .02; CINE.mb = .35; };

  // ---- the cards
  const W = 1.5, Hh = 2.3;
  const tex = (f, w = 512, h = 784) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; };
  const frame = (g, w, h, col) => { g.strokeStyle = '#f2d9a0'; g.lineWidth = 18; g.strokeRect(12, 12, w - 24, h - 24); g.strokeStyle = col; g.lineWidth = 6; g.strokeRect(34, 34, w - 68, h - 68); };
  const backTex = tex((g, w, h) => { const q = g.createLinearGradient(0, 0, w, h); q.addColorStop(0, '#1a1640'); q.addColorStop(1, '#3a1450'); g.fillStyle = q; g.fillRect(0, 0, w, h); frame(g, w, h, '#8f7bff'); g.translate(w / 2, h / 2); g.strokeStyle = '#f2d9a0'; g.lineWidth = 7; for (const r of [60, 130, 170]) { g.beginPath(); g.arc(0, 0, r, 0, 6.2832); g.stroke(); } for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(0, -200); g.lineTo(22, -60); g.lineTo(0, -40); g.lineTo(-22, -60); g.closePath(); g.fillStyle = i % 2 ? '#f2d9a0' : '#8f7bff'; g.fill(); } });
  const mat = (t, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ map: t, fog: false, toneMapped: false }, o));
  const RT = [], CARD = IDS.map((n, i) => {
    const [name, sub, col] = WHO[n], g = new THREE.Group();
    const faceTex = tex((c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); frame(c, w, h, '#ffffff'); c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.font = 'italic 800 86px Kanit'; c.fillText(name, w / 2, h - 118); c.font = '600 40px Kanit'; c.fillText(sub, w / 2, h - 56); });
    const geo = new THREE.PlaneGeometry(W, Hh), front = new THREE.Mesh(geo, mat(faceTex)), back = new THREE.Mesh(geo, mat(backTex)); back.rotation.y = Math.PI;
    const rt = new THREE.WebGLRenderTarget(448, 520); rt.texture.encoding = THREE.sRGBEncoding; RT.push(rt);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(W * .84, W * .84 * 520 / 448), mat(rt.texture)); pic.position.set(0, .28, .012);
    g.add(front, back, pic); g.visible = false; scene.add(g); return { g, front, pic, faceTex, name, sub, col, n };
  });
  // the faces on the cards are the fighters themselves, seen close
  on(12, () => {
    const pc = new THREE.PerspectiveCamera(30, 448 / 520, .1, 60), R = window.R0 || ren.render.bind(ren), bg = scene.background, fg = scene.fog, ag = AR.g.visible;
    ACT.forEach((a, i) => {
      const h = a.at('head'), y = a.yaw, f = v3(Math.sin(y), 0, Math.cos(y)), s = v3(f.z, 0, -f.x);
      ACT.forEach((b, j) => b.rig.g.visible = i === j); AR.g.visible = AR.sky.visible = AR.people.visible = false; scene.fog = null; scene.background = new THREE.Color(WHO[a.d.id][2]).multiplyScalar(.45);
      pc.position.copy(h).addScaledVector(f, 2.5).addScaledVector(s, .5).add(v3(0, .12, 0)); pc.lookAt(h.x, h.y - .12, h.z);
      ren.setRenderTarget(RT[i]); ren.clear(); R(scene, pc); ren.setRenderTarget(null);
    });
    ACT.forEach(b => b.rig.g.visible = true); AR.g.visible = AR.sky.visible = AR.people.visible = true; scene.fog = fg; scene.background = bg;
  });

  // ---- sounds
  const snd = f => { if (AU.ctx) f(AU.ctx.currentTime); };
  const drum = (g = 1, f = 78) => snd(t => { AU.tone(t, .42, f, 34, 1.1 * g); AU.noise(t, .09, 420, .8, .6 * g, 'lowpass', 90); });
  const boom = () => snd(t => { AU.tone(t, 1.6, 82, 24, 1.2); AU.noise(t, .9, 700, .6, .8, 'lowpass', 90); });
  const swish = (g = .5) => snd(t => AU.noise(t, .34, 700, .9, g, 'bandpass', 2600));
  const ting = (f = 880, g = .3) => snd(t => { AU.tone(t, 1.1, f, f, g); AU.tone(t, .9, f * 1.5, f * 1.5, g * .6); });
  const choir = (d = 3, g = .12) => snd(t => [110, 164.8, 220, 261.6, 329.6].forEach((f, i) => AU.tone(t + i * .05, d, f, f * 1.005, g, 'sawtooth')));
  const crowd = (d = 3, g = .3) => snd(t => { for (const [f, q, k] of [[420, .8, 1], [780, 1, .8], [1350, 1.4, .4]]) AU.noise(t, d, f * .8, q, g * k, 'bandpass', f * 1.25); });
  let cheer = 0; const roar = (t, n = 1) => on(t, () => { crowd(3.2, .26 * n); cheer = n; });

  // ---- the motion of the cards, a function of time only
  const ease = u => u * u * (3 - 2 * u), c01 = u => Math.max(0, Math.min(1, u)), mix = (a, b, u) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * u);
  const ROW = i => [(i - 1.5) * 1.85, 2.55, -.6];
  const T1 = 480, T2 = 960, T3 = 1760, F = [1900, 2000, 2400, 2500];
  // the shuffle: nine swaps, each long enough to follow
  const SW = [[0, 2], [1, 3], [0, 1], [2, 3], [1, 2], [0, 3], [1, 3], [0, 2], [2, 3]], SL = 80, S0 = T2 + 40;
  const slotAt = (k, t) => { let s = k, from = k, to = k, u = 1, idx = -1; for (let i = 0; i < SW.length; i++) { const a = S0 + i * SL; if (t < a) break; const [p, q] = SW[i]; from = s; if (s === p) s = q; else if (s === q) s = p; to = s; u = c01((t - a) / (SL * .78)); idx = i; } return { from, to, u, idx }; };
  const endSlot = IDS.map((_, k) => slotAt(k, 9999).to);
  // after the shuffle the card in row place j is given the fighter ORDER[j]: the backs are all alike, so the faces are set here
  const faceOf = k => CARD[IDS.indexOf(ORDER[endSlot[k]])];
  const SHOWN = [0, 1, 2, 3].map(k => CARD[k]);
  let swapped = false;
  const swapFaces = () => { if (swapped) return; swapped = true; const want = [0, 1, 2, 3].map(k => faceOf(k)), data = want.map(c => ({ face: c.faceTex, pic: c.pic.material.map })); CARD.forEach((c, k) => { c.front.material.map = data[k].face; c.pic.material.map = data[k].pic; c.front.material.needsUpdate = c.pic.material.needsUpdate = true; }); };
  const PAIR = j => j < 2 ? 0 : 1, DEST = [[-2.55, 3.05], [-.85, 3.05], [.85, 3.05], [2.55, 3.05]];
  const place = (k, t) => {
    const a = ACT[k], [x, z] = SPOT[k]; let p, ry = 0, rz = 0, s = 1;
    const home = [x, 2.9, z + 1.2], ring = tt => { const q = k / 4 * 6.2832 + (tt - T1) * .008; return [Math.sin(q) * 2.7, 2.7 + Math.sin(tt * .02 + k) * .12, -1.4 + Math.cos(q) * 1.5]; };
    if (t < T1) return null;
    if (t < T2) { const u = ease(c01((t - T1 - k * 24) / 130)); p = mix(home, ring(t), u); s = .25 + .75 * u; ry = Math.PI * ease(c01((t - (T2 - 180) - k * 14) / 70)); if (u < 1) rz = (1 - u) * (k < 2 ? .9 : -.9); }
    else if (t < S0) { const u = ease(c01((t - T2) / 40)); p = mix(ring(T2), ROW(k), u); ry = Math.PI; }
    else if (t < T3) { const w = slotAt(k, t), e = ease(w.u), A = ROW(w.from), B = ROW(w.to); p = mix(A, B, e); const dir = Math.sign(w.to - w.from), bump = Math.sin(e * 3.14159); p[1] += dir * bump * .62; p[2] += dir * bump * .9; rz = -dir * bump * .22; ry = Math.PI; }
    else {
      const j = endSlot[k]; p = ROW(j); p[1] += Math.sin(t * .025 + j * 1.3) * .06; ry = Math.PI;
      const u = ease(c01((t - F[j]) / 62)); ry = Math.PI * (1 - u); p[2] += Math.sin(u * 3.14159) * 1.2; s = 1 + .1 * Math.sin(u * 3.14159);
      const m = ease(c01((t - 2620) / 80)); if (m > 0) { const d = DEST[j]; p = mix(p, [d[0] * 1.08, d[1], .2], m); }
    }
    return { p, ry, rz, s };
  };
  const look = v3(0, 0, 0);
  FILM.tick = (t, dt) => {
    cheer *= Math.pow(.99, dt); AR.dusk = .34; AR.tick(t, dt); AR.cheer = .2 + .8 * Math.min(1, cheer); scene.fog.color.setRGB(.24, .17, .2); CINE.L[0].p.copy(sd).multiplyScalar(290).add(cam.position);
    if (t >= S0 + SW.length * SL) swapFaces();
    CARD.forEach((c, k) => { const q = place(k, t); c.g.visible = !!q; if (!q) return; c.g.position.set(...q.p); c.g.rotation.set(0, q.ry, q.rz); c.g.scale.setScalar(q.s); });
  };

  // ---- cameras
  const cam3 = (a, b, f) => shot(a, b, u => f(ease(u)));
  cam3(0, 150, u => ({ p: mix([14, 17, 24], [4, 5.4, 13], u), t: mix([0, 1, -12], [0, 1.6, -6], u), f: 50 - 6 * u, r: -.04 * (1 - u) }));
  IDS.forEach((n, i) => { const [x, z] = SPOT[i], d = Math.hypot(x, 4 - z), fx = -x / d, fz = (4 - z) / d, a = 150 + i * 80, b = a + 80; cam3(a, b, u => ({ p: [x + fx * (4.5 - .5 * u) + (i % 2 ? .7 : -.7), 1.6 + .2 * u, z + fz * (4.5 - .5 * u)], t: [x + (i % 2 ? 1 : -1) * fz * .85, 1.2, z - (i % 2 ? 1 : -1) * fx * .85], f: 40, r: i % 2 ? .03 : -.03 })); pose(ACT[i], a + 8, i % 2 ? PROUD : READY, 60); on(a + 4, () => { drum(.9, 70 + i * 8); ting(440 + i * 110, .16); focus = v3(x, 1.4, z); }); const nm = WHO[n]; O.push({ a: a + 12, b: b - 4, k: 'cd', n: nm[0], s: nm[1], c: nm[2], side: i % 2 ? 'r' : 'l' }); });
  cam3(T1 - 10, T2 - 210, u => ({ p: mix([0, 4.6, 13], [-2.2, 3.4, 9.4], u), t: [0, 2.3, -2.4], f: 46, r: .03 * (1 - u) }));
  cam3(T2 - 210, S0, u => ({ p: mix([2.2, 3.0, 8.4], [0, 2.9, 8.6], u), t: [0, 2.5, -1], f: 46, r: -.03 * (1 - u) }));
  cam3(S0, S0 + 360, u => ({ p: mix([0, 3.0, 8.4], [-2.0, 3.8, 8.0], u), t: [0, 2.45, -.6], f: 46, r: 0 }));
  cam3(S0 + 360, T3, u => ({ p: mix([2.0, 2.2, 8.2], [0, 2.7, 8.4], u), t: [0, 2.5, -.6], f: 46, r: 0 }));
  cam3(T3, F[0] - 10, u => ({ p: mix([0, 2.7, 8.6], [0, 2.55, 7.2], u), t: [0, 2.5, -.6], f: 46, r: 0 }));
  const xr = j => ROW(j)[0];
  cam3(F[0] - 10, F[1] - 8, u => ({ p: mix([xr(0) * .5 + 1, 2.7, 5.4], [xr(0) * .7 + .4, 2.6, 4.3], u), t: [xr(0), 2.0, -.6], f: 44, r: .03 }));
  cam3(F[1] - 8, F[1] + 120, u => ({ p: mix([xr(1) * .5 - 1, 2.7, 5.4], [xr(1) * .7 - .4, 2.6, 4.3], u), t: [xr(1), 2.0, -.6], f: 44, r: -.03 }));
  cam3(F[1] + 120, F[2] - 10, u => ({ p: mix([-1.9, 2.55, 6.0], [-1.9, 2.55, 5.1], u), t: [-1.85, 1.95, -.6], f: 46, r: 0 }));
  cam3(F[2] - 10, F[3] - 8, u => ({ p: mix([xr(2) * .5 + 1, 2.7, 5.4], [xr(2) * .7 + .4, 2.6, 4.3], u), t: [xr(2), 2.0, -.6], f: 44, r: .03 }));
  cam3(F[3] - 8, F[3] + 112, u => ({ p: mix([xr(3) * .5 - 1, 2.7, 5.4], [xr(3) * .7 - .4, 2.6, 4.3], u), t: [xr(3), 2.0, -.6], f: 44, r: -.03 }));
  cam3(F[3] + 112, 2900, u => ({ p: mix([0, 3.0, 8.0], [0, 2.9, 9.4], u), t: [0, 1.5, -.8], f: 46, r: 0 }));
  FILM.END = 2900;

  // ---- what happens
  AU.mode = 'menu'; O.push({ a: -1, b: 40, k: 'b', f: u => 1 - ease(u) });
  on(2, () => { drum(1.3); boom(); crowd(5, .22); choir(5, .1); });
  O.push({ a: 34, b: 140, k: 'cd', n: 'จับฉลาก', s: 'รอบรองชนะเลิศ', c: '#8a2a2a', side: 'l' });
  on(T1, () => { choir(4, .1); focus = v3(0, 2, -2); ACT.forEach(a => a.turn = .12); }); for (let k = 0; k < 4; k++) on(T1 + k * 24, () => { swish(.6); ting(660 + k * 90, .2); });
  ACT.forEach((a, i) => pose(a, T1 + i * 24 - 6, PROUD, 50)); roar(T1 + 130, .7);
  on(T2 - 180, () => swish(.7)); on(T2 - 130, () => ting(520, .2));
  for (let i = 0; i < SW.length; i++) on(S0 + i * SL, () => { swish(.55); drum(.35 + i * .06, 90 + i * 6); });
  on(T3, () => { drum(1.4); boom(); }); for (let t = T3 + 24; t < F[0] - 20; t += 22) on(t, () => drum(.5, 60));
  F.forEach((t, j) => { on(t, () => swish(.8)); on(t + 56, () => { const k = endSlot.indexOf(j), c = CARD[IDS.indexOf(ORDER[j])]; drum(1.3); boom(); ting(j % 2 ? 880 : 660, .34); const i = IDS.indexOf(c.n), a = ACT[i]; E3.shell(v3(a.c.x, a.c.y, a.c.z), 2.6, WHO[c.n][3], 26); E3.ring(v3(...ROW(j)), 2.4, WHO[c.n][3], 24, v3(0, 0, 1), .04); E3.sparks(v3(...ROW(j)), 40, .18, WHO[c.n][3]); }); roar(t + 56, j % 2 ? 1 : .6); const i = IDS.indexOf(ORDER[j]); pose(ACT[i], t + 50, j % 2 ? READY : PROUD, 140); });
  [0, 1].forEach(p => { const a = WHO[ORDER[p * 2]], b = WHO[ORDER[p * 2 + 1]]; O.push({ a: F[p * 2 + 1] + 130, b: F[p * 2 + 1] + 300 - 10 * p, k: 'cd', n: a[0] + ' พบ ' + b[0], s: 'รอบรองชนะเลิศ คู่ที่ ' + (p + 1), c: '#1c1a3a', side: p ? 'r' : 'l' }); on(F[p * 2 + 1] + 130, () => choir(3, .12)); });
  on(2620, () => { boom(); choir(6, .14); crowd(6, .3); cheer = 1; swish(.8); });
  FILM.endf = 300;
  const n = k => WHO[ORDER[k]][0];
  FILM.title = '<div style="position:static;background:rgba(20,16,44,.92);padding:36px 110px 44px;color:#fff;border-top:6px solid #f2d9a0;border-bottom:6px solid #f2d9a0"><i style="display:block;margin:0 0 14px;color:#f2d9a0">รอบรองชนะเลิศ</i>' + n(0) + ' พบ ' + n(1) + '<br>' + n(2) + ' พบ ' + n(3) + '</div>';
};
