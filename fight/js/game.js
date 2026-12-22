'use strict';
// ---------------------------------------------------------------- game.js  rules, AI, camera, interface
const $ = i => document.getElementById(i), WALL = 7.6, STEP = 1 / 60;
const ren = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
ren.outputEncoding = THREE.sRGBEncoding; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05; ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 200), world = new World(scene, ren), fx = new FX(scene);
let save = { lv: 1, best: 0 }; try { Object.assign(save, JSON.parse(localStorage.getItem('fahtaek') || '{}')); } catch (e) { } const keep = () => { try { localStorage.setItem('fahtaek', JSON.stringify(save)); } catch (e) { } };
const LV = [{ n: 'ง่าย', th: 34, bl: .2, pr: 0, ag: .4, cb: .25, dm: .7 }, { n: 'ปกติ', th: 20, bl: .48, pr: .04, ag: .62, cb: .6, dm: .9 }, { n: 'โหด', th: 11, bl: .72, pr: .13, ag: .8, cb: .9, dm: 1.05 }, { n: 'วันสิ้นโลก', th: 6, bl: .88, pr: .26, ag: .92, cb: 1, dm: 1.2 }];
const G = { mode: 'title', f: [], projs: [], stop: 0, slow: 0, shake: 0, t: 0, cine: null, seq: null, pause: false, rt: 0, tl: 60 };

