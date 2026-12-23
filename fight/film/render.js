// node render.js <out dir> <worker> <workers> [w h] [frame list | "audio"]   (30 fps; every worker replays the whole fight, draws only its frames)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const [out, wk, wn, w = 1280, h = 720, only = ''] = process.argv.slice(2), R = path.join(__dirname, '..'), PT = 9300 + +wk + (only ? 40 : 0) + (process.pid % 50) * 4;
(async () => {
  fs.mkdirSync(out, { recursive: true }); const s = http.createServer((q, r) => { const f = R + (q.url === '/' ? '/index.html' : q.url.split('?')[0]); fs.existsSync(f) ? r.end(fs.readFileSync(f)) : (r.statusCode = 404, r.end()); }).listen(PT);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: +w, height: +h } }); p.on('pageerror', e => console.log('ERR', e.stack.slice(0, 500)));
  await p.addInitScript(() => { window.NOLOOP = 1; let q = 1; window.SEED = n => q = (n * 7919 + 13) % 2147483647 || 1; Math.random = () => (q = q * 48271 % 2147483647) / 2147483647; });
  if (process.env.THREE) await p.route('**/three.min.js', r => r.fulfill({ path: process.env.THREE, contentType: 'text/javascript' }));
  await p.goto(`http://localhost:${PT}/`); await p.waitForFunction(() => !document.getElementById('load')); await p.addScriptTag({ path: __dirname + '/director.js' }); const audio = only === 'audio';
  await p.evaluate(async a => {
    if (a) { const O = new OfflineAudioContext(2, 44100 * 63, 44100); window.NOW = 0; const px = new Proxy(O, { get: (t, k) => k === 'currentTime' ? NOW : k === 'state' ? 'running' : k === 'resume' ? () => { } : typeof t[k] === 'function' ? t[k].bind(t) : t[k] }); window.AudioContext = function () { return px; }; const si = setInterval; window.setInterval = () => 0; AU.init(); window.setInterval = si; window.OFF = O; }
    window.R0 = ren.render.bind(ren); window.P0 = POST.pass; SEED(1); FILM.setup(); $('film') || FILM.overlay(); await document.fonts.load('italic 800 40px Kanit', 'มณีกาฬ'); await document.fonts.load('600 20px Kanit', 'ก'); await document.fonts.ready;
    window.ADV = (n, draw) => { SEED(n + 2); if (window.OFF) NOW = n / 30; FILM.step(); if (window.OFF) NOW += 1 / 60; FILM.step(); if (window.OFF && !AU.quiet) AU.tick(); ren.render = draw ? R0 : () => { }; POST.pass = draw ? P0 : () => { }; const o = ren.setRenderTarget; render(1 / 30); FILM.overlay(); };
  }, audio);
  const list = only && !audio ? only.split(',').map(Number) : null, N = 1860; let t0 = Date.now(), done = 0;
  if (audio) { const d = await p.evaluate(async N => { for (let i = 0; i < N; i++) ADV(i, false); const B = await OFF.startRendering(), L = B.getChannelData(0), R = B.getChannelData(1), o = new Int16Array(L.length * 2); for (let i = 0; i < L.length; i++) { o[i * 2] = Math.max(-1, Math.min(1, L[i])) * 32767; o[i * 2 + 1] = Math.max(-1, Math.min(1, R[i])) * 32767; } const u = new Uint8Array(o.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }, N); fs.writeFileSync(out + '/audio.raw', Buffer.from(d, 'base64')); }
  else for (let i = 0; i < N; i++) { const f = `${out}/f${String(i).padStart(5, '0')}.jpg`, mine = list ? list.includes(i) : i % wn === +wk && !fs.existsSync(f); if (list && i > Math.max(...list)) break; await p.evaluate(([i, m]) => ADV(i, m), [i, mine]); if (mine) { await p.screenshot({ path: f + '.tmp', type: 'jpeg', quality: 95 }); fs.renameSync(f + '.tmp', f); done++; } }
  console.log('worker', wk, 'frames', done, ((Date.now() - t0) / 1000 | 0) + 's'); await b.close(); s.close();
})();
