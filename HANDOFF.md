# AI Office — handoff notes

Read CONVERSATION_LOG.md too: it records everything the owner asked, chose and criticised.

Personal AI office web app (Thai) where a team of 20 AI employees plans, writes,
animates, edits, voices, checks and approves short vertical videos. The owner uses
an iPad (and iPhone) only.

- App (published page): https://claude.ai/artifact/Ed3WjE1vaZMnYs2wvesWLC
- Source: `office.html` (single file). Branch: `claude/personal-office-ai-employee-iwu6wi`
- The published page is `office.html` without the `<!doctype>/<head>/<body>` wrapper
  (strip the first 5 lines, `</head><body>` and the closing `</body></html>`), published
  with capabilities `sample` (images), `db`, `downloads`, `user`.

## Owner preferences (decided in earlier sessions; follow them)

Working style
- Reply in Thai. Act and decide on your own; do not stop to wait for answers ("ทำเองจัดการเอง").
  Ask only for things only the owner can give (keys, taste choices), with clear options.
- Be honest about what was and was not tested; test thoroughly ("ไม่ใช่เทสลวกๆ").
- The owner has only an iPad and an iPhone (Safari / Claude app), no computer.
- Goal: every clip 10/10, especially animation and graphics. Quality over speed.

Clips
- Channel formats: story + lesson (like the viral reference by @promptkub.ai) and what-if / science.
- Use the viral editing style: info cards for numbers, documentary subtitles with English,
  2-4 s shots, close-ups, muted cinematic look where it fits, one focal point per shot.
- Characters keep the original cute cartoon style (do not switch to the "slim" style).
  Clip characters have no outlines.
- Narration is a third-person narrator: characters must NOT lip-sync to it.
- No asterisks or markdown in on-screen text; subtitles must never overlap words or faces
  and must stay in the social safe zone (IG/TikTok UI covers the bottom ~30%).
- Graphics must look professional; the owner called simple shapes "ห่วย". Illustrations,
  not emoji, for the main subject.
- Voice: ElevenLabs Thai; narrator voice not chosen yet (default Liam). Music: lower under
  the voice; the owner may add trending music when posting.
- Font for clip text: picker in Studio (default Kanit).

App UI
- No gradients, no glow, no emoji in UI chrome; must look human-designed, not "AI-made".
  Warm paper theme with one solid accent, line icons, IBM Plex Sans Thai.
- Side navigation rail; office is a flat 2D illustration with outlined cartoon staff (no pixel art).
- Each department has a head and staff.

## What is in the app

- **Team**: 7 departments, each with a head and 1-2 staff (`DEPTS`, `EMPLOYEES`, `STAFF`).
  Pipeline `AUTO_STEPS`: plan → creative (+ table read, 9/10 bar) → animator → editor
  (edit lists via `EDIT_FORMAT`/`mergeEdits`, `staffFallbacks`, `directorPass`) → voice →
  QA (visual review of real frames via `sceneFrames`, up to 2 send-backs, 9/10 bar) →
  approve (one extra fix round if the manager does not approve).
- **Formats**: `story` (story + lesson, viral house style) and `whatif`; both use
  documentary subtitles (`subStyle:"doc"` + `subEn`), info cards and 2-4 s shots.
- **Engine** (`Renderer`): 2D characters (cute style, outlined, no lip sync to narration;
  mouth moves only for a speech bubble), professional prop illustrations (`PROPS_HQ`,
  rotating globe with real continents, tsunami wave, …), info cards (`drawInfoCard`:
  stat / timer / compare), 3D backgrounds (three.js r128 from cdnjs) plus 2D-only
  `studio` / `warehouse`, cinematic look, subtitle placement inside the social safe zone,
  fonts picker (8 Thai fonts).
- **Voice**: ElevenLabs `eleven_v4` (Thai) with character timings (`s.align`), in the app
  (Settings → ElevenLabs key, voice, auto-voice) and in renders.
- **UI**: side rail (Office / Team chat / Studio / Library), warm paper theme + dark mode,
  flat illustrated office (`drawRoom`, `drawPeople`, desk sprite cache).

## Rendering in a cloud session

`tools/hyperframes/render.sh` renders a project JSON to MP4 with HyperFrames
(1080x1920, 30 fps). Needs Node 22+, FFmpeg, Python 3, Playwright Chromium and
`npm i hyperframes` (the script installs it into `$HF_DIR`).

