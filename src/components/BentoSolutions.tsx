import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import {
  Check,
  ChevronRight,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react"
import {
  CLINIC_STEPS,
  ECOSYSTEM_STAGES,
  HEALTHLIVING_SERVICES,
  LABMATRIX_MODULES,
  LABMATRIX_STEPS,
  LABMATRIX_TIERS,
  LINE_DEMO_LIMITS,
  PROPERTY_STEPS,
  WENDY_CATEGORIES,
  type LabModule,
} from "@/data/matrixStation"

type SimulatorTab = "catalog" | "matcher" | "cart"
type ModuleFilter = "all" | LabModule["group"]
type EcosystemPerspective = "business" | "customer"
type WorkflowTrack = "clinic" | "property"

const SAMPLE_DEMO_ITEMS = [
  {
    id: "basic-health",
    name: "ชุดตรวจสุขภาพประจำปีตั้งต้น",
    category: "สุขภาพทั่วไป",
  },
  {
    id: "cardio-check",
    name: "ชุดคัดกรองหัวใจและหลอดเลือด",
    category: "หัวใจและเมตาบอลิซึม",
  },
  {
    id: "hormone-balance",
    name: "ชุดตรวจสมดุลฮอร์โมนและวัยทำงาน",
    category: "เวชศาสตร์ป้องกัน",
  },
  {
    id: "family-senior",
    name: "ชุดดูแลสุขภาพผู้สูงอายุในครอบครัว",
    category: "ผู้สูงอายุ",
  },
] as const

const AGE_GROUPS = ["ต่ำกว่า 35 ปี", "35–50 ปี", "มากกว่า 50 ปี"] as const
const GOAL_OPTIONS = [
  "ตรวจประจำปีพื้นฐาน",
  "ดูแลหัวใจและไขมัน",
  "วางแผนสุขภาพผู้สูงอายุ",
] as const

const TIER_BARS: Record<"100" | "200" | "300", number[]> = {
  "100": [32, 46, 52, 40, 58, 36, 48, 44, 54, 38, 42, 34],
  "200": [48, 62, 74, 58, 82, 66, 72, 60, 78, 64, 70, 56],
  "300": [68, 80, 94, 78, 100, 86, 92, 82, 96, 84, 88, 76],
}

function calculateMonthlyPayment(
  principalMillions: number,
  years: number,
  annualRatePercent: number
) {
  const principal = principalMillions * 1_000_000
  const monthlyRate = annualRatePercent / 100 / 12
  const n = years * 12
  if (monthlyRate === 0) return Math.round(principal / n)
  const factor = Math.pow(1 + monthlyRate, n)
  return Math.round((principal * monthlyRate * factor) / (factor - 1))
}

export function BentoSolutions() {
  // LabMatrix LINE demo state
  const [simTab, setSimTab] = useState<SimulatorTab>("catalog")
  const [cartIds, setCartIds] = useState<string[]>(["basic-health"])
  const [ageGroup, setAgeGroup] =
    useState<(typeof AGE_GROUPS)[number]>("35–50 ปี")
  const [goal, setGoal] =
    useState<(typeof GOAL_OPTIONS)[number]>("ตรวจประจำปีพื้นฐาน")
  const [labStepsOpen, setLabStepsOpen] = useState(false)

  // LabMatrix tier & 15 modules state
  const [selectedTierId, setSelectedTierId] =
    useState<(typeof LABMATRIX_TIERS)[number]["id"]>("200")
  const [modulesOpen, setModulesOpen] = useState(false)
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>("all")

  // Wendy AI redaction state
  const [redacted, setRedacted] = useState(true)

  // HealthLiving service mode state
  const [serviceId, setServiceId] =
    useState<(typeof HEALTHLIVING_SERVICES)[number]["id"]>("healthday")

  // Wendy AI loan estimator state
  const [amountMillions, setAmountMillions] = useState(18)
  const [years, setYears] = useState(20)
  const annualRate = 5.5

  // Connected ecosystem state
  const [stageId, setStageId] =
    useState<(typeof ECOSYSTEM_STAGES)[number]["id"]>("before")
  const [perspective, setPerspective] =
    useState<EcosystemPerspective>("business")
  const [workflowTrack, setWorkflowTrack] = useState<WorkflowTrack>("clinic")

  const toggleCart = (id: string) => {
    setCartIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const matchedItem =
    goal === "ดูแลหัวใจและไขมัน"
      ? SAMPLE_DEMO_ITEMS[1]
      : goal === "วางแผนสุขภาพผู้สูงอายุ"
        ? SAMPLE_DEMO_ITEMS[3]
        : ageGroup === "35–50 ปี"
          ? SAMPLE_DEMO_ITEMS[2]
          : SAMPLE_DEMO_ITEMS[0]

  const activeTier =
    LABMATRIX_TIERS.find((t) => t.id === selectedTierId) ?? LABMATRIX_TIERS[1]
  const filteredModules =
    moduleFilter === "all"
      ? LABMATRIX_MODULES
      : LABMATRIX_MODULES.filter((m) => m.group === moduleFilter)

  const activeService =
    HEALTHLIVING_SERVICES.find((s) => s.id === serviceId) ??
    HEALTHLIVING_SERVICES[0]

  const activeStage =
    ECOSYSTEM_STAGES.find((s) => s.id === stageId) ?? ECOSYSTEM_STAGES[0]
  const workflowRows = workflowTrack === "clinic" ? CLINIC_STEPS : PROPERTY_STEPS

  const principal = amountMillions * 1_000_000
  const monthly = calculateMonthlyPayment(amountMillions, years, annualRate)
  const totalPay = monthly * years * 12
  const principalShare =
    totalPay > 0 ? Math.round((principal / totalPay) * 100) : 100

  return (
    <section id="solutions" className="bg-white text-[#0C1A2F]">
      <div className="mx-auto max-w-[1180px] border-x border-[#E3E8EE]">
        {/* Stripe-style Two-Tone Section Header */}
        <div className="px-5 pb-10 pt-14 sm:px-10 sm:pt-20 lg:px-14">
          <h2 className="max-w-[760px] text-[28px] font-normal leading-[1.3] tracking-[-0.02em] text-[#0C1A2F] sm:text-[34px]">
            โซลูชันที่ยืดหยุ่นสำหรับทุกโมเดลธุรกิจ{" "}
            <span className="text-[#394E67]">
              Matrix Station พัฒนา 3 แพลตฟอร์ม B2B
              ที่เลือกเปิดใช้งานแยกเฉพาะส่วนหรือเชื่อมทำงานร่วมกันได้ในชื่อแบรนด์ของคุณ
            </span>
          </h2>
          <p className="mt-4 text-sm text-[#394E67]">
            สถานะปัจจุบัน: LabMatrix 360° และ HealthLiving 360° อยู่ระหว่างพัฒนา
            · Wendy AI อยู่ในขั้นต้นแบบ · ตัวอย่างด้านล่างกดทดลองใช้งานได้ทันที
          </p>
        </div>

        {/* ROW 1: Asymmetric 8 + 4 Bento (Stripe Payments + Billing cadence) */}
        <div className="grid border-t border-[#E3E8EE] lg:grid-cols-12 lg:divide-x lg:divide-[#E3E8EE]">
          {/* Bento 1 (8 cols): LabMatrix 360° Interactive LINE Storefront + Clinic Order */}
          <div
            id="bento-labmatrix"
            className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-8 lg:p-10"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="max-w-[540px]">
                  <p className="text-xs font-semibold text-[#0C1A2F]">
                    LabMatrix 360° · สำหรับคลินิก (กำลังพัฒนา)
                  </p>
                  <h3 className="mt-1.5 text-[22px] font-normal leading-snug text-[#0C1A2F] sm:text-[24px]">
                    เปิดบริการตรวจสุขภาพครบวงจรในชื่อคลินิก ตั้งแต่หน้าร้านใน
                    LINE ถึงใบสั่งตรวจแล็บ
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLabStepsOpen((v) => !v)}
                  aria-expanded={labStepsOpen}
                  aria-label="ดูขั้นตอนการทำงาน 5 ขั้นของ LabMatrix"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[#F0F3F7] text-[#0C1A2F] transition-colors duration-150 hover:bg-[#0C1A2F] hover:text-white"
                >
                  {labStepsOpen ? (
                    <Minimize2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {labStepsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <ol className="mt-5 grid gap-3 border-y border-[#E3E8EE] py-4 sm:grid-cols-5">
                      {LABMATRIX_STEPS.map((s) => (
                        <li key={s.step}>
                          <span className="text-xs font-semibold tabular-nums text-[#0C1A2F]">
                            ขั้นที่ {s.step}
                          </span>
                          <p className="mt-0.5 text-sm font-semibold text-[#0C1A2F]">
                            {s.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#394E67]">
                            {s.detail}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Live Interactive Mockup Stage (Unified Phone + Clinic Console Window) */}
            <div className="mt-8 overflow-hidden rounded-lg border border-[#E3E8EE] bg-white">
              <div className="grid divide-y divide-[#E3E8EE] md:grid-cols-12 md:divide-x md:divide-y-0">
                {/* Mobile LINE Mini App Frame */}
                <div className="md:col-span-7">
                  <div className="flex items-center justify-between bg-[#EAF4FF] px-4 py-3 text-[#0C1A2F]">
                    <div>
                      <p className="text-sm font-semibold text-[#0C1A2F]">
                        หน้าร้าน LINE ของคลินิก (Static Demo)
                      </p>
                      <p className="text-xs text-[#324C68]">
                        กดสลับแท็บและเพิ่มรายการตรวจได้จริง
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-[5px] bg-white px-2.5 py-1 text-xs font-semibold tabular-nums text-[#79520B]">
                      <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                      {cartIds.length}
                    </span>
                  </div>

                  <div className="p-4">
                    <div
                      role="tablist"
                      aria-label="แท็บตัวจำลอง LINE Mini App"
                      className="grid grid-cols-3 gap-1 rounded-[6px] bg-[#F7F8FA] p-1"
                    >
                      {(
                        [
                          { id: "catalog", label: "รายการตรวจ" },
                          { id: "matcher", label: "ช่วยเลือก" },
                          { id: "cart", label: `ตะกร้า (${cartIds.length})` },
                        ] as const
                      ).map((t) => {
                        const active = simTab === t.id
                        return (
                          <button
                            key={t.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setSimTab(t.id)}
                            className={`rounded-[5px] py-1.5 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                              active
                                ? "bg-white text-[#0C1A2F]"
                                : "text-[#394E67] hover:text-[#0C1A2F]"
                            }`}
                          >
                            {t.label}
                          </button>
                        )
                      })}
                    </div>

                    <div className="mt-3 min-h-[212px]">
                      <AnimatePresence mode="wait">
                        {simTab === "catalog" && (
                          <motion.ul
                            key="catalog"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.14 }}
                            className="divide-y divide-[#E3E8EE]"
                          >
                            {SAMPLE_DEMO_ITEMS.map((item) => {
                              const inCart = cartIds.includes(item.id)
                              return (
                                <li
                                  key={item.id}
                                  className="flex items-center justify-between gap-2 py-2.5"
                                >
                                  <div className="min-w-0">
                                    <p className="text-sm font-medium text-[#0C1A2F]">
                                      {item.name}
                                    </p>
                                    <p className="text-xs text-[#394E67]">
                                      {item.category} · สอบถามราคาที่คลินิก
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => toggleCart(item.id)}
                                    className={`inline-flex shrink-0 items-center gap-1 rounded-[6px] px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                                      inCart
                                        ? "bg-[#F0F3F7] text-[#0C1A2F]"
                                        : "bg-[#0C1A2F] text-white hover:bg-[#1B2E4B]"
                                    }`}
                                  >
                                    {inCart ? (
                                      <>
                                        <Check
                                          className="h-3.5 w-3.5"
                                          aria-hidden="true"
                                        />
                                        เลือกแล้ว
                                      </>
                                    ) : (
                                      <>
                                        <Plus
                                          className="h-3.5 w-3.5"
                                          aria-hidden="true"
                                        />
                                        เพิ่ม
                                      </>
                                    )}
                                  </button>
                                </li>
                              )
                            })}
                          </motion.ul>
                        )}

                        {simTab === "matcher" && (
                          <motion.div
                            key="matcher"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.14 }}
                            className="space-y-3 py-2"
                          >
                            <div>
                              <p className="text-xs font-semibold text-[#0C1A2F]">
                                1. ช่วงอายุ (จำลอง)
                              </p>
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {AGE_GROUPS.map((age) => (
                                  <button
                                    key={age}
                                    type="button"
                                    onClick={() => setAgeGroup(age)}
                                    className={`rounded-[6px] px-2.5 py-1 text-xs font-medium ${
                                      ageGroup === age
                                        ? "bg-[#0C1A2F] text-white"
                                        : "bg-[#F7F8FA] text-[#394E67]"
                                    }`}
                                  >
                                    {age}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-[#0C1A2F]">
                                2. เป้าหมายที่สนใจ
                              </p>
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {GOAL_OPTIONS.map((g) => (
                                  <button
                                    key={g}
                                    type="button"
                                    onClick={() => setGoal(g)}
                                    className={`rounded-[6px] px-2.5 py-1 text-xs font-medium ${
                                      goal === g
                                        ? "bg-[#0C1A2F] text-white"
                                        : "bg-[#F7F8FA] text-[#394E67]"
                                    }`}
                                  >
                                    {g}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div className="border-t border-[#E3E8EE] pt-2.5">
                              <p className="text-xs font-semibold text-[#0C1A2F]">
                                รายการที่เสนอให้แพทย์พิจารณา
                              </p>
                              <div className="mt-1 flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-[#0C1A2F]">
                                  {matchedItem.name}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!cartIds.includes(matchedItem.id)) {
                                      setCartIds((prev) => [
                                        ...prev,
                                        matchedItem.id,
                                      ])
                                    }
                                    setSimTab("cart")
                                  }}
                                  className="shrink-0 rounded-[6px] bg-[#0C1A2F] px-2.5 py-1 text-xs font-medium text-white"
                                >
                                  เพิ่มลงตะกร้า
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {simTab === "cart" && (
                          <motion.div
                            key="cart"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.14 }}
                            className="py-2"
                          >
                            {cartIds.length === 0 ? (
                              <p className="py-8 text-center text-sm text-[#394E67]">
                                ยังไม่มีรายการในตะกร้าจำลอง
                              </p>
                            ) : (
                              <ul className="divide-y divide-[#E3E8EE]">
                                {cartIds.map((id) => {
                                  const item = SAMPLE_DEMO_ITEMS.find(
                                    (x) => x.id === id
                                  )
                                  if (!item) return null
                                  return (
                                    <li
                                      key={id}
                                      className="flex items-center justify-between gap-2 py-2.5"
                                    >
                                      <span className="text-sm text-[#0C1A2F]">
                                        {item.name}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => toggleCart(id)}
                                        aria-label={`ลบ ${item.name}`}
                                        className="inline-flex h-7 w-7 items-center justify-center rounded text-[#394E67] hover:bg-[#F7F8FA] hover:text-[#0C1A2F]"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </button>
                                    </li>
                                  )
                                })}
                              </ul>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* Side Clinic Order & Medical Governance Summary */}
                <div className="flex flex-col justify-between bg-[#F7F8FA] p-5 md:col-span-5">
                  <div>
                    <p className="text-xs font-semibold text-[#394E67]">
                      ฝั่งหลังบ้านคลินิก (ขอบเขต Rev.04)
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#0C1A2F]">
                      ใบสรุปรายการตรวจในชื่อคลินิก
                    </p>
                    <dl className="mt-4 divide-y divide-[#E3E8EE] border-y border-[#E3E8EE] text-sm">
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[#394E67]">รายการที่เลือกในตัวอย่าง</dt>
                        <dd className="font-semibold tabular-nums text-[#0C1A2F]">
                          {cartIds.length} ชุด
                        </dd>
                      </div>
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[#394E67]">แบรนด์ที่ผู้รับบริการเห็น</dt>
                        <dd className="font-semibold text-[#0C1A2F]">
                          White Label
                        </dd>
                      </div>
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[#394E67]">ผู้พิจารณาความเหมาะสม</dt>
                        <dd className="font-semibold text-[#0C1A2F]">
                          บุคลากรแพทย์
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-4 border-t border-[#E3E8EE] pt-3">
                    <p className="text-xs font-semibold text-[#0C1A2F]">
                      ข้อจำกัดของภาพแนวคิด Static Demo
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-[#394E67]">
                      {LINE_DEMO_LIMITS.map((lim) => (
                        <li key={lim}>· {lim}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bento 2 (4 cols): LabMatrix Clinic Sizing & 15 Modules (Stripe Billing Card cadence) */}
          <div className="flex flex-col justify-between border-t border-[#E3E8EE] p-5 sm:p-8 lg:col-span-4 lg:border-t-0 lg:p-10">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#0C1A2F]">
                    ขนาดคลินิก · 15 โมดูล
                  </p>
                  <h3 className="mt-1.5 text-[22px] font-normal leading-snug text-[#0C1A2F] sm:text-[24px]">
                    ปรับขนาดรายการตรวจและโมดูลตามขนาดคลินิกได้
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModulesOpen((v) => !v)}
                  aria-expanded={modulesOpen}
                  aria-label="เปิดดู 15 โมดูลทั้งหมดของ LabMatrix"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[#F0F3F7] text-[#0C1A2F] transition-colors duration-150 hover:bg-[#0C1A2F] hover:text-white"
                >
                  {modulesOpen ? (
                    <Minimize2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-lg border border-[#E3E8EE] bg-white">
              {/* Tier Switcher */}
              <div
                role="tablist"
                aria-label="เลือกขนาดคลินิกที่รองรับ"
                className="grid grid-cols-3 gap-1.5 border-b border-[#E3E8EE] bg-[#F7F8FA] p-2"
              >
                {LABMATRIX_TIERS.map((tier) => {
                  const active = tier.id === activeTier.id
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`rounded-[5px] py-2 text-xs font-semibold tabular-nums transition-colors duration-150 ${
                        active
                          ? "bg-[#0C1A2F] text-white"
                          : "text-[#394E67] hover:text-[#0C1A2F]"
                      }`}
                    >
                      {tier.tier}
                    </button>
                  )
                })}
              </div>

              {/* Active Tier Readout */}
              <div className="p-5">
                <p className="text-xs font-semibold text-[#0C1A2F]">
                  {activeTier.fit}
                </p>
                <p className="mt-1 text-2xl font-normal tabular-nums text-[#0C1A2F]">
                  {activeTier.detail}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#394E67]">
                  {activeTier.focus}
                </p>

                {/* Crisp Stripe-style vertical bar chart (pure flat brand gold bars) */}
                <div className="mt-5 border-t border-[#E3E8EE] pt-4">
                  <div className="flex items-baseline justify-between text-xs text-[#394E67]">
                    <span>ขอบเขตโมดูลตามแคตตาล็อก</span>
                    <span className="font-semibold tabular-nums text-[#0C1A2F]">
                      15 โมดูล
                    </span>
                  </div>
                  <div
                    className="mt-3 flex h-20 items-end gap-1.5"
                    aria-hidden="true"
                  >
                    {TIER_BARS[activeTier.id].map((height, idx) => (
                      <div
                        key={idx}
                        style={{ height: `${height}%` }}
                        className={`flex-1 rounded-t-[2px] transition-all duration-200 ${
                          idx % 3 === 1 ? "bg-[#0C1A2F]" : "bg-[#CBD5E1]"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-[#394E67]">
                    <span>จับคู่ & แพ็กเกจ (5)</span>
                    <span>แล็บ (5)</span>
                    <span>การเงิน (5)</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E3E8EE] bg-[#F7F8FA] p-3">
                <button
                  type="button"
                  onClick={() => setModulesOpen((v) => !v)}
                  className="inline-flex w-full items-center justify-center gap-1 rounded-[6px] border border-[#D5DCE6] bg-white px-3 py-2 text-xs font-semibold text-[#0C1A2F] transition-colors duration-150 hover:border-[#0C1A2F]"
                >
                  {modulesOpen ? "ซ่อนรายชื่อ 15 โมดูล" : "ดูรายชื่อ 15 โมดูลทั้งหมด"}
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Full 15-Module Explorer Drawer */}
        <AnimatePresence initial={false}>
          {modulesOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#E3E8EE] bg-[#F7F8FA]"
            >
              <div className="p-5 sm:p-8 lg:px-14">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-[#0C1A2F]">
                      ขอบเขต 15 โมดูลของ LabMatrix 360° ({filteredModules.length}{" "}
                      รายการ)
                    </h3>
                    <p className="text-sm text-[#394E67]">
                      เรียบเรียงจากแคตตาล็อก Rev.04 · ขอบเขตส่งมอบจริงกำหนดในสัญญาโครงการ
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: "all", label: "ทั้งหมด" },
                        { id: "mapping", label: "จับคู่ & แพ็กเกจ" },
                        { id: "lab", label: "แล็บ & ผลตรวจ" },
                        { id: "finance", label: "ราคา & การเงิน" },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setModuleFilter(f.id)}
                        className={`rounded-[6px] px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                          moduleFilter === f.id
                            ? "bg-[#0C1A2F] text-white"
                            : "border border-[#D5DCE6] bg-white text-[#394E67] hover:text-[#0C1A2F]"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-x-8 gap-y-3 border-t border-[#E3E8EE] pt-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredModules.map((mod) => (
                    <div
                      key={mod.no}
                      className="border-b border-[#E3E8EE] pb-3"
                    >
                      <p className="text-xs font-semibold tabular-nums text-[#0C1A2F]">
                        {mod.no} · {mod.name}
                      </p>
                      <p className="mt-1 text-sm text-[#394E67]">{mod.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ROW 2: 3-Column Equal Bento (Stripe Fraud / Card / Global cadence) */}
        <div className="grid border-t border-[#E3E8EE] md:grid-cols-3 md:divide-x md:divide-[#E3E8EE]">
          {/* Bento 3: Wendy AI Redaction Switch */}
          <div id="bento-wendy" className="flex flex-col justify-between p-5 sm:p-8">
            <div>
              <p className="text-xs font-semibold text-[#0C1A2F]">
                Wendy AI · ตลาดกลาง B2B (ต้นแบบ)
              </p>
              <h3 className="mt-1.5 text-[20px] font-normal leading-snug text-[#0C1A2F]">
                AI ปกปิดบ้านเลขที่และข้อมูลเจ้าของทรัพย์ก่อนเผยแพร่
              </h3>
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-[#E3E8EE] bg-white">
              <div className="flex items-center justify-between gap-2 border-b border-[#E3E8EE] bg-[#F7F8FA] px-4 py-3">
                <span className="text-xs font-medium text-[#394E67]">
                  ตัวอย่างประกาศสมมติ
                </span>
                <button
                  type="button"
                  onClick={() => setRedacted((v) => !v)}
                  aria-pressed={redacted}
                  className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    redacted
                      ? "bg-[#0C1A2F] text-white"
                      : "bg-[#0C1A2F] text-white"
                  }`}
                >
                  {redacted ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      AI ปกปิดอยู่
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      ดูต้นฉบับสมมติ
                    </>
                  )}
                </button>
              </div>

              <dl className="divide-y divide-[#E3E8EE] px-4 py-1 text-sm">
                <div className="py-2.5">
                  <dt className="text-xs text-[#394E67]">ทรัพย์สิน (สมมติ)</dt>
                  <dd className="mt-0.5 font-medium text-[#0C1A2F]">
                    โกดังและสำนักงาน โซนอุตสาหกรรมภาคตะวันออก
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-[#394E67]">บ้านเลขที่ / โฉนด</dt>
                  <dd className="mt-0.5">
                    {redacted ? (
                      <span className="inline-block rounded bg-[#F0F3F7] px-2 py-0.5 text-xs font-semibold text-[#0C1A2F]">
                        [ปกปิดโดย AI · แสดงเฉพาะโซน]
                      </span>
                    ) : (
                      <span className="text-sm text-[#0C1A2F]">
                        เลขที่ 99/999 หมู่ 9 (ข้อมูลสมมติ)
                      </span>
                    )}
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-[#394E67]">ช่องทางติดต่อเจ้าของ</dt>
                  <dd className="mt-0.5">
                    {redacted ? (
                      <span className="inline-block rounded bg-[#F0F3F7] px-2 py-0.5 text-xs font-semibold text-[#0C1A2F]">
                        [ผ่านทีม Wendy AI & Affiliate]
                      </span>
                    ) : (
                      <span className="text-sm text-[#0C1A2F]">
                        คุณสมมติ ตัวอย่าง · 080-000-0000
                      </span>
                    )}
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-[#394E67]">ภาพประกอบ</dt>
                  <dd className="mt-0.5 text-xs text-[#394E67]">
                    {redacted
                      ? "ใช้ภาพเสมือนแทนภาพจริงก่อนคัดกรอง"
                      : "ภาพถ่ายต้นฉบับที่ยังมีป้ายและเลขที่ทรัพย์"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Bento 4: HealthLiving 360° Resident Membership & 3 Service Modes */}
          <div
            id="bento-healthliving"
            className="flex flex-col justify-between border-t border-[#E3E8EE] p-5 sm:p-8 md:border-t-0"
          >
            <div>
              <p className="text-xs font-semibold text-[#0C1A2F]">
                HealthLiving 360° · สำหรับโครงการ (กำลังพัฒนา)
              </p>
              <h3 className="mt-1.5 text-[20px] font-normal leading-snug text-[#0C1A2F]">
                เพิ่มบริการดูแลสุขภาพลูกบ้านในชื่อโครงการของคุณเอง
              </h3>
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-[#E3E8EE] bg-white">
              {/* Flat White-Label Family Pass (Zero gradient, crisp Stripe Issuing card cadence) */}
              <div className="bg-[#EAF4FF] p-4 text-[#0C1A2F]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#79520B]">
                    White Label · สมาชิกครอบครัว
                  </span>
                  <span className="text-xs font-medium text-[#324C68]">
                    Multi-Property
                  </span>
                </div>
                <p className="mt-4 text-base font-semibold text-[#0C1A2F]">
                  HealthLiving 360° Pass
                </p>
                <p className="mt-1 text-xs text-[#324C68]">
                  แยกข้อมูลรายโครงการ · ทีมเก็บตัวอย่างเคลื่อนที่ (Mobile Lab)
                </p>
              </div>

              {/* 3 Service Modes Interactive Tabs */}
              <div
                role="tablist"
                aria-label="รูปแบบบริการสุขภาพลูกบ้าน"
                className="grid grid-cols-3 gap-1 border-b border-[#E3E8EE] bg-[#F7F8FA] p-1.5"
              >
                {HEALTHLIVING_SERVICES.map((svc) => {
                  const active = svc.id === activeService.id
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setServiceId(svc.id)}
                      className={`rounded-[5px] px-1.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                        active
                          ? "bg-[#0C1A2F] text-white"
                          : "text-[#394E67] hover:text-[#0C1A2F]"
                      }`}
                    >
                      {svc.name}
                    </button>
                  )
                })}
              </div>

              <div className="p-4 text-sm">
                <p className="text-xs font-semibold text-[#0C1A2F]">
                  {activeService.location}
                </p>
                <p className="mt-1 font-medium text-[#0C1A2F]">
                  {activeService.residentStep}
                </p>
                <p className="mt-1.5 text-xs text-[#394E67]">
                  ฝั่งโครงการ: {activeService.operatorStep}
                </p>
              </div>
            </div>
          </div>

          {/* Bento 5: Wendy AI Loan Estimator */}
          <div className="flex flex-col justify-between border-t border-[#E3E8EE] p-5 sm:p-8 md:border-t-0">
            <div>
              <p className="text-xs font-semibold text-[#0C1A2F]">
                Wendy AI · เครื่องมือผู้ซื้อ B2B
              </p>
              <h3 className="mt-1.5 text-[20px] font-normal leading-snug text-[#0C1A2F]">
                คำนวณค่างวดสินเชื่อเบื้องต้นได้ทันทีในหน้าประกาศ
              </h3>
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-[#E3E8EE] bg-white">
              <div className="space-y-3 p-4">
                <div>
                  <div className="flex items-baseline justify-between text-xs">
                    <label
                      htmlFor="bento-loan-amount"
                      className="font-semibold text-[#0C1A2F]"
                    >
                      วงเงินประมาณการ
                    </label>
                    <span className="font-semibold tabular-nums text-[#0C1A2F]">
                      {amountMillions} ล้านบาท
                    </span>
                  </div>
                  <input
                    id="bento-loan-amount"
                    type="range"
                    min={2}
                    max={100}
                    step={1}
                    value={amountMillions}
                    onChange={(e) => setAmountMillions(Number(e.target.value))}
                    className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#0C1A2F]"
                  />
                </div>

                <div>
                  <div className="flex items-baseline justify-between text-xs">
                    <label
                      htmlFor="bento-loan-years"
                      className="font-semibold text-[#0C1A2F]"
                    >
                      ระยะเวลาผ่อน
                    </label>
                    <span className="font-semibold tabular-nums text-[#0C1A2F]">
                      {years} ปี
                    </span>
                  </div>
                  <input
                    id="bento-loan-years"
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#0C1A2F]"
                  />
                </div>

                <div className="border-t border-[#E3E8EE] pt-3">
                  <div className="flex justify-between text-xs text-[#394E67]">
                    <span>เงินต้น {principalShare}%</span>
                    <span>ดอกเบี้ย {100 - principalShare}%</span>
                  </div>
                  <div
                    className="mt-1.5 flex h-1.5 w-full overflow-hidden rounded-full bg-[#E3E8EE]"
                    aria-hidden="true"
                  >
                    <div
                      style={{ width: `${principalShare}%` }}
                      className="h-full bg-[#0C1A2F] transition-all duration-150"
                    />
                    <div
                      style={{ width: `${100 - principalShare}%` }}
                      className="h-full bg-[#0C1A2F] transition-all duration-150"
                    />
                  </div>
                </div>

                <div className="border-t border-[#E3E8EE] pt-3">
                  <p className="text-xs text-[#394E67]">
                    ค่างวดประมาณการ (ดอกเบี้ยสมมติ {annualRate}%/ปี)
                  </p>
                  <p className="mt-0.5 text-2xl font-normal tabular-nums text-[#0C1A2F]">
                    {monthly.toLocaleString("th-TH")}{" "}
                    <span className="text-xs font-medium text-[#394E67]">
                      บาท / เดือน
                    </span>
                  </p>
                </div>
              </div>

              <p className="border-t border-[#E3E8EE] bg-[#F7F8FA] px-4 py-3 text-xs leading-relaxed text-[#394E67]">
                ครอบคลุม 5 หมวด:{" "}
                {WENDY_CATEGORIES.slice(0, 3).join(" · ")} และอีก 2 หมวดธุรกิจ
              </p>
            </div>
          </div>
        </div>

        {/* ROW 3: Full-Width Horizontal Bento (Stripe Connected Platform Dashboard cadence) */}
        <div
          id="suite"
          className="border-t border-[#E3E8EE] p-5 sm:p-8 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#0C1A2F]">
                แนวคิด “การคูณ (×)” ของ Matrix Station
              </p>
              <h3 className="mt-2 text-[24px] font-normal leading-snug text-[#0C1A2F] sm:text-[28px]">
                เชื่อมทั้ง 3 แพลตฟอร์มตามช่วงเวลาของลูกค้า{" "}
                <span className="text-[#394E67]">
                  ตั้งแต่ก่อนซื้อทรัพย์จนถึงการดูแลสุขภาพระยะยาว
                </span>
              </h3>

              {/* Interactive Stage Selector */}
              <div
                role="tablist"
                aria-label="เลือกช่วงเวลาของลูกค้าในระบบนิเวศ"
                className="mt-6 space-y-2"
              >
                {ECOSYSTEM_STAGES.map((stage) => {
                  const active = stage.id === activeStage.id
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStageId(stage.id)}
                      className={`flex w-full items-start justify-between gap-3 rounded-[6px] border px-4 py-3 text-left transition-colors duration-150 ${
                        active
                          ? "border-[#B8862A] bg-[#F0F3F7]"
                          : "border-[#E3E8EE] bg-white hover:border-[#0C1A2F]"
                      }`}
                    >
                      <div>
                        <span
                          className={`text-xs font-semibold ${
                            active ? "text-[#0C1A2F]" : "text-[#394E67]"
                          }`}
                        >
                          {stage.stage}
                        </span>
                        <p className="text-sm font-semibold text-[#0C1A2F]">
                          {stage.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#394E67]">
                          {stage.short}
                        </p>
                      </div>
                      <ChevronRight
                        className={`mt-1 h-4 w-4 shrink-0 ${
                          active ? "text-[#0C1A2F]" : "text-[#394E67]"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Right Browser-Frame Connected Table (exact Stripe bottom Bento visual) */}
            <div className="overflow-hidden rounded-lg border border-[#E3E8EE] bg-white lg:col-span-7">
              {/* Browser bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3E8EE] bg-[#F7F8FA] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D5DCE6]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D5DCE6]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D5DCE6]" />
                  </div>
                  <span className="text-xs font-medium text-[#394E67]">
                    ecosystem.matrixstation.local
                  </span>
                  <div className="inline-flex rounded-[5px] border border-[#E3E8EE] bg-white p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setPerspective("business")}
                      className={`rounded-[4px] px-2 py-0.5 font-medium ${
                        perspective === "business"
                          ? "bg-[#0C1A2F] text-white"
                          : "text-[#394E67]"
                      }`}
                    >
                      มุมมององค์กร
                    </button>
                    <button
                      type="button"
                      onClick={() => setPerspective("customer")}
                      className={`rounded-[4px] px-2 py-0.5 font-medium ${
                        perspective === "customer"
                          ? "bg-[#0C1A2F] text-white"
                          : "text-[#394E67]"
                      }`}
                    >
                      มุมมองผู้รับบริการ
                    </button>
                  </div>
                </div>

                {/* Active stage highlight */}
                <div className="border-b border-[#E3E8EE] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#0C1A2F]">
                      {activeStage.name} · {activeStage.stage}
                    </p>
                    <span className="text-xs font-medium text-[#0C1A2F]">
                      {activeStage.statusNote}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#394E67]">
                    {perspective === "business"
                      ? activeStage.businessView
                      : activeStage.customerView}
                  </p>
                </div>

                {/* Connected Workflow Table */}
                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#0C1A2F]">
                      ขั้นตอนการทำงานแยกตามประเภทคู่ค้า
                    </p>
                    <div
                      role="tablist"
                      aria-label="เลือกขั้นตอนการทำงานตามประเภทคู่ค้า"
                      className="inline-flex gap-1"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={workflowTrack === "clinic"}
                        onClick={() => setWorkflowTrack("clinic")}
                        className={`rounded-[5px] px-2.5 py-1 text-xs font-semibold ${
                          workflowTrack === "clinic"
                            ? "bg-[#0C1A2F] text-white"
                            : "bg-[#F7F8FA] text-[#394E67]"
                        }`}
                      >
                        สำหรับคลินิก
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={workflowTrack === "property"}
                        onClick={() => setWorkflowTrack("property")}
                        className={`rounded-[5px] px-2.5 py-1 text-xs font-semibold ${
                          workflowTrack === "property"
                            ? "bg-[#0C1A2F] text-white"
                            : "bg-[#F7F8FA] text-[#394E67]"
                        }`}
                      >
                        สำหรับโครงการ
                      </button>
                    </div>
                  </div>

                  <ol className="mt-3 divide-y divide-[#E3E8EE] border-t border-[#E3E8EE]">
                    {workflowRows.map((row, idx) => (
                      <li
                        key={row.title}
                        className="grid gap-1 py-2.5 text-sm sm:grid-cols-12 sm:items-baseline"
                      >
                        <span className="text-xs font-semibold tabular-nums text-[#0C1A2F] sm:col-span-2">
                          ขั้นที่ {idx + 1}
                        </span>
                        <span className="font-medium text-[#0C1A2F] sm:col-span-5">
                          {row.title}
                        </span>
                        <span className="text-xs text-[#394E67] sm:col-span-5">
                          {row.detail}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>
  )
}