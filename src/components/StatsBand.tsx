import { useState } from "react"
import { motion } from "motion/react"

const STATS_ITEMS = [
  {
    id: "platforms",
    value: "3 แพลตฟอร์ม",
    label: "LabMatrix 360° · HealthLiving 360° · Wendy AI",
    detail:
      "แบรนด์แม่ Matrix Station ออกแบบให้ทั้ง 3 ระบบรองรับทั้งการเปิดใช้แยกเฉพาะธุรกิจ และการเชื่อมต่อร่วมกันตามช่วงเวลาของลูกค้า (อยู่ระหว่างพัฒนา · Wendy AI อยู่ในขั้นต้นแบบ)",
  },
  {
    id: "modules",
    value: "15 โมดูล",
    label: "ขอบเขตงานคลินิกตามแคตตาล็อก Rev.04",
    detail:
      "ครอบคลุมตั้งแต่ฐานข้อมูลรายการตรวจ (Product Master), จัดชุดตรวจ, ใบสั่งตรวจ, ติดตามสิ่งส่งตรวจ, รับชำระเงิน จนถึงรายงานการเงินและควบคุมสิทธิ์ผู้ใช้",
  },
  {
    id: "tests",
    value: "100–300",
    label: "รายการตรวจตั้งต้นรองรับ 3 ขนาดคลินิก",
    detail:
      "รองรับตั้งแต่คลินิกขนาดเล็ก (100 Tests), คลินิกขนาดกลาง (200 Tests) ไปจนถึงคลินิกที่มีผู้รับบริการจำนวนมาก (300 Tests) โดยบุคลากรแพทย์เป็นผู้พิจารณาความเหมาะสมทุกครั้ง",
  },
  {
    id: "board",
    value: "9 กรรมการ",
    label: "ผสาน 4 สายงาน การแพทย์ การเงิน อุตสาหกรรม เทคโนโลยี",
    detail:
      "นำโดยคณะกรรมการบริษัท 9 ท่าน ที่มีประสบการณ์จริงด้านศัลยแพทย์หัวใจและทรวงอก การบริหารการเงิน อุตสาหกรรมพลังงาน การตลาด และเทคโนโลยี AI",
  },
] as const

export function StatsBand() {
  const [activeId, setActiveId] =
    useState<(typeof STATS_ITEMS)[number]["id"]>("platforms")
  const active =
    STATS_ITEMS.find((item) => item.id === activeId) ?? STATS_ITEMS[0]

  return (
    <section className="bg-white text-[#0C1A2F]">
      <div className="mx-auto max-w-[1180px] border-x border-t border-[#E3E8EE]">
        {/* Monumental Centered Stripe Statement */}
        <div className="px-5 py-16 text-center sm:px-10 sm:py-24">
          <h2 className="mx-auto max-w-[780px] text-[32px] font-light leading-[1.24] tracking-[-0.02em] text-[#0C1A2F] sm:text-[46px] lg:text-[52px]">
            โครงสร้างเทคโนโลยีพร้อมใช้
            <br className="hidden sm:inline" /> สำหรับธุรกิจสุขภาพและอสังหาฯ ไทย
          </h2>
        </div>

        {/* Interactive 4-Column Horizontal KPI Strip (exact stripe.com/th top accent indicator) */}
        <div
          role="tablist"
          aria-label="ตัวเลขสำคัญของ Matrix Station"
          className="grid border-t border-[#E3E8EE] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#E3E8EE]"
        >
          {STATS_ITEMS.map((item) => {
            const isActive = item.id === active.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className="relative border-b border-[#E3E8EE] px-6 py-8 text-center transition-colors duration-150 hover:bg-[#F7F8FA] lg:border-b-0"
              >
                {isActive && (
                  <motion.span
                    layoutId="stripe-stats-active-line"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 top-0 h-[2px] bg-[#8A6212]"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`block text-[28px] font-normal tabular-nums sm:text-[32px] ${
                    isActive ? "text-[#0C1A2F]" : "text-[#526074]"
                  }`}
                >
                  {item.value}
                </span>
                <span className="mt-2 block text-xs leading-relaxed text-[#526074] sm:text-sm">
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>

        {/* Active KPI Verified Context Row */}
        <div className="border-t border-[#E3E8EE] bg-[#F7F8FA] px-5 py-6 text-center sm:px-10">
          <p className="mx-auto max-w-[68ch] text-sm leading-relaxed text-[#0C1A2F]">
            {active.detail}
          </p>
        </div>
      </div>
    </section>
  )
}
