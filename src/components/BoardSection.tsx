import { useState } from "react"
import { motion } from "motion/react"
import { BOARD_MEMBERS, type BoardPillar } from "@/data/matrixStation"

const PILLARS: BoardPillar[] = [
  "ทั้งหมด",
  "การแพทย์",
  "การเงิน",
  "อุตสาหกรรม",
  "เทคโนโลยี",
]

export function BoardSection() {
  const [selectedPillar, setSelectedPillar] = useState<BoardPillar>("ทั้งหมด")

  const visibleMembers =
    selectedPillar === "ทั้งหมด"
      ? BOARD_MEMBERS
      : BOARD_MEMBERS.filter((m) => m.pillar === selectedPillar)

  return (
    <section id="board" className="bg-white text-[#0C1A2F]">
      <div className="mx-auto max-w-[1180px] border-x border-t border-[#E3E8EE] px-5 py-16 sm:px-10 sm:py-22 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[620px]">
            <p className="text-xs font-semibold text-[#8A6212]">
              คณะกรรมการบริษัท (9 ท่าน)
            </p>
            <h2 className="mt-2 text-[28px] font-light leading-[1.3] tracking-[-0.02em] text-[#0C1A2F] sm:text-[34px]">
              ผสานผู้เชี่ยวชาญ 4 สายงานหลัก{" "}
              <span className="text-[#526074]">
                การแพทย์ การเงิน อุตสาหกรรม และเทคโนโลยี
              </span>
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
                  className={`rounded-[6px] px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? "bg-[#8A6212] text-white"
                      : "border border-[#E3E8EE] bg-white text-[#526074] hover:border-[#0C1A2F] hover:text-[#0C1A2F]"
                  }`}
                >
                  {pillar}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-8 border-t border-[#E3E8EE] pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {visibleMembers.map((member) => (
            <motion.article
              key={member.roleCode}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.16 }}
              className="flex items-start gap-4"
            >
              <img
                src={member.image}
                alt={`${member.name} (${member.roleCode})`}
                width={72}
                height={72}
                loading="lazy"
                className="h-[72px] w-[72px] shrink-0 rounded-[6px] border border-[#E3E8EE] object-cover"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#8A6212]">
                  {member.roleCode} · {member.pillar}
                </p>
                <h3 className="mt-0.5 text-base font-semibold text-[#0C1A2F]">
                  {member.name}
                </h3>
                <p className="text-sm text-[#0C1A2F]">{member.roleThai}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#526074]">
                  {member.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