```
VOICE=1 WORK=/tmp/work HF_DIR=/tmp/hf tools/hyperframes/render.sh project.json out.mp4
```

`VOICE=1` (or an ElevenLabs voice id) adds the voiceover; the API key is a network
secret on the cloud environment **"Natthawat (TikTok access)"** for host
`api.elevenlabs.io`, header `xi-api-key`, no prefix (free tier, 10k chars/month).

## Tests (`tests/e2e`)

Playwright scripts. Most take the scratch directory as the first argument and expect:
`wrapped.html` there (build with `python3 tests/e2e/wrap.py office.html <dir>/wrapped.html`),
`three/package/build/three.min.js` (from `npm pack three@0.128.0`), and for some, a
`gf/` folder with Google Fonts CSS and woff2 files. Key suites: `t16` (subtitles,
asterisks, edits: 29 checks), `t17` (Safari text), `t18` (iOS TTS), `t19` (screen
recording mode), `t12`/`t36`/`t43` (team pipeline with mocked Claude), `t40` (no lip
sync), `t41` (in-app ElevenLabs), `t24` (Blender export + `mockbpy`). `real_run.js` runs
the whole team with real Claude through the Claude Code CLI.

## Open items / next steps

1. Run clip #4 end to end with the latest system (house style, new illustrations,
   composition rules, approval loop) and send it with voice.
2. 3D city/meadow backgrounds still look toy-like next to the new illustrations;
   consider illustrated 2D sets per situation with the cinematic look.
3. The owner has not picked a narrator voice yet (default Liam, `TX3LPaxmHKxFdv7VOQHJ`).
4. Unverified on a real iPad: in-app ElevenLabs fetch (claude.ai may block it) and
   video export on iPhone Safari.
5. The owner wants 10/10 clips; send viral reference clips are welcome (TikTok
   blocks automated download, so the owner uploads the video file).

## Fighting game (`fight/`)

"ศึกวันฟ้าแตก": 3D one-on-one fighter against the computer (three.js r128, no build step), with an
original cast of 6. The owner asked for Avengers: Doomsday characters and Doctor Doom; the game uses
original characters instead. Files: `js/rig.js` (skeleton, poses, cloth), `chars.js` (cast, moves),
`world.js` (stages, effects), `audio.js` (synth sound), `game.js` (rules, AI, camera, UI),
`voice/` (ElevenLabs announcer, Liam). `G.bot=1` makes the computer play both sides for testing.
- Challenge boss "มณีกาฬ" (original; hand beam, crystal rain, nova) is `CHARS[6]`, only reachable from "ท้าบอสมณีกาฬ". Each character has 3 skill buttons with cooldowns (`CD` in `game.js`).
- Published page: https://claude.ai/artifact/MhbcUWYCtKtLSPkACniYd3 (update that same link).
- Skill traits per character are in `trait()` / `start()` in `game.js`; challenge boss has 5 skills, with phase-2 versions named `<skill>2` in `KIT`.
- `js/post.js` is the HDR picture pipeline (bloom, shockwaves, blur, grade); `fx.el(id,...)` holds each character's element effect; pause menu has a low-quality toggle (`save.eco`).
- `CHARS[7]` is เซ็นริ, the quantum samurai (original): sword moves in `SWORD`, effects `fx.cut`, `fx.ghost`, `fx.shatter`, screen cut in `post.js`. Selectable order is `PICK`.
- `fight/film/`: fight film on the game engine. `director.js` = choreography, cameras, captions; `render.js <out> <worker> <workers> 1920 1080` draws frames at 30 fps, last argument `audio` renders the soundtrack (set `THREE` to a local three.min.js if the CDN is blocked).
- Film v2 (owner disliked the side-on look of v1): `film/anim3d.js` = full-body IK figures moving freely in 3D, sword arcs, hard-edged effects; `film/film2.js` = choreography, cameras, time warp; `render2.js` draws 60 fps (last argument: tick list, `audio`, or `check` for motion jumps/NaN).
- Episode 2 (`film/ep2.js`, run `EP=ep2 node render2.js ...`): 35 m giants, arena in pieces, thousand blades (`Cloud`), planet and black hole cut in two, teaser of กาลสูญ for episode 3. `Act(i, null, size)` makes a giant.
- `film/cine.js` (use `EP=cine,ep2`): light shafts, streaks, camera motion blur, per-scene grading keys, nebula sky, fire/shell/helix/wave effects; `hold()` in ep2 = bullet-time orbit.

