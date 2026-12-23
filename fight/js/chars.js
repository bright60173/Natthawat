'use strict';
// ---------------------------------------------------------------- chars.js  original cast
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z), cyl = (a, b, h, s = 16) => new THREE.CylinderGeometry(a, b, h, s), tor = (r, t, arc = 360, s = 32) => new THREE.TorusGeometry(r, t, 8, s, arc * D2R), cone = (r, h, s = 10) => new THREE.ConeGeometry(r, h, s), sph = (r, a = 16, b = 12) => new THREE.SphereGeometry(r, a, b);
const eyes = (b, c, y = .1, x = .034, z = .1, w = .036, h = .011, tilt = 14) => { b.add(box(w, h, .02), { c, e: 3 }, 'head', [x, y, z], [0, 18, tilt]); b.add(box(w, h, .02), { c, e: 3 }, 'head', [-x, y, z], [0, -18, -tilt]); };
const CHARS = [
  { id: 'mek', tn: 'ประจุสายฟ้า', td: 'สกิลโดนครบ 3 ครั้ง ฟ้าผ่าซ้ำทันที', name: 'เมขลา', title: 'เทพีสายฟ้า', col: '#2fb6c9', rim: 0x7fe9ff, fx: 0x6fe3ff, stance: 'st_light', win: 'win_a', hp: 190, spd: 1.12, pow: .95, stats: [6, 9, 7],
    quote: 'ฟ้าแตกได้ แต่ฟ้าของข้าไม่ยอมดับ', sp: ['ลูกแก้วอสนี', 'สายฟ้าพุ่ง', 'พายุหมุนขึ้นฟ้า'], ult: 'ฟ้าผ่าหมื่นสาย', kit: ['orb', 'rush', 'rise'],
    body: { s: .98, sh: .172, ua: .28, fa: .255, th: .47, sn: .46 },
    build(b, rig) {
      const skin = { c: 0xb9774f, r: .55 }, suit = { c: 0x0f6f80, c2: 0x0a3f55, r: .42, m: .25 }, gold = { c: 0xe8b04a, r: .28, m: .95 }, pearl = { c: 0xf2efe4, r: .3, m: .1 };
      b.torso(suit, .86, .82, .98, .95, 1).arms(skin, pearl, .78).legs(suit, pearl, .92).fists(skin, .84).feet(gold, .92);
      b.add(GEO.head, skin, 'head', [0, .08, .01]).add(shell(.118, 0, 360, 0, 105), { c: 0x16202e, r: .35 }, 'head', [0, .105, -.012], [-14, 0, 0], [1, 1.12, 1.08]);
      eyes(b, 0x9ff4ff); b.add(shell(.112, 40, 100, 74, 34), pearl, 'head', [0, .078, .012], [0, 0, 0], [.86, 1.1, 1]);
      b.add(tor(.106, .012, 200), gold, 'head', [0, .14, .012], [62, 0, -10], [1, 1, 1]);
      [0, 1, -1].forEach(k => b.add(cone(.02, .15 - Math.abs(k) * .04, 6), gold, 'head', [k * .045, .235 - Math.abs(k) * .02, .07], [-14, 0, -k * 20]));
      b.pair(shell(.1, 0, 360, 0, 80), gold, 'a', [.022, .02, 0], [0, 0, -30], [1, .9, 1.1]).pair(cone(.03, .15, 6), pearl, 'a', [.1, .07, 0], [0, 0, -55]);
      b.add(sph(.036), { c: 0x8ff1ff, e: 2.4, r: .2 }, 'chest', [0, .075, .135]).add(tor(.05, .01), gold, 'chest', [0, .075, .13]);
      b.add(tor(.15, .02), gold, 'hips', [0, .02, 0], [90, 0, 0], [1, .78, 1]).add(plate([[-.05, 0], [.05, 0], [.03, -.26], [0, -.32], [-.03, -.26]]), gold, 'hips', [0, 0, .125], [6, 0, 0]);
      b.pair(cyl(.05, .042, .09), gold, 'e', [0, -.2, 0]).pair(tor(.066, .01), gold, 'k', [0, -.06, 0], [90, 0, 0]);
      for (const k of [-1, 1]) rig.ribbons.push({ bone: 'hips', at: [k * .1, -.02, -.1], n: 7, len: .11, w0: .07, w1: .09, c: 0x1aa6b8, c2: 0xd8fbff });
      rig.ribbons.push({ bone: 'head', at: [0, .15, -.11], n: 9, len: .085, w0: .05, w1: .03, c: 0x16202e, c2: 0x2a9db3, tip: 1, curve: .8 });
      for (const k of [-1, 1]) rig.ribbons.push({ bone: 'chest', at: [k * .15, .15, -.08], n: 10, len: .1, w0: .03, w1: .045, c: 0xe9f7f5, c2: 0x59d5e6, g: .5, tip: 1 });
    } },
  { id: 'khem', tn: 'เตาร้อน', td: 'ใช้สกิลครบ 3 ครั้ง ครั้งที่ 3 แรงขึ้นและระเบิด', name: 'เข็ม', title: 'ช่างเกราะไร้เทียมทาน', col: '#e7b21c', rim: 0xffe08a, fx: 0xffc23c, stance: 'st', win: 'win_c', hp: 200, spd: 1, pow: 1.02, stats: [7, 7, 8],
    quote: 'โลกพังเหรอ ขอเวลาซ่อมแป๊บ', sp: ['หมัดจรวด', 'หมัดสว่าน', 'ไอพ่นกระแทก'], ult: 'เปิดเตาปฏิกรณ์', kit: ['fist', 'drill', 'burst'],
    body: { s: 1, sh: .2, ua: .29, fa: .27 },
    build(b, rig) {
      const y = { c: 0xe0a912, c2: 0xb97a08, r: .38, m: .55 }, dk = { c: 0x272b30, r: .5, m: .6 }, st = { c: 0x9aa3a8, r: .3, m: .95 }, gl = { c: 0xff8a2a, e: 2.6 };
      b.torso(dk, 1, .95, 1).arms(dk, dk, .95).legs(dk, dk, 1).fists(dk, .95).feet(y, 1.12);
      b.add(plate([[-.15, .1], [.15, .1], [.17, 0], [.09, -.14], [-.09, -.14], [-.17, 0]], .05, .018), y, 'chest', [0, .08, .115], [-8, 0, 0]).add(cyl(.045, .045, .04, 6), gl, 'chest', [0, .07, .16], [90, 0, 0]).add(tor(.055, .012, 360, 6), st, 'chest', [0, .07, .165]);
      b.add(box(.24, .24, .1), dk, 'chest', [0, .06, -.15]); for (const k of [-1, 1]) b.add(cyl(.045, .06, .26, 12), y, 'chest', [k * .085, .05, -.2], [12, 0, 0]).add(cyl(.045, .03, .05, 12), gl, 'chest', [k * .085, -.1, -.23], [12, 0, 0]);
      b.add(GEO.head, { c: 0xc98d62, r: .6 }, 'head', [0, .075, .008]).add(shell(.125, 0, 360, 0, 92), y, 'head', [0, .1, 0], [-6, 0, 0], [.95, 1.05, 1.08]).add(box(.03, .05, .24), dk, 'head', [0, .215, 0], [-4, 0, 0]);
      b.add(box(.17, .055, .06), st, 'head', [0, .092, .085]); for (const k of [-1, 1]) b.add(cyl(.032, .032, .04, 14), dk, 'head', [k * .042, .092, .115], [90, 0, 0]).add(cyl(.024, .024, .044, 14), gl, 'head', [k * .042, .092, .118], [90, 0, 0]);
      b.add(box(.1, .05, .05), dk, 'head', [0, .005, .08]);
      b.add(shell(.12, 0, 360, 0, 95), y, 'aL', [.02, .015, 0], [0, 0, -20]);
      // the giant gauntlet
      b.add(sph(.15, 18, 14), y, 'aR', [-.045, .02, 0], [0, 0, 0], [1, .95, 1.1]).add(cyl(.05, .05, .1, 10), st, 'aR', [-.17, .03, 0], [0, 0, 90]);
      b.add(cyl(.075, .115, .24, 8), y, 'eR', [0, -.13, 0]).add(tor(.112, .018, 360, 8), st, 'eR', [0, -.22, 0], [90, 0, 0]).add(cyl(.09, .09, .03, 8), gl, 'eR', [0, -.015, 0]);
      b.add(GEO.fist, dk, 'hR', [0, -.1, 0], [0, 0, 0], [2.1, 1.9, 2.1]); for (let i = 0; i < 4; i++) b.add(box(.035, .05, .05), st, 'hR', [-.066 + i * .044, -.16, .075]);
      b.pair(plate([[-.05, .12], [.05, .12], [.06, -.1], [0, -.16], [-.06, -.1]], .03, .012), y, 'k', [0, -.14, .06], [-4, 0, 0]).pair(plate([[-.06, .1], [.06, .1], [.05, -.1], [-.05, -.1]], .03, .012), y, 't', [.02, -.18, .1], [-4, 12, 0]).pair(cyl(.045, .045, .05, 6), st, 'k', [0, .01, .055], [90, 0, 0]);
      b.add(tor(.15, .028), st, 'hips', [0, .02, 0], [90, 0, 0], [1, .8, 1]).pair(box(.05, .1, .08), y, 't', [.1, .04, 0]);
      rig.ribbons.push({ bone: 'chest', at: [.05, .17, -.07], n: 8, len: .09, w0: .05, w1: .04, c: 0xb8331f, c2: 0x7c1a12 }, { bone: 'chest', at: [-.03, .17, -.07], n: 6, len: .09, w0: .045, w1: .035, c: 0xb8331f, c2: 0x7c1a12 });
      b.add(tor(.085, .034), { c: 0xb8331f, r: .85 }, 'chest', [0, .175, .005], [84, 0, 0]);
    } },
  { id: 'phu', tn: 'เกราะศิลา', td: 'ใช้สกิลได้เกราะหิน 1 ชั้น รับการโจมตีแทน', name: 'ภูผา', title: 'ขุนเขาเดินได้', col: '#5f8f4e', rim: 0xc7e8a0, fx: 0x9be36a, stance: 'st_heavy', win: 'win_c', hp: 245, spd: .82, pow: 1.2, stats: [10, 4, 10],
    quote: 'ภูเขาไม่เคยก้มหัวให้ฟ้า', sp: ['ขว้างศิลา', 'ชนถล่มเขา', 'เสาหินผุด'], ult: 'ถล่มปฐพี', kit: ['rock', 'ram', 'spike'],
    body: { s: 1.09, sh: .27, hip: .125, ua: .3, fa: .3, th: .41, sn: .4, to: 1.05 },
    build(b, rig) {
      const s1 = { c: 0x5a6058, c2: 0x33383a, r: .92 }, s2 = { c: 0x747a6b, r: .9 }, moss = { c: 0x54792f, r: 1 }, gl = { c: 0x9df06a, e: 2.2 };
      b.torso(s1, 1.42, 1.45, 1.25, 1.35).arms(s1, s1, 1.5, 1.25).legs(s1, s1, 1.35, 1.2).feet(s2, 1.4);
      b.pair(rock(.15, 3), s2, 'a', [.05, .06, 0]).pair(rock(.1, 1.3), moss, 'a', [.05, .15, -.02], [0, 0, 0], [1.2, .6, 1.2]).pair(rock(.115, 5), s2, 'e', [0, -.13, 0], [0, 0, 0], [1, 1.3, 1]).pair(rock(.125, 2.2), s1, 'h', [0, -.08, .01], [0, 0, 0], [1, 1.1, 1.05]);
      for (const [x, y, r, k] of [[.1, .1, .11, 1], [-.1, .1, .115, 2], [0, -.02, .1, 4]]) b.add(rock(r, k), s2, 'chest', [x, y, .1], [0, 0, 0], [1, .8, .7]);
      b.add(rock(.17, 6), s2, 'chest', [0, .13, -.12], [0, 0, 0], [1.5, 1, .9]).add(rock(.12, 8), moss, 'chest', [.05, .24, -.13], [0, 0, 0], [1.4, .6, 1]);
      b.add(rock(.115, 4.4), s2, 'head', [0, .06, .03], [0, 0, 0], [.95, 1.1, 1]).add(rock(.08, 7), s1, 'head', [0, .13, .08], [0, 0, 0], [1.4, .5, .9]).add(rock(.075, 1), s1, 'head', [0, -.01, .09], [0, 0, 0], [1.2, .7, .8]).add(rock(.075, 9), moss, 'head', [0, .17, -.01], [0, 0, 0], [1.3, .6, 1.3]);
      eyes(b, 0xb6ff7a, .075, .042, .122, .035, .02, -10); b.add(box(.02, .17, .03), gl, 'chest', [.01, .06, .185], [0, 0, 24]).add(box(.018, .12, .03), gl, 'chest', [.045, .0, .175], [0, 0, -40]);
      b.pair(box(.015, .16, .02), gl, 'e', [.03, -.13, .125], [0, 0, 14]).pair(rock(.1, 3.3), s2, 'k', [0, 0, .03], [0, 0, 0], [1, .9, .9]).pair(rock(.12, 6), s2, 't', [.03, -.12, .03], [0, 0, 0], [1, 1.3, .9]);
      for (const k of [-1, 1]) for (let i = 0; i < 3; i++) b.add(cone(.028, .15 - i * .02, 5), gl, 'chest', [k * (.09 + i * .07), .25 - i * .02, -.13], [-26, 0, -k * (14 + i * 18)]);
      rig.ribbons.push({ bone: 'hips', at: [0, .0, .16], n: 4, len: .09, w0: .1, w1: .07, c: 0x5b4229, c2: 0x35251a, out: [0, 0, 1], free: 1 });
    } },
  { id: 'tawan', tn: 'เพลิงติดตัว', td: 'สกิลที่โดนทำให้ศัตรูไหม้ต่อ 3 วินาที', name: 'ตะวัน', title: 'นักพรตสุริยะ', col: '#ee6a1f', rim: 0xffc089, fx: 0xff8a2e, stance: 'st_monk', win: 'win_b', hp: 200, spd: 1.04, pow: 1.04, stats: [7, 8, 8],
    quote: 'ตราบที่ข้ายืนอยู่ รุ่งเช้ายังมา', sp: ['จานสุริยะ', 'เข่าเพลิงเหิน', 'อรุณทะยาน'], ult: 'ดวงอาทิตย์ดวงสุดท้าย', kit: ['disc', 'knee', 'dragon'],
    body: { s: 1.01, sh: .2 },
    build(b, rig) {
      const skin = { c: 0x8d5534, r: .5 }, or = { c: 0xd9551a, c2: 0x9c2f10, r: .8 }, gold = { c: 0xf0b545, r: .25, m: 1 }, wr = { c: 0xe9dcc2, r: .9 }, gl = { c: 0xffb14a, e: 2.5 };
      b.torso(skin, 1.04, .94, 1).arms(skin, wr, 1.04).legs(or, wr, 1.18, 1.02).fists(wr, 1.02).feet({ c: 0x4a2a1b, r: .8 }, .96);
      for (const k of [-1, 1]) b.add(sph(.075), skin, 'chest', [k * .075, .1, .075], [0, 0, 0], [1.15, .75, .7]).add(sph(.032), skin, 'spine', [k * .034, .06, .085], [0, 0, 0], [1, .8, .5]).add(sph(.032), skin, 'spine', [k * .034, .005, .085], [0, 0, 0], [1, .8, .5]);
      b.add(tor(.25, .032), or, 'chest', [0, .02, 0], [0, 0, 0], [.72, .84, 1]).add(tor(.22, .03), or, 'chest', [.01, .035, 0], [82, 38, 0], [.9, .72, 1]);
      b.add(GEO.head, skin, 'head', [0, .078, .01]).add(shell(.112, 20, 140, 28, 88), gold, 'head', [0, .078, .012], [0, 0, 0], [.88, 1.22, 1.03]); eyes(b, 0xfff0b0, .095, .034, .108);
      b.add(tor(.17, .012, 360, 40), gold, 'head', [0, .12, -.1]); for (let i = 0; i < 12; i++) { const a = i / 12 * 360; b.add(cone(.018, i % 2 ? .07 : .12, 4), i % 2 ? gold : gl, 'head', [-Math.sin(a * D2R) * .215, .12 + Math.cos(a * D2R) * .215, -.1], [0, 0, a]); }
      b.add(tor(.148, .034), { c: 0xf0c987, r: .8 }, 'hips', [0, .03, 0], [90, 0, 0], [1, .8, 1]).pair(tor(.06, .014), gold, 'a', [0, -.13, .008], [90, 0, 0]).pair(tor(.052, .012), gold, 'e', [0, -.2, 0], [90, 0, 0]);
      for (let i = 0; i < 9; i++) { const a = (i - 4) * 19 * D2R; b.add(sph(.022, 8, 6), { c: 0x5c2412, r: .4 }, 'chest', [Math.sin(a) * .125, .15 - Math.cos(a) * .09, .115 + Math.cos(a) * .02]); }
      rig.ribbons.push({ bone: 'hips', at: [.09, .02, -.09], n: 8, len: .1, w0: .05, w1: .055, c: 0xf0c987, c2: 0xe07a2a }, { bone: 'hips', at: [.03, .02, -.1], n: 7, len: .1, w0: .045, w1: .05, c: 0xf0c987, c2: 0xe07a2a }, { bone: 'hips', at: [0, 0, .115], n: 5, len: .1, w0: .08, w1: .07, c: 0xd9551a, c2: 0x9c2f10, out: [0, 0, 1], free: 1 });
    } },
  { id: 'ratri', tn: 'ดูดวิญญาณ', td: 'สกิลที่โดนฟื้นเลือดให้ตัวเอง', name: 'ราตรี', title: 'จอมเวทผีเสื้อกลางคืน', col: '#8d4fc0', rim: 0xdca6ff, fx: 0xc06bff, stance: 'st_dark', win: 'win_b', hp: 200, spd: 1.16, pow: 1.05, stats: [5, 10, 8],
    quote: 'ความมืดก็เป็นบ้าน อย่าได้มาแย่ง', sp: ['ผีเสื้อล่าวิญญาณ', 'วาร์ปหลังเงา', 'ปีกรัตติกาล'], ult: 'จันทร์ดับ', kit: ['moth', 'warp', 'wings'],
    body: { s: .99, sh: .178, ua: .29, fa: .28, th: .47, sn: .47 },
    build(b, rig) {
      const su = { c: 0x3a2350, c2: 0x1b1228, r: .55, m: .1 }, sv = { c: 0xcfc4da, r: .25, m: .9 }, sk = { c: 0x8f86a6, r: .6 }, gl = { c: 0xd287ff, e: 2.6 }, fur = { c: 0xd9cbb8, r: 1 };
      b.torso(su, .9, .8, .95, .95, 1).arms(su, su, .78).legs(su, su, .9).fists(sk, .84).feet(sv, .92);
      b.add(GEO.head, sk, 'head', [0, .08, .01]).add(shell(.118, 0, 360, 0, 100), { c: 0x241634, r: .7 }, 'head', [0, .1, -.012], [-18, 0, 0], [1, 1.15, 1.1]).add(plate([[-.085, .06], [0, .03], [.085, .06], [.07, -.01], [.02, -.05], [0, -.03], [-.02, -.05], [-.07, -.01]], .02, .01), sv, 'head', [0, .1, .105]); eyes(b, 0xefc0ff, .105, .038, .128, .036, .014, 20);
      for (const k of [-1, 1]) for (let i = 0; i < 7; i++) b.add(box(.05 - i * .005, .01, .008), fur, 'head', [k * (.05 + i * .022), .2 + i * .034 - i * i * .001, .06 + i * .008], [0, 0, k * 30]).add(sph(.009, 6, 5), fur, 'head', [k * (.05 + i * .022), .2 + i * .034 - i * i * .001, .06 + i * .008], [0, 0, 0], [1, 2.4, 1]);
      for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; b.add(sph(.05, 8, 6), fur, 'chest', [Math.sin(a) * .12, .165, Math.cos(a) * .085], [0, 0, 0], [1, .8, 1]); }
      b.add(plate([[0, .06], [.03, 0], [0, -.08], [-.03, 0]], .02), gl, 'chest', [0, .06, .135]).add(tor(.145, .016), sv, 'hips', [0, .02, 0], [90, 0, 0], [1, .78, 1]).pair(plate([[-.035, 0], [.035, 0], [0, .2]], .02), sv, 'e', [.03, -.18, -.02], [0, 80, 0]).pair(plate([[-.045, .12], [.045, .12], [.03, -.12], [-.03, -.12]], .02), sv, 'k', [0, -.14, .055]);
      for (const k of [-1, 1]) rig.ribbons.push({ bone: 'chest', at: [k * .12, .14, -.09], n: 9, len: .125, w0: .05, w1: .24, leaf: 1, c: 0x4a2a68, c2: 0xc79a5e, curve: .35, g: .8 }, { bone: 'chest', at: [k * .06, .1, -.11], n: 7, len: .11, w0: .05, w1: .17, leaf: 1, c: 0x6b3b96, c2: 0x2b1740, curve: .3 });
    } },
  { id: 'kala', tn: 'ขโมยเวลา', td: 'สกิลที่โดนลดคูลดาวน์ตัวเอง เพิ่มของศัตรู', name: 'กาลสูญ', title: 'ผู้กลืนจักรวาล', boss: 1, col: '#c2183a', rim: 0xff8896, fx: 0xff2f55, stance: 'st_boss', win: 'win_c', hp: 270, spd: .92, pow: 1.12, stats: [10, 7, 10],
    quote: 'ทุกจักรวาลมีวันสุดท้าย วันนี้คือของเจ้า', sp: ['หอกสุญญะ', 'ก้าวข้ามกาล', 'หยุดเวลา'], ult: 'กลืนจักรวาล', kit: ['spear', 'warp', 'stop'],
    body: { s: 1.17, sh: .225, ua: .33, fa: .33, th: .47, sn: .48, to: 1.03 },
    build(b, rig) {
      const v = { c: 0x17131c, r: .35, m: .5 }, bone = { c: 0xe6dcc8, c2: 0xa89a86, r: .5 }, gl = { c: 0xff2747, e: 2.8 };
      b.torso(v, 1.12, .82, .95).arms(v, v, .95, .9).legs(v, v, 1).fists(v, 1).feet(bone, 1.1);
      for (let i = 0; i < 4; i++) for (const k of [-1, 1]) b.add(tor(.14 - i * .008, .015, 96), bone, 'chest', [k * .012, .12 - i * .058, -.005], [90, 0, k > 0 ? -8 : 92], [1.12, 1, 1]);
      b.add(sph(.055), gl, 'chest', [0, .04, .1]).add(plate([[-.035, .1], [.035, .1], [0, -.28]], .03), bone, 'hips', [0, -.02, .11]);
      b.add(GEO.head, bone, 'head', [0, .1, .005], [0, 0, 0], [.95, 1.35, 1.05]).add(plate([[-.012, .1], [.012, .1], [.02, -.02], [0, -.1], [-.02, -.02]], .02), v, 'head', [0, .06, .105]); eyes(b, 0xff3a55, .12, .038, .1, .045, .016, 24);
      for (let i = 0; i < 9; i++) { const a = (i - 4) * 27; b.add(plate([[-.024, 0], [.024, 0], [.01, .13 + (i % 2) * .1], [-.008, .17 + (i % 2) * .1]], .02), i % 2 ? gl : bone, 'head', [-Math.sin(a * D2R) * .17, .16 + Math.cos(a * D2R) * .15, -.09], [0, 0, a]); }
      b.pair(plate([[-.1, 0], [.12, .02], [.24, .2], [.06, .1], [-.08, .1]], .05, .016), bone, 'a', [.02, .03, .05], [0, 25, 0], [1.1, 1.1, 1]).pair(shell(.13, 0, 360, 0, 85), bone, 'a', [.02, .01, 0], [0, 0, -28]).pair(plate([[-.05, .13], [.05, .13], [.03, -.16], [-.03, -.16]], .04), bone, 'e', [.02, -.16, .03]).pair(plate([[-.055, .16], [.055, .16], [.03, -.18], [-.03, -.18]], .03), bone, 'k', [0, -.17, .06]);
      for (let i = 0; i < 3; i++) b.pair(cone(.013, .13, 5), bone, 'h', [-.03 + i * .03, -.15, .04], [160, 0, 0]);
      for (let i = -2; i <= 2; i++) rig.ribbons.push({ bone: 'chest', at: [i * .075, .16, -.12], n: 10, len: .15, w0: .05, w1: .085, c: 0x17131c, c2: 0x5b2a66, curve: .3 });
    } },
  { id: 'mani', tn: 'ผลึกเกาะ', td: 'โดนสกิลครบ 3 ครั้ง ร่างกลายเป็นผลึกชั่วขณะ', name: 'มณีกาฬ', title: 'ราชันผลึกดำ', boss: 1, col: '#1f62d6', rim: 0x9fd8ff, fx: 0x2c86ff, stance: 'st_boss', win: 'win_c', hp: 250, spd: .88, pow: .8, stats: [10, 5, 10],
    quote: 'แสงของเจ้า จะเป็นผลึกชิ้นต่อไปของข้า', sp: ['ลำแสงฝ่ามือ', 'ฝนผลึก', 'ระเบิดแก่นดารา', 'คุกผลึก', 'หอกพุ่งทลาย'], ult: 'แสงดับนิรันดร์', kit: ['ray', 'rain', 'nova', 'cage', 'lance'],
    body: { s: 1.22, sh: .25, hip: .11, ua: .33, fa: .33, th: .45, sn: .46, to: 1.02 },
    build(b, rig) {
      const ob = { c: 0x141b33, r: .16, m: .55 }, cu = { c: 0xd0733a, r: .28, m: .95 }, ice = { c: 0x9fdcff, r: .08, m: .3, e: .35 }, gl = { c: 0x4fb4ff, e: 2.6 }, oc = new THREE.OctahedronGeometry(.1);
      b.torso(ob, 1.26, .84, 1, 1.12).arms(ob, ob, 1.12, 1.2).legs(ob, ob, 1.12, 1.05).fists(ob, 1.25).feet(cu, 1.15);
      // faceless prism head with a crown of uneven crystals
      b.add(oc, ob, 'head', [0, .1, .01], [0, 45, 0], [1.05, 1.75, 1.15]).add(oc, gl, 'head', [0, .1, .075], [0, 0, 0], [.2, 1.05, .55]);
      [[0, .3, 0, 1.9], [.08, .26, -22, 1.4], [-.08, .26, 22, 1.5], [.14, .19, -46, 1.1], [-.14, .19, 46, 1]].forEach(([x, y, r, h]) => b.add(oc, ice, 'head', [x, y, -.03], [-10, 0, r], [.32, h, .32]));
      b.add(oc, gl, 'chest', [0, .06, .13], [0, 0, 0], [.75, 1.05, .6]); for (let i = 0; i < 6; i++) b.add(oc, cu, 'chest', [Math.sin(i * 1.047) * .12, .06 + Math.cos(i * 1.047) * .13, .13], [0, 0, -i * 60], [.22, .6, .3]);
      for (const [x, y, r, h] of [[.05, .09, -28, 2.4], [.13, .06, -52, 2], [.17, 0, -78, 1.5]]) b.pair(oc, ice, 'a', [x, y, 0], [0, 0, r], [.5, h, .5]);
      b.pair(oc, ob, 'a', [.02, .02, 0], [0, 0, -20], [1.6, 1.3, 1.6]).pair(oc, ice, 'e', [.05, -.1, -.03], [30, 0, -14], [.4, 1.7, .4]).pair(tor(.075, .02, 360, 6), cu, 'e', [0, -.26, 0], [90, 0, 0]).pair(oc, gl, 'h', [0, -.07, .06], [0, 0, 0], [.4, .4, .4]);
      b.add(tor(.17, .03, 360, 8), cu, 'hips', [0, .02, 0], [90, 0, 0], [1, .8, 1]); for (const x of [-.09, 0, .09]) b.add(oc, x ? ob : ice, 'hips', [x, -.14, .13], [6, 0, x * 90], [.5, 1.9 - Math.abs(x) * 5, .3]);
      b.pair(oc, ob, 'k', [0, 0, .04], [0, 0, 0], [.75, 1.1, .7]).pair(oc, ice, 'k', [.03, -.16, .04], [-8, 0, -4], [.4, 1.5, .4]).pair(oc, ob, 't', [.05, -.16, .04], [0, 0, 6], [.9, 1.8, .9]);
      // floating shards behind the back
      const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0x8fd0ff, roughness: .08, metalness: .3, emissive: 0x1a58b0, emissiveIntensity: .8, flatShading: true });
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, s = new THREE.Mesh(oc, m); s.position.set(Math.sin(a) * .56, Math.cos(a) * .56, 0); s.rotation.z = -a; s.scale.set(.42, 1.5 + (i % 2) * .7, .42); g.add(s); } g.position.set(0, .14, -.3); rig.extras.push({ bone: 'chest', obj: g }); rig.halo = g;
    } },
  { id: 'sen', tn: 'พัวพันควอนตัม', td: 'สกิลที่โดนจะฟันซ้ำเองอีกครั้งจากอีกมิติ', name: 'เซ็นริ', title: 'ซามูไรควอนตัม', col: '#12b886', rim: 0x9dffd9, fx: 0x2dffb0, fx2: 0xff3d9a, stance: 'st_sam', win: 'win_s', hp: 192, spd: 1.1, pow: 1, stats: [6, 9, 9],
    quote: 'ข้าฟันไปแล้ว ในทุกความเป็นไปได้', sp: ['ฟันผ่ามิติ', 'ชักดาบข้ามควอนตัม', 'ร่างซ้อนสถานะ'], ult: 'หมื่นดาบยุบจักรวาล', kit: ['cres', 'iai', 'sup'], base: 'SWORD',
    body: { s: 1.01, sh: .195, ua: .29, fa: .27, th: .46, sn: .45 },
    build(b, rig) {
      const ink = { c: 0x16181d, r: .32, m: .45 }, iv = { c: 0xe9e2d2, c2: 0xb9ae9b, r: .42, m: .08 }, cl = { c: 0x23303a, r: .9 }, br = { c: 0xb98a4a, r: .3, m: 1 }, gl = { c: 0x35ffb5, e: 2.8 }, mg = { c: 0xff3d9a, e: 2.4 };
      b.torso(cl, 1.02, .92, 1).arms(cl, ink, .92).legs(cl, ink, 1.12, 1).fists(ink, .92).feet(ink, .98);
      // layered chest and skirt plates
      for (let i = 0; i < 4; i++) b.add(plate([[-.15 + i * .008, .03], [.15 - i * .008, .03], [.14 - i * .008, -.035], [-.14 + i * .008, -.035]], .03, .01), i ? (i === 2 ? br : ink) : iv, 'chest', [0, .1 - i * .062, .118 - i * .006], [-4, 0, 0]);
      for (let k = 0; k < 6; k++) { const an = k / 6 * 360 + 30; for (let j = 0; j < 3; j++) b.add(plate([[-.075, .04], [.075, .04], [.085, -.04], [-.085, -.04]], .016, .007), j === 2 ? iv : ink, 'hips', [Math.sin(an * D2R) * (.165 + j * .02), -.03 - j * .075, Math.cos(an * D2R) * (.13 + j * .02)], [-10, an, 0]); }
      for (let j = 0; j < 3; j++) b.pair(plate([[-.1, .045], [.1, .045], [.11, -.045], [-.11, -.045]], .02, .008), j === 0 ? iv : ink, 'a', [.075 + j * .018, .05 - j * .078, 0], [0, 90, 0]);
      b.pair(plate([[-.045, .11], [.045, .11], [.035, -.12], [-.035, -.12]], .025, .01), iv, 'e', [.02, -.14, .035]).pair(plate([[-.05, .15], [.05, .15], [.035, -.16], [-.035, -.16]], .025, .01), iv, 'k', [0, -.16, .058]).pair(box(.012, .2, .012), gl, 'k', [0, -.16, .085]);
      // helmet: flared neck guard, faceplate slit, broken orbit crest
      b.add(GEO.head, ink, 'head', [0, .075, .008]).add(shell(.128, 0, 360, 0, 84), iv, 'head', [0, .115, -.004], [-6, 0, 0], [.95, 1, 1.08]); for (let j = 0; j < 3; j++) b.add(new THREE.CylinderGeometry(.128 + j * .02, .15 + j * .022, .035, 24, 1, true, 1.0, 4.28), j % 2 ? ink : iv, 'head', [0, .1 - j * .034, -.005]);
      b.add(box(.15, .016, .02), gl, 'head', [0, .098, .108]).add(plate([[-.06, .03], [.06, .03], [.045, -.05], [0, -.075], [-.045, -.05]], .03, .01), iv, 'head', [0, .04, .1]).add(tor(.15, .011, 255, 40), br, 'head', [0, .235, .06], [0, 0, 118]).add(tor(.105, .007, 200, 30), gl, 'head', [0, .235, .06], [0, 0, -40]).add(sph(.022), mg, 'head', [.13, .31, .06]).add(sph(.016), gl, 'head', [-.075, .16, .07]);
      b.add(tor(.15, .026), { c: 0x9b2350, r: .8 }, 'hips', [0, .045, 0], [90, 0, 0], [1, .8, 1]).add(box(.022, .05, .7), ink, 'hips', [.2, .02, -.14], [24, 0, 0]).add(box(.03, .058, .05), br, 'hips', [.2, -.115, .16], [24, 0, 0]);
      // energy katana held in the right hand, pointing forward and out
      const R = [37, 0, 0], at = d => [0, -.055 - d * .6, d * .8]; b.add(cyl(.016, .016, .28, 10), { c: 0x9b2350, r: .8 }, 'hR', at(-.05), [127, 0, 0]).add(cyl(.05, .05, .014, 8), br, 'hR', at(.1), [127, 0, 0]).add(box(.012, .03, 1), { c: 0xdfe9ea, r: .12, m: 1 }, 'hR', at(.6), R).add(box(.007, .02, 1.02), gl, 'hR', [0, at(.61)[1] - .017, at(.61)[2] - .013], R).add(cone(.018, .09, 4), gl, 'hR', at(1.14), [127, 0, 0]);
      rig.tip = [at(1.15), at(.25)];
      for (const k of [-1, 1]) rig.ribbons.push({ bone: 'head', at: [k * .03, .06, -.13], n: 8, len: .09, w0: .02, w1: .03, c: 0x9b2350, c2: 0xff5aa8, g: .7, tip: 1 });
      rig.ribbons.push({ bone: 'chest', at: [.11, .16, -.09], n: 9, len: .115, w0: .05, w1: .11, c: 0x1d2a33, c2: 0x1c8f74, curve: .3 });
    } }
];

