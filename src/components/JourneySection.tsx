import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import {
  CLINIC_STEPS,
  ECOSYSTEM_STAGES,
  PROPERTY_STEPS,
} from "@/data/matrixStation"
import { GuideRails } from "@/components/GuideRails"

type Perspective = "customer" | "business"
type Track = "clinic" | "property"
type StageId = (typeof ECOSYSTEM_STAGES)[number]["id"]

export function JourneySection() {
  const [stageId, setStageId] = useState<StageId>("before")
  const [perspective, setPerspective] = useState<Perspective>("business")
  const [track, setTrack] = useState<Track>("clinic")

  const activeStage =
    ECOSYSTEM_STAGES.find((s) => s.id === stageId) ?? ECOSYSTEM_STAGES[0]
  const steps = track === "clinic" ? CLINIC_STEPS : PROPERTY_STEPS

  return (
    <section
      id="suite"
      className="relative border-b border-[#E3E8EE] bg-white py-16 sm:py-24"
    >
      <GuideRails variant="light" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#8A6212]">
              เห็นภาพการทำงานจริงทั้ง 3 ระบบ
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0A2540] sm:text-4xl">
              ทั้ง 3 แพลตฟอร์มเชื่อมกันอย่างไรในชีวิตจริง
            </h2>
            <p className="mt-3 max-w-[60ch] text-base text-[#425466]">
              ลองคลิกทีละช่วงเวลาด้านล่าง แล้วสลับดูระหว่างมุมมองเจ้าของธุรกิจกับมุมมองลูกค้า
              จะเห็นทันทีว่าแต่ละระบบเข้ามามีบทบาทตอนไหน
            </p>
          </div>

          {/* Perspective toggle */}
          <div
            role="group"
            aria-label="เลือกมุมมองการแสดงผล"
            className="inline-flex self-start rounded-full border border-[#CBD5E1] bg-white p-1"
          >
            {(
              [
                { id: "business", label: "มุมมององค์กร" },
                { id: "customer", label: "มุมมองผู้รับบริการ" },
              ] as const
            ).map((opt) => {
              const active = perspective === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPerspective(opt.id)}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    active ? "text-white" : "text-[#425466] hover:text-[#0A2540]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stripe-suite-perspective"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 35,
                      }}
                      className="absolute inset-0 rounded-full bg-[#0A2540]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Stripe-style Interactive Modular Flow Diagram + Live Explanation */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left 7 cols: Interactive Connected Node Canvas (SVG connectors + flat buttons) */}
          <div className="lg:col-span-7">
            <div className="relative border border-[#CBD5E1] bg-white p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-[#E3E8EE] pb-3">
                <span className="text-sm font-semibold text-[#0A2540]">
                  เส้นทางเชื่อมต่อ 3 แพลตฟอร์ม (คลิกเลือกทีละช่วงเวลา)
                </span>
                <span className="text-xs font-semibold text-[#8A6212]">
                  {activeStage.stage}
                </span>
              </div>

              {/* Desktop SVG Connector Lines */}
              <svg
                viewBox="0 0 600 44"
                className="mt-4 hidden h-10 w-full md:block"
                aria-hidden="true"
              >
                <line
                  x1="100"
                  y1="22"
                  x2="300"
                  y2="22"
                  stroke={
                    stageId === "before" || stageId === "living"
                      ? "#8A6212"
                      : "#CBD5E1"
                  }
                  strokeWidth={
                    stageId === "before" || stageId === "living" ? "2.5" : "1.5"
                  }
                  strokeDasharray="5 4"
                />
                <line
                  x1="300"
                  y1="22"
                  x2="500"
                  y2="22"
                  stroke={
                    stageId === "living" || stageId === "core"
                      ? "#8A6212"
                      : "#CBD5E1"
                  }
                  strokeWidth={
                    stageId === "living" || stageId === "core" ? "2.5" : "1.5"
                  }
                  strokeDasharray="5 4"
                />
                {[
                  { id: "before", cx: 100 },
                  { id: "living", cx: 300 },
                  { id: "core", cx: 500 },
                ].map((pt) => (
                  <circle
                    key={pt.id}
                    cx={pt.cx}
                    cy={22}
                    r={stageId === pt.id ? 7 : 5}
                    fill={stageId === pt.id ? "#0A2540" : "#FFFFFF"}
                    stroke={stageId === pt.id ? "#8A6212" : "#94A3B8"}
                    strokeWidth="2.5"
                  />
                ))}
              </svg>

              {/* 3 Interactive Stage Nodes */}
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                {ECOSYSTEM_STAGES.map((stage) => {
                  const isSelected = stage.id === activeStage.id
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setStageId(stage.id)}
                      aria-pressed={isSelected}
                      className={`rounded-lg border p-4 text-left transition-colors duration-150 ${
                        isSelected
                          ? "border-[#0A2540] bg-[#0A2540] text-white"
                          : "border-[#E3E8EE] bg-[#F6F9FC] text-[#0A2540] hover:border-[#8A6212]"
                      }`}
                    >
                      <span
                        className={`block text-xs font-semibold ${
                          isSelected ? "text-[#E0B054]" : "text-[#8A6212]"
                        }`}
                      >
                        {stage.stage}
                      </span>
                      <span className="mt-1 block text-base font-bold">
                        {stage.name}
                      </span>
                      <span
                        className={`mt-1.5 block text-xs leading-relaxed ${
                          isSelected ? "text-[#CBD5E1]" : "text-[#425466]"
                        }`}
                      >
                        {stage.short}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Active Node Detail */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeStage.id}-${perspective}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="border-l-2 border-[#8A6212] pl-5"
              >
                <p className="text-sm font-semibold text-[#8A6212]">
                  {perspective === "business"
                    ? `สิ่งที่องค์กรได้รับจาก ${activeStage.name}`
                    : `สิ่งที่ผู้รับบริการเห็นใน ${activeStage.name}`}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#0A2540]">
                  {activeStage.name}
                </h3>
                <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-[#425466]">
                  {perspective === "business"
                    ? activeStage.businessView
                    : activeStage.customerView}
                </p>
                <p className="mt-4 text-sm font-medium text-[#0A2540]">
                  สถานะ: {activeStage.statusNote}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Partner Workflow Switcher */}
        <div className="mt-14 border-t border-[#CBD5E1] pt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-[#0A2540]">
              ขั้นตอนการทำงานแยกตามประเภทคู่ค้า
            </h3>
            <div
              role="tablist"
              aria-label="สลับเส้นทางคู่ค้า"
              className="inline-flex rounded-full border border-[#CBD5E1] bg-white p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={track === "clinic"}
                onClick={() => setTrack("clinic")}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  track === "clinic"
                    ? "bg-[#0A2540] text-white"
                    : "text-[#425466] hover:text-[#0A2540]"
                }`}
              >
                สำหรับคลินิก
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={track === "property"}
                onClick={() => setTrack("property")}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  track === "property"
                    ? "bg-[#0A2540] text-white"
                    : "text-[#425466] hover:text-[#0A2540]"
                }`}
              >
                สำหรับโครงการที่อยู่อาศัย
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.ol
              key={track}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {steps.map((step, idx) => (
                <li
                  key={step.title}
                  className="border-t-2 border-[#0A2540] bg-[#F6F9FC] p-5"
                >
                  <span className="text-sm font-semibold tabular-nums text-[#8A6212]">
                    ขั้นที่ {idx + 1}
                  </span>
                  <h4 className="mt-1.5 text-base font-bold text-[#0A2540]">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#425466]">
                    {step.detail}
                  </p>
                </li>
              ))}
            </motion.ol>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