### หนังสู้ ตอน 3 (จบ) `fight/film/ep3.js`
- เซ็นริ + เอสเทอร์ (อาจารย์พลังเวลา ไม่แก่ ไม่มีเครา อาวุธคือลูกบาศก์เวลา 8 ชิ้น) สู้กาลสูญ จบแบบชนะแต่เซ็นริเสียสละ เหลือดาบปักไว้
- เรนเดอร์: `EP=cine,ep3 THREE=... node render2.js <out> <worker> <workers> 1920 1080`
- เจ้าของบอกว่าเอฟเฟกต์ตอน 2 "รกไปนิดนึง" ตอน 3 จึงลดแสงแฟลร์/ชั้นเอฟเฟกต์ (`CINE.gk`, ฟังก์ชัน `HIT`)
- `FILM.frz` = หยุดเวลาเอฟเฟกต์, `act.frz` = หยุดตัวละคร, `act.wt` = ย้อนเวลาตัวละคร

### ตอน 3 ฉบับยาว `fight/film/ep3b.js` (3:12 นาที)
- เจ้าของขอ: กาลสูญเก่งขึ้น ร่างยักษ์แค่ฉากเปิด สู้ 3-4 นาที พลังคือลูกพลังจากมือ คลื่นพลัง กระสุนหมัดเวท; เอสเทอร์สู้เคียงข้างตลอดและเป็นคนเสียสละตอนจบ (เซ็นริรอด)
- เรนเดอร์: `EP=cine,ep3b ... render2.js`; คิวบู๊เขียนเป็นข้อความสั้นผ่านคลาส `Duel` เช่น `'A dr b .3 .2|V cr h .3 .4 !'` (ใคร ท่า ผล มุมหมุน ระยะดัน, ! = จังหวะใหญ่; ผล b=กัน p=ปะทะ d=หลบ h=โดน w=กำแพงลูกบาศก์)
- ช่วงที่ไม่มีช็อตกล้องจะถูกอุดอัตโนมัติท้ายไฟล์ และกล้องถอยหนีตัวละครเอง
- ฉบับตอนจบแพ้: `fight/film/ep3c.js` (3:14) เจ้าของเลือกให้เซ็นริกับเอสเทอร์แพ้: เกือบชนะแล้วพลิก, เริ่มอลังการจบเงียบ, กาลสูญชนะเด็ดขาด เหลือดาบปักบนลาน; หมัดทุกลูกเป็นพลังเวทโปร่งแสงมีวงเวทที่ข้อมือ (เจ้าของขอ)
- เรนเดอร์เฉพาะบางเฟรม: `LIST=ไฟล์เลขเฟรม` ; หาเฟรมที่มีหมัดด้วยโหมด `fists`, หาจุดตัดกล้องด้วย `cuts`; เสียงแบ่งท่อนด้วย `CHUNK=วินาทีเริ่ม,จบ`
- ฉบับเร็วและแสงสีเต็มลาน: `fight/film/ep3d.js` (3:03) เจ้าของบอกว่าฉากเร็ว ๆ "แสงสีโหดก็ไม่สุด" จึงเพิ่ม: เวลาช่วงบู๊เร็วขึ้น 1.35 เท่า (`FAST`), คลื่นแสงบนพื้นทุกครั้งที่ปะทะ, เสาแสง 12 ต้น, เส้นความเร็ว, ก้าววาบทิ้งเงา, ตัดกล้องถี่ขึ้น และฉากใหม่เส้นแสงรูปดาวทั้งลาน (`FILM.star`)
- ตัวละครใหม่ `fight/film/kazechar.js` (ฮายาเตะ นักดาบสายลม ศัตรูคนใหม่ ไม่ใช่มนุษย์แต่รูปร่างเหมือนคน สวมหน้ากากอสูรขาว มีเขา เขี้ยว ตาเหลือง ตามที่เจ้าของสั่ง เงียบ เสื้อคลุมเทา ผ้าพันคอแดง ลมขาวแซมใบไม้แดง ไม่มีใครเห็นตอนชักดาบ ไม่มีจุดอ่อน) คลิปเปิดตัว `kaze.js` (`EP=cine,kazechar,kaze`) ภาพแผ่นตัวละคร `EP=cine,kazechar,kazesheet,kaze` ชื่อฮายาเตะผู้ช่วยตั้งให้ เจ้าของยังไม่ได้ยืนยัน
- `fight/film/kaze2.js`: second, much bigger Hayate intro (army of 330, blood-red sky, giant, mask spirit). Render with `EP=cine,kazechar,kaze2`. Owner said the first one (`kaze.js`) was "not epic, not cool": fill the frame, large enemy counts, strong colour change.
- `fight/film/kaze3.js` (v3, 3:00, 10800 frames; v1 2:30 and v2 are in git history): Hayate vs Kalasoon, owner chose: Hayate wins, bamboo grove then through into another dimension, every fighting style mixed because the two are almost equal. Render with `EP=cine,kazechar,kaze3` (over an hour with 4 workers). Seeded blow strings `gen(n,seed,ka,kv)` feed the `Duel` class. v2 follows the owner's feedback that v1 had too much close combat: about 1/5 close range, the rest are `mv*` techniques (Hayate: leaf blades + tornado, eight wind shadows, crescent moon, six flying blades; Kalasoon: hundred-fist doors, sky-crushing palms, black sun, fist gatling / serpent / wall). No technique names on screen, advantage swaps constantly, Hayate wins. v3: owner said v2 was less exciting than the other episodes (weak impact, slow, moves alike) and asked for explosions and black-and-white flashes: faster pace, longer freeze on heavy hits, `IMP` ink impact frames, `NUKE`/`BLAST`/`CHAIN`/`RUPT` explosions, new set pieces (floor eruption, explosions behind his back, cutting a giant ball, sky juggle, mines, drag, blade dome, final clash).

