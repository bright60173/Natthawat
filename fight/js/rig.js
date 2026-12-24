'use strict';
// ---------------------------------------------------------------- rig.js
// Skinned characters built from code: skeleton, body builder, poses, cloth.
const V3 = THREE.Vector3, D2R = Math.PI / 180;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t), rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const lin = h => new THREE.Color(h).convertSRGBToLinear();

const BONES = ['hips', 'spine', 'chest', 'head', 'aL', 'eL', 'hL', 'aR', 'eR', 'hR', 'tL', 'kL', 'fL', 'tR', 'kR', 'fR'];
const PARENT = { hips: null, spine: 'hips', chest: 'spine', head: 'chest', aL: 'chest', eL: 'aL', hL: 'eL', aR: 'chest', eR: 'aR', hR: 'eR', tL: 'hips', kL: 'tL', fL: 'kL', tR: 'hips', kR: 'tR', fR: 'kR' };
const BI = {}; BONES.forEach((b, i) => BI[b] = i);

function bindPositions(o) {
  const B = {}, hy = o.th + o.sn + .085;
  B.hips = [0, hy, 0]; B.spine = [0, hy + .11 * o.to, 0]; B.chest = [0, hy + .29 * o.to, 0];
  B.head = [0, hy + .60 * o.to, .015];
  const sy = hy + .50 * o.to;
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    B['a' + s] = [k * o.sh, sy, 0]; B['e' + s] = [k * o.sh, sy - o.ua, 0]; B['h' + s] = [k * o.sh, sy - o.ua - o.fa, 0];
    B['t' + s] = [k * o.hip, hy - .03, 0]; B['k' + s] = [k * o.hip, hy - .03 - o.th + .03, 0]; B['f' + s] = [k * o.hip, .085, 0];
  }
  return B;
}

