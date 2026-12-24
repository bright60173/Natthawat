# ตอนที่ 3: เลือดของคุณเคยเป็นดวงดาว (หนังสั้น VFX โค้ดล้วน)
45 วิ, 1080x1920, 30fps เม็ดเลือด → ดาวยักษ์ → แกนยุบ → ซูเปอร์โนวา → หลุมดำ → กำเนิดดาว → โลก → เด็กมองทางช้างเผือก

- ภาพ: เชดเดอร์ GLSL ray-marching ฉากละไฟล์ใน `shaders/` เรนเดอร์ด้วย CPU (Mesa llvmpipe) แสง HDR, bloom, motion blur, เกรนฟิล์ม
- หลุมดำคำนวณทางเดินแสงโค้งแบบ Schwarzschild ต่อพิกเซล พร้อม Doppler ของจานก๊าซ
- โลกใช้แผนที่พื้นผิวของ NASA (ไฟล์จาก npm `three-globe`) ส่วนเมฆและบรรยากาศเป็นโค้ด ไม่มีภาพจาก AI สร้างภาพ
- เพลงและเสียงประกอบสังเคราะห์ใน `music.py`; เสียงพากย์ ElevenLabs (Liam)

ต้องมี: `apt install libegl1 libgl1-mesa-dri libegl-mesa0`, `pip install moderngl numpy scipy pillow`, ffmpeg, Playwright
```
npm pack three-globe   # คัดลอก example/img/earth-{blue-marble.jpg,night.jpg,topology.png,water.png} ไป tex/
python3 ../../tools/hyperframes/voice.py script.json <work>/voice
node caps.js
./render_all.sh <work> <work>/voice/voice.wav out.mp4     # ทำต่อได้ถ้าหลุดกลางทาง
python3 render.py still <dir> 5.5,17.6,24                 # ดูเฟรม
PREVIEW=1 FPS=15 python3 render.py video prev.mp4         # พรีวิวเร็ว
```
ข้อจำกัด: `LP_NATIVE_VECTOR_WIDTH=512` ทำให้ llvmpipe ล่ม ใช้ 256; `pow()` ของเลขติดลบให้ NaN (จอดำ)
ข้อเท็จจริง: เหล็กในตัวเรามาจากดาวมวลมากและดาวแคระขาวที่ระเบิดก่อนระบบสุริยะเกิด (4.6 พันล้านปี); แกนดาวยุบใน <1 วิ; บางดวงเท่านั้นที่เหลือเป็นหลุมดำ (หลายดวงเหลือดาวนิวตรอน)
