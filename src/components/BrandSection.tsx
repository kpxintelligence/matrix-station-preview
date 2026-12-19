import { Activity, Building2, ChevronRight, Layers } from "lucide-react"
import { GuideRails } from "@/components/GuideRails"

const PRODUCT_OVERVIEW = [
  {
    id: "labmatrix",
    anchor: "#labmatrix",
    icon: Activity,
    who: "1. ถ้าคุณเป็น เจ้าของคลินิก",
    product: "LabMatrix 360°",
    status: "กำลังพัฒนา",
    whatItIs: "ซอฟต์แวร์บริหารงานตรวจสุขภาพครบวงจรในชื่อคลินิกเอง",
    problemSolved:
      "ช่วยจัดชุดตรวจ ตั้งราคา มีหน้าร้านใน LINE ให้คนไข้ดูรายการ ส่งตรวจห้องแล็บ ติดตามผล และออกใบเสร็จ โดยไม่ต้องสร้างระบบเองตั้งแต่ศูนย์",
    cta: "ลองกดหน้าร้าน LINE จำลอง",
  },
  {
    id: "healthliving",
    anchor: "#healthliving",
    icon: Building2,
    who: "2. ถ้าคุณเป็น ผู้พัฒนาโครงการบ้าน/คอนโด",
    product: "HealthLiving 360°",
    status: "กำลังพัฒนา",
    whatItIs: "ระบบเพิ่มบริการดูแลสุขภาพให้ลูกบ้านในชื่อโครงการ",
    problemSolved:
      "สร้างจุดขายด้านสุขภาพให้โครงการด้วยสมาชิกครอบครัว จัดวันตรวจในส่วนกลาง (Health Day) นัดเก็บตัวอย่างถึงบ้าน หรือจองคลินิกใกล้โครงการ",
    cta: "ลองสลับ 3 รูปแบบบริการลูกบ้าน",
  },
  {
    id: "wendy",
    anchor: "#wendy",
    icon: Layers,
    who: "3. ถ้าคุณเป็น ผู้ซื้อ-ขาย หรือคู่ค้า B2B",
    product: "Wendy AI",
    status: "ต้นแบบ",
    whatItIs: "ตลาดกลางธุรกิจที่ใช้ AI จับคู่ซื้อขายและหาแหล่งเงินทุน",
    problemSolved:
      "รวมประกาศที่ดิน โรงงาน เครื่องมือแพทย์ สินค้าเกษตร และผู้ร่วมทุน มีทีมอนุมัติก่อนเผยแพร่ พร้อม AI ปกปิดบ้านเลขที่และข้อมูลเจ้าของทรัพย์",
    cta: "ลองสวิตช์ AI ปกปิดข้อมูล & คำนวณสินเชื่อ",
  },
] as const

export function BrandSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[#E3E8EE] bg-[#F6F9FC] py-16 sm:py-22"
    >
      <GuideRails variant="light" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Plain-Thai 30-second introduction */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-sm font-semibold text-[#8A6212]">
              เข้าใจ Matrix Station ใน 30 วินาที
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0A2540] sm:text-4xl">
              เราคือใคร และสร้างอะไรให้ธุรกิจของคุณ
            </h2>
            <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[#425466]">
              <strong className="font-semibold text-[#0A2540]">
                Matrix Station
              </strong>{" "}
              คือแบรนด์แม่ที่พัฒนาแพลตฟอร์มเทคโนโลยีสำหรับองค์กร (B2B)
              เราไม่ได้ขายปลีกให้คนทั่วไปโดยตรง แต่สร้างระบบพร้อมใช้ให้คลินิก
              โครงการที่อยู่อาศัย และคู่ค้าธุรกิจนำไปให้บริการลูกค้าในชื่อแบรนด์ของตัวเอง
            </p>
          </div>
          <div className="border-l-2 border-[#8A6212] pl-4 text-sm text-[#425466] lg:col-span-4">
            <p className="font-semibold text-[#0A2540]">
              สถานะปัจจุบัน (เปิดเผยตรงไปตรงมา)
            </p>
            <p className="mt-1 leading-relaxed">
              ทั้ง 3 แพลตฟอร์มอยู่ระหว่างพัฒนา (Wendy AI อยู่ในขั้นต้นแบบ ·
              หน้าร้าน LINE เป็นภาพแนวคิด) ขอบเขตจริงกำหนดในสัญญาโครงการ
            </p>
          </div>
        </div>

        {/* 3 Plain-Language Platform Columns */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PRODUCT_OVERVIEW.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#CBD5E1] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#E3E8EE] pb-3">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A6212]">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {item.who}
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h3 className="text-xl font-bold text-[#0A2540]">
                      {item.product}
                    </h3>
                    <span className="text-xs font-semibold text-[#425466]">
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-semibold text-[#0A2540]">
                    {item.whatItIs}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#425466]">
                    {item.problemSolved}
                  </p>
                </div>

                <a
                  href={item.anchor}
                  className="group mt-6 inline-flex items-center gap-1 border-t border-[#E3E8EE] pt-4 text-sm font-semibold text-[#0A2540] hover:text-[#8A6212]"
                >
                  {item.cta}
                  <ChevronRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            )
          })}
        </div>

        {/* Plain explanation of why all 3 businesses sit under one roof */}
        <div className="mt-10 rounded-xl border border-[#CBD5E1] bg-white p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#8A6212]">
                ทำไม 3 ระบบนี้อยู่ภายใต้แบรนด์แม่เดียวกัน?
              </p>
              <h3 className="mt-1.5 text-xl font-bold text-[#0A2540] sm:text-2xl">
                แนวคิด “การคูณ (×)” ไม่ใช่แค่ต่างคนต่างทำ
              </h3>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-[62ch] text-sm leading-relaxed text-[#425466] sm:text-base">
                แทนที่ธุรกิจอสังหาฯ และธุรกิจสุขภาพจะแยกกันทำงาน
                Matrix Station ออกแบบให้ทั้ง 3 ระบบต่อยอดกันได้ตามช่วงชีวิตของลูกค้า:{" "}
                <strong className="font-semibold text-[#0A2540]">
                  ก่อนซื้อทรัพย์
                </strong>{" "}
                จับคู่ผ่าน Wendy AI →{" "}
                <strong className="font-semibold text-[#0A2540]">
                  เมื่อเข้าอยู่
                </strong>{" "}
                ดูแลสุขภาพลูกบ้านผ่าน HealthLiving 360° →{" "}
                <strong className="font-semibold text-[#0A2540]">
                  งานตรวจแล็บเบื้องหลัง
                </strong>{" "}
                ออกแบบให้เชื่อมแกนเทคโนโลยีของ LabMatrix 360° ร่วมกับคลินิกพันธมิตร
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
