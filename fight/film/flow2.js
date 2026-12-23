'use strict';
// Motion, second version: set a.mo = 1 (with a.flow = 1). Hands travel on arcs round the shoulder, the hips lead and the hands trail,
// shoulders reach, elbows change plane, wrists drag, heels lift and the feet turn with the hips. Old films are untouched.
{
  const AP = Act.prototype, live0 = AP.live, ik0 = AP.ik, up0 = AP.update, W0 = v3(0, 0, 0), LEAD = i => i < 3 ? 1.6 : i < 6 ? 2.6 : i < 9 ? 1.1 : i < 12 ? 2.8 : i < 18 ? -.2 : i < 24 ? 1.2 : -.9;
  const polar = (x, z, k) => { let a = Math.atan2((x - k * .15) * k, z); if (a < -2.4) a += 6.28318; return [a, Math.hypot(x - k * .15, z)]; };
  AP.live = function (t, dt) {
    if (!this.mo) return live0.call(this, t, dt);
    if (!this.K2 || this.K2.n !== this.K.length) { this.K2 = this.K.map(k => { const q = k.slice(); for (const [i, s] of [[13, 1], [16, -1]]) { const [a, r] = polar(k[i], k[i + 2], s); q[i] = a; q[i + 2] = r; } return q; }); this.K2.n = this.K.length; }
    const K = this.K2, v = this.v; if (!this.jx || this.fresh === undefined) { this.jx = new Float64Array(CN); this.jv = new Float64Array(CN); this.lv = v3(0, 0, 0); this.la = v3(0, 0, 0); for (let i = 0; i < CN; i++) this.jx[i] = curve(K, t, i + 1); this.lp0 = this.pos(t).clone(); }
    if (!this.lp0) this.lp0 = this.pos(t).clone();
    const X = this.jx, Vv = this.jv, F = this.flow, n = Math.max(1, Math.ceil(dt / .5)), h = dt / n;
    if (dt > 0) for (let i = 0; i < CN; i++) { if (i >= 27) { X[i] = curve(K, t, i + 1); continue; } const w = i < 3 ? .46 : i < 6 ? .44 : i < 9 ? .40 : i < 12 ? .36 : i < 18 ? .60 : i < 24 ? .7 : .55, z = i < 12 ? .50 : i < 18 ? .56 : i < 24 ? 1 : .52, la = 2 * z / w * .92 + LEAD(i); for (let q = 1; q <= n; q++) { const g = curve(K, t - dt + h * q + la, i + 1); Vv[i] += (w * w * (g - X[i]) - 2 * z * w * Vv[i]) * h; X[i] += Vv[i] * h; } }
    for (let i = 0; i < CN; i++) v[i] = X[i]; for (const [i, s] of [[12, 1], [15, -1]]) { const a = X[i], r = Math.max(.02, X[i + 2]); v[i] = s * (.15 + Math.sin(a) * r); v[i + 2] = Math.cos(a) * r; }
    const p = this.pos(t), k = dt > .02 ? 1 / dt : 0, vel = p.clone().sub(this.lp0).multiplyScalar(k); this.lp0.copy(p); if (vel.length() > 1.4) vel.set(0, 0, 0); if (dt > .02) { const e = 1 - Math.exp(-.22 * dt); this.la.lerp(vel.clone().sub(this.lv), e); this.lv.lerp(vel, e); }
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), fw = a => a.x * sy + a.z * cy, sd = a => a.x * cy - a.z * sy, L = clamp(fw(this.lv) * 80 + fw(this.la) * 80, -20, 26) * F, Q = clamp(sd(this.lv) * 80 + sd(this.la) * 70, -20, 20) * F; v[3] += L * .5; v[6] += L * .6; v[9] -= L * .7; v[5] -= Q * .5; v[8] -= Q * .6; v[11] += Q * .6;
    const s = t * .036 + this.d.id.length * 2.1, o = (a, b) => Math.sin(s * a + b) * .6 + Math.sin(s * a * 1.83 + b * 2.3) * .4, b = Math.sin(t * .105 + this.d.id.length), G = F * (this.sway || 1);
    v[0] += o(1, 0) * .030 * G; v[1] += (b * .012 - .008) * G; v[2] += o(1.3, 4) * .014 * G; v[4] += o(1, 2) * 5 * G; v[5] += o(1, .4) * 2.4 * G; v[6] += (o(2, .5) * 1.6 + b * 1.2) * G; v[7] += o(1, 3) * 4 * G; v[8] -= o(1, .1) * 3 * G; v[10] += o(1.3, 5) * 4 * G; v[13] += (o(2, 2) * .014 + b * .014) * G; v[16] += (o(2, 1.6) * .016 + b * .016) * G; v[14] += o(1.4, 1) * .014 * G; v[17] += o(1.4, 4) * .016 * G; v[24] += o(1.2, 1) * .05; v[25] += o(1.7, 3) * .05;
    // the chest follows the fists: turns with the hand that reaches further
    const tw = clamp((v[17] - v[14]) * 26, -16, 16); v[7] += tw; v[10] -= tw * .5; if (this.FL) for (const [a, e, m] of this.FL) if (t > a && t < e) v[28] += 360 * m * sm((t - a) / (e - a)); this.dtt = dt;
  };
  AP.ik = function (u, l, e, to, pole, sg) {
    if (!this.mo) return ik0.call(this, u, l, e, to, pole, sg); const B = this.rig.bones, S = this.S, M = this.mm || (this.mm = {}), m = M[u] || (M[u] = { r: B[u].position.clone(), o: v3(0, 0, 0), pl: pole.clone(), h: to.clone(), v: v3(0, 0, 0), hl: 0 }), dt = this.dtt || 0, f = k => 1 - Math.exp(-k * dt);
    if (u[0] === 'a') { const k = u === 'aL' ? 1 : -1, a = B[u].getWorldPosition(v3(0, 0, 0)), q = B[u].parent.getWorldQuaternion(new THREE.Quaternion()), d = to.clone().sub(a).applyQuaternion(q.clone().invert()).multiplyScalar(1 / S), D = Math.min(1, d.length() / .55); d.normalize();
      m.o.lerp(v3(d.x * .022 - k * .012 * Math.max(0, d.z), .012 + Math.max(0, d.y) * .05 + d.z * .008, d.z * .045).multiplyScalar(D), f(.5)); B[u].position.copy(m.r).add(m.o); B[u].updateMatrixWorld(true);
      if (dt > .02) { const w = to.clone().sub(m.h).multiplyScalar(1 / dt); if (w.length() < 1.2) m.v.lerp(w, f(.5)); } m.h.copy(to); const y = clamp(d.y, -1, 1), z = clamp(d.z, -1, 1), cr = Math.max(0, -d.x * k), pw = v3(k * (.62 + .35 * Math.max(0, y) + .3 * cr), -.75 + .75 * Math.max(0, y) + .55 * cr, -.55 - .35 * Math.max(0, y) + .25 * Math.max(0, -z)).applyQuaternion(q).addScaledVector(m.v, -2.4 / S).normalize(); m.pl.lerp(pw, f(.55)); return ik0.call(this, u, l, e, to, m.pl, sg); }
    if (u[0] === 't') { const i = u === 'tL' ? 0 : 1, ft = this.ft[i], a = B[u].getWorldPosition(v3(0, 0, 0)), L = (B[l].position.length() + B[e].position.length()) * S; let g = 0; if (!ft.air && !ft.st && !ft.pi) { const c = to.clone().sub(a), bk = -(c.x * Math.sin(this.Y) + c.z * Math.cos(this.Y)) / S; g = clamp((c.length() / L - .80) / .16, 0, 1) * clamp(bk / .22, 0, 1) * 44 + clamp(bk / .3, 0, 1) * 12; } m.hl = lerp(m.hl, g, f(.45)); if (m.hl > .5 && !ft.air && !ft.st) { ft.pi = m.hl; const r = m.hl * TK; to.y += Math.sin(r) * .13 * S; to.x += Math.sin(this.Y) * (1 - Math.cos(r)) * .13 * S; to.z += Math.cos(this.Y) * (1 - Math.cos(r)) * .13 * S; } }
    return ik0.call(this, u, l, e, to, pole, sg);
  };
  AP.update = function (t, dt) {
    up0.call(this, t, dt); if (!this.mo || !this.mm || !this.mm.aL) return; const B = this.rig.bones, ax = v3(0, 0, 0);
    for (const s of ['L', 'R']) { if (s === 'R' && this.sword) continue; const m = this.mm['a' + s], h = B['h' + s], w = m.v.length() / this.S; if (w > .02) { h.parent.getWorldQuaternion(qB); ax.copy(m.v).negate().applyQuaternion(qB.clone().invert()); const d = v3(0, -1, 0).addScaledVector(ax, Math.min(.75, w * 2.2) / (ax.length() + 1e-6)).normalize(); h.quaternion.premultiply(new THREE.Quaternion().setFromUnitVectors(v3(0, -1, 0), d)); h.updateMatrixWorld(true); } }
    this.ft.forEach((f, i) => { if (f.air) return; const b = B[i ? 'fR' : 'fL'], q = b.parent.getWorldQuaternion(new THREE.Quaternion()), r = new THREE.Quaternion().setFromAxisAngle(UP, clamp(this.v[4], -60, 60) * TK * .55); b.quaternion.premultiply(q.clone().invert().multiply(r).multiply(q)); b.updateMatrixWorld(true); });
  };
}
