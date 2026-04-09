# SmartGroup Forest 🌲✨

แอปพลิเคชันสำหรับสุ่มจัดกลุ่มนักศึกษาที่มาในธีมป่าไม้ที่สวยงามและใช้งานง่าย

## ฟีเจอร์เด่น
- 🌲 **Forest Theme**: ดีไซน์สวยงาม สบายตา พร้อมเอฟเฟกต์แสงแดดและใบไม้ร่วง
- 🎲 **Smart Random**: สุ่มกลุ่มได้อย่างรวดเร็วและเป็นธรรม
- 📄 **File Import**: รองรับการนำเข้าข้อมูลจากไฟล์ Excel (.xlsx) และ CSV
- 📊 **Export Options**: สามารถส่งออกผลลัพธ์เป็นไฟล์ PDF และ Excel ได้ทันที
- 💾 **Auto Save**: บันทึกข้อมูลวิชาและรายชื่อไว้ในเครื่องอัตโนมัติ (Persistence)

## วิธีการ Deploy บน Netlify ผ่าน GitHub

1. **สร้าง Repository บน GitHub**:
   - สร้าง Repo ใหม่บน GitHub ของคุณ
   - Push โค้ดทั้งหมดนี้ขึ้นไปยัง Repo นั้น

2. **เชื่อมต่อกับ Netlify**:
   - ไปที่ [Netlify Dashboard](https://app.netlify.com/)
   - คลิกปุ่ม **"Add new site"** -> **"Import an existing project"**
   - เลือก **GitHub** และเลือก Repository ของคุณ

3. **ตั้งค่า Build Settings** (Netlify จะตรวจจับจาก `netlify.toml` ให้อัตโนมัติ):
   - **Build Command**: `npm run build`
   - **Publish directory**: `dist`

4. **คลิก Deploy**:
   - รอสักครู่ ระบบจะทำการ Build และสร้าง URL สำหรับเข้าใช้งานให้คุณทันที!

## เทคโนโลยีที่ใช้
- React 19
- Vite
- Tailwind CSS
- Framer Motion (Animations)
- Lucide React (Icons)
- XLSX & PapaParse (Data Handling)
- Zustand (State Management)
