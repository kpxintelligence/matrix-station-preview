import { ChevronRight } from "lucide-react"

const ECOSYSTEM_STRIP = [
  { label: "LabMatrix 360°", detail: "ซอฟต์แวร์คลินิก", href: "#bento-labmatrix" },
  { label: "HealthLiving 360°", detail: "สุขภาพลูกบ้าน", href: "#bento-healthliving" },
  { label: "Wendy AI", detail: "ตลาดกลาง B2B", href: "#bento-wendy" },
  { label: "LINE White Label", detail: "หน้าร้านในชื่อคุณ", href: "#bento-labmatrix" },
  { label: "Mobile Lab", detail: "เก็บตัวอย่างถึงที่", href: "#bento-healthliving" },
  { label: "PDPA First", detail: "แยกข้อมูลสุขภาพ", href: "#architecture" },
] as const

export function HeroStage() {
  return (
    <section id="top" className="bg-white text-[#0C1A2F]">
      <div className="mx-auto max-w-[1180px] border-x border-[#E3E8EE]">
        {/* Main Hero Canvas */}
        <div className="relative overflow-hidden px-5 pb-12 pt-12 sm:px-10 sm:pb-16 sm:pt-20 lg:px-14 lg:pb-20 lg:pt-24">
          {/* Flat architectural contour lines on desktop right edge (zero gradients) */}
          <svg
            viewBox="0 0 480 420"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 top-0 hidden h-full w-[460px] lg:block"
          >
            <path
              d="M110 -20 C 210 110, 290 210, 390 440"
              stroke="#E3E8EE"
              strokeWidth="1.5"
            />
            <path
              d="M150 -20 C 250 115, 330 220, 425 440"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <path
              d="M190 -20 C 290 120, 365 230, 460 440"
              stroke="#E3E8EE"
              strokeWidth="1.5"
            />
            <path
              d="M235 -20 C 330 125, 400 235, 490 440"
              stroke="#B8862A"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            <circle cx="290" cy="146" r="4" fill="#B8862A" />
            <circle cx="352" cy="248" r="3.5" fill="#0C1A2F" />
            <circle cx="222" cy="86" r="3" fill="#B8862A" />
          </svg>

          <div className="relative z-10 max-w-[820px]">
            {/* Stripe-style micro-stat eyebrow */}
            <p className="text-sm font-medium text-[#0C1A2F]">
              ระบบนิเวศ B2B ของ Matrix Station:{" "}
              <span className="font-normal tabular-nums text-[#55606e]">
                3 แพลตฟอร์ม · 15 โมดูลงานคลินิก · 5 หมวดตลาดกลาง
              </span>
            </p>

            {/* Stripe-style Two-Tone Light-Weight Display Headline (clear in 5 seconds) */}
            <h1 className="mt-6 text-[32px] font-light leading-[1.24] tracking-[-0.02em] text-[#0C1A2F] sm:text-[44px] lg:text-[48px]">
              เรากำลังพัฒนาซอฟต์แวร์สำหรับคลินิก โครงการบ้าน-คอนโด และตลาดกลาง B2B{" "}
              <span className="text-[#55606e]">
                ให้ธุรกิจเปิดบริการตรวจสุขภาพ ดูแลลูกบ้าน และจับคู่ซื้อขายด้วย AI
                ในชื่อแบรนด์ของคุณเอง
              </span>
            </h1>

            {/* Crisp rectangular-rounded Stripe CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#solutions"
                className="group inline-flex items-center gap-1.5 rounded-[6px] bg-[#0C1A2F] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1B2E4B] active:scale-[0.98]"
              >
                ดูและลองเล่น 3 แพลตฟอร์ม
                <ChevronRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#D5DCE6] bg-white px-5 py-3 text-sm font-medium text-[#0C1A2F] transition-colors duration-150 hover:border-[#0C1A2F]"
              >
                นัดคุยความร่วมมือ B2B
              </a>
            </div>
          </div>
        </div>

        {/* Full-width bordered horizontal Ecosystem Strip (Stripe logo-bar cadence) */}
        <div className="border-y border-[#E3E8EE] bg-white">
          <div className="grid grid-cols-2 divide-x divide-y divide-[#E3E8EE] sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
            {ECOSYSTEM_STRIP.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group flex flex-col justify-center px-5 py-4 transition-colors duration-150 hover:bg-[#F7F8FA]"
              >
                <span className="text-sm font-semibold text-[#0C1A2F] transition-colors duration-150 group-hover:text-[#0C1A2F]">
                  {item.label}
                </span>
                <span className="mt-0.5 text-xs text-[#55606e]">
                  {item.detail}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
