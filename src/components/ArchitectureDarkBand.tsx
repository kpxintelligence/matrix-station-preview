import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronDown, ChevronRight, ShieldCheck } from "lucide-react"
import {
  GOVERNANCE_PRINCIPLES,
  SCOPE_DISCLOSURES,
} from "@/data/matrixStation"

const ARCH_NODES = [
  {
    id: "whitelabel",
    label: "LINE White Label",
    group: "หน้าบ้านแบรนด์ลูกค้า",
    summary:
      "หน้าจอ โลโก้ และเอกสารทั้งหมดอยู่ในชื่อของคลินิกหรือโครงการ เพื่อให้ผู้รับบริการเห็นแบรนด์ของคุณเป็นหลัก",
  },
  {
    id: "multilab",
    label: "Multi-Lab Order",
    group: "เชื่อมต่อห้องปฏิบัติการ",
    summary:
      "ออกใบสั่งตรวจ ติดตามสถานะสิ่งส่งตรวจ และจัดเก็บผลตรวจตามสิทธิ์ภายใต้ขอบเขตที่เสนอของ LabMatrix 360°",
  },
  {
    id: "mobilelab",
    label: "Mobile Lab & Health Day",
    group: "บริการในโครงการ",
    summary:
      "รองรับการจัดคิวทีมเก็บตัวอย่างเคลื่อนที่ทั้งในส่วนกลางโครงการ นัดถึงบ้าน และคลินิกพันธมิตร โดยบุคลากรที่มีใบอนุญาต",
  },
  {
    id: "affiliate",
    label: "Wendy AI & Affiliate",
    group: "ตลาดกลาง B2B",
    summary:
      "ทีมดูแลอนุมัติประกาศก่อนเผยแพร่ ใช้ AI ปกปิดบ้านเลขที่และข้อมูลระบุตัวตน พร้อมเครื่องคำนวณสินเชื่อและระบบแชร์ประกาศ",
  },
  {
    id: "pdpa",
    label: "แยกข้อมูลสุขภาพ & PDPA",
    group: "ธรรมาภิบาลข้อมูล",
    summary:
      "ฐานข้อมูลแยกตามรายคลินิกและรายโครงการ ไม่ส่งข้อมูลสุขภาพหรือประวัติโรคไปยังแพลตฟอร์มโฆษณา",
  },
] as const

