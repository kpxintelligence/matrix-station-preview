import { useState } from "react"
import { motion, useScroll, useSpring } from "motion/react"
import { ChevronRight, Menu, X } from "lucide-react"
import { MatrixLogo } from "./MatrixLogo"

const NAV_LINKS = [
  { href: "#solutions", label: "โซลูชันและแพลตฟอร์ม" },
  { href: "#audiences", label: "สำหรับแต่ละธุรกิจ" },
  { href: "#architecture", label: "โครงสร้างและ PDPA" },
  { href: "#board", label: "คณะกรรมการ" },
] as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 380,
    damping: 38,
    restDelta: 0.001,
  })

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3E8EE] bg-white/95 backdrop-blur-sm">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-[#8A6212]"
        aria-hidden="true"
      />
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-8">
          <a
            href="#top"
            className="inline-flex shrink-0 items-center text-[#0C1A2F]"
            aria-label="Matrix Station หน้าแรก"
          >
            <MatrixLogo variant="dark" size="sm" />
          </a>

          <nav aria-label="เมนูหลัก" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#0C1A2F] transition-colors duration-150 hover:text-[#8A6212]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="#solutions"
            className="inline-flex items-center rounded-[6px] border border-[#D5DCE6] bg-white px-4 py-2 text-sm font-medium text-[#0C1A2F] transition-colors duration-150 hover:border-[#0C1A2F]"
          >
            ลองเล่นระบบ
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-1 rounded-[6px] bg-[#8A6212] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#704E0D] active:scale-[0.98]"
          >
            ติดต่อฝ่ายขาย
            <ChevronRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#E3E8EE] text-[#0C1A2F] lg:hidden"
          aria-expanded={open}
          aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="เมนูมือถือ"
          className="border-t border-[#E3E8EE] bg-white px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[#E3E8EE]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-[#0C1A2F]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href="#solutions"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center rounded-[6px] border border-[#D5DCE6] bg-white px-4 py-2.5 text-sm font-medium text-[#0C1A2F]"
            >
              ลองเล่นระบบ
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1 rounded-[6px] bg-[#8A6212] px-4 py-2.5 text-sm font-medium text-white"
            >
              ติดต่อฝ่ายขาย
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
