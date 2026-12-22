'use strict';
// all sound is synthesised here; announcer lines are optional files in voice/
const AU = {
  on: true, ctx: null, v: {},
  init() {
    if (this.ctx) { this.ctx.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const c = this.ctx = new C(); this.out = c.createDynamicsCompressor(); this.out.connect(c.destination); this.sfx = c.createGain(); this.sfx.gain.value = .8; this.sfx.connect(this.out); this.mus = c.createGain(); this.mus.gain.value = .34; this.mus.connect(this.out); { const L = c.sampleRate * 1.8 | 0, ib = c.createBuffer(2, L, c.sampleRate); for (let h = 0; h < 2; h++) { const d = ib.getChannelData(h); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 3.2); } const v = c.createConvolver(), g = c.createGain(); v.buffer = ib; g.gain.value = .2; this.sfx.connect(v); v.connect(g); g.connect(this.out); }
    const b = this.nb = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.next = c.currentTime + .1; this.st = 0; setInterval(() => this.tick(), 60);
    for (const n of ['r1', 'r2', 'r3', 'fight', 'ko', 'win', 'lose', 'perfect']) fetch('voice/' + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(a => c.decodeAudioData(a, x => this.v[n] = x)).catch(() => { });
  },
  mute(m) { this.on = !m; if (this.out && this.ctx) { this.sfx.gain.value = m ? 0 : .8; this.mus.gain.value = m ? 0 : .34; } },
  noise(t, d, f, q, g, type = 'bandpass', f2, dst) { const c = this.ctx, s = c.createBufferSource(), k = c.createBiquadFilter(), a = c.createGain(); s.buffer = this.nb; s.loop = true; k.type = type; k.Q.value = q; k.frequency.setValueAtTime(f, t); if (f2) k.frequency.exponentialRampToValueAtTime(f2, t + d); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(k); k.connect(a); a.connect(dst || this.sfx); s.start(t, Math.random()); s.stop(t + d); },
  tone(t, d, f, f2, g, type = 'sine', dst) { const c = this.ctx, o = c.createOscillator(), a = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(a); a.connect(dst || this.sfx); o.start(t); o.stop(t + d); },
  play(n) {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime;
    if (n === 'hit') { const k = .85 + Math.random() * .3; this.noise(t, .09, 1900 * k, .8, .8); this.tone(t, .14, 210 * k, 52, .9); this.noise(t, .025, 5200 * k, .6, .6); }
    else if (n === 'big') { this.noise(t, .2, 900, .5, 1.1, 'lowpass', 120); this.tone(t, .35, 150, 34, 1.1); this.noise(t, .05, 4200, .7, .6); this.tone(t + .015, .5, 70, 28, 1); this.noise(t + .05, .3, 600, .6, .35, 'bandpass', 140); }
    else if (n === 'thunder') { this.noise(t, 1.6, 260, .5, .22, 'lowpass', 45); this.noise(t, .12, 1800, .6, .06); }
    else if (n === 'block') { this.tone(t, .13, 620, 380, .25, 'square'); this.noise(t, .07, 3000, 2, .4); }
    else if (n === 'parry') { this.tone(t, .6, 1760, 1740, .35); this.tone(t, .5, 2637, 2630, .22); this.noise(t, .1, 6000, 1, .4); }
    else if (n === 'whoosh') this.noise(t, .15, 500, 1.4, .28, 'bandpass', 1700);
    else if (n === 'shot') { this.noise(t, .3, 2600, 1, .4, 'bandpass', 400); this.tone(t, .3, 740, 160, .28, 'sawtooth'); }
    else if (n === 'boom') { this.noise(t, .8, 1300, .4, 1.2, 'lowpass', 60); this.tone(t, .8, 110, 26, 1.2); }
    else if (n === 'ult') { this.tone(t, .9, 90, 720, .3, 'sawtooth'); this.noise(t, .9, 200, 1, .5, 'bandpass', 5000); this.tone(t + .1, 1, 880, 880, .16); }
    else if (n === 'stop') { this.tone(t, 1, 900, 60, .4, 'triangle'); this.noise(t, .7, 5000, 1, .3, 'bandpass', 200); }
    else if (n === 'blade') { const k = .9 + Math.random() * .25; this.noise(t, .2, 7200 * k, 1.6, .55, 'bandpass', 2200); this.tone(t, .4, 2960 * k, 2700 * k, .12); this.tone(t, .3, 4440 * k, 4300 * k, .07); this.noise(t, .05, 9500, .7, .4, 'highpass'); }
    else if (n === 'land') { this.noise(t, .16, 300, .7, .6, 'lowpass'); this.tone(t, .14, 90, 40, .6); }
    else if (n === 'ui') this.tone(t, .07, 520, 780, .16, 'triangle');
    else if (n === 'go') { this.tone(t, .1, 392, 392, .2, 'triangle'); this.tone(t + .07, .16, 587, 587, .22, 'triangle'); }
  },
  say(n) { const b = this.v[n]; if (!b || !this.on || !this.ctx) return; const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); g.gain.value = 1.5; s.buffer = b; s.connect(g); g.connect(this.sfx); s.start(); },
  mode: 'menu',
  tick() { // drums, bass and a low choir pad
    const c = this.ctx; if (!c || c.state !== 'running') return; const f = this.mode === 'fight', sp = 60 / (f ? 148 : 92) / 4; if (this.next < c.currentTime) this.next = c.currentTime + .05;
    while (this.next < c.currentTime + .2) {
      const i = this.st % 16, bar = this.st >> 4, t = this.next, root = [55, 55, 43.65, 49, 55, 65.4, 43.65, 41.2][bar % 8], m = this.mus;
      if (i === 0) for (const k of [2, 2.4, 3, 4]) { const o = c.createOscillator(), g = c.createGain(), l = c.createBiquadFilter(), d = sp * 16; o.type = 'sawtooth'; o.frequency.value = root * k * (1 + (Math.random() - .5) * .006); l.type = 'lowpass'; l.frequency.value = f ? 700 : 480; g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.09, t + d * .3); g.gain.linearRampToValueAtTime(.001, t + d * 1.1); o.connect(l); l.connect(g); g.connect(m); o.start(t); o.stop(t + d * 1.1); }
      if (f) {
        if ([0, 3, 6, 10, 12].includes(i)) { this.tone(t, .28, i ? 120 : 150, 38, i ? .7 : 1.1, 'sine', m); this.noise(t, .05, 400, .7, .4, 'lowpass', 0, m); }
        if (i === 4 || i === 12) this.noise(t, .15, 1500, .5, .6, 'bandpass', 0, m); if (i % 2 === 0) this.noise(t, .035, 8000, .8, .18, 'highpass', 0, m);
        if ([0, 2, 3, 6, 8, 10, 11, 14].includes(i)) this.tone(t, sp * 1.5, root * (i === 14 ? 1.5 : i === 11 ? 2 : 1), 0, .34, 'sawtooth', m);
        if (bar % 8 >= 4 && [0, 3, 6, 8, 11, 14].includes(i)) this.tone(t, .22, 220 * [2, 2.4, 3, 2.67, 2.4, 1.78][[0, 3, 6, 8, 11, 14].indexOf(i)], 0, .12, 'square', m);
      } else if (i === 0 || i === 7) this.tone(t, .6, 90, 34, .8, 'sine', m); else if (i % 4 === 2) this.tone(t, .9, root * [8, 9.6, 12, 10.7][(i >> 2 + bar) % 4], 0, .06, 'triangle', m);
      this.next += sp; this.st++;
    }
  }
};
