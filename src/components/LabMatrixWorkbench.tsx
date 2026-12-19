import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { AlertCircle, Check, Plus, ShoppingBag, Trash2 } from "lucide-react"
import {
  LABMATRIX_MODULES,
  LABMATRIX_STEPS,
  LABMATRIX_TIERS,
  LINE_DEMO_LIMITS,
  type LabModule,
} from "@/data/matrixStation"
import { GuideRails } from "@/components/GuideRails"

type ModuleFilter = "all" | LabModule["group"]
type SimulatorTab = "catalog" | "matcher" | "cart"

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

export function LabMatrixWorkbench() {
  const [selectedTierId, setSelectedTierId] =
    useState<(typeof LABMATRIX_TIERS)[number]["id"]>("200")
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>("all")
  const [simTab, setSimTab] = useState<SimulatorTab>("catalog")
  const [cartIds, setCartIds] = useState<string[]>(["basic-health"])
  const [ageGroup, setAgeGroup] = useState<(typeof AGE_GROUPS)[number]>(
    "35–50 ปี"
  )
  const [goal, setGoal] = useState<(typeof GOAL_OPTIONS)[number]>(
    "ตรวจประจำปีพื้นฐาน"
  )

  const activeTier =
    LABMATRIX_TIERS.find((t) => t.id === selectedTierId) ?? LABMATRIX_TIERS[1]

  const filteredModules =
    moduleFilter === "all"
      ? LABMATRIX_MODULES
      : LABMATRIX_MODULES.filter((m) => m.group === moduleFilter)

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

  return (
    <section
      id="labmatrix"
      className="relative border-b border-[#E3E8EE] bg-[#F6F9FC] py-16 sm:py-24"
    >
      <GuideRails variant="light" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#8A6212]">
              แพลตฟอร์มที่ 1 · สำหรับคลินิก (กำลังพัฒนา)
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0A2540] sm:text-4xl">
              LabMatrix 360° ระบบเปิดบริการตรวจสุขภาพในชื่อคลินิก
            </h2>
            <p className="mt-3 max-w-[60ch] text-base text-[#425466]">
              ซอฟต์แวร์สำหรับคลินิกที่อยากมีบริการตรวจสุขภาพเป็นของตัวเอง
              ช่วยตั้งแต่เก็บประวัติเบื้องต้น จัดชุดตรวจ คิดต้นทุน-ราคาขาย
              ส่งตรวจแล็บ จนถึงรับชำระเงินและดูรายงานรายได้
            </p>
          </div>
          <p className="text-sm font-medium text-[#425466]">
            ขอบเขตที่เสนอจากแคตตาล็อก Rev.04
          </p>
        </div>

        {/* 5-step operational hairline bar */}
        <ol className="mt-10 grid gap-0 border-y border-[#E3E8EE] sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-[#E3E8EE]">
          {LABMATRIX_STEPS.map((s) => (
            <li
              key={s.step}
              className="border-b border-[#E3E8EE] py-4 pr-4 last:border-b-0 lg:border-b-0 lg:px-4 lg:first:pl-0"
            >
              <span className="text-sm font-semibold tabular-nums text-[#8A6212]">
                ขั้นที่ {s.step}
              </span>
              <h3 className="mt-1 text-base font-bold text-[#0A2540]">
                {s.title}
              </h3>
              <p className="mt-1 text-sm text-[#425466]">{s.detail}</p>
            </li>
          ))}
        </ol>

        {/* Stripe Sticky Split-Screen Workbench */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 7 columns: Tier selector + 15 Modules */}
          <div className="lg:col-span-7">
            <div>
              <h3 className="text-base font-bold text-[#0A2540]">
                ขนาดคลินิกที่รองรับ (รายการตรวจตั้งต้น)
              </h3>
              <div
                role="tablist"
                aria-label="เลือกขนาดคลินิก"
                className="mt-3 grid grid-cols-3 gap-2.5"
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
                      className={`rounded-lg border px-3.5 py-3 text-left transition-colors duration-150 ${
                        active
                          ? "border-[#0A2540] bg-[#0A2540] text-white"
                          : "border-[#CBD5E1] bg-white text-[#0A2540] hover:border-[#0A2540]"
                      }`}
                    >
                      <span className="block text-base font-bold tabular-nums">
                        {tier.tier}
                      </span>
                      <span
                        className={`mt-0.5 block text-xs ${
                          active ? "text-[#CBD5E1]" : "text-[#425466]"
                        }`}
                      >
                        {tier.fit}
                      </span>
                    </button>
                  )
                })}
              </div>
              <p className="mt-3 border-l-2 border-[#8A6212] pl-3 text-sm text-[#425466]">
                <strong className="font-semibold text-[#0A2540]">
                  {activeTier.detail}:
                </strong>{" "}
                {activeTier.focus}
              </p>
            </div>

            <div className="mt-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-bold text-[#0A2540]">
                  15 โมดูลตามขอบเขตที่เสนอ ({filteredModules.length} รายการ)
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "all", label: "ทั้งหมด" },
                      { id: "mapping", label: "จับคู่ & แพ็กเกจ" },
                      { id: "lab", label: "แล็บ & ผลตรวจ" },
                      { id: "finance", label: "ราคา & การเงิน" },
                    ] as const
                  ).map((f) => {
                    const active = moduleFilter === f.id
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setModuleFilter(f.id)}
                        className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                          active
                            ? "bg-[#0A2540] text-white"
                            : "border border-[#CBD5E1] bg-white text-[#425466] hover:text-[#0A2540]"
                        }`}
                      >
                        {f.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-4 divide-y divide-[#E3E8EE] border-y border-[#E3E8EE]">
                {filteredModules.map((mod) => (
                  <div
                    key={mod.no}
                    className="grid gap-1 py-3 sm:grid-cols-12 sm:items-baseline sm:gap-3"
                  >
                    <span className="text-sm font-semibold tabular-nums text-[#8A6212] sm:col-span-1">
                      {mod.no}
                    </span>
                    <span className="text-sm font-semibold text-[#0A2540] sm:col-span-4">
                      {mod.name}
                    </span>
                    <span className="text-sm text-[#425466] sm:col-span-7">
                      {mod.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 columns: Sticky Stripe-style Live App Preview Shell */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white">
              {/* App Window Title Bar */}
              <div className="flex items-center justify-between gap-2 bg-[#0A2540] px-5 py-3.5 text-white">
                <div>
                  <h3 className="text-sm font-bold text-white">
                    ลองกดเล่น: ตัวอย่างหน้าร้านใน LINE ของคลินิก
                  </h3>
                  <p className="text-xs text-[#CBD5E1]">
                    ภาพแนวคิด Static Demo (ยังไม่เชื่อมระบบจริง · ใช้ข้อมูลสมมติ)
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#113052] px-3 py-1 text-xs font-semibold tabular-nums text-[#E0B054]">
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  {cartIds.length}
                </span>
              </div>

              <div className="p-5">
                <div
                  role="tablist"
                  aria-label="แท็บตัวจำลอง LINE Mini App"
                  className="grid grid-cols-3 gap-1.5 rounded-lg bg-[#E3E8EE] p-1"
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
                        className={`rounded-md py-2 text-sm font-semibold transition-colors duration-150 ${
                          active
                            ? "bg-white text-[#0A2540]"
                            : "text-[#425466] hover:text-[#0A2540]"
                        }`}
                      >
                        {t.label}
                      </button>
                    )
                  })}
                </div>

                {/* Flat white content area (no nested card shadows) */}
                <div className="mt-4 min-h-[250px] border-y border-[#CBD5E1] bg-white px-4 py-3">
                  <AnimatePresence mode="wait">
                    {simTab === "catalog" && (
                      <motion.ul
                        key="catalog"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="divide-y divide-[#E3E8EE]"
                      >
                        {SAMPLE_DEMO_ITEMS.map((item) => {
                          const inCart = cartIds.includes(item.id)
                          return (
                            <li
                              key={item.id}
                              className="flex items-center justify-between gap-3 py-3"
                            >
                              <div>
                                <p className="text-sm font-semibold text-[#0A2540]">
                                  {item.name}
                                </p>
                                <p className="text-xs text-[#425466]">
                                  {item.category} · สอบถามราคาที่คลินิก
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleCart(item.id)}
                                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-transform duration-150 active:scale-[0.97] ${
                                  inCart
                                    ? "bg-[#8A6212] text-white"
                                    : "bg-[#0A2540] text-white hover:bg-[#113052]"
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
                        transition={{ duration: 0.15 }}
                        className="space-y-4 py-2"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#0A2540]">
                            1. ช่วงอายุ (จำลอง)
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {AGE_GROUPS.map((age) => (
                              <button
                                key={age}
                                type="button"
                                onClick={() => setAgeGroup(age)}
                                className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                                  ageGroup === age
                                    ? "bg-[#0A2540] text-white"
                                    : "bg-[#F6F9FC] text-[#425466]"
                                }`}
                              >
                                {age}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-[#0A2540]">
                            2. เป้าหมายที่สนใจ
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {GOAL_OPTIONS.map((g) => (
                              <button
                                key={g}
                                type="button"
                                onClick={() => setGoal(g)}
                                className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                                  goal === g
                                    ? "bg-[#0A2540] text-white"
                                    : "bg-[#F6F9FC] text-[#425466]"
                                }`}
                              >
                                {g}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-[#E3E8EE] pt-3">
                          <p className="text-xs font-semibold text-[#8A6212]">
                            รายการตัวอย่างที่เสนอให้แพทย์พิจารณา
                          </p>
                          <div className="mt-1.5 flex items-center justify-between gap-2">
                            <p className="text-sm font-bold text-[#0A2540]">
                              {matchedItem.name}
                            </p>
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
                              className="shrink-0 rounded-full bg-[#0A2540] px-3 py-1.5 text-xs font-semibold text-white"
                            >
                              เพิ่มเข้าตะกร้า
                            </button>
                          </div>
                          <p className="mt-2 text-xs text-[#425466]">
                            ระบบช่วยจัดกลุ่มข้อมูลเบื้องต้นเท่านั้น
                            บุคลากรทางการแพทย์เป็นผู้พิจารณาความเหมาะสมทุกครั้ง
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {simTab === "cart" && (
                      <motion.div
                        key="cart"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="py-2"
                      >
                        {cartIds.length === 0 ? (
                          <p className="py-8 text-center text-sm text-[#425466]">
                            ยังไม่มีรายการในตะกร้าจำลอง
                            กดเลือกจากแท็บรายการตรวจได้ครับ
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
                                  className="flex items-center justify-between gap-3 py-3"
                                >
                                  <span className="text-sm font-medium text-[#0A2540]">
                                    {item.name}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => toggleCart(id)}
                                    aria-label={`ลบ ${item.name}`}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded text-[#425466] hover:bg-[#F6F9FC] hover:text-[#0A2540]"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </li>
                              )
                            })}
                          </ul>
                        )}
                        <p className="mt-3 border-t border-[#E3E8EE] pt-3 text-xs text-[#425466]">
                          โหมดทดสอบหน้าร้าน: ไม่ส่งคำสั่งซื้อและไม่รับชำระเงินจริง
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-4 space-y-1.5">
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-[#0A2540]">
                    <AlertCircle
                      className="h-4 w-4 shrink-0 text-[#8A6212]"
                      aria-hidden="true"
                    />
                    ข้อจำกัดของต้นแบบหน้าร้านนี้
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-[#425466]">
                    {LINE_DEMO_LIMITS.map((lim) => (
                      <li key={lim}>{lim}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