// ---- one fighter
class Fighter {
  constructor(def, side, alt) { this.d = def; this.side = side; this.rig = new Rig(def, scene, alt); this.r = this.rig.o; this.w = this.r.sh > .25 ? .42 : .33; this.h = 1.78 * this.r.s; this.meter = 0; this.wins = 0; this.max = def.hp; this.trail = new Trail(def.fx); this.in = {}; this.reset(); }
  reset() { Object.assign(this, { x: this.side * 1.9, y: 0, vx: 0, vy: 0, face: -this.side, hp: this.max, lag: this.max, st: 'idle', t: 0, mv: null, stun: 0, combo: 0, cdmg: 0, jug: 0, guard: false, gT: 99, frozen: 0, inv: 0, buf: null, bufT: 0, phase: 1, flash: 0, wk: 0, taken: 0 }); this.rig.u.uGlow.value = 1; this.rig.pivotY = this.rig.hipY; this.rig.ribbons.forEach(r => r.fresh = true); }
  set(s, t = 0) { this.st = s; this.t = 0; this.stun = t; if (s !== 'atk') this.mv = null; }
  get ground() { return this.y <= 0 && this.st !== 'air'; }
  get free() { return this.st === 'idle' || this.st === 'walk' || this.st === 'crouch' || this.st === 'dash' || this.st === 'guard'; }
  start(k) { const m = KIT[k] || BASE[k]; this.set('atk'); this.mv = m; this.key = k; this.hitN = 0; this.con = false; this.lastHit = -99; this.armor = m.armor ? 1 : 0; if (m.inv) this.inv = m.inv; if (!m.air) this.vx = 0; }
  pick(b) {
    const i = this.in, f = i.r === i.l ? 0 : (i.r ? 1 : -1) * this.face;
    if (b === 'U') return this.meter >= 100 && this.y <= 0 ? 'ULT' : null; if (this.y > 0) return b === 'P' ? 'AP' : b === 'K' ? 'AK' : null;
    if (b === 'S') return this.d.kit[i.d ? 2 : f ? 1 : 0]; if (b === 'T') return 'TH';
    if (b === 'P') return i.d ? 'DP' : f > 0 ? 'FP' : 'P1'; if (b === 'K') return i.d ? 'DK' : f > 0 ? 'FK' : 'K1'; return null;
  }
  act(b, foe) { // try to use a buffered button now
    const special = b === 'S', k = this.pick(b); if (!k) return b !== 'U';
    if (this.st === 'atk') { const m = this.mv, late = this.t > m.s; if (!late || !this.con && !(m.next && m.next[b] && this.t > m.s + m.a + 2)) return false; if (KIT[this.key]) { if (b !== 'U' || !this.con) return false; } else if (b === 'U' || special) { if (!this.con) return false; } else { const nx = m.next && m.next[b]; if (this.key === 'P2' && b === 'P' || nx) { const i = this.in; this.start(i.d && BASE[b === 'P' ? 'DP' : 'DK'] ? (b === 'P' ? 'DP' : 'DK') : nx); return true; } return false; } }
    else if (!(this.free || this.st === 'air')) return false;
    if (k === 'ULT') { startUlt(this, foe); return true; } this.turn(foe); this.start(k); return true;
  }
  turn(foe) { if (Math.abs(foe.x - this.x) > .05) this.face = foe.x > this.x ? 1 : -1; }
  step(foe) {
    const i = this.in; this.t++; if (this.inv > 0) this.inv--; this.flash *= .8; if (this.bufT > 0) this.bufT--; else this.buf = null;
    this.lag += (this.hp - this.lag) * (foe.combo ? 0 : .08); if (this.frozen > 0) { this.frozen--; if (!this.frozen) this.set('idle'); return; }
    if (i.press) { this.buf = i.press; this.bufT = 9; i.press = null; } this.gT = i.g ? this.gT + 1 : 0;
    const sp = this.d.spd * (this.phase > 1 ? 1.1 : 1), dir = (i.r ? 1 : 0) - (i.l ? 1 : 0), fr = this.free;
    if (this.buf && i.g && this.buf === 'P') this.buf = 'T'; if (this.buf && this.act(this.buf, foe)) { this.buf = null; if (this.st === 'atk') this.guard = false; }
    this.guard = false;
    switch (this.st) {
      case 'idle': case 'walk': case 'crouch': case 'guard':
        this.turn(foe); if (i.dash && !i.g) { this.dd = i.dash; i.dash = 0; this.set('dash'); AU.play('whoosh'); fx.dust(this.x, 0, 4); break; }
        if (i.g) { this.st = 'guard'; this.guard = true; this.vx *= .6; } else if (i.d) { this.st = 'crouch'; this.vx = 0; } else if (i.u) { this.set('air'); this.vy = .205; this.vx = dir * .062 * sp; this.y = .01; fx.dust(this.x, 0, 4); } else if (dir) { this.st = 'walk'; this.vx = dir * (dir === this.face ? .046 : .036) * sp; this.wk += this.vx * this.face * 3.4 / this.r.s; } else { this.st = 'idle'; this.vx = 0; } break;
      case 'dash': this.vx = this.dd * (this.dd === this.face ? .17 : .15) * sp * (1 - this.t / 20); if (this.dd !== this.face && this.t < 8) this.inv = 1; if (this.t > 15) this.set('idle'); break;
      case 'air': break;
      case 'atk': this.attack(foe); break;
      case 'hit': case 'block': this.vx *= .86; this.guard = this.st === 'block'; if (this.t >= this.stun) { this.set('idle'); this.endCombo(foe); } break;
      case 'stag': this.vx *= .8; if (this.t > 42) this.set('idle'); break;
      case 'launch': break;
      case 'down': this.vx *= .85; if (this.hp <= 0) break; if (this.t > 26 && (this.t > 44 || dir || i.u || i.press)) { this.set('up'); this.inv = 26; this.endCombo(foe); } break;
      case 'up': this.vx = 0; if (this.t > 18) this.set('idle'); break;
      case 'held': case 'win': case 'pose': this.vx = 0; break;
    }
    if (this.st === 'held') return;
    this.x += this.vx; if (this.y > 0 || this.vy > 0) {
      this.y += this.vy; this.vy -= this.st === 'launch' ? .0085 + this.jug * .0007 : .0105;
      if (this.y <= 0) { const s = this.st, v = this.vy; this.y = 0; this.vy = 0; if (s === 'launch') { fx.dust(this.x, 0, 9); AU.play('land'); shake(.07); if (v < -.17 && !this.bnc && this.hp > 0) { this.bnc = 1; this.vy = .075; this.y = .01; } else { this.bnc = 0; this.set('down'); } } else if (s === 'air' || s === 'atk' && this.mv.air) { this.set('idle'); fx.dust(this.x, 0, 3); this.vx = 0; } }
    }
    if (Math.abs(this.x) > WALL) { this.x = clamp(this.x, -WALL, WALL); if (this.st === 'launch' && Math.abs(this.vx) > .13 && !this.wall) { this.wall = 1; this.vx *= -.35; this.vy = .11; fx.hit(this.x, this.y + 1, 0xffe9c8, 1, 0); fx.dust(this.x, this.y + .6, 12); shake(.2); AU.play('boom'); } else if (this.st === 'launch') this.vx *= -.2; }
  }
  endCombo(foe) { this.jug = 0; this.taken = 0; this.wall = 0; this.bnc = 0; if (foe.combo > 1) foe.lastCombo = foe.combo; foe.combo = 0; foe.cdmg = 0; }
  attack(foe) {
    const m = this.mv, t = this.t, e = m.s + m.a + m.r; if (t === Math.max(1, m.s - 4)) AU.play('whoosh');
    if (m.warp) { if (t === 4) { fx.dust(this.x, .5, 8); fx.burst(this.x, 1, 0, this.d.fx, 24, .14); AU.play('stop'); this.inv = m.warp; } if (t === m.warp) { this.x = clamp(foe.x + foe.face * -1.0, -WALL, WALL); if (Math.abs(this.x - foe.x) < .5) this.x = foe.x + foe.face; this.face = foe.x > this.x ? 1 : -1; fx.burst(this.x, 1, 0, this.d.fx, 24, .14); } }
    if (m.hop && t === m.s) { this.vy = m.hop; this.y = .01; } if (m.vx && t > m.s - 5 && t <= m.s + m.a) this.vx = m.vx * this.face; else if (!m.air) this.vx *= .72;
    if (m.proj && t >= m.s) { const P = m.proj, k = t - m.s, gp = P.gap || 0; if (k % (gp || 999) === 0 && k / (gp || 1) < P.n && (gp || k === 0)) for (let j = 0; j < (gp ? 1 : P.n); j++) shoot(this, m, gp ? k / gp : j); }
    if (t === m.s) { const c = this.d.fx, x = this.x; if (m.quake) { AU.play('boom'); shake(.2); for (let k = 0; k < 6; k++) fx.spike(x + this.face * (.8 + k * .45), .9 + k * .16, c, k * 1.4); fx.dust(x + this.face * 1.6, 0, 16); } if (m.area) { AU.play(m.freeze ? 'stop' : 'boom'); fx.add(3, x, 1.1, .2, 0, 0, 0, .4, m.freeze ? 26 : 18, c, { grow: m.freeze ? .2 : .13 }); fx.add(0, x, 1.1, 0, 0, 0, 0, 2, 16, c); fx.burst(x, 1.1, 0, c, 30, .2); } if (this.key === 'rise') fx.add(3, x, .3, 0, 0, .06, 0, .7, 20, c); }
    if (t > m.s - 2 && t < m.s + m.a + 2 && (m.big || KIT[this.key]) && !m.proj) { const p = this.rig.at(m.limb); fx.add(0, p.x, p.y, p.z, 0, 0, 0, rnd(.18, .34), 10, this.d.fx); if (m.el) fx.bolt(p.x, p.y, p.x - this.face * 1.2, p.y + rnd(-.5, .5), this.d.fx, .035); if (this.key === 'dragon' || this.key === 'knee') fx.add(2, p.x, p.y, p.z, 0, .02, 0, .2, 18, 0xff6a1c, { grow: .012, a: .6 }); }
    if (t >= m.s && t < m.s + m.a && !m.proj && (m.multi ? t - this.lastHit >= m.multi : !this.hitN)) {
      const dx = (foe.x - this.x) * this.face, R = m.reach * (m.quake ? 1 : this.r.s), ok = m.area ? Math.abs(dx) < R + foe.w : dx > -.35 && dx < R + foe.w, fh = foe.y + (foe.st === 'crouch' || foe.guard && foe.in.d ? 1.12 : foe.st === 'down' ? .3 : foe.h), lo = this.y + m.y0, hi = this.y + m.y1 * this.r.s;
      if (ok && lo < fh && hi > foe.y) { this.lastHit = t; this.hitN++; strike(this, foe, m, m.multi && t + m.multi >= m.s + m.a); }
    }
    if (t >= e) { if (this.y > 0) this.set('air'); else this.set('idle'); }
  }
  pose() {
    const d = this.d, P = POSE, S = P[d.stance], T = this.tmp || (this.tmp = new Float32Array(PN)); let a = S, k = 14, sy = 0, br = 1;
    switch (this.st) {
      case 'walk': case 'idle': T.set(S); if (this.st === 'walk') { const s = Math.sin(this.wk), c = Math.cos(this.wk); T[20] += s * 24; T[27] -= s * 24; T[23] += Math.max(0, c) * 34; T[30] += Math.max(0, -c) * 34; T[1] += s * 6; T[12] -= s * 7; T[16] += s * 7; k = 20; } { const b = Math.sin(G.t * .06 * d.spd + this.side); T[0] += b * 1.6; T[3] += b * 1.8; T[12] += b * 4; T[16] -= b * 4; T[23] += b * 4 + 2; T[30] += b * 4; T[20] -= b * 2; } a = T; break;
      case 'crouch': a = P.crouch; k = 22; break; case 'guard': a = this.gT < 8 && !this.in.d ? P.parry : this.in.d ? P.cblock : P.block; k = 26; break; case 'block': a = this.in.d ? P.cblock : P.block; k = 30; break;
      case 'dash': a = this.dd === this.face ? P.dash : P.bdash; k = 24; break; case 'air': a = this.vy > .02 ? P.jump : P.fall; k = 14; break;
      case 'hit': a = this.t > this.stun - 7 ? S : this.low ? P.hitM : P.hitH; k = this.t < 6 ? 34 : 12; break; case 'stag': a = P.hitH; k = 12; break;
      case 'launch': case 'held': a = this.big ? P.spinout : P.launch; k = 14; break; case 'down': a = P.down; k = 16; break; case 'up': a = this.t < 11 ? P.getup : S; k = 13; break;
      case 'win': a = this.t < 14 ? S : P[d.win]; k = 8; break; case 'pose': a = P[this.ps] || S; k = this.pk || 12; sy = this.psy || 0; break;
      case 'atk': { const m = this.mv, t = this.t; if (t < m.s * .62) { a = P[m.w]; k = 24; } else if (t < m.s + m.a + m.r * .42) { a = P[m.h]; k = 46; } else { a = m.air || this.y > 0 ? P.fall : S; k = 13; } if (m.spin) { const q = clamp((t - m.s * .4) / (m.a + m.s * .6), 0, 1); sy = 360 * m.spin * smooth(q) * -1; } if (m.warp && t > 5 && t < m.warp) this.hid = 1; break; }
    }
    this.sy = sy; this.k = k; return a;
  }
  draw(dt, froz) {
    this.hid = 0; const a = this.pose(); if (!this.frozen && !froz) { if (this.pa !== a && a !== this.tmp) { } const T = this.dp || (this.dp = new Float32Array(PN)); T.set(a); T[35] = this.sy; this.rig.apply(T, this.x, this.y, this.face, this.k, dt, this.y <= 0 && this.st !== 'air'); }
    this.rig.setVisible(!this.hid); const u = this.rig.u; u.uFlash.value.setRGB(this.flash, this.flash * .95, this.flash * .9); if (this.frozen) u.uFlash.value.setRGB(.35, .05, .1);
    if (!froz) this.rig.cloth(dt); const m = this.mv, on = this.st === 'atk' && !m.proj && this.t > m.s * .6 && this.t < m.s + m.a + 4 || this.st === 'pose' && this.tr; if (!froz) this.trail.step(on ? this.rig.at(m ? m.limb : 'hR') : null); if (this.sh) { this.sh.x = this.x; }
  }
  dispose() { this.rig.dispose(); this.trail.dispose(); }
}
class Trail { constructor(c) { this.n = 14; const g = new THREE.BufferGeometry(); this.p = new THREE.BufferAttribute(new Float32Array(this.n * 6), 3); const col = [], ix = [], q = lin(c); for (let i = 0; i < this.n; i++) { const f = Math.pow(1 - i / (this.n - 1), 1.6); col.push(q.r * f, q.g * f, q.b * f, q.r * f, q.g * f, q.b * f); if (i < this.n - 1) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } g.setAttribute('position', this.p); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); this.m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: 2, fog: false })); this.m.frustumCulled = false; scene.add(this.m); this.l = []; }
  step(v) { if (v) this.l.unshift(v.clone()); else { this.l.pop(); this.l.pop(); } if (this.l.length > this.n) this.l.pop(); this.m.visible = this.l.length > 2; if (!this.m.visible) return; const a = this.p.array; for (let i = 0; i < this.n; i++) { const q = this.l[Math.min(i, this.l.length - 1)], w = .1 * (1 - Math.min(i, this.l.length - 1) / this.l.length); a.set([q.x, q.y + w, q.z, q.x, q.y - w, q.z], i * 6); } this.p.needsUpdate = true; }
  dispose() { scene.remove(this.m); } }