### Tournament (next series)
- Owner wants a 3-round knockout, 8 fighters: Hayate + Kalasoon (kept) + 6 new ones. No other game characters. Champion: chosen by us, do NOT reveal it to the owner beforehand. Owner asked to see pictures of the 6 new fighters first, clips only after approval.
- New fighters are in `fight/film/tourchar.js`: `rainam` กราวิส (gravity, empty robe), `asura` อุมบรา (darkness and shadow, replaces the fire spear fighter; model lives in `asurachar.js`, load it before `tourchar`), `molong` ดราโกมีร์ (ink dragon), `rewadee` อิโซลด์ (soul chains), `kangsadan` แคมปานัส (great bell), `panngao` วิเทรียส (mirror clones). Owner asked for European-style names (ids in the code keep the old names); these are proposals.
- Pictures: `EP=cine,asurachar,tourchar,toursheet node render2.js <out> 0 1 1920 1080 <ticks>` with ticks i*360 + 78/158/228/268/355, then `sheet/mk.py` and `sheet/shot.js` run from the folder with the pictures.

### ตัวร้ายใหม่ อสุรเงา (`fight/film/asurachar.js`)
- เจ้าของสั่งให้ตัวนี้ลงทัวร์นาเมนต์แทนตัวหอกไฟ ใช้โมเดลนี้ (ตัวที่ปั้นเลียนแบบถูกลบแล้ว) ภาพใหญ่ในการ์ดคือ `hero` จาก `asurarender.js` ก๊อปเป็น `t715.jpg`
- เจ้าของเลือกเอง: ตัวร้ายธาตุมืด+เงา สายหมัดหนัก มีแขนเงายักษ์ 4 แขน ท่า หมัดหกกร / เหยียบเงา / คลื่นทมิฬ / ไม้ตายหมัดกลืนตะวัน ตอนนี้มีแค่โมเดลกับภาพนิ่ง ยังไม่ได้ทำท่าเคลื่อนไหว เจ้าของยังไม่ได้ติชมหน้าตา
- `CHARS` id `asura` (โหลดหลัง `anim3d`): ใช้ `new Act(CHARS.findIndex(c => c.id === 'asura'))` ได้เหมือนตัวอื่น; `new ShadowArm(ขนาด, ข้าง 1/-1, กำ 1/แบ 0).set(ไหล่, ข้อมือ, ทิศศอก, ทิศฝ่ามือ, ทิศมือ)` เรียกทุกเฟรมเพื่อขยับแขนเงา; `DarkFlame` = ไฟดำ (หันเข้ากล้องและเลื่อน `uniforms.t` เอง)
- `asurashots.js` = ท่าโพส (`AP`) ฉาก และเอฟเฟกต์ `darkBeam`, `DARKORB` อยู่ใน IIFE และซ่อนฉากเดิม ใช้กับภาพนิ่งเท่านั้น ถ้าจะใช้ในหนังให้คัดลอกฟังก์ชันออกไป
- เรนเดอร์ภาพ: `THREE=... node fight/film/asurarender.js <out> hero,punch 1920 1080` (ฉาก: hero sheet face punch stomp beam ult)