export function ArchitectureDarkBand() {
  const [selectedNodeId, setSelectedNodeId] =
    useState<(typeof ARCH_NODES)[number]["id"]>("whitelabel")
  const [openPrinciple, setOpenPrinciple] = useState<string>("01")

  const activeNode =
    ARCH_NODES.find((n) => n.id === selectedNodeId) ?? ARCH_NODES[0]

  return (
    <section id="architecture" className="bg-[#0C1A2F] text-white">
      <div className="mx-auto max-w-[1180px] border-x border-[#1F3352]">
        {/* Top Dark Editorial Header (exact stripe.com/th #0C1A2F cadence) */}
        <div className="border-b border-[#1F3352] px-5 pb-12 pt-16 sm:px-10 sm:pt-22 lg:px-14">
          <h2 className="max-w-[780px] text-[28px] font-light leading-[1.3] tracking-[-0.02em] text-white sm:text-[36px]">
            โครงสร้างระบบที่เชื่อถือได้และแยกข้อมูลชัดเจน{" "}
            <span className="text-[#B6C2D9]">
              ออกแบบให้ทำงานในชื่อแบรนด์ขององค์กรคุณ พร้อมมาตรฐานการแยกพื้นที่ข้อมูล
              และให้บุคลากรแพทย์เป็นผู้ตัดสินใจทางการแพทย์ทุกครั้ง
            </span>
          </h2>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#governance-rules"
              className="group inline-flex items-center gap-1.5 rounded-[6px] bg-[#0C1A2F] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1B2E4B]"
            >
              อ่านหลักการคุ้มครองข้อมูล 5 ข้อ
              <ChevronRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-[6px] border border-[#2E4073] bg-[#0C1A2F] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:border-white"
            >
              สอบถามแนวทางเชื่อมต่อระบบ
            </a>
          </div>
        </div>

        {/* Connected Architecture Diagram on subtle SVG dot-matrix (Zero gradients) */}
        <div className="relative overflow-hidden border-b border-[#1F3352] px-5 py-12 sm:px-10 lg:px-14">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
          >
            <defs>
              <pattern
                id="stripe-dot-grid"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="1" fill="#274166" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#stripe-dot-grid)" />
          </svg>

          <div className="relative z-10">
            <div className="max-w-[660px]">
              <h3 className="text-xl font-normal text-white sm:text-2xl">
                เชื่อมต่อกับขั้นตอนการทำงานที่มีอยู่{" "}
                <span className="text-[#B6C2D9]">
                  กดเลือกแต่ละส่วนประกอบด้านล่างเพื่อดูบทบาทและการคุ้มครองข้อมูล
                </span>
              </h3>
            </div>

            {/* Interactive Stripe-style Node Topology */}
            <div className="mt-8 pt-2">
              {/* Top Capability Nodes */}
              <div
                role="tablist"
                aria-label="องค์ประกอบสถาปัตยกรรมระบบ Matrix Station"
                className="flex flex-wrap justify-center gap-2.5"
              >
                {ARCH_NODES.map((node) => {
                  const active = node.id === activeNode.id
                  return (
                    <button
                      key={node.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`rounded-[6px] border px-3.5 py-2 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                        active
                          ? "border-[#E0B054] bg-[#0C1A2F] text-white"
                          : "border-[#274166] bg-[#162844] text-[#B6C2D9] hover:border-[#E0B054] hover:text-white"
                      }`}
                    >
                      {node.label}
                    </button>
                  )
                })}
              </div>

              {/* Clean SVG Connector Lines to Central Hub */}
              <div className="my-5 flex justify-center" aria-hidden="true">
                <svg viewBox="0 0 440 60" className="h-12 w-full max-w-[440px]">
                  <path
                    d="M40 4 L40 28 L220 28 L220 56"
                    fill="none"
                    stroke="#364A85"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M130 4 L130 28 L220 28"
                    fill="none"
                    stroke="#364A85"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M310 4 L310 28 L220 28"
                    fill="none"
                    stroke="#364A85"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M400 4 L400 28 L220 28"
                    fill="none"
                    stroke="#364A85"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M220 4 L220 56"
                    fill="none"
                    stroke="#E0B054"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* Central Core Hub + Branch Outputs */}
              <div className="grid gap-4 md:grid-cols-12 md:items-center">
                <div className="rounded-[6px] border border-[#1F3352] bg-[#162844] p-4 text-center md:col-span-4">
                  <p className="text-xs font-semibold text-[#E0B054]">
                    การแยกแบรนด์และพื้นที่ข้อมูล
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    White Label + แยกฐานข้อมูลรายลูกค้า
                  </p>
                </div>

                <div className="rounded-[6px] border border-[#E0B054] bg-[#162844] p-4 text-center md:col-span-4">
                  <p className="text-xs font-semibold text-[#E0B054]">
                    แกนกลางระบบนิเวศ
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    Matrix Station
                  </p>
                </div>

                <div className="rounded-[6px] border border-[#1F3352] bg-[#162844] p-4 text-center md:col-span-4">
                  <p className="text-xs font-semibold text-[#E0B054]">
                    กำกับดูแลทางการแพทย์
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    ผู้ประกอบวิชาชีพเป็นผู้พิจารณาทุกครั้ง
                  </p>
                </div>
              </div>

              {/* Active Node Explanation Bar */}
              <div className="mt-6 border-t border-[#1F3352] pt-5">
                <p className="text-xs font-semibold text-[#E0B054]">
                  {activeNode.group} · {activeNode.label}
                </p>
                <p className="mt-1.5 max-w-[68ch] text-sm leading-relaxed text-[#E2E8F0]">
                  {activeNode.summary}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Governance Principles Accordion + Scope Disclosures */}
        <div
          id="governance-rules"
          className="px-5 py-14 sm:px-10 sm:py-18 lg:px-14"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#E0B054]">
                ธรรมาภิบาลและการคุ้มครองข้อมูล
              </p>
              <h3 className="mt-1.5 text-2xl font-light text-white">
                หลักการออกแบบระบบ 5 ข้อของ Matrix Station
              </h3>

              <div className="mt-6 divide-y divide-[#1F3352] border-y border-[#1F3352]">
                {GOVERNANCE_PRINCIPLES.map((item) => {
                  const isOpen = openPrinciple === item.no
                  return (
                    <div key={item.no}>
                      <button
                        type="button"
                        onClick={() => setOpenPrinciple(isOpen ? "" : item.no)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-150 hover:text-[#E0B054]"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="text-xs font-semibold tabular-nums text-[#E0B054]">
                            {item.no}
                          </span>
                          <span className="text-base font-medium text-white">
                            {item.title}
                          </span>
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#B6C2D9] transition-transform duration-150 ${
                            isOpen ? "rotate-180 text-white" : ""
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
                            <div className="space-y-1.5 pb-4 pl-7 text-sm">
                              <p className="font-medium text-white">
                                {item.detail}
                              </p>
                              <p className="leading-relaxed text-[#B6C2D9]">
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
            </div>

            <div className="rounded-lg border border-[#1F3352] bg-[#162844] p-6 lg:col-span-5">
              <h3 className="flex items-center gap-2 text-base font-semibold text-white">
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-[#E0B054]"
                  aria-hidden="true"
                />
                การเปิดเผยสถานะและขอบเขตโครงการ
              </h3>
              <ul className="mt-4 space-y-3 border-t border-[#1F3352] pt-4 text-sm leading-relaxed text-[#B6C2D9]">
                {SCOPE_DISCLOSURES.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E0B054]"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
