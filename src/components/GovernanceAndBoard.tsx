import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronDown, ShieldCheck } from "lucide-react"
import {
  BOARD_MEMBERS,
  GOVERNANCE_PRINCIPLES,
  SCOPE_DISCLOSURES,
  type BoardPillar,
} from "@/data/matrixStation"
import { GuideRails } from "@/components/GuideRails"

const PILLARS: BoardPillar[] = [
  "ทั้งหมด",
  "การแพทย์",
  "การเงิน",
  "อุตสาหกรรม",
  "เทคโนโลยี",
]

export function GovernanceAndBoard() {
  const [openPrinciple, setOpenPrinciple] = useState<string>("01")
  const [selectedPillar, setSelectedPillar] = useState<BoardPillar>("ทั้งหมด")

  const visibleMembers =
    selectedPillar === "ทั้งหมด"
      ? BOARD_MEMBERS
      : BOARD_MEMBERS.filter((m) => m.pillar === selectedPillar)

  return (
    <>
      <section
        id="governance"
        className="relative border-b border-[#E3E8EE] bg-[#F6F9FC] py-16 sm:py-24"
      >
        <GuideRails variant="light" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#8A6212]">
              ธรรมาภิบาลและขอบเขตระบบ
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0A2540] sm:text-4xl">
              หลักการออกแบบและการคุ้มครองข้อมูล 5 ข้อ
            </h2>
            <p className="mt-3 max-w-[60ch] text-base text-[#425466]">
              กดเปิดแต่ละข้อเพื่อดูแนวทางปฏิบัติจริงด้านการแยกแบรนด์
              การแยกข้อมูลลูกค้า และบทบาทของบุคลากรทางการแพทย์
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="divide-y divide-[#CBD5E1] border-y border-[#CBD5E1] bg-white lg:col-span-7">
              {GOVERNANCE_PRINCIPLES.map((item) => {
                const isOpen = openPrinciple === item.no
                return (
                  <div key={item.no}>
                    <button
                      type="button"
                      onClick={() => setOpenPrinciple(isOpen ? "" : item.no)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F6F9FC]"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-sm font-semibold tabular-nums text-[#8A6212]">
                          {item.no}
                        </span>
                        <span className="text-base font-bold text-[#0A2540]">
                          {item.title}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#425466] transition-transform duration-150 ${
                          isOpen ? "rotate-180 text-[#0A2540]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.18,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-2 border-t border-[#E3E8EE] px-5 py-4">
                            <p className="max-w-[58ch] text-sm font-medium text-[#0A2540]">
                              {item.detail}
                            </p>
                            <p className="max-w-[58ch] text-sm leading-relaxed text-[#425466]">
                              {item.practice}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>

            <div className="border-t-2 border-[#0A2540] bg-white p-6 lg:col-span-5">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#0A2540]">
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-[#8A6212]"
                  aria-hidden="true"
                />
                การเปิดเผยสถานะและขอบเขตโครงการ
              </h3>
              <ul className="mt-4 space-y-3 border-t border-[#E3E8EE] pt-4 text-sm leading-relaxed text-[#425466]">
                {SCOPE_DISCLOSURES.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A6212]"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="board"
        className="relative border-b border-[#E3E8EE] bg-white py-16 sm:py-24"
      >
        <GuideRails variant="light" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#8A6212]">
                คณะกรรมการบริษัท (9 ท่าน)
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#0A2540] sm:text-4xl">
                การแพทย์ × การเงิน × อุตสาหกรรม × เทคโนโลยี
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="กรองคณะกรรมการตามสายงาน"
              className="flex flex-wrap gap-1.5"
            >
              {PILLARS.map((pillar) => {
                const active = selectedPillar === pillar
                return (
                  <button
                    key={pillar}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedPillar(pillar)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
                      active
                        ? "bg-[#0A2540] text-white"
                        : "bg-[#F6F9FC] text-[#425466] hover:text-[#0A2540]"
                    }`}
                  >
                    {pillar}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {visibleMembers.map((member) => (
              <motion.article
                key={member.roleCode}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.18 }}
                className="flex items-start gap-4 border-t border-[#E3E8EE] pt-5"
              >
                <img
                  src={member.image}
                  alt={`${member.name} (${member.roleCode})`}
                  width={76}
                  height={76}
                  loading="lazy"
                  className="h-[76px] w-[76px] shrink-0 rounded-md border border-[#E3E8EE] object-cover"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#8A6212]">
                    {member.roleCode} · {member.pillar}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#0A2540]">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-[#425466]">
                    {member.roleThai}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#425466]">
                    {member.bio}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
