import { lazy, Suspense } from "react"
import { MotionConfig } from "motion/react"
import { Toaster } from "sonner"
import { Navbar } from "@/components/Navbar"
import { HeroStage } from "@/components/HeroStage"
import { BentoSolutions } from "@/components/BentoSolutions"

// Below-the-fold sections are code-split so the first screen ships less JavaScript
// (smaller initial bundle -> faster parse/LCP). Fallbacks keep anchor ids (#contact,
// #architecture) and reserve height so in-page links and layout stay stable.
const StatsBand = lazy(() => import("@/components/StatsBand").then((m) => ({ default: m.StatsBand })))
const BusinessSolutions = lazy(() =>
  import("@/components/BusinessSolutions").then((m) => ({ default: m.BusinessSolutions }))
)
const ArchitectureDarkBand = lazy(() =>
  import("@/components/ArchitectureDarkBand").then((m) => ({ default: m.ArchitectureDarkBand }))
)
const PreFooterContact = lazy(() =>
  import("@/components/PreFooterContact").then((m) => ({ default: m.PreFooterContact }))
)

function SectionFallback({ id }: { id?: string }) {
  return <section id={id} aria-busy="true" className="min-h-[60vh]" />
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0C1A2F]">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-50 -translate-y-24 rounded-[6px] bg-[#0C1A2F] px-4 py-2 text-sm font-semibold text-white transition-transform duration-150 focus:translate-y-0"
        >
          ข้ามไปยังเนื้อหาหลัก
        </a>

        <Navbar />

        <main id="main-content">
          <HeroStage />
          <BentoSolutions />
          <Suspense fallback={<SectionFallback />}>
            <StatsBand />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <BusinessSolutions />
          </Suspense>
          <Suspense fallback={<SectionFallback id="architecture" />}>
            <ArchitectureDarkBand />
          </Suspense>
          <Suspense fallback={<SectionFallback id="contact" />}>
            <PreFooterContact />
          </Suspense>
        </main>

        <Toaster position="bottom-right" richColors />
      </div>
    </MotionConfig>
  )
}

export default App
