'use strict';
// Effects of the ten laws, reusable in films: KFX.rift, KFX.glyph, KFX.orbit. Call KFX.tick(t) every frame.
window.KFX = (() => {
  const T = { value: 0 }, sh = P => { const s = new THREE.Shape(); P.forEach((q, i) => i ? s.lineTo(q[0], q[1]) : s.moveTo(q[0], q[1])); return s; }, R1 = n => { const s = Math.sin(n * 91.7 + 3.1) * 43758.5; return s - Math.floor(s); };
  const LAWS = [['time', 0xffc24a], ['death', 0xff2a30], ['star', 0x7fb0ff], ['light', 0xfff0b8], ['space', 0xb040ff], ['weapon', 0xc8dcff], ['life', 0x6dff5a], ['fire', 0xff7a1c], ['sky', 0xffe45a], ['dream', 0xff6ad8]];
  const glyph = (id, col, r = .16) => {
    const G = new THREE.Group(), M = HOTX(col, 2), W = HOTX(0xffffff, 2), add = (g, m = M, x = 0, y = 0, a = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x * r, y * r, 0); o.rotation.z = a; o.scale.setScalar(r); o.castShadow = false; G.add(o); return o; }, poly = (P, m, x, y, a) => add(new THREE.ShapeGeometry(sh(P)), m, x, y, a), ring = (R, w = .035, m = M, x = 0, y = 0, arc = 6.2832, a = 0) => add(new THREE.TorusGeometry(R, w, 6, 48, arc), m, x, y, a), bar = (L, w, m, x, y, a) => poly([[-w, 0], [w, 0], [w * .5, L], [-w * .5, L]], m, x, y, a);
    add(new THREE.CircleGeometry(1, 40), HOTX(0x040208, 1)).position.z = -.006; ring(1, .030); ring(1.10, .012);
    const F = {
      time() { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; bar(i % 3 ? .10 : .20, .03, M, Math.sin(a) * .72, Math.cos(a) * .72, -a); } bar(.42, .05, W, 0, 0, .9); bar(.62, .035, W, 0, 0, -.9); },
      death() { poly([[-.30, -.74], [-.20, -.74], [.24, .62], [.13, .62]], M); poly([[.26, .66], [-.06, .70], [-.40, .52], [-.62, .18], [-.66, -.06], [-.44, .20], [-.16, .36], [.18, .40]], M); },
      star() { const P = []; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, q = i % 2 ? .20 : i % 4 ? .42 : .82; P.push([Math.sin(a) * q, Math.cos(a) * q]); } poly(P, M); },
      light() { add(new THREE.CircleGeometry(.30, 32), M); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; bar(i % 2 ? .22 : .40, .05, M, Math.sin(a) * .40, Math.cos(a) * .40, -a); } },
      space() { for (let i = 0; i < 4; i++) { const q = .78 - i * .19, o = add(new THREE.TorusGeometry(q, .035 / q * .6, 4, 4), i === 3 ? W : M, 0, 0, i * .32); o.scale.setScalar(r); } },
      weapon() { for (const k of [-1, 1]) poly([[-.05, -.72], [.05, -.72], [.05, -.42], [.20, -.42], [.20, -.34], [.07, -.34], [.07, .52], [0, .78], [-.07, .52], [-.07, -.34], [-.20, -.34], [-.20, -.42], [-.05, -.42]], M, 0, 0, k * .62); },
      life() { const P = []; for (let i = 0; i <= 12; i++) { const u = i / 12; P.push([Math.sin(u * 3.1416) * .36, u * 1.3 - .55]); } for (let i = 11; i > 0; i--) { const u = i / 12; P.push([-Math.sin(u * 3.1416) * .36, u * 1.3 - .55]); } poly(P, M); poly([[-.025, -.80], [.025, -.80], [.012, .55], [-.012, .55]], HOTX(0x021003, 1)).position.z = .003; },
      fire() { poly([[0, -.70], [.34, -.50], [.46, -.12], [.30, .20], [.22, -.02], [.10, .38], [.08, .78], [-.16, .44], [-.24, .10], [-.34, .28], [-.46, -.10], [-.34, -.50]], M); poly([[0, -.58], [.18, -.40], [.14, -.10], [0, .14], [-.14, -.12], [-.18, -.40]], W).position.z = .003; },
      sky() { poly([[.16, .78], [-.40, -.06], [-.04, -.02], [-.18, -.78], [.42, .16], [.04, .10]], M); },
      dream() { const P = []; for (let i = 0; i <= 20; i++) { const a = -.5 + i / 20 * 4.14; P.push([Math.cos(a + .55) * .66, Math.sin(a + .55) * .66]); } for (let i = 20; i >= 0; i--) { const a = -.5 + i / 20 * 4.14; P.push([Math.cos(a + .55) * .50 + .20 * Math.cos(-.35), Math.sin(a + .55) * .50 + .16]); } poly(P, M); add(new THREE.CircleGeometry(.12, 20), W, .22, .14); }
    }; F[id](); G.law = id; return G;
  };
  function HOTX(c, k) { return new THREE.MeshBasicMaterial({ color: hot(c, k), side: 2, transparent: true }); }
  // ten laws standing in a ring round a point; each always upright
  const orbit = (R = 1.3, r = .16, sp = .004) => { const G = new THREE.Group(), L = LAWS.map(([id, c], i) => { const g = glyph(id, c, r); G.add(g); return g; }); const li = new THREE.Mesh(new THREE.TorusGeometry(R, .004, 6, 160), HOTX(0xffffff, 1.4)); G.add(li); G.step = t => { li.scale.setScalar(G.show === undefined ? 1 : clamp(G.show * 6, .001, 1)); L.forEach((g, i) => { const a = i / 10 * 6.2832 + t * sp; g.position.set(Math.sin(a) * R, Math.cos(a) * R, 0); const o = G.show === undefined ? 1 : clamp((G.show - i * .088) / .2, 0, 1) || .001; g.scale.setScalar(o * (1 + .35 * Math.sin(Math.PI * o))); }); }; G.step(0); (KF.list).push(G); G.laws = L; return G; };
  // a tear in the world: jagged white lips, another sky inside
  const rift = (w = 2, h = 4, sd = 1) => { const n = 26, A = [], B = []; for (let i = 0; i <= n; i++) { const u = i / n, k = Math.pow(Math.sin(Math.PI * u), .75) * w / 2, j = (R1(i + sd) - .5) * w * .22 * Math.sin(Math.PI * u), y = (u - .5) * h + (R1(i + sd + 40) - .5) * h * .02; A.push([-k + j, y]); B.push([k * (.80 + .4 * R1(i + sd + 9)) + j * .4, y]); } const P = A.concat(B.slice(1, -1).reverse()), G = new THREE.Group();
    const m = new THREE.ShaderMaterial({ side: 2, uniforms: { T, S: { value: new THREE.Vector2(w, h) } }, vertexShader: 'varying vec3 p;varying vec4 q;void main(){p=position;q=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=q;}', fragmentShader: CINE.N3 + `varying vec3 p;varying vec4 q;uniform float T;uniform vec2 S;
      void main(){vec2 u=q.xy/q.w*vec2(1.78,1.);float t=T*.004;vec2 c=p.xy/S.y*2.;float r=length(c),a=atan(c.y,c.x);
      float n=fb3(vec3(c*1.6+vec2(0.,t),t))+.5*fb3(vec3(c*4.,t*2.));vec3 k=mix(vec3(.004,.001,.012),vec3(.13,.03,.30),smoothstep(.45,.95,n));k+=vec3(.55,.45,.85)*pow(smoothstep(.75,1.15,n),2.)*.7;
      vec2 g=c*34.;vec2 f=fract(g)-.5,i=floor(g);float s=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5);k+=step(.93,s)*smoothstep(.16*s,.0,length(f))*2.4;
      gl_FragColor=vec4(k,1.);}` }); const o = new THREE.Mesh(new THREE.ShapeGeometry(sh(P)), m); G.add(o);
    const lip = (L, wd, mat, z) => { for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), q = new THREE.Mesh(new THREE.PlaneGeometry(wd * (.5 + 1.1 * Math.sin(Math.PI * (i + .5) / L.length)), d * 1.10), mat); q.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z); q.rotation.z = -Math.atan2(b[0] - a[0], b[1] - a[1]); G.add(q); } }; lip(A, .040, HOTX(0xffffff, 2.6), .006); lip(B, .040, HOTX(0xffffff, 2.6), .006); lip(A, .095, HOTX(0x7a3cff, 1.4), .003); lip(B, .095, HOTX(0x7a3cff, 1.4), .003);
    // side cracks running out of the tear
    for (let i = 0; i < 12; i++) { const L = i % 2 ? B : A, k = i % 2 ? 1 : -1, s = L[3 + Math.floor(R1(i + sd + 70) * (n - 6))]; let x = s[0], y = s[1], Q = [[x, y]]; const m2 = 3 + (R1(i) * 4 | 0); for (let j = 0; j < m2; j++) { x += k * (.08 + R1(i * 7 + j) * .16) * w * .5; y += (R1(i * 5 + j) - .5) * .30 * w * .5; Q.push([x, y]); } lip(Q, .014, HOTX(0xffffff, 2.2), .004); } return G; };
  const KF = { T, LAWS, glyph, orbit, rift, list: [], tick(t) { T.value = t; KF.list.forEach(g => g.step(t)); } }; return KF;
})();
