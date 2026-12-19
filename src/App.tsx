import { MotionConfig } from "motion/react"
import { Toaster } from "sonner"
import { Navbar } from "@/components/Navbar"
import { HeroStage } from "@/components/HeroStage"
import { BentoSolutions } from "@/components/BentoSolutions"
import { StatsBand } from "@/components/StatsBand"
import { BusinessSolutions } from "@/components/BusinessSolutions"
import { ArchitectureDarkBand } from "@/components/ArchitectureDarkBand"
import { BoardSection } from "@/components/BoardSection"
import { PreFooterContact } from "@/components/PreFooterContact"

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
          <StatsBand />
          <BusinessSolutions />
          <ArchitectureDarkBand />
          <BoardSection />
          <PreFooterContact />
        </main>

        <Toaster position="bottom-right" richColors />
      </div>
    </MotionConfig>
  )
}

export default App