## ทัวร์นาเมนต์ คู่ที่ 1: ฮายาเตะ vs ดราโกมีร์ (3:00 นาที)

- **ห้ามบอกเจ้าของล่วงหน้าว่าคู่ต่อไปใครชนะ** (เขาอยากลุ้น) คู่นี้จบแล้ว: ฮายาเตะผ่านเข้ารอบ
- ลำดับไฟล์: `EP=cine,kazechar,asurachar,tourchar,arena,fightkit,inkkit,tour1a,tour1e,tour1b,tour1c,tour1d,tour1` (10,800 เฟรม 60 fps)
- `arena.js` โคลอสเซียม, `fightkit.js` เครื่องมือฉากสู้ (`FKIT`), `inkkit.js` หมึก/คลื่น/มังกร/ภาพหมึกทั้งจอ (`INK`) ใช้ซ้ำกับคู่ต่อไปได้
- `tour1.js` ฉากเปิด 8 คน, แสง (`LOOKS`), ท่าของดราโกมีร์; `tour1a` ใบมีดหมึกถึงฝูงนก; `tour1e` ประตูหมึก 8 บานกับรอยฟันร้อยเส้น; `tour1b` โลกหมึก คลื่นยักษ์ เสาหิน ร่างหมึก 4 ตัว; `tour1c` มังกรกลางคืน; `tour1d` สามสี ดาบลม กรอบภาพ ฉากจบ
- ความเห็นจากคลิปก่อนที่แก้ในคู่นี้: ท่าทางแข็ง (ชั้นสปริงใน `anim3d.js`, `a.flow = 1`) และไฟบางดวงจ้าเกิน (`CINE.soft`)
- คู่ต่อไป: 2) อุมบรา vs อิโซลด์ 3) กาลสูญ vs แคมปานัส 4) กราวิส vs วิเทรียส

## ทัวร์นาเมนต์ คู่ที่ 2: อุมบรา vs อิโซลด์ (2:08 นาที)
- ผู้ชนะ: อุมบรา (ความลับ ห้ามบอกเจ้าของก่อนดู) — ตัวจริงของเขาคือ "เงา" ร่างที่ล้มเป็นแค่เปลือก
- ไฟล์: `flow2.js` (ระบบท่าทางใหม่ เปิดด้วย `a.mo = 1`: มือวิ่งเป็นโค้งรอบไหล่ สะโพกนำมือ ข้อศอก/ข้อมือ/ส้นเท้าขยับ),
  `umbkit.js` (แขนเงา 4 แขน `X.Arms`, โซ่จริง `X.Whip`, โซ่พุ่ง `X.bolt`, กองทัพเงา `X.soldier`, เงาที่ขยับเอง `X.shade`, แดนดวงตา/ทะเลวิญญาณ),
  `tour2_head.js` + `mk2.py` → `tour2.js` (ฐาน; แก้ที่ `tour2_head.js` แล้วรัน `python3 mk2.py`), ฉาก `tour2a, tour2b, tour2c, tour2w, tour2d`
- เรนเดอร์: `EP=cine,kazechar,asurachar,tourchar,arena,fightkit,inkkit,flow2,umbkit,tour2a,tour2b,tour2c,tour2w,tour2d,tour2`
  ทำที่ 1280x720 60fps (~4 เฟรม/วินาที รวม 4 worker) แล้วขยายเป็น 1080p เพราะเจ้าของให้เวลา 50 นาที
- คู่ต่อไป: 3) กาลสูญ vs แคมปานัส 4) กราวิส vs วิเทรียส

