import { ChevronRight } from "lucide-react"

const AUDIENCE_CARDS = [
  {
    id: "clinic",
    badge: "LabMatrix 360° · กำลังพัฒนา",
    title: "สำหรับเจ้าของคลินิกและสถานพยาบาล",
    summary:
      "เปิดบริการตรวจสุขภาพในแบรนด์ของคุณเอง ตั้งแต่จัดชุดตรวจ ตั้งราคา หน้าร้านใน LINE จนถึงส่งแล็บและสรุปรายได้",
    bullets: [
      "White Label ใช้ชื่อและโลโก้ของคลินิกเอง",
      "รองรับ 100 / 200 / 300 รายการตรวจตั้งต้น",
      "15 โมดูลงานคลินิกตามขอบเขตแคตตาล็อก Rev.04",
    ],
    cta: "ลองเล่นหน้าร้านคลินิก",
    href: "#bento-labmatrix",
    visualCode: "CLINIC · REV.04",
    visualBg: "bg-[#0C1A2F]",
    visualAccent: "text-[#E0B054]",
  },
  {
    id: "property",
    badge: "HealthLiving 360° · กำลังพัฒนา",
    title: "สำหรับผู้พัฒนาโครงการบ้านและคอนโด",
    summary:
      "ยกระดับโครงการด้วยบริการสุขภาพสำหรับลูกบ้านทั้งครอบครัว พร้อมบริหารหลายโครงการจากศูนย์กลางโดยแยกข้อมูลชัดเจน",
    bullets: [
      "จัดงาน Health Day ในพื้นที่ส่วนกลางโครงการ",
      "นัดเก็บตัวอย่างถึงบ้านและคลินิกพันธมิตรใกล้โครงการ",
      "งานทางการแพทย์ดูแลโดยผู้ประกอบวิชาชีพที่มีใบอนุญาต",
    ],
    cta: "ดู 3 รูปแบบบริการลูกบ้าน",
    href: "#bento-healthliving",
    visualCode: "RESIDENTIAL · REV.02",
    visualBg: "bg-[#162844]",
    visualAccent: "text-[#E0B054]",
  },
  {
    id: "b2b",
    badge: "Wendy AI · ต้นแบบ",
    title: "สำหรับผู้ซื้อ-ขายและคู่ค้าตลาดกลาง B2B",
    summary:
      "รวมประกาศทรัพย์สินขนาดใหญ่ โรงงาน เครื่องมือแพทย์ สินค้าเกษตร และผู้ร่วมทุน พร้อมทีมอนุมัติและ AI ปกปิดข้อมูล",
    bullets: [
      "AI ลบบ้านเลขที่-ข้อมูลเจ้าของและใช้ภาพเสมือนแทนภาพจริง",
      "ระบบแชร์ประกาศ Affiliate พร้อม AI ช่วยเขียนข้อความ",
      "เครื่องคำนวณสินเชื่อเบื้องต้นในหน้าประกาศ",
    ],
    cta: "ลองสวิตช์ AI & คำนวณสินเชื่อ",
    href: "#bento-wendy",
    visualCode: "MARKETPLACE · PROTOTYPE",
    visualBg: "bg-[#162844]",
    visualAccent: "text-[#E0B054]",
  },
] as const

export function BusinessSolutions() {
  return (
    <section id="audiences" className="bg-white text-[#0C1A2F]">
      <div className="mx-auto max-w-[1180px] border-x border-t border-[#E3E8EE] px-5 py-16 sm:px-10 sm:py-22 lg:px-14">
        {/* Stripe 2-column split header ("ขับเคลื่อนธุรกิจทุกขนาด") */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 className="text-[28px] font-light leading-[1.28] tracking-[-0.02em] text-[#0C1A2F] sm:text-[36px]">
              ขับเคลื่อนธุรกิจทั้ง 3 กลุ่มเป้าหมาย{" "}
              <span className="text-[#55606e]">
                ด้วยระบบที่ออกแบบเฉพาะงานจริง
              </span>
            </h2>
            <div className="mt-6">
              <a
                href="#contact"
                className="group inline-flex items-center gap-1.5 rounded-[6px] bg-[#0C1A2F] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1B2E4B]"
              >
                ปรึกษาขอบเขตโครงการ
                <ChevronRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="max-w-[54ch] text-base leading-relaxed text-[#55606e]">
              Matrix Station ไม่ได้ขายปลีกให้คนทั่วไปโดยตรง
              แต่สร้างโครงสร้างพื้นฐานซอฟต์แวร์ให้คลินิก โครงการที่อยู่อาศัย
              และคู่ค้าธุรกิจนำไปให้บริการในชื่อแบรนด์ของตัวเอง
              โดยขอบเขตส่งมอบจริงกำหนดในสัญญาแต่ละโครงการ
            </p>
          </div>
        </div>

        {/* 3 Editorial Audience Showcase Cards (Stripe Startup/Story row cadence) */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {AUDIENCE_CARDS.map((card) => (
            <article
              key={card.id}
              className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#E3E8EE] bg-white"
            >
              <div>
                {/* Clean Flat Geometric Visual Header (Zero stock photos, zero gradients) */}
                <div
                  className={`relative flex h-36 flex-col justify-between p-5 text-white ${card.visualBg}`}
                >
                  <span className={`text-xs font-semibold ${card.visualAccent}`}>
                    {card.visualCode}
                  </span>
                  <p className="text-lg font-semibold leading-snug text-white">
                    {card.badge}
                  </p>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[#0C1A2F]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#55606e]">
                    {card.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[#E3E8EE] pt-4 text-sm text-[#0C1A2F]">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8862A]"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[#E3E8EE] px-6 py-4">
                <a
                  href={card.href}
                  className="group inline-flex items-center gap-1 text-sm font-semibold text-[#0C1A2F] hover:text-[#0C1A2F]"
                >
                  {card.cta}
                  <ChevronRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