const shake = v => G.shake = Math.max(G.shake, v);
function hurt(a, b, dmg) { const s = Math.max(.3, 1 - .11 * b.taken); b.taken++; const L = a.cpu ? LV[G.lv].dm : 1; dmg = Math.max(1, Math.round(dmg * s * a.d.pow * L * (a.phase > 1 ? 1.12 : 1))); b.hp = Math.max(0, b.hp - dmg); a.combo++; a.cdmg += dmg; a.meter = Math.min(100, a.meter + dmg * .75); b.meter = Math.min(100, b.meter + dmg * .55); if (a.combo > 1) combo(a); if (b.hp <= 0) ko(a, b); return dmg; }
function strike(a, b, m, last, px, py) {
  if (b.inv > 0 || b.hp <= 0 || ['down', 'up', 'held', 'win', 'pose'].includes(b.st)) return false; const dir = a.face, x = px === undefined ? lerp(a.x, b.x, .62) : px, y = py === undefined ? clamp((m.y0 + m.y1) / 2 * a.r.s + a.y, b.y + .3, b.y + 1.6) : py, big = m.big;
  if (m.grab) { if (b.y > 0 || b.st === 'hit' || b.st === 'block') return false; a.con = true; hurt(a, b, m.dmg); a.set('pose'); a.ps = 'toss_h'; a.tr = 0; G.hold = 14; b.set('launch'); b.big = 1; b.y = .3; b.vy = .16; b.x = a.x - a.face * .3; b.vx = -a.face * .1; b.jug = 3; G.after = [18, () => a.st === 'pose' && a.set('idle')]; AU.play('big'); G.stop = 8; shake(.1); return true; }
  const lowOk = !m.low || b.in.d, overOk = !m.over || !b.in.d; if (b.guard && lowOk && overOk && b.y <= 0) {
    a.con = true; if (b.st === 'guard' && b.gT <= 7) { AU.play('parry'); fx.add(3, x, y, .3, 0, 0, 0, .2, 20, 0xffffff, { grow: .12 }); fx.hit(x, y, 0xfff2c4, 1, -dir); G.stop = 12; G.slow = 26; b.meter = Math.min(100, b.meter + 14); if (px === undefined) { a.set('stag'); a.vx = -dir * .09; a.y = 0; a.vy = 0; } word(b, 'ปัดป้องสมบูรณ์'); return true; }
    AU.play('block'); fx.burst(x, y, .3, 0xfff0d0, 8, .1, -dir); fx.add(0, x, y, .3, 0, 0, 0, .5, 7, 0xfff0d0); b.set('block', Math.round(m.stun * .75)); b.vx = dir * Math.max(.07, m.kb * .7); b.hp = Math.max(1, b.hp - Math.ceil(m.dmg * .12)); a.meter = Math.min(100, a.meter + 2); G.stop = 4; return true;
  }
  if (b.guard && (m.low || m.over)) word(a, m.low ? 'เจาะล่าง' : 'เจาะบน'); if (b.st === 'atk' && b.armor > 0 && b.t < b.mv.s + b.mv.a) { b.armor--; b.hp = Math.max(1, b.hp - m.dmg * .5); b.flash = .35; AU.play('block'); G.stop = 5; return true; }
  if (b.st === 'atk' && b.t < b.mv.s + 2) word(a, 'สวนกลับ'); a.con = true; const air = b.y > 0; b.frozen = 0; hurt(a, b, m.dmg); b.flash = .4; AU.play(big ? 'big' : 'hit'); fx.hit(x, y, a.d.fx, big, dir); world.flash.color.set(a.d.fx); world.flash.position.set(x, y, 1.2); world.flash.intensity = big ? 2.2 : 1.2; G.stop = big ? 9 : 5; shake(big ? .13 : .05);
  if (m.freeze) { b.set('idle'); b.frozen = m.freeze; b.vx = 0; return true; }
  let lift = m.lift || 0; if (m.multi && !last && !air) lift = 0; if (last && m.endLift) lift = m.endLift; if (air || b.st === 'launch') lift = Math.max(.085 - b.jug * .006, lift * (1 - b.jug * .11)); if (b.hp <= 0) lift = Math.max(lift, .12);
  b.low = m.y1 < 1.5; b.face = -dir; if (lift || m.trip) { b.jug++; b.big = m.kb > .15; b.set('launch'); b.y = Math.max(b.y, .02); b.vy = m.trip && !air ? .07 : lift; b.vx = dir * (air ? Math.min(m.kb, .09) + .015 : m.kb * .62); } else { b.set('hit', m.stun); b.vx = dir * m.kb * 1.4; } return true;
}
// ---- projectiles
function shoot(a, m, j) {
  const P = m.proj, k = a.key, c = a.d.fx, g = new THREE.Group(), gm = new THREE.MeshBasicMaterial({ color: c }), sm = (q, r = .5, mt = 0) => new THREE.MeshStandardMaterial({ color: q, roughness: r, metalness: mt, flatShading: true });
  if (k === 'orb') g.add(new THREE.Mesh(sph(.15), new THREE.MeshStandardMaterial({ color: 0xdffcff, roughness: .05, metalness: .3, emissive: c, emissiveIntensity: .7 }))); if (k === 'rock') g.add(new THREE.Mesh(rock(.28, rnd(9)), sm(0x6d7166, .9)));
  if (k === 'fist') { const f = new THREE.Mesh(GEO.fist, sm(0x33373c, .4, .6)); f.scale.setScalar(2.4); f.rotation.x = -Math.PI / 2; const h = new THREE.Mesh(cyl(.1, .13, .2, 8), sm(0xe0a912, .4, .5)); h.rotation.x = Math.PI / 2; h.position.z = -.2; g.add(f, h); }
  if (k === 'disc') { const d = new THREE.Mesh(tor(.2, .035), gm); g.add(d); for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(cone(.04, .14, 4), gm); s.position.set(Math.cos(i * .785) * .27, Math.sin(i * .785) * .27, 0); s.rotation.z = i * .785 - 1.57; g.add(s); } }
  if (k === 'moth') for (const s of [-1, 1]) { const w = new THREE.Mesh(plate([[0, .02], [s * .14, .13], [s * .17, .0], [s * .08, -.12], [0, -.04]], .004, .002), gm); w.userData.s = s; g.add(w); } if (k === 'spear') { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.1), gm); s.scale.set(.7, .7, 6); g.add(s); }
  scene.add(g); G.projs.push({ g, a, m, k, x: a.x + a.face * .6, y: k === 'spear' ? 1.15 + (j - 1) * .25 : k === 'moth' ? 1.2 + j * .3 : 1.2 * a.r.s, vx: P.v * a.face, vy: P.vy || (k === 'moth' ? (j - 1) * .03 : 0), t: 0, f: a.face, n: P.hits || 1, cd: 0 }); AU.play('shot'); fx.add(4, a.x + a.face * .6, 1.2, .2, 0, 0, 0, .8, 10, c);
}
function stepProj() {
  for (let i = G.projs.length - 1; i >= 0; i--) {
    const q = G.projs[i], P = q.m.proj, b = G.f[q.a === G.f[0] ? 1 : 0]; q.t++; if (q.cd) q.cd--; if (P.home) { q.vy += clamp(b.y + 1.1 - q.y, -1, 1) * .0035; q.vy *= .95; q.y += Math.sin(q.t * .3) * .008; } if (P.g) q.vy -= P.g; q.x += q.vx; q.y += q.vy;
    q.g.position.set(q.x, q.y, .05); q.g.rotation.y = q.k === 'disc' || q.k === 'moth' ? 0 : Math.PI / 2 * q.f; if (q.k === 'disc') q.g.rotation.z -= .3; if (q.k === 'rock') q.g.rotation.x += .16; if (q.k === 'moth') q.g.children.forEach(w => w.rotation.y = Math.sin(q.t * .6) * w.userData.s); if (q.k !== 'rock') fx.add(0, q.x, q.y, 0, 0, 0, 0, q.k === 'moth' ? .3 : .42, 8, q.a.d.fx); if (q.k === 'orb' && q.t % 4 === 0) fx.bolt(q.x, q.y, q.x + rnd(-.5, .5), q.y + rnd(-.5, .5), q.a.d.fx, .025); if (q.k === 'fist') fx.add(2, q.x - q.f * .3, q.y, 0, 0, 0, 0, .12, 20, 0xd8c8b0, { grow: .008, a: .5 });
    let dead = Math.abs(q.x) > 10 || q.y < .1 || q.t > 170; for (const o of G.projs) if (o.a !== q.a && Math.abs(o.x - q.x) < .4 && Math.abs(o.y - q.y) < .5) { o.t = 999; dead = 1; fx.hit(q.x, q.y, 0xffffff, 0, 0); AU.play('block'); }
    const bh = b.st === 'crouch' ? 1.12 : b.h; if (!dead && !q.cd && Math.abs(q.x - b.x) < b.w + P.r && q.y > b.y - P.r && q.y < b.y + bh + P.r) { const of = q.a.face; q.a.face = q.f; const h = strike(q.a, b, q.m, 1, q.x, q.y); q.a.face = of; if (h) { q.n--; q.cd = 9; if (q.n <= 0) dead = 1; } }
    if (dead) { if (q.y < .1) { fx.dust(q.x, 0, 10); AU.play('land'); } scene.remove(q.g); G.projs.splice(i, 1); }
  }
}
const clearProj = () => { G.projs.forEach(p => scene.remove(p.g)); G.projs.length = 0; };
// ---- ultimates: freeze, close-up, then a scripted sequence if it lands
function startUlt(a, b) { a.meter = 0; a.turn(b); a.set('pose'); a.ps = a.d.kit[0] === 'fist' ? 'hook_w' : 'raise'; a.pk = 9; a.tr = 0; G.cine = { a, b, t: 0 }; AU.play('ult'); const e = $('ulti'); e.style.setProperty('--k', a.d.col); e.className = a.side < 0 ? 'on' : 'on r'; $('un').textContent = a.d.ult; $('hud').classList.add('ci'); $('uw').textContent = a.d.name; }
function stepCine() {
  const c = G.cine, { a, b } = c; c.t++; a.t++; fx.step(); if (c.t % 2 === 0) { const an = rnd(6.28), r = rnd(1, 2); fx.add(1, a.x + Math.cos(an) * r, 1.2 + Math.sin(an) * r, 0, -Math.cos(an) * .09, -Math.sin(an) * .09, 0, .05, 14, a.d.fx, { drag: 1 }); } if (c.t === 4) fx.add(0, a.x, 1.3, -.4, 0, 0, 0, 2.6, 46, a.d.fx);
  if (c.t >= 52) { G.cine = null; $('ulti').className = ''; $('hud').classList.remove('ci'); const d = Math.abs(b.x - a.x), vul = b.inv <= 0 && !['down', 'up'].includes(b.st); a.ps = 'palm_h'; a.pk = 30; AU.play('boom'); shake(.2); fx.hit(a.x + a.face, 1.2, a.d.fx, 1, a.face); fx.burst(a.x, 1.1, 0, a.d.fx, 40, .28, a.face);
    if (vul && d < 3.6 && b.guard && b.y <= 0) { b.hp = Math.max(1, b.hp - 14); b.set('block', 26); b.vx = a.face * .2; G.after = [34, () => a.set('idle')]; AU.play('block'); } else if (vul && d < 3.6) { b.set('held'); b.big = 0; b.frozen = 0; G.seq = { a, b, t: 0, x: clamp(a.x + a.face * 1.9, -WALL + .5, WALL - .5) }; a.x = G.seq.x - a.face * 1.9; clearProj(); } else G.after = [40, () => a.set('idle')]; }
}
const UPOSE = { mek: ['raise', 'spin_h', 'raise', 'palm_h', 'raise'], khem: ['cross_h', 'hook_h', 'round_h', 'jab_h', 'drill_h'], phu: ['slam_h', 'smash_w', 'smash_h', 'smash_w', 'slam_h'], tawan: ['jab_h', 'knee_h', 'cross_h', 'round_h', 'raise'], ratri: ['hook_h', 'round_h', 'jab_h', 'spin_h', 'cross_h'], kala: ['raise', 'spread', 'raise', 'spread', 'smash_h'] };
function stepSeq() {
  const q = G.seq, { a, b } = q, t = ++q.t, id = a.d.id, c = a.d.fx, end = 118, hits = 9; b.face = -a.face; b.t++; const fl = id === 'phu' ? .5 : .85; b.y = lerp(b.y, fl + Math.sin(t * .3) * .08, .16); b.x = lerp(b.x, q.x, .25); a.st = 'pose'; a.pk = 30; a.tr = 1; a.ps = UPOSE[id][Math.min(4, t / end * 5 | 0)]; const n = t % 11 === 5 && t < end - 14;
  if (id === 'khem' || id === 'tawan') a.x = lerp(a.x, q.x - a.face * .95, .3); if (id === 'ratri' && t % 11 === 1 && t < end - 14) { a.face *= -1; a.x = clamp(q.x - a.face * 1.05, -WALL, WALL); fx.burst(a.x, 1.1, 0, c, 14, .12); AU.play('whoosh'); } if (t === 2 && id === 'kala') fx.hole(q.x, 3, .5, end);
  if (n) { const s = hurtSoft(a, b, 5); b.flash = .35; shake(.09); AU.play(t % 2 ? 'big' : 'hit'); fx.hit(q.x + rnd(-.2, .2), b.y + rnd(.5, 1.3), c, 0, 0);
    if (id === 'mek') { fx.bolt(q.x + rnd(-1.5, 1.5), 6, q.x, b.y + .8, c, .09); fx.bolt(q.x + rnd(-2, 2), 5, q.x + rnd(-2, 2), 0, c, .05); world.flash.color.set(c); world.flash.position.set(q.x, 2, 2); world.flash.intensity = 2.5; } if (id === 'phu') { for (let k = -2; k < 3; k++) fx.spike(q.x + k * .4, rnd(.8, 1.7), c, 0); fx.dust(q.x, 0, 9); } if (id === 'kala') { fx.bolt(q.x, 3, b.x, b.y + .8, c, .07); } if (id === 'ratri') fx.add(1, q.x, b.y + .9, .4, rnd(-.12, .12), rnd(-.12, .12), 0, .12, 12, 0xffffff, { drag: 1 }); if (id === 'tawan') fx.add(2, q.x, b.y + .8, 0, 0, .02, 0, .3, 24, 0xff6a1c, { grow: .02, a: .6 }); }
  if (id === 'kala') { const an = rnd(6.3); fx.add(1, q.x + Math.cos(an) * 3, 3 + Math.sin(an) * 2, 0, -Math.cos(an) * .15, -Math.sin(an) * .1, 0, .05, 18, c, { drag: 1 }); } if (t === end - 12) { if (id === 'tawan' || id === 'khem' || id === 'mek') fx.beam(q.x, c, id === 'mek' ? .6 : 1, 46); AU.play('ult'); }
  if (t >= end) { G.seq = null; a.tr = 0; b.taken = 0; b.set('launch'); hurt(a, b, 34); b.big = 1; b.vy = .16; b.vx = a.face * .14; b.jug = 6; AU.play('boom'); shake(.45); G.stop = 10; G.slow = 30; for (let k = 0; k < 3; k++) fx.add(3, q.x, 1, 0, 0, 0, 0, .4 + k * .4, 28, c, { grow: .2 }); fx.hit(q.x, 1.2, c, 1, 0); fx.burst(q.x, 1, 0, c, 60, .34); fx.dust(q.x, 0, 26); world.flash.color.set(c); world.flash.position.set(q.x, 1.5, 2); world.flash.intensity = 5; $('fl').className = ''; void $('fl').offsetWidth; $('fl').className = 'on'; G.after = [30, () => a.st === 'pose' && a.set('idle')]; }
}
function hurtSoft(a, b, d) { b.taken = Math.min(b.taken, 3); const h = b.hp; hurt._no = 1; const L = a.cpu ? LV[G.lv].dm : 1; b.hp = Math.max(1, h - Math.round(d * a.d.pow * L)); a.combo++; a.cdmg += h - b.hp; combo(a); }
// ---- computer opponent: plays through the same inputs as the player
function think(f, foe) {
  const L = LV[G.lv], i = f.in, d = Math.abs(foe.x - f.x), a = f.ai || (f.ai = { t: 0, g: 0 }), fw = foe.x > f.x ? 'r' : 'l', bk = fw === 'r' ? 'l' : 'r', go = o => { i.l = i.r = i.u = i.d = i.g = false; for (const k of o) if (k.length === 1 && k === k.toLowerCase()) i[k === 'f' ? fw : k === 'b' ? bk : k] = true; else i.press = k; };
  if (f.st === 'atk' && f.con && f.t > f.mv.s && f.doneAt !== f.mv) { f.doneAt = f.mv; if (Math.random() < L.cb) { const m = f.mv; if (f.meter >= 100 && Math.random() < .5) i.press = 'U'; else if (m.next) { const o = Object.keys(m.next), bt = Math.random() < .25 ? 'S' : o[rnd(o.length) | 0]; go(bt === 'S' && Math.random() < .6 ? ['f', bt] : [bt]); } else if (BASE[f.key]) go(['f', 'S']); } return; } if (f.st !== 'atk') f.doneAt = null;
  const danger = foe.st === 'atk' && foe.t < foe.mv.s + foe.mv.a && d < foe.mv.reach + 1.1 || G.projs.some(p => p.a === foe && Math.abs(p.x - f.x) < 1.5); if (danger && a.sw !== foe.mv) { a.sw = foe.mv; a.g = Math.random() < L.bl ? 1 : 0; a.pr = Math.random() < L.pr; a.ok = Math.random() < L.bl; }
  if (danger && a.g && f.free) { const m = foe.mv, near = foe.st === 'atk' ? foe.t >= m.s - 4 : 1; if (a.pr && !near) return go([]); return go(['g'].concat(m && (m.low ? a.ok : m.over ? !a.ok : 0) ? ['d'] : [])); } if (!danger) { a.sw = null; if (i.g && a.g !== 2) i.g = false; }
  if (--a.t > 0) return; a.t = L.th * rnd(.6, 1.5) | 0; if (!f.free) return; const r = Math.random(), ag = r < L.ag;
  if (f.meter >= 100 && d < 3 && Math.random() < .35 && foe.st !== 'down') return go(['U']); if (foe.st === 'down' || foe.st === 'up') return go(d > 1.6 ? ['f'] : r < .4 ? ['b'] : []);
  if (d > 3.6) { if (r < .34) return go(['S']); if (r < .6) { go([]); i.dash = fw === 'r' ? 1 : -1; return; } return go(['f']); } if (d > 1.55) { if (r < .14) return go(['S']); if (r < .3 * L.ag + .08) return go(['f', 'S']); if (r < .4) return go(['f', 'u']); if (r < .5) return go(['f', 'K']); if (r < .58) { go([]); i.dash = fw === 'r' ? 1 : -1; return; } return go(r < .86 ? ['f'] : ['b']); }
  if (f.y > 0) return go([r < .5 ? 'P' : 'K']); if (!ag) return go(r > .93 ? ['b', 'u'] : ['b', 'g'][Math.random() * 2 | 0] === 'g' ? ['g'] : ['b']); if (foe.guard) { const q = Math.random(); return go(q < .35 ? ['T'] : q < .65 ? ['d', 'K'] : ['f', 'P']); } if (foe.y > .3) return go(['d', 'P']); const q = Math.random(); go(q < .4 ? ['P'] : q < .62 ? ['K'] : q < .74 ? ['d', 'K'] : q < .82 ? ['d', 'P'] : q < .9 ? ['d', 'S'] : ['f', 'P']);
}
// ---- match flow
function combo(a) { const e = $(a.side < 0 ? 'cb1' : 'cb2'); e.innerHTML = '<b>' + a.combo + '</b> คอมโบ<i>' + a.cdmg + ' ดาเมจ</i>'; e.className = 'cb on'; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; a.cbT = 70; }
function word(a, s) { const e = $(a.side < 0 ? 'w1' : 'w2'); e.textContent = s; e.className = 'wd'; void e.offsetWidth; e.className = 'wd on'; }
function big(s, sub = '', ms = 1200) { const e = $('big'); e.innerHTML = ''; const b = document.createElement('b'), i = document.createElement('i'); b.textContent = s; i.textContent = sub; e.append(b, i); e.className = ''; void e.offsetWidth; e.className = 'on'; clearTimeout(big.t); big.t = setTimeout(() => e.className = '', ms); }
function ko(a, b) { if (G.phase !== 'fight') return; G.phase = 'ko'; G.pt = 0; G.win = a; G.slow = 90; AU.play('boom'); AU.say('ko'); big('น็อก', '', 1700); shake(.35); }
const show = id => { document.querySelectorAll('.sc').forEach(e => e.classList.toggle('on', e.id === id)); $('hud').classList.toggle('on', id === 'none'); };
function clearF() { G.f.forEach(f => f.dispose()); G.f = []; clearProj(); fx.clear(); G.cine = G.seq = G.after = null; $('hud').classList.remove('ci'); $('ulti').className = ''; }
function match(p, e, stage) {
  clearF(); G.lv = save.lv; G.mode = 'fight'; if (world.st !== STAGES[stage]) world.load(stage); const A = new Fighter(CHARS[p], -1), B = new Fighter(CHARS[e], 1); B.cpu = 1; G.f = [A, B]; G.no = 1; $('n1').textContent = A.d.name; $('n2').textContent = B.d.name; $('hud').style.setProperty('--a', A.d.col); $('hud').style.setProperty('--b', B.d.col); [1, 2].forEach(k => $('p' + k).innerHTML = '<s></s><s></s>'); show('none'); AU.mode = 'fight'; round();
}
function round() { G.f.forEach(f => f.reset()); clearProj(); G.seq = G.cine = G.after = null; G.phase = 'intro'; G.pt = 0; G.tl = 60; G.slow = 0; $('cb1').className = $('cb2').className = 'cb'; big(G.no === 3 ? 'ยกตัดสิน' : 'ยก ' + G.no, G.no === 1 ? world.st.name : '', 1100); AU.say('r' + G.no); }
function flow() {
  G.pt++; const [A, B] = G.f; if (G.phase === 'intro') { if (G.pt === 84) { big('สู้!', '', 700); AU.say('fight'); AU.play('go'); G.phase = 'fight'; if (G.arc && G.arc.i === 0 && G.no === 1) tip('แตะ "กัน" ให้ตรงจังหวะโดนตี = ปัดป้องสมบูรณ์'); } }
  else if (G.phase === 'fight') { if (G.pt % 60 === 0) G.tl--; if (G.tl <= 0) { G.phase = 'ko'; G.pt = 0; const a = A.hp / A.max, b = B.hp / B.max; G.win = a === b ? null : a > b ? A : B; big('หมดเวลา', '', 1500); } for (const f of G.f) if (f.d.boss && f.phase === 1 && f.hp < f.max * .5 && f.free) { f.phase = 2; f.meter = Math.min(100, f.meter + 50); f.rig.u.uGlow.value = 2; f.inv = 50; f.set('pose'); f.ps = 'spread'; f.tr = 0; G.after = [44, () => f.st === 'pose' && f.set('idle')]; AU.play('boom'); shake(.4); big('ร่างที่สอง', f.d.quote, 1700); for (let k = 0; k < 3; k++) fx.add(3, f.x, 1.2, 0, 0, 0, 0, .3 + k * .4, 36, f.d.fx, { grow: .18 }); fx.burst(f.x, 1.2, 0, f.d.fx, 70, .3); const o = f === A ? B : A; if (Math.abs(o.x - f.x) < 2.6 && o.y <= 0) { o.set('launch'); o.vy = .12; o.y = .02; o.vx = -f.face * -.16; } } }
  else if (G.phase === 'ko') { const w = G.win; if (G.pt === 70 && w) { w.set('win'); w.y = 0; w.wins++; $(w === A ? 'p1' : 'p2').children[w.wins - 1].className = 'on'; } if (G.pt === 92 && w) { const pf = w.hp === w.max; if (w.wins >= 2) { big(w === A ? 'ชนะ!' : 'พ่ายแพ้', pf ? 'ไร้รอยขีดข่วน' : '', 1900); AU.say(pf && w === A ? 'perfect' : w === A ? 'win' : 'lose'); } else big(w.d.name + ' ได้ยกนี้', pf ? 'ไร้รอยขีดข่วน' : '', 1300); } if (G.pt === 200) { if (w && w.wins >= 2) result(w === A); else { if (w) G.no++; round(); } } }
}
const LADDER = ['หลังฟ้าแตก จักรวาลอื่นเริ่มร่วงลงมา ผู้รอดต่างแย่งกันเป็นคนสุดท้าย', 'รอยแยกกว้างขึ้นทุกคืน มีเสียงเรียกดังมาจากอีกฝั่ง', 'ทะเลหยุดนิ่งทั้งผืน เวลาเริ่มเดินผิดทาง', 'เหลือผู้กล้าอีกคนเดียวที่ขวางทางไปหาต้นเหตุ', 'กาลสูญรออยู่ที่สุดขอบเวลา ถ้าแพ้ จะไม่มีพรุ่งนี้ให้ใครอีก'];
function arcade(p) { const o = [0, 1, 2, 3, 4].filter(k => k !== p).sort(() => Math.random() - .5); G.arc = { p, i: 0, list: (p === 5 ? o.slice(0, 4) : o.slice(0, 4)).concat(5) }; vs(); }
function vs() { const a = G.arc, e = a.list[a.i]; $('va').textContent = CHARS[a.p].name; $('vb').textContent = CHARS[e].name; $('va').style.background = CHARS[a.p].col; $('vb').style.background = CHARS[e].col; $('vt').textContent = LADDER[a.i]; $('vq').textContent = '“' + CHARS[e].quote + '”'; $('vn').textContent = 'ศึกที่ ' + (a.i + 1) + ' จาก 5'; show('vs'); duo(a.p, e, a.i === 4 ? 2 : a.i % 2); G.mode = 'vs'; }
function next() { const a = G.arc; match(a.p, a.list[a.i], a.i === 4 ? 2 : a.i % 2); }
function result(w) { const a = G.arc; G.mode = 'end'; AU.mode = 'menu'; $('hud').classList.remove('on'); if (!a) { $('rt').textContent = w ? 'ชนะ' : 'แพ้'; $('rq').textContent = w ? CHARS[G.q[0]].quote : 'ลองใหม่ได้เสมอ'; $('rb').textContent = 'สู้อีกครั้ง'; $('rb').onclick = () => match(...G.q); } else if (!w) { $('rt').textContent = 'ฟ้ายังไม่ดับ'; $('rq').textContent = 'ลุกขึ้นมาสู้ต่อจากศึกเดิมได้เลย'; $('rb').textContent = 'สู้ต่อ'; $('rb').onclick = next; } else if (a.i < 4) { a.i++; save.best = Math.max(save.best, a.i); keep(); return vs(); } else { save.best = 5; keep(); $('rt').textContent = 'รุ่งเช้ากลับมาแล้ว'; $('rq').textContent = CHARS[a.p].name + ' ปิดรอยแยกบนฟ้าได้สำเร็จ ในระดับ' + LV[save.lv].n; $('rb').textContent = 'เล่นใหม่'; $('rb').onclick = () => select('arc'); } document.querySelectorAll('.sc').forEach(e => e.classList.toggle('on', e.id === 'end')); }
function tip(s) { $('tip').textContent = s; $('tip').className = 'on'; setTimeout(() => $('tip').className = '', 5200); }
// menu scenes
function duo(p, e, st) { clearF(); if (world.st !== STAGES[st]) world.load(st); const A = new Fighter(CHARS[p], -1), B = new Fighter(CHARS[e], 1); A.x = -1; B.x = 1; G.f = [A, B]; }
function title() { G.mode = 'title'; G.arc = null; AU.mode = 'menu'; show('title'); clearF(); if (world.st !== STAGES[0]) world.load(0); G.f = CHARS.map((c, i) => { const f = new Fighter(c, 1); f.x = [-.35, .75, 2.75, 1.6, 2.2, .9][i]; f.z = [.6, .9, -.7, -.5, .5, -2.6][i]; f.face = 1; return f; }); }
function select(kind) { G.kind = kind; G.arc = null; show('sel'); G.mode = 'sel'; AU.mode = 'menu'; $('grid').innerHTML = CHARS.map((c, i) => `<button data-i="${i}" style="--k:${c.col}"><b>${c.name}</b></button>`).join(''); [...$('grid').children].forEach(b => b.onclick = () => { AU.play('ui'); choose(+b.dataset.i); }); choose(G.sel === undefined ? 0 : G.sel); }
function choose(i) { G.sel = i; const c = CHARS[i]; [...$('grid').children].forEach((b, k) => b.classList.toggle('on', k === i)); clearF(); const f = new Fighter(c, -1); f.x = 0; f.face = 1; f.set('win'); G.f = [f]; $('sn').textContent = c.name; $('st').textContent = c.title; $('sq').textContent = c.quote; $('ss').innerHTML = ['พลัง', 'เร็ว', 'รุนแรง'].map((n, k) => `<p><span>${n}</span><em><u style="width:${c.stats[k] * 10}%;background:${c.col}"></u></em></p>`).join(''); $('sm').innerHTML = `<li>พิเศษ<b>${c.sp[0]}</b></li><li>เดิน + พิเศษ<b>${c.sp[1]}</b></li><li>ก้ม + พิเศษ<b>${c.sp[2]}</b></li><li>ไม้ตาย<b>${c.ult}</b></li>`; }
// ---- input
const keys = {}, pad = { l: 0, r: 0, u: 0, d: 0, g: 0 }; let tapD = 0, tapT = -99;
const press = b => { const f = G.f[0]; if (G.mode === 'fight' && f && !G.pause) f.in.press = b; }, tap = d => { const f = G.f[0]; if (tapD === d && G.t - tapT < 16 && f) f.in.dash = d; tapD = d; tapT = G.t; };
const KM = { KeyJ: 'P', KeyK: 'K', KeyL: 'S', KeyO: 'U', KeyU: 'T' }; addEventListener('keydown', e => { if (e.repeat) return; keys[e.code] = 1; if (KM[e.code]) press(KM[e.code]); if (e.code === 'KeyA' || e.code === 'ArrowLeft') tap(-1); if (e.code === 'KeyD' || e.code === 'ArrowRight') tap(1); if (e.code === 'Escape' && G.mode === 'fight') pause(!G.pause); if (/Arrow|Space/.test(e.code)) e.preventDefault(); }); addEventListener('keyup', e => keys[e.code] = 0);
function read() { const f = G.f[0], i = f.in; if (G.bot) return think(f, G.f[1]); i.l = !!(keys.KeyA || keys.ArrowLeft || pad.l); i.r = !!(keys.KeyD || keys.ArrowRight || pad.r); i.u = !!(keys.KeyW || keys.ArrowUp || pad.u); i.d = !!(keys.KeyS || keys.ArrowDown || pad.d); i.g = !!(keys.KeyI || keys.Space || pad.g); }
{ const j = $('joy'), k = $('knob'); let id = null, last = 0; const mvj = e => { const r = j.getBoundingClientRect(), R = r.width * .36; let x = (e.clientX - r.left - r.width / 2) / R, y = (e.clientY - r.top - r.height / 2) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } k.style.transform = `translate(${x * R}px,${y * R}px)`; pad.l = x < -.34; pad.r = x > .34; pad.u = y < -.55; pad.d = y > .5; const d = pad.r ? 1 : pad.l ? -1 : 0; if (d && d !== last) tap(d); last = d; }; j.addEventListener('pointerdown', e => { id = e.pointerId; j.setPointerCapture(id); mvj(e); e.preventDefault(); }); j.addEventListener('pointermove', e => { if (e.pointerId === id) mvj(e); }); const up = e => { if (e.pointerId !== id) return; id = null; last = 0; k.style.transform = ''; pad.l = pad.r = pad.u = pad.d = 0; }; j.addEventListener('pointerup', up); j.addEventListener('pointercancel', up);
  document.querySelectorAll('#btns button').forEach(b => { const n = b.dataset.b; b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('dn'); if (n === 'G') pad.g = 1; else press(n); }); const u = () => { b.classList.remove('dn'); if (n === 'G') pad.g = 0; }; ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => b.addEventListener(k, u)); }); }