// collects every part of a body into one skinned geometry
class Body {
  constructor(o) { this.o = o; this.B = bindPositions(o); this.p = []; this.n = []; this.c = []; this.r = []; this.si = []; this.sw = []; }
  _push(geo, w, m) {
    const g = geo.index ? geo.toNonIndexed() : geo, P = g.attributes.position, N = g.attributes.normal, c = lin(m.c), c2 = m.c2 !== undefined ? lin(m.c2) : null;
    let y0 = 1e9, y1 = -1e9; if (c2) for (let i = 0; i < P.count; i++) { y0 = Math.min(y0, P.getY(i)); y1 = Math.max(y1, P.getY(i)); }
    for (let i = 0; i < P.count; i++) {
      this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i));
      const t = c2 ? (P.getY(i) - y0) / (y1 - y0 || 1) : 1;
      if (c2) this.c.push(lerp(c2.r, c.r, t), lerp(c2.g, c.g, t), lerp(c2.b, c.b, t)); else this.c.push(c.r, c.g, c.b);
      this.r.push(m.r === undefined ? .6 : m.r, m.m || 0, m.e || 0);
      const ww = typeof w === 'function' ? w(i, g) : w;
      this.si.push(BI[ww[0][0]], ww[1] ? BI[ww[1][0]] : 0, 0, 0); this.sw.push(ww[0][1], ww[1] ? ww[1][1] : 0, 0, 0);
    }
  }
  // rings go from top to bottom: {p:[x,y,z], r:[rx,rz], w:[[bone,weight],..], q:squareness}
  loft(rings, m, seg = 18) {
    const pos = [], idx = [], wt = [];
    const pt = (R, j) => {
      const a = j / seg * Math.PI * 2, q = R.q || 1, ca = Math.cos(a), sa = Math.sin(a);
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), q) * R.r[0], z = Math.sign(sa) * Math.pow(Math.abs(sa), q) * R.r[1] * (sa < 0 && R.bk ? R.bk : 1);
      return [R.p[0] + x, R.p[1], R.p[2] + z];
    };
    rings.forEach(R => { for (let j = 0; j < seg; j++) { pos.push(...pt(R, j)); wt.push(R.w); } });
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < seg; j++) {
      const a = i * seg + j, b = i * seg + (j + 1) % seg, c = a + seg, d = b + seg; idx.push(a, b, c, b, d, c);
    }
    const cap = (i, flip) => { const R = rings[i], k = pos.length / 3; pos.push(...R.p); wt.push(R.w); for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + (j + 1) % seg; flip ? idx.push(k, a, b) : idx.push(k, b, a); } };
    cap(0, false); cap(rings.length - 1, true);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    this._push(g, i => wt[idx[i]], m); return this;
  }
  // rigid piece on one bone, positioned relative to that joint
  add(geo, m, bone, p = [0, 0, 0], rot = [0, 0, 0], s = 1) {
    const b = this.B[bone], S = Array.isArray(s) ? s : [s, s, s], g = geo.index ? geo.toNonIndexed() : geo.clone();
    const M = new THREE.Matrix4().compose(new V3(b[0] + p[0], b[1] + p[1], b[2] + p[2]), new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0] * D2R, rot[1] * D2R, rot[2] * D2R, 'YXZ')), new V3(...S));
    g.applyMatrix4(M);
    if (S[0] * S[1] * S[2] < 0) for (const k of ['position', 'normal']) { const A = g.attributes[k]; for (let i = 0; i < A.count; i += 3) { const x = A.getX(i + 1), y = A.getY(i + 1), z = A.getZ(i + 1); A.setXYZ(i + 1, A.getX(i + 2), A.getY(i + 2), A.getZ(i + 2)); A.setXYZ(i + 2, x, y, z); } }
    this._push(g, [[bone, 1]], m); return this;
  }
  // same piece on the left and right side (mirrored)
  pair(geo, m, bone, p, rot = [0, 0, 0], s = [1, 1, 1]) {
    if (!Array.isArray(s)) s = [s, s, s];
    this.add(geo, m, bone + 'L', p, rot, s);
    return this.add(geo, m, bone + 'R', [-p[0], p[1], p[2]], [rot[0], -rot[1], -rot[2]], [-s[0], s[1], s[2]]);
  }
  arms(m1, m2, t = 1, fore = 1) {
    const o = this.o;
    for (const s of ['L', 'R']) {
      const [x, y] = this.B['a' + s], k = s === 'L' ? 1 : -1, A = 'a' + s, E = 'e' + s, ey = y - o.ua, hy = ey - o.fa;
      this.loft([
        { p: [x - k * .03, y + .075 * t, 0], r: [.03, .035], w: [[A, .5], ['chest', .5]] },
        { p: [x, y + .055 * t, 0], r: [.068 * t, .07 * t], w: [[A, .75], ['chest', .25]] },
        { p: [x + k * .012, y, 0], r: [.082 * t, .086 * t], w: [[A, 1]] },
        { p: [x + k * .008, y - .08, .004], r: [.07 * t, .075 * t], w: [[A, 1]] },
        { p: [x, y - .15, .008], r: [.062 * t, .071 * t], w: [[A, 1]] },
        { p: [x, ey + .05, 0], r: [.048 * t, .052 * t], w: [[A, .9], [E, .1]] },
        { p: [x, ey, -.004], r: [.046 * t, .05 * t], w: [[A, .5], [E, .5]] }], m1, 14);
      this.loft([
        { p: [x, ey + .012, -.004], r: [.045 * t, .048 * t], w: [[A, .45], [E, .55]] },
        { p: [x, ey - .035, .002], r: [.054 * t * fore, .055 * t * fore], w: [[E, 1]] },
        { p: [x, ey - .09, .004], r: [.056 * t * fore, .052 * t * fore], w: [[E, 1]] },
        { p: [x, ey - .17, 0], r: [.044 * t * fore, .04 * t * fore], w: [[E, 1]] },
        { p: [x, hy, 0], r: [.034 * t * fore, .03 * t * fore], w: [[E, .6], ['h' + s, .4]] }], m2, 14);
    }
    return this;
  }
  fists(m, s = 1) {
    const b = GEO.fist;
    this.pair(b, m, 'h', [0, -.055 * s, .004], [0, 0, 0], [s, s, s]);
    this.pair(GEO.thumb, m, 'h', [-.03 * s, -.045 * s, .04 * s], [20, 0, 25], [s, s, s]); return this;
  }
  legs(m1, m2, t = 1, calf = 1) {
    const o = this.o;
    for (const s of ['L', 'R']) {
      const [x, y] = this.B['t' + s], k = s === 'L' ? 1 : -1, T = 't' + s, K = 'k' + s, ky = this.B[K][1];
      const d = y - ky;
      this.loft([
        { p: [x - k * .015, y + .07, 0], r: [.075 * t, .085 * t], w: [['hips', .7], [T, .3]] },
        { p: [x, y, 0], r: [.098 * t, .108 * t], w: [['hips', .3], [T, .7]] },
        { p: [x + k * .006, y - d * .2, .006], r: [.097 * t, .108 * t], w: [[T, 1]] },
        { p: [x + k * .005, y - d * .45, .014], r: [.085 * t, .096 * t], w: [[T, 1]] },
        { p: [x, y - d * .75, .01], r: [.066 * t, .072 * t], w: [[T, 1]] },
        { p: [x, ky + .045, .008], r: [.058 * t, .06 * t], w: [[T, .85], [K, .15]] },
        { p: [x, ky, .008], r: [.056 * t, .06 * t], w: [[T, .5], [K, .5]] }], m1, 16);
      this.loft([
        { p: [x, ky + .015, .006], r: [.055 * t, .058 * t], w: [[T, .45], [K, .55]] },
        { p: [x, ky - .05, 0], r: [.053 * t * calf, .056 * t * calf], w: [[K, 1]] },
        { p: [x + k * .004, ky - .13, -.014], r: [.06 * t * calf, .066 * t * calf], w: [[K, 1]] },
        { p: [x, ky - .24, -.008], r: [.047 * t * calf, .05 * t * calf], w: [[K, 1]] },
        { p: [x, .12, 0], r: [.037 * t * calf, .04 * t * calf], w: [[K, .8], ['f' + s, .2]] },
        { p: [x, .07, 0], r: [.038 * t * calf, .043 * t * calf], w: [['f' + s, 1]] }], m2, 14);
    }
    return this;
  }
  feet(m, s = 1) { this.pair(GEO.boot, m, 'f', [0, -.085, 0], [0, 0, 0], [s, s, s]); return this; }
  // torso profile: chest width c, waist w, hip h
  torso(m, c = 1, w = 1, h = 1, dep = 1, fem = 0) {
    const y = this.B.hips[1], T = this.o.to, R = (yy, rx, rz, z, w2, q = .86, bk = 1) => ({ p: [0, y + yy * T, z], r: [rx, rz * dep], w: w2, q, bk });
    this.loft([
      R(.60, .05, .052, .0, [['chest', .4], ['head', .6]], 1), R(.545, .062, .062, -.004, [['chest', 1]], 1),
      R(.52, .115 * c, .075, -.008, [['chest', 1]]), R(.485, .168 * c, .098, -.004, [['chest', 1]]),
      R(.43, .188 * c, .122, .008, [['chest', 1]]), R(.36, .182 * c, .132 + fem * .02, .012 + fem * .012, [['chest', 1]]),
      R(.30, .165 * c, .12, .008, [['chest', .8], ['spine', .2]]), R(.22, .142 * w, .102, .004, [['chest', .3], ['spine', .7]]),
      R(.14, .134 * w, .098, .002, [['spine', 1]]), R(.06, .143 * w, .104, 0, [['spine', .5], ['hips', .5]]),
      R(-.01, .158 * h, .115, -.004, [['hips', 1]]), R(-.08, .16 * h, .118, -.006, [['hips', 1]]), R(-.13, .12 * h, .095, 0, [['hips', 1]]), R(-.165, .05, .05, 0, [['hips', 1]])], m, 22);
    return this;
  }
  mesh(mat) {
    const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('color', f(this.c, 3)); g.setAttribute('rme', f(this.r, 3));
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.si, 4)); g.setAttribute('skinWeight', f(this.sw, 4));
    const bones = {}; BONES.forEach(b => { const o = new THREE.Bone(); o.name = b; bones[b] = o; });
    BONES.forEach(b => { const p = PARENT[b], a = this.B[b], q = p ? this.B[p] : [0, 0, 0]; bones[b].position.set(a[0] - q[0], a[1] - q[1], a[2] - q[2]); if (p) bones[p].add(bones[b]); });
    const m = new THREE.SkinnedMesh(g, mat); m.add(bones.hips); m.updateMatrixWorld(true); m.bind(new THREE.Skeleton(BONES.map(b => bones[b])));
    m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; return { mesh: m, bones };
  }
}

