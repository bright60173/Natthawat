// The Seven Shadow Crowns (seats 5,3,2,1 new models; 7 gron, 6 sol, 4 ves already exist) + The Trinity (three extra-dimensional beings).
// Load after model.js. Uses the d.extra(ctx) hook in buildHuman for per-character accessories.
'use strict';
const RING = (r, t, col, seg = 24) => new THREE.Mesh(new THREE.TorusGeometry(r, t, 6, seg), basic(col));
const GLOW = (r, col, op = 0.25) => new THREE.Mesh(new THREE.CircleGeometry(r, 20), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide }));
Object.assign(CASTDEF, {
  // 5 Hollow: dimension. Ghost-pale, tall, body pierced by glowing holes, two door frames floating at his back.
  hollow: { name: 'ฮอลโลว์', skin: 0xd8d2e6, hair: 0xe8e4f4, hs: 'short', top: 0x2a2044, pants: 0x1c1630, boots: 0x14102a, cloth: 'coat', cloak: 0x3a2a64, eye: 0xb890ff, iris: 0xc8a8ff, scale: 1.2,
    extra({ torso, J }) {
      const ring = RING(0.07, 0.014, 0x9a6aff); at(ring, 0.03, 0.3, 0.17); torso.add(ring); const hole = new THREE.Mesh(new THREE.CircleGeometry(0.062, 16), basic(0x05030c)); at(hole, 0.03, 0.3, 0.168); torso.add(hole);
      const ring2 = RING(0.05, 0.012, 0x9a6aff); at(ring2, -0.06, 0.16, 0.16); torso.add(ring2); const hole2 = new THREE.Mesh(new THREE.CircleGeometry(0.044, 14), basic(0x05030c)); at(hole2, -0.06, 0.16, 0.158); torso.add(hole2);
      const door = (x, a) => { const g = new THREE.Group(); g.position.set(x, 0.34, -0.38); g.rotation.y = a; for (const [w, h, px, py] of [[0.05, 0.62, -0.17, 0], [0.05, 0.62, 0.17, 0], [0.39, 0.05, 0, 0.29]]) g.add(at(new THREE.Mesh(BOX(w, h, 0.03), basic(0xa878ff)), px, py, 0));
        g.add(at(GLOW(0.25, 0x6a3aff, 0.35), 0, 0, 0, [0.8, 1.15, 1])); return g; };
      torso.add(door(-0.3, 0.5)); torso.add(door(0.3, -0.5)); } },
  // 3 August: time. Ten-year-old body, ancient eyes, coat too large, golden clock ring floating behind him.
  august: { name: 'ออกัสต์', skin: 0xf4dcc8, hair: 0xd8d4c8, hs: 'messy', top: 0x3a3a48, pants: 0x2a2a34, boots: 0x1a1a22, cloth: 'coat', cloak: 0x24242e, eye: 0xd8b050, iris: 0xe8c860, scale: 0.78,
    extra({ torso }) {
      const g = new THREE.Group(); g.position.set(0, 0.36, -0.3); torso.add(g);
      g.add(RING(0.42, 0.022, 0xd8a838, 40)); g.add(RING(0.34, 0.01, 0xb88820, 40)); g.add(GLOW(0.42, 0xd8a838, 0.1));
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; const t = new THREE.Mesh(BOX(0.014, i % 3 ? 0.04 : 0.07, 0.012), basic(0xf0c850)); at(t, Math.sin(a) * 0.38, Math.cos(a) * 0.38, 0); t.rotation.z = -a; g.add(t); }
      const h1 = new THREE.Mesh(BOX(0.014, 0.26, 0.012), basic(0xf0c850)); at(h1, 0.07, 0.07, 0.01); h1.rotation.z = -0.8; g.add(h1); const h2 = new THREE.Mesh(BOX(0.012, 0.18, 0.012), basic(0xf0c850)); at(h2, -0.03, 0.04, 0.01); h2.rotation.z = 0.5; g.add(h2); } },
  // 2 Lethe: splitting bodies. Smiling woman, six elemental gems orbiting her like a crown of petals.
  lethe: { name: 'เลเธ่', skin: 0xf6dccc, hair: 0x6a3a7a, hs: 'long', top: 0x4a2a5a, pants: 0x2a1a3a, boots: 0x20122e, cloth: 'robe', cloak: 0x5a3470, eye: 0xd040a0, iris: 0xe868b8, female: 1, scale: 1.12,
    extra({ torso }) {
      const cols = [0x8fe0ff, 0xffe040, 0x9af0a0, 0xa07848, 0xff6a20, 0xe8d090]; const g = new THREE.Group(); g.position.set(0, 0.42, -0.02); torso.add(g);
      cols.forEach((c, i) => { const a = i / 6 * TAU; const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.05), basic(c)); at(m, Math.sin(a) * 0.34, 0.12 + (i % 2) * 0.1, Math.cos(a) * 0.34 - 0.12, [1, 1.5, 1]); g.add(m); const gl = GLOW(0.07, c, 0.3); at(gl, Math.sin(a) * 0.34, 0.12 + (i % 2) * 0.1, Math.cos(a) * 0.34 - 0.12); g.add(gl); });
      g.add(rot(RING(0.34, 0.006, 0xd8b8f0, 36), Math.PI / 2, 0, 0)); g.children[g.children.length - 1].position.set(0, 0.17, -0.12); } },
  // 1 Kanon: crown-shard weapons + gravity. Huge, ivory-and-gold plate, a walking throne at his back and a fan of floating blades.
  kanon: { name: 'คาโนน', skin: 0xcfa384, hair: 0xb8b0a4, hs: 'short', top: 0x2a2620, pants: 0x1c1a16, boots: 0x14120e, cloth: 'armor', cloak: 0xd8c898, eye: 0xe8b830, iris: 0xf0c848, scale: 1.4,
    extra({ torso, head }) {
      const gold = 0xd8b048, ivory = 0xe8e0c8;
      const shard = P(CONE(0.03, 0.16, 4), gold, { ol: 0.007 }); at(shard, 0, 0.36, 0.1); head.add(shard);
      const thr = new THREE.Group(); thr.position.set(0, 0.3, -0.34); torso.add(thr);
      thr.add(at(P(BOX(0.56, 0.9, 0.06), ivory, { ol: 0.012 }), 0, 0.2, 0)); thr.add(at(P(BOX(0.64, 0.06, 0.1), gold, { ol: 0.01 }), 0, -0.26, 0.02));
      for (const x of [-0.26, 0, 0.26]) { const sp = P(CONE(0.06, 0.34, 5), gold, { ol: 0.01 }); at(sp, x, 0.82 + (x === 0 ? 0.12 : 0), 0); thr.add(sp); }
      for (const s of [-1, 1]) thr.add(at(P(BOX(0.06, 0.34, 0.26), ivory, { ol: 0.01 }), s * 0.3, -0.02, 0.14));
      for (let i = 0; i < 15; i++) { const u = (i - 7) / 7, a = u * 1.15; const sw = new THREE.Group(); sw.position.set(0, 0.52, -0.6); sw.rotation.z = -a; torso.add(sw);
        sw.add(at(P(BOX(0.035, 0.5 + (i % 2) * 0.12, 0.012), 0xdfe4ee, { ol: 0.005 }), 0, 0.6, 0)); sw.add(at(P(BOX(0.12, 0.024, 0.024), gold, { ol: 0.004 }), 0, 0.33, 0)); } } },
});
for (const k of ['hollow', 'august', 'lethe', 'kanon']) CASTDEF[k].id = k;
// ---- The Trinity: three faceless extra-dimensional giants. Not humanoid-rigged: static statues of light, shadow and void. ----
function buildTrinity(kind) {
  const g = new THREE.Group();
  const body = (col, h, w, o = {}) => { const m = P(lathe([[0.02, 0], [w, h * 0.12], [w * 0.8, h * 0.55], [w * 0.45, h * 0.9], [0.05, h]], 20), col, Object.assign({ ol: 0.02, side: THREE.DoubleSide }, o)); return m; };
  if (kind === 0) { // first voice: birth. gold-white, one ring halo, a single eye of light, hands open downward
    g.add(body(0xa89870, 4.2, 0.9, { emis: 0x1a1408 })); const halo = RING(1.0, 0.05, 0xfff0b0, 40); at(halo, 0, 4.5, 0); halo.rotation.x = 0.2; g.add(halo); g.add(at(GLOW(1.5, 0xffe890, 0.3), 0, 4.5, -0.8));
    g.add(at(new THREE.Mesh(SPH(0.22, 12, 10), basic(0xfff8d0)), 0, 3.5, 0.55, [1.6, 0.9, 0.4]));
    for (const s of [-1, 1]) { g.add(rot(at(P(CONE(0.22, 2.0, 6), 0xd8cca8, { ol: 0.015 }), s * 0.9, 2.2, 0.1), 0, 0, s * 0.5)); }
  } else if (kind === 1) { // second voice: possession. indigo, many arms grasping, no face, crown of hands
    g.add(body(0x1e1850, 4.4, 1.0, { emis: 0x06041a })); g.add(at(GLOW(1.8, 0x6a4aff, 0.2), 0, 3.2, -0.8));
    for (let i = 0; i < 8; i++) { const a = (i / 8 - 0.5) * 3.0; const arm = new THREE.Group(); arm.position.set(0, 3.2, 0.1); arm.rotation.z = a; g.add(arm); arm.add(at(P(CYL(0.09, 0.05, 1.6, 8), 0x1a1448, { ol: 0.012 }), 0, 0.9, 0)); const hnd = P(SPH(0.14, 8, 6), 0x34288a, { ol: 0.01 }); at(hnd, 0, 1.8, 0, [0.8, 1.3, 0.5]); arm.add(hnd); for (const f of [-1, 0, 1]) arm.add(at(P(CONE(0.025, 0.3, 4), 0x34288a, { ol: 0.006 }), f * 0.06, 2.05, 0)); }
    g.add(at(new THREE.Mesh(SPH(0.16, 10, 8), basic(0xa088ff)), 0, 4.2, 0.45, [2.2, 0.35, 0.4]));
  } else { // last voice: erasure. void-black outline with white fragments breaking away, a ragged hole where the face should be
    g.add(body(0x050408, 4.6, 0.9, { ol: 0.03 })); for (let i = 0; i < 18; i++) { const sh = P(BOX(0.12 + (i % 3) * 0.08, 0.18 + (i % 4) * 0.06, 0.02), 0xf4f4ff, { ol: 0 }); at(sh, Math.sin(i * 2.4) * (0.8 + (i % 5) * 0.12), 0.8 + i * 0.22, Math.cos(i * 1.7) * 0.4 + 0.3); sh.rotation.set(i, i * 1.3, i * 0.7); g.add(sh); }
    g.add(at(GLOW(0.5, 0xffffff, 0.9), 0, 4.0, 0.5, [0.6, 1.2, 1])); g.add(at(GLOW(0.9, 0xffffff, 0.12), 0, 4.0, 0.5));
  }
  return g;
}
