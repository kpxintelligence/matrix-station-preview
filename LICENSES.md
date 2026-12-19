# รายงานสัญญาอนุญาต Open Source — Matrix Station v2

ตรวจสัญญาอนุญาตจาก GitHub API และไฟล์ `LICENSE` จริงเมื่อวันที่ 18 ธ.ค. 2569 (ทุกตัวใช้เชิงพาณิชย์ได้)

## 1. ชุด Design Skills & Tools ที่ติดตั้งในโฟลเดอร์โครงการ
| คลัง GitHub | ยอดดาว | สัญญาอนุญาต | ตำแหน่งติดตั้งในโครงการ | หน้าที่ |
|---|---:|---|---|---|
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 165,198 | MIT | `.agent/skills/ui-ux-pro-max/` | ฐานความรู้การออกแบบ UI/UX หลายอุตสาหกรรม |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 130,761 | MIT | `.agent/skills/taste-skill/` และ `taste-copywriting/` | หลัก Art Direction, การเขียนภาษาเรียบชัด, กำจัดหน้าจอสไตล์ AI |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 127,960 | Apache-2.0 | `devDependencies` + `.agent/skills/impeccable/` | สกิลออกแบบ UI/UX และตัวตรวจจับ anti-pattern 63 กฎ (`impeccable detect`) |
| [VoltAgent/awesome-claude-design](https://github.com/VoltAgent/awesome-claude-design) | 4,883 | MIT | `vendor/awesome-claude-design/` | รวม 68 แนวทาง `DESIGN.md` สำหรับวางระบบดีไซน์ |
| [bergside/design-md-chrome](https://github.com/bergside/design-md-chrome) | 3,278 | MIT | `tools/design-md-chrome/` | ซอร์ส Chrome Extension พร้อมโหลด (Load unpacked) สำหรับดึง `DESIGN.md` จากเว็บไซต์ |
| [reason-machines/design-skills](https://github.com/reason-machines/design-skills) (`design-motion-principles`) | 9 | MIT (ตรวจจากไฟล์ `LICENSE` จริง) | `.agent/skills/design-motion-principles/` | หลักการออกแบบ Motion (Emil Kowalski / Jakub Krehel / Jhey Tompkins) |

## 2. ชุดไลบรารี React + Vite (Frontend)
| แพ็กเกจ | สัญญาอนุญาต | หน้าที่ |
|---|---|---|
| Vite 8 + React 19 + TypeScript | MIT | ตัวสร้างและ build เว็บนิ่ง (`dist/`) รองรับ Hostinger ทุกแพ็กเกจ |
| Tailwind CSS v4 + tailwind-merge + clsx + CVA | MIT / Apache-2.0 | ระบบจัดวางและสไตล์จากโทเคนใน `DESIGN.md` |
| Radix UI Primitives + shadcn/ui | MIT | คอมโพเนนต์เข้าถึงง่าย รองรับคีย์บอร์ดและ ARIA |
| Motion (`motion/react`) | MIT | แอนิเมชันควบคุมความเร็วและรองรับ `prefers-reduced-motion` |
| React Hook Form + Zod + Sonner | MIT | จัดการฟอร์ม B2B ตรวจสอบข้อมูล และแจ้งเตือน |
| Lucide Icons | ISC + MIT | ไอคอนเส้นคมชัดสีเดียว |
| Fontsource (IBM Plex Sans Thai + Inter) | MIT / OFL-1.1 | ฝังฟอนต์ในเครื่อง ไม่เรียก CDN ภายนอก |