// ---------- shared shapes
const GEO = {};
function plate(pts, depth = .02, bev = .008) { // bevelled armour plate, facing +Z
  const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 2, steps: 1 }); g.translate(0, 0, -depth / 2); return g;
}
const shell = (r, a0, a1, t0, t1, w = 20, h = 12) => new THREE.SphereGeometry(r, w, h, a0 * D2R, a1 * D2R, t0 * D2R, t1 * D2R);
function rock(r, seed, squash = 1) { // faceted boulder
  const g = new THREE.IcosahedronGeometry(r, 1), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + .28 * Math.sin(x / r * 3.1 + seed * 7) * Math.sin(y / r * 2.7 + seed * 3) + .16 * Math.sin(z / r * 5 + seed); P.setXYZ(i, x * k, y * k * squash, z * k); }
  g.computeVertexNormals(); return g;
}
function lathe(pts, seg = 20) { return new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg); }
(() => {
  const f = new THREE.BoxGeometry(.082, .1, .092, 4, 4, 4), P = f.attributes.position, v = new V3();
  for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const n = v.clone().set(v.x / .041, v.y / .05, v.z / .046), k = 1 / Math.pow(Math.pow(Math.abs(n.x), 5) + Math.pow(Math.abs(n.y), 5) + Math.pow(Math.abs(n.z), 5), .2); const kn = 1 + (n.y < -.3 ? .05 * Math.cos(n.x * 9) : 0); P.setXYZ(i, v.x * k * kn, v.y * k * kn, v.z * k); }
  f.computeVertexNormals(); GEO.fist = f;
  GEO.thumb = new THREE.SphereGeometry(.02, 8, 6).scale(1, 1.9, 1);
  const s = new THREE.Shape(); s.moveTo(-.075, 0); s.lineTo(.19, 0); s.quadraticCurveTo(.215, .02, .19, .05); s.quadraticCurveTo(.12, .085, .05, .11); s.lineTo(.045, .15); s.lineTo(-.055, .15); s.quadraticCurveTo(-.085, .06, -.075, 0);
  const b = new THREE.ExtrudeGeometry(s, { depth: .062, bevelEnabled: true, bevelSize: .012, bevelThickness: .016, bevelSegments: 3, curveSegments: 6 }); b.translate(0, 0, -.031); b.rotateY(-Math.PI / 2); GEO.boot = b.translate(0, .012, 0);
  GEO.head = (() => { const g = new THREE.SphereGeometry(.105, 26, 20), P = g.attributes.position; for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const t = clamp(-y / .105, 0, 1); x *= .83 - .3 * t; z *= 1 - .16 * t; if (z > 0) z += .012 * t; P.setXYZ(i, x, y * 1.22, z); } g.computeVertexNormals(); return g; })();
})();

// ---------- character material: painted by vertex data, with grime, rim light and hit flash
function charMaterial(rim) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, skinning: true, envMapIntensity: .55 });
  m.userData.u = { uFlash: { value: new THREE.Color(0, 0, 0) }, uRim: { value: lin(rim) }, uGlow: { value: 1 }, uFade: { value: 0 }, uRimK: { value: 1 }, uEmi: { value: new THREE.Color(1, .3, .06) }, uEmiK: { value: 0 } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, m.userData.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 rme;varying vec3 vRme;varying vec3 vBind;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRme=rme;vBind=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vRme;varying vec3 vBind;uniform vec3 uFlash,uRim;uniform float uGlow,uFade,uRimK,uEmiK;uniform vec3 uEmi;
      float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      if(uFade>0.&&n3(vBind*26.)<uFade)discard;
      float gr=n3(vBind*19.)*.6+n3(vBind*57.)*.4;diffuseColor.rgb*=.72+.5*gr;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(vRme.x+(gr-.5)*.38,.08,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vRme.y;')
      .replace('#include <emissivemap_fragment>', `
      totalEmissiveRadiance=mix(vColor,uEmi,uEmiK)*vRme.z*uGlow;
      {float fr=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.);totalEmissiveRadiance+=uRim*fr*uRimK*(.25+.75*saturate(normal.y*.7+.4))+uFlash*(.22+fr);}`);
  };
  return m;
}

