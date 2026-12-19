# Matrix Station Website (ต้นแบบตรวจภายใน)

เว็บไซต์ต้นแบบของ **Matrix Station** (แบรนด์แม่ของ **LabMatrix 360°**, **HealthLiving 360°** และ **Wendy AI**) พัฒนาด้วย **React 19 + Vite + Tailwind CSS v4** โดยใช้โลโก้เดิม `M×S | MATRIX STATION` และธีมสีกรมท่า `#0C1A2F` คู่ทอง `#8A6212` / `#E0B054`

> **สถานะเนื้อหา:** ใช้สำหรับตรวจภายในทีมเท่านั้น ข้อมูลในหน้าเว็บเป็นตัวอย่างสมมติทั้งหมด และข้อความด้านสุขภาพ/PDPA **รอตรวจทานโดย General Counsel** ก่อนเผยแพร่เชิงพาณิชย์

## โครงสร้าง Branch ในคลังนี้

| Branch | เนื้อหา | การใช้งาน |
|---|---|---|
| `main` | ไฟล์หน้าเว็บที่ build แล้ว (`index.html`, `assets/`, `images/`, `.nojekyll`) | ใช้เปิด **GitHub Pages** โดยตรง (`Settings → Pages → main / (root)`) |
| `source` | ซอร์สโค้ด React + Vite, `public/`, เอกสาร `docs/`, `DESIGN.md`, `LICENSES.md` | ใช้สำหรับนักพัฒนา clone ไปแก้ไขและ build ใหม่ |

## ความต้องการของระบบ

- **Node.js** เวอร์ชัน 20 ขึ้นไป (แนะนำ LTS)
- **npm** (มาพร้อม Node.js)
- **Git**

## วิธีติดตั้งและรันในเครื่อง (Local Development)

```bash
# 1. ดึงซอร์สโค้ดจาก branch source
git clone -b source https://github.com/kpxintelligence/matrix-station-preview.git
cd matrix-station-preview

# 2. ติดตั้งแพ็กเกจ
npm install

# 3. เปิดโหมดพัฒนา (Dev Server)
npm run dev
```

เปิดเบราว์เซอร์ที่ URL ที่ Vite แสดง (โดยทั่วไปคือ `http://localhost:5173/`)

## คำสั่งที่ใช้บ่อย

| คำสั่ง | หน้าที่ |
|---|---|
| `npm run dev` | เปิดเซิร์ฟเวอร์พัฒนาแบบอัปเดตหน้าเว็บทันที |
| `npm run typecheck` | ตรวจสอบชนิดข้อมูล TypeScript (`tsc --noEmit`) |
| `npm run build` | สร้างไฟล์หน้าเว็บพร้อมใช้งานไว้ที่โฟลเดอร์ `dist/` |
| `npm run preview` | ทดลองเปิดดูไฟล์ที่ build แล้วใน `dist/` |
| `npm run design:check` | ตรวจสอบคุณภาพหน้าจอและ Contrast ด้วย `impeccable` |

## วิธีเปิดใช้งาน GitHub Pages

1. ไปที่ **Settings → Pages** ของ repository นี้
2. ตรง **Source** เลือก **Deploy from a branch**
3. เลือก branch **`main`** และโฟลเดอร์ **`/ (root)`** แล้วกด **Save**
4. รอประมาณ 30–60 วินาที แล้วเปิดที่ `https://kpxintelligence.github.io/matrix-station-preview/`

## วิธีนำไฟล์ที่แก้ไขไปอัปเดตบน `main` (Deploy)

โปรเจกต์ตั้งค่า `base: "./"` ใน `vite.config.ts` และใช้ path รูปภาพแบบสัมพัทธ์ (`./images/board/...`) จึงนำไปวางได้ทั้ง **GitHub Pages**, **Cloudflare Pages**, หรือ **Hostinger**

```bash
# สร้างไฟล์ build ใหม่
npm run typecheck && npm run build
touch dist/.nojekyll
```

จากนั้นอัปโหลดไฟล์ทั้งหมด **ข้างในโฟลเดอร์ `dist/`** ขึ้น branch `main` (หรือ `public_html/` บน Hostinger)

## เอกสารและสัญญาอนุญาต

- เอกสารการวางแผน 6 ฉบับอยู่ในโฟลเดอร์ `docs/` (บน branch `source`)
- แนวทางดีไซน์และโทเคนสี: `DESIGN.md`
- สัญญาอนุญาตโอเพนซอร์สที่ใช้เชิงพาณิชย์ได้ (MIT, ISC, OFL-1.1, Apache-2.0): `LICENSES.md`