## ทัวร์นาเมนต์ คู่ที่ 3: กาลสูญ vs แคมปานัส (1:41 นาที)
- ผู้ชนะ: กาลสูญ แบบเด็ดขาด ไม่มีพลิก (ความลับ ห้ามบอกเจ้าของก่อนดู)
- ไฟล์: `bellkit.js` (`BKIT`: เสียงระฆัง คลื่นเสียง กำปั้นยักษ์ `X.fist`/`X.fists` ประตู `X.door` ระฆังยักษ์ 8 ใบ `X.GB` โลกในระฆัง `X.inside`),
  `tour3_head.js` + `mk3.py` → `tour3.js` (แก้ที่ head แล้วรัน `python3 mk3.py`), ฉาก `tour3a` (เปิดถึงร้อยประตู), `tour3b` (งูระฆัง โซ่ สุริยะดำ ระฆังครอบ),
  `tour3c` (โลกในระฆัง: ระฆัง 8 ใบ, คลื่นกำปั้น, ร่างวิญญาณยักษ์, สู้บนระฆังแกว่ง, หมัดเดียวทะลุ 12 ประตู, จบ)
- เรนเดอร์: `EP=cine,kazechar,asurachar,tourchar,arena,fightkit,flow2,bellkit,tour3a,tour3b,tour3c,tour3` 6,088 เฟรม 60 fps
  ที่ 1280x720 แล้วขยายเป็น 1080p (เจ้าของให้เวลา 50 นาที)
- `render2.js ... check` พิมพ์เลขเฟรมที่แต่ละฉากเริ่มแล้ว; กำปั้นที่ใส่เองต้องมี `t0: FILM.t` ไม่งั้นมองไม่เห็น
- รอบแรกครบ 4 คู่และจับฉลากแล้ว · รอบรองคู่ที่ 1 (อุมบรา vs ฮายาเตะ): `fight/film/semi1_head.js` + `semi1a/b/c/c2/d/e.js`
  (`mk5.py` สร้าง `semi1.js`) ลำดับ EP: cine,kazechar,asurachar,tourchar,arena,fightkit,inkkit,flow2,umbkit,semi1a,semi1b,semi1c,semi1c2,semi1d,semi1e,semi1
- รอบรองคู่ที่ 2 (กราวิส vs กาลสูญ): `fight/film/semi2_head.js` + `semi2a/b/c/cc/d/dc/dd/e.js` (`mk6.py` สร้าง `semi2.js`) ลำดับ EP:
  cine,kazechar,asurachar,tourchar,arena,fightkit,flow2,bellkit,gravkit,semi2a,semi2b,semi2c,semi2cc,semi2d,semi2dc,semi2dd,semi2e,semi2
- คู่ต่อไป: ชิงชนะเลิศ (รอเจ้าของสั่ง) จังหวะเร็วสลับช้าปรับที่ PACE/LO และ `ramp` ในไฟล์ head

## ทัวร์นาเมนต์ คู่ที่ 4: กราวิส vs วิเทรียส (ฉบับแก้ 3:34 นาที)
- เครื่องมือกลาง `fight/film/gravkit.js` (หลุมดำ เงาสะท้อนบนน้ำ บานกระจก ฝูงเศษกระจก แผ่นพื้นลอย หิน คาไลโดสโคป)
- `tour4_head.js` + `mk4.py` → `tour4.js` (แก้ที่ head แล้วรัน `python3 mk4.py`), ฉาก `tour4a` `tour4b` (สนาม),
  `tour4c` `tour4c2` `tour4d` (โลกกระจก), `tour4e` (อวกาศและตอนจบ)
- เรนเดอร์: 12,826 เฟรม (ฉบับแรก 9,894) 60 fps ที่ 1920x1080 แท้, เสียงแบ่งก้อนละ 15 วินาทีด้วย `CHUNK=เริ่ม,จบ`
- ข้อควรระวัง: closure ที่ทำงานทีหลังห้ามใช้ตัวแปร `t` ที่เปลี่ยนได้ ต้องเก็บเป็น const ก่อน