// ---------- cloth strips (scarves, capes, tails): verlet rope with a ribbon mesh
class Ribbon {
  constructor(rig, o) {
    this.rig = rig; this.o = Object.assign({ n: 7, len: .1, w0: .06, w1: .05, side: [1, 0, 0], stiff: .0, out: [0, 0, -1] }, o);
    const n = this.o.n; this.p = []; this.q = []; for (let i = 0; i < n; i++) { this.p.push(new V3(0, 1, 0)); this.q.push(new V3(0, 1, 0)); }
    const g = new THREE.BufferGeometry(), idx = [], col = [], a = lin(this.o.c), b = lin(this.o.c2 === undefined ? this.o.c : this.o.c2);
    for (let i = 0; i < n; i++) { const t = i / (n - 1), c = a.clone().lerp(b, t); for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b); if (i < n - 1) for (let k = 0; k < 2; k++) { const v = i * 3 + k; idx.push(v, v + 1, v + 3, v + 1, v + 4, v + 3); } }
    this.pos = new THREE.BufferAttribute(new Float32Array(n * 9), 3); this.pos.setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', this.pos); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    this.mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: this.o.r || .75, metalness: this.o.m || 0, emissive: lin(this.o.e || 0), emissiveIntensity: this.o.ei || 1 }));
    this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.fresh = true; this.t = rnd(9);
  }
  update(dt) {
    const o = this.o, b = this.rig.bones[o.bone], A = new V3(...o.at).applyMatrix4(b.matrixWorld), q = new THREE.Quaternion(); b.getWorldQuaternion(q);
    const S = new V3(...o.side).applyQuaternion(q), out = new V3(...o.out).applyQuaternion(this.rig.tum.getWorldQuaternion(q)), L = o.len * this.rig.o.s;
    if (this.fresh || this.p[0].distanceTo(A) > 1.6) { this.p.forEach((p, i) => { p.copy(A).addScaledVector(out, i * L * .3); p.y -= i * L; this.q[i].copy(p); }); this.fresh = false; }
    const st = clamp(dt * 60, .2, 2), n = this.p.length, v = new V3(); this.t += dt;
    for (let i = 1; i < n; i++) {
      const p = this.p[i]; v.subVectors(p, this.q[i]).multiplyScalar(.93); this.q[i].copy(p); p.add(v);
      p.y -= .0032 * st * (o.g === undefined ? 1 : o.g); const wv = Math.sin(this.t * 3.1 + i * .8) * .0011 + Math.sin(this.t * 7 + i * 1.7) * .0005; p.addScaledVector(out, (.0013 + wv) * st); p.addScaledVector(S, wv * .7 * st);
    }
    const fl = this.rig.fl === undefined ? .02 : this.rig.fl;
    for (let k = 0; k < 4; k++) {
      this.p[0].copy(A); for (let i = 1; i < n; i++) { const a = this.p[i - 1], c = this.p[i]; v.subVectors(c, a); const d = v.length() || 1e-5, f = (d - L) / d; if (i === 1) c.addScaledVector(v, -f); else { c.addScaledVector(v, -f * .6); a.addScaledVector(v, f * .4); } }
      for (let i = 1; i < n; i++) { const p = this.p[i]; if (p.y < fl) p.y = fl; v.subVectors(p, A); const d = v.dot(out), mn = Math.min(.05, i * .02); if (d < mn && !o.free) p.addScaledVector(out, mn - d); }
    }
    this.p[0].copy(A);
    const arr = this.pos.array, T = new V3(), W = new V3(), N = new V3();
    for (let i = 0; i < n; i++) {
      T.subVectors(this.p[Math.min(i + 1, n - 1)], this.p[Math.max(i - 1, 0)]).normalize(); W.copy(S).addScaledVector(T, -S.dot(T)).normalize(); N.crossVectors(T, W);
      const t = i / (n - 1), w = lerp(o.w0, o.w1, o.leaf ? Math.sin(t * Math.PI) : t) * this.rig.o.s * (o.tip && i === n - 1 ? .05 : 1), p = this.p[i], cv = (o.curve || .2) * w;
      for (let k = 0; k < 3; k++) { const u = k - 1, j = (i * 3 + k) * 3; arr[j] = p.x + W.x * u * w + N.x * cv * (1 - u * u); arr[j + 1] = p.y + W.y * u * w + N.y * cv * (1 - u * u); arr[j + 2] = p.z + W.z * u * w + N.z * cv * (1 - u * u); }
    }
    this.pos.needsUpdate = true; this.mesh.geometry.computeVertexNormals();
  }
}

