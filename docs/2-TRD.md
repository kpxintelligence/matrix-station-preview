# 2. TRD — เครื่องมือและสถาปัตยกรรมทางเทคนิค

## ชุดเทคโนโลยีที่ใช้ (ตรวจสัญญาอนุญาตเชิงพาณิชย์แล้วทุกตัว)
- **Web Engine:** Vite 8 + React 19 + TypeScript (`MIT`) — build เป็นไฟล์เว็บนิ่ง (`dist/`) เปิดเร็ว รองรับ **Hostinger** ทุกแพ็กเกจ
- **Styling & UI:** Tailwind CSS v4 (`MIT`) + shadcn/ui บน Radix UI Primitives (`MIT`) + class-variance-authority (`Apache-2.0`) + tailwind-merge (`MIT`)
- **Icons & Fonts:** Lucide Icons (`ISC + MIT`) + Fontsource IBM Plex Sans Thai & Inter (`MIT / OFL-1.1`, ฝังฟอนต์ในเครื่อง ไม่เรียก Google Fonts ดีต่อความเร็วและ PDPA)
- **Form & Interaction:** React Hook Form (`MIT`) + Zod (`MIT`) + Sonner (`MIT`) + Motion (`MIT`)

## โฮสติ้งและการติดตั้ง (Hostinger)
- **รูปแบบไฟล์ส่งมอบ:** Static HTML/CSS/JS ในโฟลเดอร์ `dist/`
- **รองรับ Hostinger:** ทุกแพ็กเกจ (Web Hosting / Business / Cloud / Static)
- **การรับฟอร์มเมื่อขึ้นจริง:** `[ต้องถามเจ้าของ]` เลือกใช้ PHP Mail/SMTP บน Hostinger (ถ้าใช้ Shared/Business Hosting) หรือ Webhook ไปยังระบบ CRM/อีเมล
- **ระบบวัดผล:** `[ต้องถามเจ้าของ]` เลือกตัววัดผลที่ไม่ส่งข้อมูลสุขภาพออก (ตามหลักข้อ 04 ของ Matrix Station)
