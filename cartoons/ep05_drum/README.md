# ตอนที่ 5: เพลิงกลอง ปะทะ ศิลาจันทร์ (อนิเมะ 2D โค้ดล้วน)
120 วิ, 1080x1920, 60fps จริง ทุกท่าเป็นฟังก์ชันต่อเนื่องของเวลา จึงไม่กระตุก ตัวละครและเรื่องเป็นของเราเอง
- `lib.js` เครื่องมือวาด/ระเบิด/แสง, `chars.js` ตัวละคร, `bg.js` ฉากซ้อนชั้น, `film.js` คิว 32 ช็อต+ซับ, `audio.py` เพลงและเสียงประกอบสังเคราะห์, `voice.py` เสียงพากย์
- ต้องมี `npm i @napi-rs/canvas` แล้วตั้ง `NC=<โฟลเดอร์ node_modules>`
- ดูเฟรม: `SCALE=.5 node render.js still <dir> 8,24.8` พรีวิว: `SCALE=.5 FPS=30 node render.js video p.mp4 0 30`
- ตัวเต็ม: `python3 voice.py <v>; cp <v>/lines.json .; ./render_all.sh <work> <v> out.mp4`