// ---------------------------------------------------------------- poses
// Limb angles are absolute (relative to the facing direction), elbows and knees are hinges.
const PK = { hp: 0, sp: 3, ch: 6, hd: 9, aL: 12, eL: 15, aR: 16, eR: 19, tL: 20, kL: 23, fL: 24, tR: 27, kR: 30, fR: 31, rt: 34, sy: 35 }, PN = 36;
const PL = { hp: 3, sp: 3, ch: 3, hd: 3, aL: 3, eL: 1, aR: 3, eR: 1, tL: 3, kL: 1, fL: 3, tR: 3, kR: 1, fR: 3, rt: 1, sy: 1 };
function mk(base, o) { const a = base ? Float32Array.from(base) : new Float32Array(PN); for (const k in o) { const v = o[k], i = PK[k]; if (PL[k] === 1) a[i] = v; else for (let j = 0; j < 3; j++) a[i + j] = v[j] || 0; } return a; }
function mirrorPose(a, out) {
  for (const k in PK) { const i = PK[k], n = PL[k]; let src = i; const e = k[k.length - 1]; if (e === 'L') src = PK[k.slice(0, -1) + 'R']; else if (e === 'R') src = PK[k.slice(0, -1) + 'L']; if (n === 1) out[i] = k === 'sy' ? -a[i] : a[src]; else { out[i] = a[src]; out[i + 1] = -a[src + 1]; out[i + 2] = -a[src + 2]; } }
  return out;
}
const ST = mk(null, { hp: [5, -42, 0], sp: [7, 2, 0], ch: [7, -2, 0], hd: [4, -16, 0], aL: [-46, -6, 10], eL: -86, aR: [-30, -6, -14], eR: -114, tL: [-36, -6, 7], kL: 38, fL: [0, -8, 0], tR: [20, -18, -9], kR: 32, fR: [16, -40, 0] });
const p = o => mk(ST, o);
const POSE = {
  st: ST,
  st_heavy: p({ hp: [10, -36, 0], sp: [12, 0, 0], ch: [8, 0, 0], aL: [-34, 0, 26], eL: -72, aR: [-22, 0, -30], eR: -84, tL: [-42, 8, 14], kL: 52, tR: [16, -26, -18], kR: 40 }),
  st_light: p({ hp: [2, -52, 0], aL: [-62, -14, 14], eL: -62, aR: [-58, 20, -4], eR: -96, tL: [-30, -4, 4], kL: 40, fL: [22, 0, 0], tR: [12, -20, -6], kR: 24 }),
  st_monk: p({ hp: [2, -48, 0], sp: [2, 0, 0], ch: [0, 0, 0], aL: [-76, -4, 0], eL: -44, aR: [-48, 14, -10], eR: -104, tL: [-46, 0, 6], kL: 54, tR: [30, -22, -10], kR: 28 }),
  st_dark: p({ hp: [12, -46, 0], sp: [14, 0, 0], ch: [10, 0, 0], hd: [0, -20, 0], aL: [-22, 4, 30], eL: -58, aR: [-4, 0, -34], eR: -62, tL: [-44, 0, 10], kL: 56, tR: [18, -20, -14], kR: 52, fR: [30, -36, 0] }),
  st_boss: p({ hp: [2, -40, 0], sp: [4, 0, 0], ch: [2, 0, 0], hd: [10, -22, 0], aL: [-16, 0, 26], eL: -36, aR: [-10, 0, -28], eR: -44, tL: [-20, -2, 9], kL: 20, tR: [12, -24, -9], kR: 14, fR: [4, -44, 0] }),
  crouch: p({ hp: [24, -44, 0], sp: [14, 0, 0], ch: [8, 0, 0], aL: [-58, 0, 6], eL: -92, aR: [-46, 0, -10], eR: -110, tL: [-98, 2, 12], kL: 126, tR: [-34, -26, -16], kR: 122, fR: [40, -34, 0] }),
  jump: p({ hp: [8, -36, 0], aL: [-60, 0, 30], eL: -60, aR: [-30, 0, -40], eR: -70, tL: [-82, 0, 6], kL: 96, tR: [-22, 0, -6], kR: 78, fL: [30, 0, 0], fR: [50, 0, 0] }),
  fall: p({ hp: [4, -36, 0], aL: [-80, 0, 50], eL: -40, aR: [-60, 0, -56], eR: -40, tL: [-50, 0, 8], kL: 62, tR: [4, 0, -8], kR: 40, fL: [24, 0, 0], fR: [36, 0, 0] }),
  block: p({ hp: [-2, -34, 0], sp: [8, 0, 0], ch: [6, 0, 0], hd: [16, -8, 0], aL: [-72, -26, 0], eL: -112, aR: [-66, 22, 0], eR: -118, tL: [-28, 0, 8], kL: 42, tR: [24, -20, -10], kR: 40 }),
  cblock: p({ hp: [22, -34, 0], sp: [16, 0, 0], ch: [10, 0, 0], hd: [20, -8, 0], aL: [-76, -26, 0], eL: -112, aR: [-70, 22, 0], eR: -118, tL: [-98, 2, 12], kL: 126, tR: [-34, -26, -16], kR: 122, fR: [40, -34, 0] }),
  parry: p({ hp: [0, -10, 0], ch: [4, 14, 0], aL: [-40, 0, 30], eL: -80, aR: [-96, 10, -10], eR: -38 }),
  hitH: p({ hp: [-12, -30, 0], sp: [-16, 0, 0], ch: [-16, -16, 0], hd: [-34, -30, 8], aL: [-20, 0, 46], eL: -46, aR: [10, 0, -44], eR: -50, tL: [-34, 0, 8], kL: 26, tR: [24, -16, -10], kR: 38 }),
  hitM: p({ hp: [16, -30, 0], sp: [30, 0, 0], ch: [26, 0, 0], hd: [46, -10, 0], aL: [-66, 0, 16], eL: -50, aR: [-58, 0, -16], eR: -56, tL: [-44, 0, 8], kL: 58, tR: [14, -16, -10], kR: 52 }),
  crumple: p({ hp: [18, -30, 0], sp: [30, 0, 0], ch: [26, 0, 6], hd: [50, -10, 0], aL: [-24, 0, 14], eL: -30, aR: [-20, 0, -14], eR: -30, tL: [-60, 0, 8], kL: 116, tR: [4, -10, -10], kR: 104, fR: [60, 0, 0] }),
  launch: p({ rt: -58, hp: [0, -30, 0], sp: [-16, 0, 0], ch: [-20, 0, 0], hd: [-30, -10, 0], aL: [-66, 0, 40], eL: -26, aR: [-50, 0, -50], eR: -30, tL: [-46, 0, 10], kL: 34, tR: [-24, 0, -10], kR: 50, fL: [30, 0, 0], fR: [40, 0, 0] }),
  spinout: p({ rt: -84, hp: [0, 0, 0], sp: [10, 0, 0], ch: [14, 0, 0], hd: [20, 0, 0], aL: [-90, 0, 30], eL: -16, aR: [-96, 0, -30], eR: -16, tL: [-60, 0, 10], kL: 20, tR: [-50, 0, -10], kR: 24, fL: [30, 0, 0], fR: [40, 0, 0] }),
  down: p({ rt: -88, hp: [0, -12, 0], sp: [2, 0, 0], ch: [0, 0, 0], hd: [6, -20, 0], aL: [-4, 0, 62], eL: -28, aR: [-8, 0, -48], eR: -46, tL: [-22, 0, 12], kL: 42, tR: [-3, 0, -10], kR: 8, fL: [24, 0, 0], fR: [40, 0, 0] }),
  // swordsman
  st_sam: p({ hp: [8, -34, 0], sp: [6, 0, 0], ch: [4, 0, 0], hd: [6, -16, 0], aL: [-44, -34, 4], eL: -58, aR: [-40, 16, -6], eR: -52, tL: [-46, 0, 10], kL: 50, tR: [28, -24, -12], kR: 28 }),
  sA_w: p({ hp: [8, 14, 0], sp: [6, 14, 0], ch: [4, 22, 0], hd: [6, 0, 0], aR: [-92, 82, 0], eR: -46, aL: [-60, 20, 0], eL: -90, tL: [-40, 0, 8], kL: 48 }),
  sA_h: p({ hp: [16, -52, 0], sp: [10, -10, 0], ch: [6, -16, 0], hd: [6, 0, 0], aR: [-86, -26, 0], eR: -4, aL: [10, 0, 50], eL: -40, tL: [-62, 0, 8], kL: 62, tR: [42, -14, -8], kR: 16, fR: [44, -20, 0] }),
  sB_w: p({ hp: [22, -60, 0], sp: [12, -8, 0], aR: [30, -20, -20], eR: -20, aL: [-40, 0, 20], eL: -80, tL: [-70, 0, 8], kL: 86, tR: [0, -20, -10], kR: 70, fR: [30, -30, 0] }),
  sB_h: p({ hp: [-8, 12, 0], sp: [-10, 10, 0], ch: [-12, 14, 0], hd: [-20, 0, 0], aR: [-150, -6, 0], eR: -6, aL: [16, 0, 48], eL: -40, tL: [-22, 0, 6], kL: 16, tR: [30, 0, -8], kR: 14, fR: [46, 0, 0] }),
  iai_w: p({ hp: [30, 24, 0], sp: [16, 14, 0], ch: [6, 14, 0], hd: [2, 0, 0], aR: [-36, 76, 0], eR: -58, aL: [-10, 0, 14], eL: -70, tL: [-92, 0, 12], kL: 104, tR: [26, -10, -12], kR: 60, fR: [54, -20, 0] }),
  iai_h: p({ hp: [30, -46, 0], sp: [14, -12, 0], ch: [4, -16, 0], hd: [0, 0, 0], aR: [-84, -34, 0], eR: 0, aL: [40, 0, 40], eL: -10, tL: [-84, 0, 8], kL: 80, tR: [58, -8, -8], kR: 8, fR: [66, -10, 0] }),
  win_s: p({ hp: [0, -26, 0], sp: [0, 0, 0], ch: [-2, 0, 0], hd: [10, -30, 0], aR: [-14, 0, -30], eR: -10, aL: [-30, -40, 4], eL: -84, tL: [-6, 0, 9], kL: 6, tR: [6, -20, -10], kR: 6, fR: [0, -34, 0] }),
  // attacks: *_w wind-up, *_h impact
  jab_w: p({ hp: [4, -30, 0], ch: [6, 8, 0], aL: [-34, 0, 14], eL: -124 }),
  jab_h: p({ hp: [9, -62, 0], sp: [8, -8, 0], ch: [6, -14, 0], hd: [6, -8, 0], aL: [-91, -2, 0], eL: -3, aR: [-36, 6, -8], eR: -122, tL: [-44, 0, 6], kL: 34, tR: [32, -14, -8], kR: 22, fR: [26, -30, 0] }),
  cross_w: p({ hp: [2, -64, 0], ch: [2, -16, 0], aR: [-8, 0, -24], eR: -118, tL: [-26, 0, 6], kL: 34 }),
  cross_h: p({ hp: [12, 14, 0], sp: [10, 12, 0], ch: [6, 18, 0], hd: [8, 0, 0], aR: [-93, 2, 0], eR: -3, aL: [-44, -10, 12], eL: -120, tL: [-48, 0, 6], kL: 46, tR: [36, -4, -8], kR: 24, fR: [44, -8, 0] }),
  hook_w: p({ hp: [4, -72, 0], ch: [2, -26, -4], aR: [10, -10, -66], eR: -86, tL: [-24, 0, 6], kL: 40, tR: [10, -20, -10], kR: 44 }),
  hook_h: p({ hp: [12, 38, 4], sp: [8, 18, 0], ch: [4, 26, 4], hd: [8, 0, 0], aR: [-6, 66, -88], eR: -58, aL: [-30, -10, 20], eL: -110, tL: [-50, 0, 6], kL: 52, tR: [34, 0, -8], kR: 28, fR: [46, 0, 0] }),
  upper_w: p({ hp: [22, -64, 0], sp: [14, -8, 0], ch: [8, -10, 0], aR: [16, 0, -14], eR: -86, tL: [-70, 0, 8], kL: 92, tR: [-4, -20, -10], kR: 80, fR: [30, -30, 0] }),
  upper_h: p({ hp: [-8, 24, 0], sp: [-10, 14, 0], ch: [-14, 18, 0], hd: [-22, 0, 0], aR: [-158, 0, 0], eR: -22, aL: [-10, 0, 26], eL: -90, tL: [-10, 0, 6], kL: 8, tR: [22, 0, -8], kR: 14, fR: [44, 0, 0], fL: [20, 0, 0] }),
  smash_w: p({ hp: [-10, -34, 0], sp: [-14, 0, 0], ch: [-14, 0, 0], hd: [0, -10, 0], aL: [-186, 0, 10], eL: -46, aR: [-190, 0, -10], eR: -46, tL: [-30, 0, 6], kL: 18, tR: [22, -16, -8], kR: 20 }),
  smash_h: p({ hp: [30, -20, 0], sp: [28, 0, 0], ch: [18, 0, 0], hd: [10, 0, 0], aL: [-66, 0, 4], eL: -14, aR: [-64, 0, -4], eR: -14, tL: [-78, 0, 10], kL: 82, tR: [30, -14, -10], kR: 48, fR: [44, -20, 0] }),
  kick_w: p({ hp: [-4, -10, 0], sp: [6, 0, 0], aL: [-46, 0, 14], eL: -100, tR: [-86, 0, -4], kR: 118, fR: [20, 0, 0], tL: [4, 0, 4], kL: 20 }),
  kick_h: p({ hp: [-20, 22, 0], sp: [2, 6, 0], ch: [8, 0, 0], hd: [6, 0, 0], aL: [-30, 0, 28], eL: -90, aR: [14, 0, -34], eR: -60, tR: [-94, 2, 0], kR: 3, fR: [-78, 0, 0], tL: [10, 0, 4], kL: 14 }),
  round_w: p({ hp: [0, -50, 0], ch: [4, -14, 0], aL: [-60, 0, 20], aR: [-40, 0, -20], tR: [16, -20, -16], kR: 80, tL: [-10, 0, 4], kL: 28 }),
  round_h: p({ hp: [-16, 70, -18], sp: [-8, 10, -8], ch: [0, 10, -4], hd: [0, 6, 0], aL: [-24, 0, 44], eL: -76, aR: [34, 0, -44], eR: -30, tR: [-122, 0, 0], kR: 5, fR: [-60, 60, 0], tL: [8, 30, 6], kL: 8, fL: [0, 60, 0] }),
  spin_h: p({ hp: [-10, 30, 0], sp: [-14, 0, 0], ch: [-6, 0, 0], hd: [0, 10, 0], aL: [-40, 0, 60], eL: -40, aR: [-20, 0, -60], eR: -40, tR: [-98, 0, 0], kR: 4, fR: [-40, 0, 0], tL: [4, 0, 8], kL: 30, fL: [30, 0, 0] }),
  sweep_w: p({ hp: [26, -50, 0], sp: [12, 0, 0], tL: [-98, 0, 14], kL: 130, tR: [-30, -30, -20], kR: 118, fR: [40, -30, 0] }),
  sweep_h: p({ hp: [-4, 26, 0], sp: [22, 0, 0], ch: [14, 0, 0], hd: [6, 0, 0], aL: [-40, 0, 40], eL: -60, aR: [40, 0, -30], eR: -10, tR: [-80, 0, 0], kR: 3, fR: [-50, 40, 0], tL: [-88, 20, 16], kL: 138, fL: [30, 20, 0] }),
  knee_h: p({ hp: [-14, 20, 0], sp: [-6, 6, 0], ch: [4, 0, 0], hd: [0, 0, 0], aL: [-150, 0, 14], eL: -60, aR: [20, 0, -30], eR: -60, tR: [-116, 0, 0], kR: 132, fR: [60, 0, 0], tL: [26, 0, 4], kL: 28, fL: [50, 0, 0] }),
  palm_w: p({ hp: [8, -76, 0], sp: [6, -8, 0], ch: [2, -12, 0], hd: [4, -8, 0], aL: [-24, -60, 10], eL: -84, aR: [6, 0, -18], eR: -92, tL: [-34, 0, 8], kL: 56, tR: [12, -26, -10], kR: 56 }),
  palm_h: p({ hp: [14, -14, 0], sp: [10, 0, 0], ch: [6, 0, 0], hd: [6, 0, 0], aL: [-94, -8, 0], eL: -10, aR: [-90, 8, 0], eR: -12, tL: [-58, 0, 6], kL: 58, tR: [38, -10, -8], kR: 20, fR: [40, -16, 0] }),
  slam_h: p({ hp: [36, -24, 0], sp: [28, 0, 0], ch: [14, 10, 0], hd: [-4, 0, 0], aL: [10, 0, 50], eL: -40, aR: [-30, 6, 0], eR: -10, tL: [-96, 0, 12], kL: 110, tR: [0, -14, -14], kR: 100, fR: [50, -20, 0] }),
  raise: p({ hp: [-6, -26, 0], sp: [-10, 0, 0], ch: [-10, 0, 0], hd: [-26, -10, 0], aL: [-164, 0, 24], eL: -16, aR: [-164, 0, -24], eR: -16, tL: [-16, 0, 8], kL: 14, tR: [14, -14, -10], kR: 14 }),
  ram_h: p({ hp: [40, -70, 0], sp: [10, -10, 0], ch: [6, -10, 0], hd: [10, -4, 0], aL: [-20, -40, 6], eL: -100, aR: [30, 0, -30], eR: -60, tL: [-60, 0, 6], kL: 50, tR: [50, 0, -8], kR: 28, fR: [70, 0, 0] }),
  drill_h: p({ hp: [40, 16, 0], sp: [14, 10, 0], ch: [6, 14, 0], hd: [-10, 0, 0], aR: [-94, 0, 0], eR: -2, aL: [50, 0, 30], eL: -20, tL: [-40, 0, 6], kL: 70, tR: [54, 0, -8], kR: 20, fR: [80, 0, 0], fL: [50, 0, 0] }),
  spread: p({ hp: [0, -22, 0], sp: [-10, 0, 0], ch: [-12, 0, 0], hd: [-10, -8, 0], aL: [-66, 0, 84], eL: -10, aR: [-66, 0, -84], eR: -10, tL: [-26, 0, 12], kL: 26, tR: [18, -16, -14], kR: 24 }),
  curl: p({ hp: [26, -24, 0], sp: [26, 0, 0], ch: [20, 0, 0], hd: [30, 0, 0], aL: [-50, -40, 0], eL: -110, aR: [-50, 40, 0], eR: -110, tL: [-66, 0, 8], kL: 84, tR: [-6, -14, -10], kR: 76, fR: [30, 0, 0] }),
  apunch: p({ hp: [18, 10, 0], sp: [14, 10, 0], ch: [8, 14, 0], aR: [-58, 0, 0], eR: -4, aL: [-20, 0, 40], eL: -80, tL: [-66, 0, 6], kL: 100, tR: [-10, 0, -6], kR: 90, fL: [30, 0, 0], fR: [50, 0, 0] }),
  akick: p({ hp: [-6, 14, 0], ch: [8, 0, 0], aL: [-30, 0, 50], eL: -50, aR: [20, 0, -40], eR: -40, tR: [-62, 0, 0], kR: 3, fR: [-30, 0, 0], tL: [-70, 0, 6], kL: 118, fL: [40, 0, 0] }),
  grab_h: p({ hp: [14, -16, 0], sp: [12, 0, 0], ch: [6, 0, 0], aL: [-86, -14, 8], eL: -26, aR: [-86, 14, -8], eR: -26, tL: [-54, 0, 6], kL: 54, tR: [32, -10, -8], kR: 22, fR: [40, 0, 0] }),
  toss_h: p({ hp: [22, 60, 0], sp: [18, 14, 0], ch: [10, 14, 0], aL: [-60, 50, 0], eL: -20, aR: [-40, 60, 0], eR: -30, tL: [-60, 20, 6], kL: 70, tR: [30, 10, -8], kR: 40, fR: [40, 0, 0] }),
  dash: p({ hp: [26, -40, 0], sp: [10, 0, 0], hd: [-6, -10, 0], aL: [20, 0, 16], eL: -70, aR: [40, 0, -16], eR: -40, tL: [-64, 0, 4], kL: 70, tR: [48, 0, -4], kR: 40, fR: [70, 0, 0] }),
  bdash: p({ hp: [-14, -36, 0], sp: [6, 0, 0], aL: [-66, 0, 10], eL: -60, aR: [-50, 0, -10], eR: -80, tL: [-56, 0, 4], kL: 20, tR: [10, 0, -4], kR: 60, fL: [-20, 0, 0], fR: [30, 0, 0] }),
  getup: p({ hp: [30, -30, 0], sp: [20, 0, 0], aL: [-40, 0, 20], eL: -30, aR: [-50, 0, -14], eR: -50, tL: [-100, 0, 12], kL: 120, tR: [-10, -10, -10], kR: 110, fR: [50, 0, 0] }),
  win_a: p({ hp: [0, -18, 0], sp: [-4, 0, 0], ch: [-6, 0, 0], hd: [-8, -26, 0], aL: [-8, 0, 16], eL: -20, aR: [-172, 0, -8], eR: -8, tL: [-6, 0, 8], kL: 6, tR: [6, -10, -10], kR: 6, fR: [0, -30, 0] }),
  win_b: p({ hp: [0, -30, 0], sp: [0, 0, 0], ch: [-4, 0, 0], hd: [2, -36, 0], aL: [-48, -46, 6], eL: -92, aR: [-46, 40, -6], eR: -96, tL: [-6, 0, 9], kL: 6, tR: [6, -20, -10], kR: 6, fR: [0, -34, 0] }),
  win_c: p({ hp: [0, -30, 0], sp: [-8, 0, 0], ch: [-10, 0, 0], hd: [-14, -34, 0], aL: [-20, 0, 56], eL: -28, aR: [-20, 0, -56], eR: -28, tL: [-8, 0, 12], kL: 8, tR: [8, -20, -14], kR: 8, fR: [0, -34, 0] })
};