## ทัวร์นาเมนต์ รอบชิงชนะเลิศ: ฮายาเตะ vs กราวิส (ฉบับที่ 4, 3:41 นาที)
- ห้ามบอกผู้ชนะในแชตหรือคำบรรยายคลิปก่อนเจ้าของดู
- ไฟล์: `fight/film/final_head.js` + `final1.js`…`final15.js` (`mk7.py` สร้าง `final.js`), เครื่องมือ `finkit.js`, `finfx.js`,
  `finform.js` (ร่างลมเขียว, ร่างคอสมิก, มังกรลม `XX.dragon`) และ `finduel.js` (ดวลพลังระยะไกล `XX.range` → swarm, thread, saw, white, binary, jet, still, press, volley, cage, swords, cut, torn, clash, wyrm)
- ลำดับ EP: cine,kazechar,asurachar,tourchar,arena,fightkit,flow2,bellkit,gravkit,finkit,finfx,finform,finduel,final1,…,final7,final15,final8,…,final11,final13,final14,final12,final
- เรนเดอร์: `render2.js <out> <worker> <workers> 1920 1080` (ตัวแปร `MIN`/`MAX` กำหนดช่วงเฟรม) เสียง: `CHUNK=a,b … 320 180 audio`
- `finfx.js` เพิ่ม: `gale`/`thrust` (คลื่นแทงลม), `scar`/`hurt`/`quake` (ดาเมจ), `motes` (ละอองแสง), `nocti` (น้ำเรืองแสง),
  `crown` (มงกุฎน้ำ), `galaxy`, `rays`, `path` (กล้องไหลไม่ตัด), `beats` (เวลาของแต่ละหมัดใน `brawl`)
- ช็อตกล้องที่สั้นกว่าราว 10 เฟรมจะถูกรวมกับช็อตข้าง ๆ อัตโนมัติ (ระบบ readable pace ใน head) ให้ตั้งช็อตยาวกว่านั้น
- ปมภาคต่อ: วงแหวนที่แตกชี้ไปทางเดียวกัน ท้องฟ้าแยก และดวงตายักษ์มีรอยบากแปดช่อง
- หลังเรนเดอร์ให้ไล่หาเฟรมเสียก่อนรวมคลิป (เฟรมเดี่ยวที่ต่างจากเฟรมก่อนและหลังมาก และเฟรมรอบรอยตัด) เรื่องนี้เจอ 18 เฟรม:
  หินหรือก้อนบังกล้อง 1 เฟรม, ม่านขาวตอนโดมแรงกระแทกผ่านกล้อง, ฉากหลังพลิกก่อนตัด แก้โดยใช้เฟรมข้างเคียงแทน (ยังไม่ได้แก้ในโค้ด)
- **ฉบับที่ 4** ใช้ลำดับ EP: cine,kazechar,asurachar,tourchar,arena,fightkit,flow2,bellkit,gravkit,finkit,finfx,finform,finduel,**finv4**,
  final1,20,3,21,4,5,22,26,23,6,8,9,14,24,25,final (ไฟล์ final2, 7, 10–13, 15 เป็นของฉบับที่ 3 ไม่ได้โหลดแล้ว; ฉบับที่ 3 เต็มอยู่ในประวัติ git)
- เนื้อหาไฟล์ใหม่: 20 = ฝูงหลุมดำ/ใบเลื่อย/สนามนิ่ง/หลุมขาว + ฟ้าโค้ง · 21 = ขอบเวลา + หมัดค้าง · 22 = กรงขอบฟ้า, แปลงร่าง, ฟันผ่าขอบฟ้า, ร่างคอสมิก ·
  26 = ดวลร่างแท้ · 23 = กลืนดาว + ปีกพันดาบ · 24 = หลุมดำยักษ์, ดาบยักษ์มังกร, โดนจับมือเดียว, คาตานะหัก · 25 = กำลมเป็นดาบ, ดาบสุดท้าย, บทส่งท้าย
- `finv4.js`: `XX.edge` (เส้นฟันคมกริบยักษ์ อัตโนมัติทุก swing ในร่างลม ปิดด้วย `XX.fsl=0`), `XX.BL` (ดาบลม 460 เล่ม), `XX.moon`/`XX.MP` (ดวงจันทร์แตก),
  `XX.SC` (จอแตกเป็นกระจก), `XX.lring`/`XX.beat` (วงแสงกับเสียงหัวใจ), `XX.GS` (ดาบยักษ์), `XX.ws`/`XX.WU` (ดาบลมในมือ), `XX.stump` (คาตานะหัก),
  `XX.lane` (ถนนลม), `XX.GX` (กราวิสเงา 4 ร่าง), `AR.gapOn` (อัฒจันทร์หายเป็นแถบ), `XX.HU.ct/cn/co` (ฟ้าแยกเป็นสองซีก)
