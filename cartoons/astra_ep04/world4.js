// Episode 4 world: Vesper, extra villagers, the crown shard, per-lamp blackout for Valen, light-fight helpers.
'use strict';
Object.assign(CASTDEF, {
  ves: { name: 'เวสเปอร์', skin: 0xe8e2f2, hair: 0x1a1030, hs: 'longdark', top: 0x120c1e, pants: 0x0c0814, boots: 0x0a0610, cloth: 'robe', cloak: 0x1c1236, eye: 0x2a1850, iris: 0xa468ff, female: 1, scale: 1.14 },
});
Object.assign(SPK, { ves: ['เวสเปอร์', '#c9a0ff'], v0: ['ชาวเมือง', '#c8c8d8'], v1: ['ชาวเมือง', '#c8c8d8'], v2: ['ชาวเมือง', '#c8c8d8'], v4: ['ชาวเมือง', '#c8c8d8'], v5: ['ชาวเมือง', '#c8c8d8'], lw0: ['คนจุดตะเกียง', '#e6c88a'], lw1: ['คนจุดตะเกียง', '#e6c88a'] });

const makeProp3 = makeProp;
makeProp = function (name) {
  const g = new THREE.Group();
  switch (name) {
    case 'shard': g.add(at(P(CONE(0.05, 0.16, 5), 0xffe6a8, { ol: 0.004 }), 0, -0.02, 0.1)); g.add(at(glowSprite(0xffe0a0, 0.5, 0.7), 0, -0.02, 0.1)); return g;
    case 'bottle': g.add(at(new THREE.Mesh(CYL(0.035, 0.04, 0.12, 8), basic(0xfff0b0)), 0, -0.03, 0.08)); g.add(at(P(CYL(0.02, 0.02, 0.04, 6), 0x5a4030, { ol: 0.004 }), 0, 0.05, 0.08)); g.add(at(glowSprite(0xffe9a0, 0.5, 0.8), 0, -0.03, 0.08)); return g;
  }
  return makeProp3(name);
};

// ---- lamp list (same layout as the Valen build) ----
const LAMPS4 = []; for (let x = -36, i = 0; x <= 72; x += 6.5, i++) { const z = i % 2 ? 3.5 : -3.5; if (Math.abs(x - ALLEY_X) < 2.5 && z > 0) continue; LAMPS4.push(V3(x, 2.72, z)); }
const LAMPN = (x0, x1) => LAMPS4.filter(l => l.x >= x0 && l.x <= x1);

// ---- per-lamp blackout: st.off = [[x0,x1],...] (street lamps in those x ranges are dark) ----
const valen4 = BUILD.valen;
BUILD.valen = function () {
  const S = valen4(); const u0 = S.update;
  S.update = (sh, t, lt) => { u0(sh, t, lt); const off = (sh.st && sh.st.off) || null; if (!off) return;
    S.lamps.forEach(l => { if (l.zone !== 'street') return; for (const [a, b] of off) if (l.x >= a && l.x <= b) { l.mat.color.setRGB(0.1, 0.1, 0.13); l.spr.material.opacity = 0; l.spr.visible = false; l.pool.material.opacity = 0; } }); };
  return S;
};

// ---- Solen's light: beams from lamps to a point, the light-sword, the burst of bottled sun ----
FX.lamps = function (F, key, list, target, k, col = 0xffe0a0) { list.forEach((l, i) => FX.beam(F, key + i, l, target, k, col, 7)); };
FX.sol = function (F, lt, k = 1, o = {}) { const a = actor('sol'); if (!a) return; const p = F.joint('sol', 'torso'); const s = o.s || 3.0;
  FX.glow(F, 'sg', V3(p.x, p.y + 0.2, p.z), s * k, 0xffe0a0, 0.45 * k); FX.glow(F, 'sg2', V3(p.x, p.y + 0.5, p.z), s * 0.35 * k, 0xffffff, 0.45 * k); F.light(1, 0xffd890, 2.6 * k, p.x, 2.2, p.z - 0.5, 9); };
FX.sword = function (F, lt, k, key = 'sw') { const h = F.joint('sol', 'handR'); FX.glow(F, key, V3(h.x, h.y + 0.5, h.z), 1.1 * k, 0xfff6d8, 0.9 * k); FX.beam(F, key + 'b', h, V3(h.x, h.y + 1.6, h.z), k, 0xfff0c0, 7); };
FX.bottles = function (F, key, c, k, n = 8, r = 0.9) { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + (F._lt || 0) * 0.4; FX.glow(F, key + i, V3(c.x + Math.cos(a) * r, c.y + 0.2 * Math.sin(a * 2), c.z + Math.sin(a) * r), 0.5 * k, 0xffe9a0, 0.9 * k); } };