// ---------------------------------------------------------------- Rig
const _q = {}; ['a', 'b', 'c', 'h', 's', 'ch', 't', 'i'].forEach(k => _q[k] = new THREE.Quaternion()); const _e = new THREE.Euler();
const eq = (q, a, i) => q.setFromEuler(_e.set(a[i] * D2R, a[i + 1] * D2R, a[i + 2] * D2R, 'YXZ'));
class Rig {
  constructor(def, scene, alt) {
    this.o = Object.assign({ s: 1, sh: .195, hip: .095, ua: .29, fa: .26, th: .45, sn: .44, to: 1 }, def.body);
    const b = new Body(this.o); this.mat = charMaterial(def.rim || def.col); this.u = this.mat.userData.u;
    this.ribbons = []; this.extras = []; def.build(b, this, alt || {});
    const r = b.mesh(this.mat); this.mesh = r.mesh; this.bones = r.bones; this.hipY = b.B.hips[1];
    this.g = new THREE.Group(); this.tum = new THREE.Group(); this.g.add(this.tum); this.tum.add(this.mesh); this.mesh.position.y = -this.hipY; this.g.scale.setScalar(this.o.s);
    this.pivotY = this.hipY; this.scene = scene; scene.add(this.g);
    this.ribbons = this.ribbons.map(o => { const R = new Ribbon(this, o); scene.add(R.mesh); return R; });
    this.extras.forEach(e => this.bones[e.bone].add(e.obj));
    this.cur = Float32Array.from(POSE[def.stance || 'st']); this.tmp = new Float32Array(PN); this.trail = [];
  }
  dispose() { this.scene.remove(this.g); this.ribbons.forEach(r => { this.scene.remove(r.mesh); r.mesh.geometry.dispose(); r.mesh.material.dispose(); }); this.mesh.skeleton.dispose(); this.extras.forEach(e => e.obj.traverse(o => { if (o.geometry) o.geometry.dispose(); })); this.mesh.geometry.dispose(); this.mat.dispose(); }
  setVisible(v) { this.g.visible = v; this.ribbons.forEach(r => r.mesh.visible = v); }
  // pose: target angles, k: how fast to follow it, ground: keep lowest point on y
  apply(pose, x, y, face, k, dt, ground, z = 0) {
    const c = this.cur, f = 1 - Math.exp(-k * dt); for (let i = 0; i < PN - 1; i++) c[i] += (pose[i] - c[i]) * f; c[35] = pose[35];
    const a = face < 0 ? mirrorPose(c, this.tmp) : c, B = this.bones;
    this.g.position.set(x, y, z); this.g.rotation.y = Math.PI / 2 * face; this.tum.rotation.set(a[34] * D2R, a[35] * D2R, 0, 'YXZ');
    const q = _q, h = eq(q.h, a, 0); B.hips.quaternion.copy(h);
    eq(B.spine.quaternion, a, 3); q.s.copy(h).multiply(B.spine.quaternion); eq(B.chest.quaternion, a, 6); q.ch.copy(q.s).multiply(B.chest.quaternion); q.i.copy(q.ch).invert();
    B.head.quaternion.copy(q.i).multiply(eq(q.a, a, 9)); B.aL.quaternion.copy(q.i).multiply(eq(q.a, a, 12)); B.aR.quaternion.copy(q.i).multiply(eq(q.a, a, 16));
    B.eL.quaternion.setFromEuler(_e.set(a[15] * D2R, 0, 0)); B.eR.quaternion.setFromEuler(_e.set(a[19] * D2R, 0, 0)); q.i.copy(h).invert();
    for (const [T, K, F, i] of [['tL', 'kL', 'fL', 20], ['tR', 'kR', 'fR', 27]]) {
      eq(q.t, a, i); B[T].quaternion.copy(q.i).multiply(q.t); B[K].quaternion.setFromEuler(_e.set(a[i + 3] * D2R, 0, 0));
      q.b.copy(q.t).multiply(B[K].quaternion).invert(); B[F].quaternion.copy(q.b).multiply(eq(q.a, a, i + 4));
    }
    this.tum.position.y = this.pivotY; this.g.updateMatrixWorld(true);
    let lo = 1e9; const v = new V3(), s = this.o.s; for (const [n, r, oy, oz] of LOWS) { v.set(0, oy, oz).applyMatrix4(B[n].matrixWorld); lo = Math.min(lo, v.y - r * s); }
    if (ground) { const d = (y - lo) / s; this.pivotY += d; this.tum.position.y = this.pivotY; this.g.updateMatrixWorld(true); }
    else { this.pivotY = lerp(this.pivotY, this.hipY * .95, 1 - Math.exp(-9 * dt)); if (lo < 0) { this.tum.position.y -= lo / s; this.g.updateMatrixWorld(true); } }
  }
  cloth(dt) { for (const r of this.ribbons) r.update(dt); }
  at(bone, v = new V3(), off) { if (off) v.set(...off); else v.set(0, 0, 0); return v.applyMatrix4(this.bones[bone].matrixWorld); }
}
const LOWS = [['fL', .0, -.085, -.06], ['fL', .0, -.085, .17], ['fR', .0, -.085, -.06], ['fR', .0, -.085, .17], ['kL', .06, 0, 0], ['kR', .06, 0, 0], ['hips', .12, 0, 0], ['chest', .13, .1, 0], ['head', .1, .12, 0], ['hL', .05, -.05, 0], ['hR', .05, -.05, 0]];