// ---- moves: wind-up pose, impact pose, startup, active, recovery, damage, reach, height range
const mv = (w, h, s, a, r, dmg, reach, y0, y1, o) => Object.assign({ w, h, s, a, r, dmg, reach, y0, y1, limb: 'hR', kb: .07, stun: 17 }, o);
const BASE = {
  P1: mv('jab_w', 'jab_h', 5, 3, 9, 6, 1.12, 1.2, 1.65, { limb: 'hL', kb: .05, next: { P: 'P2', K: 'K1' }, vx: .03 }),
  P2: mv('cross_w', 'cross_h', 6, 3, 12, 7, 1.2, 1.1, 1.65, { kb: .05, next: { P: 'P3', K: 'K2' }, vx: .045 }),
  P3: mv('upper_w', 'upper_h', 9, 4, 22, 12, 1.15, .8, 2.3, { lift: .165, big: 1, vx: .05 }),
  K1: mv('kick_w', 'kick_h', 8, 3, 14, 9, 1.32, .7, 1.4, { limb: 'fR', next: { K: 'K2', P: 'P2' }, vx: .03 }),
  K2: mv('round_w', 'round_h', 10, 4, 22, 14, 1.35, 1, 1.9, { limb: 'fR', kb: .2, lift: .09, big: 1, vx: .045 }),
  FP: mv('smash_w', 'smash_h', 17, 4, 18, 16, 1.25, .3, 2, { over: 1, big: 1, stun: 26, vx: .05 }),
  FK: mv('round_w', 'spin_h', 14, 5, 18, 14, 1.4, .8, 1.8, { limb: 'fR', spin: 1, kb: .22, lift: .08, big: 1, vx: .06 }),
  DP: mv('upper_w', 'upper_h', 7, 5, 25, 12, 1.1, .8, 2.5, { lift: .19, big: 1 }),
  DK: mv('sweep_w', 'sweep_h', 9, 4, 19, 9, 1.45, 0, .7, { limb: 'fR', low: 1, trip: 1 }),
  AP: mv('jump', 'apunch', 6, 10, 6, 10, 1.05, -.5, 1.3, { over: 1, stun: 22, air: 1 }),
  AK: mv('jump', 'akick', 7, 12, 6, 12, 1.2, -.7, .9, { limb: 'fR', over: 1, stun: 24, air: 1 }),
  TH: mv('palm_w', 'grab_h', 6, 3, 24, 20, .98, .3, 2, { grab: 1 })
};
const SWORD = {
  P1: mv('sA_w', 'sA_h', 6, 3, 10, 7, 1.55, .9, 1.65, { kb: .05, next: { P: 'P2', K: 'K1' }, vx: .03 }),
  P2: mv('sB_w', 'sB_h', 7, 4, 13, 7, 1.5, .6, 2, { kb: .05, next: { P: 'P3', K: 'K2' }, vx: .045 }),
  P3: mv('smash_w', 'sA_h', 10, 4, 22, 12, 1.6, .4, 2.2, { lift: .16, big: 1, vx: .06, spin: 1 }),
  FP: mv('smash_w', 'smash_h', 17, 4, 20, 16, 1.6, .2, 2.2, { over: 1, big: 1, stun: 26, vx: .05 }),
  DP: mv('sB_w', 'sB_h', 7, 5, 26, 12, 1.4, .6, 2.6, { lift: .19, big: 1 })
};
const KIT = {
  cres: mv('sA_w', 'sA_h', 13, 12, 18, 8, 0, 0, 0, { proj: { v: .23, r: .34, n: 2, gap: 9, big: 1 } }),
  iai: mv('iai_w', 'iai_h', 20, 5, 26, 15, 4.2, .3, 2, { iai: 1, kb: .05, lift: .13, big: 1 }),
  sup: mv('iai_w', 'sB_h', 14, 28, 20, 4, 2, 0, 2.6, { area: 1, sup: 1, multi: 6, stun: 20, inv: 6, endLift: .17, big: 1, hs: ['sB_h', 'sA_w', 'sA_h', 'smash_h', 'iai_h'] }),
  cage: mv('raise', 'slam_h', 30, 3, 24, 6, 0, 0, 0, { cage: 1, freeze: 80 }),
  lance: mv('crouch', 'ram_h', 20, 18, 22, 14, 1.15, .2, 2, { vx: .24, kb: .25, lift: .12, big: 1, crys: 1 }),
  // second phase versions of the challenge boss skills
  ray2: mv('palm_w', 'palm_h', 24, 60, 24, 4, 16, .45, 1.15, { ray: 1.7, multi: 7, kb: .03, stun: 18, big: 1, endLift: .15 }),
  rain2: mv('raise', 'raise', 18, 50, 12, 9, 0, 0, 0, { proj: { v: 0, r: .24, n: 10, gap: 5, sky: 1, big: 1 } }),
  nova2: mv('curl', 'spread', 44, 30, 34, 18, 3.6, 0, 3.4, { kb: .2, lift: .17, big: 1, area: 1, nova: 1, armor: 3, multi: 26 }),
  cage2: mv('raise', 'slam_h', 24, 3, 18, 8, 0, 0, 0, { cage: 3, freeze: 80 }),
  lance2: mv('crouch', 'ram_h', 13, 17, 12, 9, 1.15, .2, 2, { vx: .27, kb: .2, lift: .12, big: 1, crys: 1, again: 2 }),
  ray: mv('palm_w', 'palm_h', 26, 44, 26, 4, 16, .45, 1.15, { ray: 1, multi: 7, kb: .035, stun: 18, big: 1, endLift: .13 }),
  rain: mv('raise', 'raise', 22, 40, 14, 9, 0, 0, 0, { proj: { v: 0, r: .24, n: 6, gap: 7, sky: 1, big: 1 } }),
  nova: mv('curl', 'spread', 48, 5, 34, 30, 3.3, 0, 3.4, { kb: .34, lift: .19, big: 1, area: 1, nova: 1, armor: 3 }),
  orb: mv('palm_w', 'palm_h', 15, 2, 20, 10, 0, 0, 0, { proj: { v: .15, r: .2, n: 1 } }),
  rock: mv('smash_w', 'smash_h', 22, 2, 22, 18, 0, 0, 0, { proj: { v: .14, r: .3, n: 1, vy: .05, g: .0035, big: 1 } }),
  fist: mv('cross_w', 'cross_h', 14, 2, 24, 14, 0, 0, 0, { proj: { v: .22, r: .22, n: 1, big: 1 } }),
  disc: mv('hook_w', 'hook_h', 13, 2, 22, 7, 0, 0, 0, { proj: { v: .17, r: .24, n: 1, hits: 2 } }),
  moth: mv('raise', 'palm_h', 16, 2, 20, 6, 0, 0, 0, { proj: { v: .085, r: .2, n: 3, home: 1 } }),
  spear: mv('raise', 'palm_h', 20, 2, 22, 8, 0, 0, 0, { proj: { v: .2, r: .2, n: 3, gap: 7 } }),
  rush: mv('palm_w', 'drill_h', 11, 12, 18, 14, 1.2, .5, 1.8, { vx: .24, kb: .2, lift: .1, big: 1, el: 1 }),
  drill: mv('cross_w', 'drill_h', 12, 18, 18, 5, 1.35, .5, 1.8, { vx: .13, multi: 5, kb: .08, stun: 20, big: 1, endLift: .13 }),
  ram: mv('crouch', 'ram_h', 14, 16, 22, 19, 1, .2, 2, { vx: .19, kb: .3, lift: .1, big: 1, armor: 1 }),
  knee: mv('crouch', 'knee_h', 11, 14, 18, 15, 1, .6, 2.2, { limb: 'kR', vx: .2, hop: .09, kb: .2, lift: .13, big: 1 }),
  warp: mv('curl', 'hook_h', 24, 4, 18, 14, 1.3, .4, 2, { warp: 14, big: 1, lift: .1, kb: .16 }),
  rise: mv('upper_w', 'upper_h', 6, 16, 26, 5, 1.05, .2, 2.4, { hop: .16, spin: 3, multi: 5, lift: .16, inv: 8, big: 1 }),
  dragon: mv('upper_w', 'upper_h', 5, 14, 30, 18, 1.1, .2, 2.5, { hop: .17, vx: .05, lift: .19, inv: 9, big: 1, spin: 1 }),
  burst: mv('curl', 'spread', 12, 6, 24, 15, 1.75, 0, 2.6, { kb: .26, lift: .12, big: 1, area: 1 }),
  wings: mv('curl', 'spread', 9, 10, 24, 5, 1.6, 0, 2.8, { multi: 4, lift: .15, inv: 6, big: 1, area: 1 }),
  spike: mv('smash_w', 'slam_h', 18, 4, 26, 17, 3.1, 0, 1.6, { low: 1, lift: .18, big: 1, quake: 1 }),
  stop: mv('raise', 'spread', 26, 3, 20, 4, 4.2, 0, 3, { freeze: 62, area: 1 })
};
for (const k in KIT) KIT[k].kit = 1;
