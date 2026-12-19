import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Building2, Home, MapPin } from "lucide-react"
import {
  HEALTHLIVING_PILLARS,
  HEALTHLIVING_SERVICES,
} from "@/data/matrixStation"
import { GuideRails } from "@/components/GuideRails"

const ICON_MAP = {
  healthday: Building2,
  home: Home,
  nearby: MapPin,
} as const

export function HealthLivingBand() {
  const [serviceId, setServiceId] =
    useState<(typeof HEALTHLIVING_SERVICES)[number]["id"]>("healthday")

  const active =
    HEALTHLIVING_SERVICES.find((s) => s.id === serviceId) ??
    HEALTHLIVING_SERVICES[0]

  return (
    <section
      id="healthliving"
      className="relative border-b border-[#1F3B5C] bg-[#0A2540] py-16 text-white sm:py-24"
    >
      <GuideRails variant="dark" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E0B054]">
              แพลตฟอร์มที่ 2 · สำหรับโครงการที่อยู่อาศัย (กำลังพัฒนา)
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              HealthLiving 360° บริการดูแลสุขภาพลูกบ้านในชื่อโครงการ
            </h2>
            <p className="mt-3 max-w-[60ch] text-base text-[#CBD5E1]">
              ช่วยให้เจ้าของโครงการบ้านและคอนโดมีบริการสุขภาพเป็นจุดขายให้ลูกบ้านทั้งครอบครัว
              โดยมีแอปในชื่อโครงการและทีมเก็บตัวอย่างเคลื่อนที่ (งานการแพทย์ดูแลโดยผู้มีใบอนุญาต)
            </p>
          </div>
          <p className="text-sm font-medium text-[#CBD5E1]">
            ขอบเขตที่เสนอจากแคตตาล็อก Rev.02
          </p>
        </div>

        {/* Stripe Dark-Band Metric Callout Rail */}
        <div className="mt-12 grid gap-8 border-y border-[#1F3B5C] py-8 md:grid-cols-3">
          {HEALTHLIVING_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="border-l-2 border-[#E0B054] pl-4"
            >
              <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive 3-mode blueprint */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div
            role="tablist"
            aria-label="เลือกรูปแบบบริการ HealthLiving 360°"
            className="flex flex-col gap-2.5 lg:col-span-4"
          >
            {HEALTHLIVING_SERVICES.map((svc) => {
              const Icon = ICON_MAP[svc.id]
              const isSelected = svc.id === active.id
              return (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setServiceId(svc.id)}
                  className={`flex items-start gap-3 rounded-lg border p-4 text-left transition-colors duration-150 ${
                    isSelected
                      ? "border-[#E0B054] bg-[#113052] text-white"
                      : "border-[#1F3B5C] text-[#CBD5E1] hover:border-[#496792] hover:text-white"
                  }`}
                >
                  <Icon
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      isSelected ? "text-[#E0B054]" : "text-[#94A3B8]"
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-base font-bold">
                      {svc.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-[#CBD5E1]">
                      {svc.location}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="border-t border-[#1F3B5C] pt-6 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-sm font-semibold text-[#E0B054]">
                  รูปแบบบริการที่เลือก · {active.location}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  {active.name}
                </h3>
                <p className="mt-2 max-w-[58ch] text-base text-[#CBD5E1]">
                  {active.detail}
                </p>

                <dl className="mt-6 grid gap-6 border-t border-[#1F3B5C] pt-6 sm:grid-cols-2">
                  <div className="border-l-2 border-[#E0B054] pl-4">
                    <dt className="text-sm font-semibold text-[#E0B054]">
                      ประสบการณ์ฝั่งลูกบ้าน
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                      {active.residentStep}
                    </dd>
                  </div>
                  <div className="border-l-2 border-[#E0B054] pl-4">
                    <dt className="text-sm font-semibold text-[#E0B054]">
                      การบริหารงานฝั่งโครงการและนิติบุคคล
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                      {active.operatorStep}
                    </dd>
                  </div>
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