['touchmove', 'gesturestart', 'dblclick', 'contextmenu'].forEach(n => document.addEventListener(n, e => { if (!e.target.closest || !e.target.closest('.sc')) e.preventDefault(); }, { passive: false }));
function pause(v) { G.pause = v; $('hud').classList.toggle('on', !v); $('pz').classList.toggle('on', v); if (v) { const c = G.f[0].d; $('pl').innerHTML = [['หมัด หมัด หมัด', 'คอมโบเสยลอย'], ['เตะ เตะ', 'เตะก้านคอ'], ['เดินหน้า + หมัด', 'ทุบ เจาะคนก้มกัน'], ['ก้ม + เตะ', 'กวาดขา เจาะคนยืนกัน'], ['ก้ม + หมัด', 'เสยสกัดคนกระโดด'], ['กัน + หมัด', 'จับทุ่ม กันไม่ได้'], ['ดันสองที', 'พุ่งหน้า / ถอยหลบ'], ['พิเศษ', c.sp[0]], ['เดิน + พิเศษ', c.sp[1]], ['ก้ม + พิเศษ', c.sp[2]], ['ไม้ตาย (เกจเต็ม)', c.ult]].map(r => `<li>${r[0]}<b>${r[1]}</b></li>`).join(''); } }
// ---- simulation tick
function tick() {
  G.t++; if (G.mode !== 'fight') { G.f.forEach(f => f.t++); fx.step(); ember(); return; } if (G.cine) return stepCine(); if (G.stop > 0) { G.stop--; return; } if (G.slow > 0) { G.slow--; if (G.slow % 3) return; }
  const [A, B] = G.f; read(); if (G.phase === 'fight') think(B, A); if (G.phase !== 'fight') for (const f of G.f) f.in = { l: false, r: false, u: false, d: false, g: false }; if (G.after && --G.after[0] <= 0) { const q = G.after; G.after = null; q[1](); }
  if (G.seq) stepSeq(); else { A.step(B); B.step(A); if (!G.cine) { stepProj(); const d = B.x - A.x, mn = A.w + B.w; if (Math.abs(d) < mn && Math.abs(A.y - B.y) < 1.2 && A.st !== 'down' && B.st !== 'down') { const p = (mn - Math.abs(d)) / 2 * (d < 0 ? -1 : 1); A.x = clamp(A.x - p, -WALL, WALL); B.x = clamp(B.x + p, -WALL, WALL); if (Math.abs(A.x - B.x) < mn * .9) (Math.abs(A.x) >= WALL ? B : A).x -= Math.sign(Math.abs(A.x) >= WALL ? B.x : A.x) * .05; } } flow(); }
  for (const f of G.f) if (f.cbT > 0 && --f.cbT === 0) $(f.side < 0 ? 'cb1' : 'cb2').className = 'cb'; fx.step(); ember();
}
function ember() { if (G.t % 3 === 0) { const k = world.st.kind, c = cp.x || 0; fx.add(0, c + rnd(-5, 5), k === 'ice' ? rnd(2, 4) : rnd(0, 1), rnd(-3, 1.5), rnd(-.012, .004), k === 'ice' ? -.012 : rnd(.006, .018), 0, rnd(.02, .05), 170, k === 'ice' ? 0xffffff : world.st.ck, { drag: 1 }); } }
// ---- camera
const cp = new V3(0, 1.5, 7), ct = new V3(0, 1.1, 0), tp = new V3(), tt = new V3(); let W = 1, H = 1, ptr = false, pr = Math.min(devicePixelRatio || 1, 2), slowN = 0;
function camera(dt) {
  const as = W / H, port = as < .85; let k = 7, fov = port ? 44 : 32; const hf = Math.tan(fov * D2R / 2) * (port ? as : Math.min(as, 2)); const [A, B] = G.f;
  if (G.mode === 'title') { const a = Math.sin(G.rt * .16) * .12; const D = port ? 11.5 : 6.4; tp.set(Math.sin(a) * D + (port ? .3 : -.5), 1.15, Math.cos(a) * D); tt.set(port ? .3 : -.55, port ? .55 : 1.3, 0); }
  else if (G.mode === 'sel') { const D = port ? 6.6 : 4.4; tp.set(.4, 1.25, D); tt.set(port ? 0 : -.75, port ? .25 : 1.02, 0); } else if (G.mode === 'vs') { const D = port ? 8.4 : 5; tp.set(Math.sin(G.rt * .4) * .5, 1, D); tt.set(0, port ? .5 : 1.05, 0); }
  else if (G.cine) { const a = G.cine.a, q = G.cine.t / 52, s = a.r.s; tp.set(a.x + a.face * (1.7 - q * .5), 1.35 * s, (port ? 3.6 : 1.9) + q * .3); tt.set(a.x - a.face * .1, 1.5 * s, 0); k = 13; } else if (G.seq) { const q = G.seq, an = Math.sin(q.t * .028) * .65 * q.a.face; const D = port ? 8.4 : 4.7; tp.set(q.x - q.a.face * .6 + Math.sin(an) * D, .9 + q.t * .008, Math.cos(an) * D); tt.set(q.x - q.a.face * .5, 1.45, 0); k = 6; }
  else if (A && B) { const mid = (A.x + B.x) / 2, sep = Math.abs(A.x - B.x), hy = Math.max(A.y, B.y); let D = clamp((sep + (port ? 1.5 : 2.5)) / 2 / hf, port ? 6.5 : 4.7, 15), w = G.win; if (G.phase === 'intro') D *= 1 + .5 * (1 - smooth(clamp(G.pt / 80, 0, 1))); const lim = Math.max(0, WALL + 1.4 - D * hf); tp.set(clamp(mid, -lim, lim), 1.15 + D * .045 + hy * .3, D); tt.set(tp.x, 1.02 + hy * .42 + (D - 5) * .035, 0); if (G.phase === 'ko' && w && G.pt > 66) { tp.set(w.x + w.face * 1, 1.1, port ? 5.5 : 3.2); tt.set(w.x, 1.05 * w.r.s, 0); k = 3; } }
  const f = 1 - Math.exp(-k * dt); cp.lerp(tp, f); ct.lerp(tt, f); G.shake *= Math.exp(-7 * dt); const s = G.shake; cam.position.set(cp.x + rnd(-s, s) * .5, cp.y + rnd(-s, s) * .5, cp.z); cam.lookAt(ct); if (Math.abs(cam.fov - fov) > .1) { cam.fov = fov; cam.updateProjectionMatrix(); }
  if (port !== ptr || camera.m !== G.mode + W + H) { ptr = port; camera.m = G.mode + W + H; if (port && G.mode === 'fight') cam.setViewOffset(W, H, 0, H * .14, W, H); else if (!port && G.mode === 'fight') cam.setViewOffset(W, H, 0, H * .035, W, H); else cam.clearViewOffset(); }
}
function resize() { W = innerWidth || 1; H = innerHeight || 1; ren.setPixelRatio(pr); ren.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); document.body.classList.toggle('port', W / H < .85); } addEventListener('resize', resize);
function hud() { const c = (e, v) => { if (e._v !== v) { e._v = v; e.style.transform = `scaleX(${v})`; } }; G.f.forEach((f, i) => { const k = i + 1; if (k > 2) return; c($('h' + k), +(f.hp / f.max).toFixed(3)); c($('l' + k), +(Math.max(f.lag, f.hp) / f.max).toFixed(3)); c($('m' + k), +(f.meter / 100).toFixed(2)); $('m' + k).parentNode.classList.toggle('full', f.meter >= 100); }); const t = String(Math.max(0, G.tl)); if ($('tm').textContent !== t) $('tm').textContent = t; if (G.f[0]) $('bu').classList.toggle('rdy', G.f[0].meter >= 100); }
let last = 0, acc = 0; function frame(now) {
  requestAnimationFrame(frame); const raw = (now - last) / 1000; last = now; const dt = Math.min(.05, raw); if (G.pause) return; G.rt += dt; acc += dt; let n = 0; while (acc >= STEP && n++ < 4) { tick(); acc -= STEP; } render(dt);
  if (raw < .2 && raw > .024) slowN++; else slowN = Math.max(0, slowN - .5); if (slowN > 60 && pr > .9) { pr = Math.max(.9, pr * .82); slowN = 0; resize(); if (pr < 1.2 && world.sun.shadow.mapSize.x > 1024) { world.sun.shadow.mapSize.set(1024, 1024); if (world.sun.shadow.map) { world.sun.shadow.map.dispose(); world.sun.shadow.map = null; } } }
}
function render(dt) {
  const fr = G.mode === 'fight' && G.stop > 0, sl = G.slow > 0 && G.mode === 'fight' ? .34 : 1; G.f.forEach(f => { if (f.z !== undefined) { f.k = 9; f.rig.apply(f.pose(), f.x, 0, f.face, 9, dt, true, f.z); f.rig.g.rotation.y = f.d.boss ? 0 : f.x < .5 ? .2 : -.4; f.rig.cloth(dt); } else if (G.cine && f !== G.cine.a) f.draw(dt, true); else f.draw(dt * sl, fr); if (G.mode === 'sel') { f.rig.g.rotation.y = .55 + Math.sin(G.rt * .5) * .35; } });
  camera(dt); world.sun.position.set(ct.x - 3, 7, 5); world.sun.target.position.set(ct.x, 0, 0); world.update(dt); world.dome.position.set(cam.position.x * .9, 0, 0); world.dome.material.uniforms.k.value = G.cine || G.seq ? .35 : 1; fx.draw(); ren.render(scene, cam); if (G.mode === 'fight') hud();
}
// ---- buttons
const on = (i, f) => $(i).onclick = () => { AU.init(); AU.play('go'); f(); }; on('b1', () => select('arc')); on('b2', () => select('quick')); on('bk', title); on('go', () => { const p = G.sel; if (G.kind === 'arc') arcade(p); else { let e; do e = rnd(6) | 0; while (e === p); G.q = [p, e, e === 5 ? 2 : rnd(3) | 0]; match(...G.q); } }); on('vg', next); on('rm', title); on('pb', () => pause(true)); on('pc', () => pause(false)); on('px', () => { pause(false); title(); }); on('ps', () => { AU.mute(AU.on); $('ps').textContent = AU.on ? 'ปิดเสียง' : 'เปิดเสียง'; });
$('lv').innerHTML = LV.map((l, i) => `<button data-i="${i}">${l.n}</button>`).join(''); const lvS = () => [...$('lv').children].forEach((b, i) => b.classList.toggle('on', i === save.lv)); [...$('lv').children].forEach((b, i) => b.onclick = () => { save.lv = i; keep(); lvS(); AU.init(); AU.play('ui'); }); lvS();
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (G.mode === 'fight') pause(true); if (AU.ctx) AU.ctx.suspend(); } else if (AU.ctx) AU.ctx.resume(); });
resize(); title(); $('load').remove(); if (!window.NOLOOP) requestAnimationFrame(t => { last = t; frame(t); });