- ข้อควรระวัง: ค่าที่ตั้งตรง ๆ ตอนโหลดฉาก (ไม่ได้อยู่ใน `on(เวลา, …)`) มีผลทั้งเรื่อง ฉากหลังทับฉากหน้าได้ เคยทำให้ปีกพันดาบกับเส้นฟันยักษ์หายไปเงียบ ๆ
- เสียงเต้นหัวใจ (`XX.beat`) มีเสียงกลาง 200–420 Hz ผสม เพราะลำโพงไอแพดกับไอโฟนเล่นเสียงต่ำกว่า 150 Hz แทบไม่ได้
- เรนเดอร์หลายตัวพร้อมกันต้องมีการจองเฟรม (ไฟล์ล็อกต่อเฟรม) ไม่งั้นทำซ้ำกัน · 4 ตัวได้ราว 170 เฟรมต่อนาที ทั้งเรื่องราว 80 นาที
- ฉบับที่ 4 แก้เฟรมเสียจากภาพที่เรนเดอร์แล้ว 24 เฟรม (ใช้เฟรมข้างเคียงแทน ยังไม่ได้แก้ในโค้ด) และเรนเดอร์ใหม่ 8 เฟรมหลังแก้โค้ด (แผ่นพื้นลอยชนกล้องใต้หลุมดำยักษ์)

## รอบชิงชนะเลิศ ฉบับที่ 5 (4:39 นาที, 16,764 เฟรม)
- ลำดับ EP: …gravkit,finkit,finfx,finform,finduel,finv4,**finv5**, final1,20,**27**,3,21,4,**28**,5,22,26,23,**29**,6,8,**31**,9,**32**,14,**30**,24,25,final
- เนื้อหาไฟล์ใหม่: 27 = โดนก่อนต่อยทีหลัง · 28 = กะพริบตา · 29 = ซูเปอร์โนวา ↔ ดาบหยุดลม · 31 = ฟันข้ามมิติ (`XX.sc31` เรียกจาก final9) ·
  32 = บุปผาสายลม → โลกในกำมือ → ฟันจอ (ต่อเข้าต้น final14) · 30 = ฟันเสียง → พับโลก ↔ วิหคสายลม · 25 = ตอนจบใหม่ ผ่าตัวเป็นสองซีกแล้วสลายเป็นดาว
- `finv5.js`: `XX.pcut` (ภาพทั้งจอขาดแล้วเลื่อน), `XX.eyeOn` (สนามในลูกตา), `XX.FD`/`foldP` (พับสนาม), `XX.HB` (ผ่าตัวสองซีก + `ds` สลาย),
  `XX.starOut` (ละอองดาวจากผิวตัว), `XX.rift` (รอยแยกมิติ), `XX.flower`, `XX.bird`, `XX.wline` (เส้นคลื่นเสียง), `XX.silence()`/`XX.sound()`
  (ปิดเสียงแล้วคืนเสียงทั้งหมดในครั้งเดียว), `XX.GB` (โลกในลูกแก้ว), `XX.Vm` (ฮายาเตะจิ๋ว), `XX.Cg` (กราวิสยักษ์), `XX.hang` (หยุดเอฟเฟกต์ทุกตัว)
- จานแสงของกราวิส (`finform.js`) จางลงเองตรงที่บังหัว
- เรนเดอร์ 4 ตัวใช้ราว 110 นาที เสียงแบ่ง 3 ชุดพร้อมกันราว 6 นาที รวมคลิปราว 6 นาที
- **แก้บางฉากโดยไม่เรนเดอร์ทั้งเรื่อง (ฉบับ 5.1):** เรนเดอร์เฉพาะช่วงด้วย `MIN`/`MAX` แล้วต่อเฟรมกับเสียง (735 ตัวอย่างต่อเฟรม, crossfade 60 ms) ตรงรอยตัดภาพหรือจอขาวเต็ม
  เลขเฟรมของสองรอบเลื่อนไม่เท่ากัน (จังหวะค้างตอนโดนขึ้นกับการสุ่ม) ต้องเทียบจาก marks ทุกครั้ง
