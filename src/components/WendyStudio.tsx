import { useState } from "react"
import { Calculator, Eye, EyeOff } from "lucide-react"
import { WENDY_CATEGORIES, WENDY_FEATURES } from "@/data/matrixStation"
import { GuideRails } from "@/components/GuideRails"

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

export function WendyStudio() {
  const [redacted, setRedacted] = useState(true)
  const [amountMillions, setAmountMillions] = useState(18)
  const [years, setYears] = useState(20)
  const annualRate = 5.5

  const principal = amountMillions * 1_000_000
  const monthly = calculateMonthlyPayment(amountMillions, years, annualRate)
  const totalPay = monthly * years * 12
  const totalInterest = Math.max(0, totalPay - principal)
  const principalShare = totalPay > 0 ? Math.round((principal / totalPay) * 100) : 100

  return (
    <section
      id="wendy"
      className="relative border-b border-[#E3E8EE] bg-white py-16 sm:py-24"
    >
      <GuideRails variant="light" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#8A6212]">
            แพลตฟอร์มที่ 3 · ตลาดกลาง B2B (ต้นแบบกำลังพัฒนา)
          </p>
          <h2 className="mt-2 text-3xl font-bold text-[#0A2540] sm:text-4xl">
            Wendy AI ตลาดกลางจับคู่ซื้อขายธุรกิจและแหล่งเงินทุน
          </h2>
          <p className="mt-3 max-w-[60ch] text-base text-[#425466]">
            รวบรวมประกาศซื้อขายทรัพย์สินขนาดใหญ่และสินค้าธุรกิจ 5 หมวด
            มีทีมดูแลกดอนุมัติก่อนเผยแพร่ ใช้ AI ปกปิดบ้านเลขที่และข้อมูลเจ้าของทรัพย์
            พร้อมระบบตัวแทนช่วยแชร์ประกาศ (Affiliate) และเครื่องคำนวณสินเชื่อ
          </p>
        </div>

        {/* Categories + 4 capabilities */}
        <div className="mt-10 grid gap-10 border-y border-[#E3E8EE] py-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="text-base font-bold text-[#0A2540]">
              5 หมวดประกาศที่รองรับ
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {WENDY_CATEGORIES.map((cat) => (
                <li
                  key={cat}
                  className="border-l-2 border-[#8A6212] pl-3 text-[#0A2540]"
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {WENDY_FEATURES.map((feat) => (
              <div key={feat.no}>
                <h3 className="text-base font-bold text-[#0A2540]">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#425466]">
                  {feat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Two Stripe-style Interactive Consoles */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Console 1: AI Redaction Diff */}
          <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#F6F9FC] lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0A2540] px-5 py-4 text-white">
              <div>
                <h3 className="text-sm font-bold text-white">
                  สวิตช์ AI ปกปิดข้อมูลระบุตัวตน
                </h3>
                <p className="text-xs text-[#CBD5E1]">
                  ตัวอย่างประกาศสมมติสำหรับแสดงการทำงาน
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRedacted((v) => !v)}
                aria-pressed={redacted}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-transform duration-150 active:scale-[0.97] ${
                  redacted
                    ? "bg-[#E0B054] text-[#0A2540]"
                    : "bg-[#113052] text-white"
                }`}
              >
                {redacted ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    AI ปกปิดข้อมูลอยู่
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    ดูต้นฉบับสมมติ
                  </>
                )}
              </button>
            </div>

            <dl className="divide-y divide-[#E3E8EE] px-5 py-2">
              <div className="py-3.5">
                <dt className="text-xs font-semibold text-[#425466]">
                  ประเภททรัพย์ (ข้อมูลสมมติ)
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#0A2540]">
                  โกดังและพื้นที่สำนักงาน โซนอุตสาหกรรมภาคตะวันออก
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-semibold text-[#425466]">
                  บ้านเลขที่และเลขที่โฉนด
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#0A2540]">
                  {redacted ? (
                    <span className="inline-block rounded bg-[#0A2540] px-2.5 py-0.5 text-xs font-semibold text-[#E0B054]">
                      [ปกปิดโดย AI · แสดงเฉพาะโซนพื้นที่]
                    </span>
                  ) : (
                    <span>เลขที่ 99/999 หมู่ 9 (ข้อมูลสมมติเพื่อทดสอบ)</span>
                  )}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-semibold text-[#425466]">
                  ผู้ติดต่อเจ้าของทรัพย์
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#0A2540]">
                  {redacted ? (
                    <span className="inline-block rounded bg-[#0A2540] px-2.5 py-0.5 text-xs font-semibold text-[#E0B054]">
                      [ติดต่อผ่านทีมดูแล Wendy AI และผู้แชร์ Affiliate]
                    </span>
                  ) : (
                    <span>คุณสมมติ ตัวอย่าง · 080-000-0000 (สมมติ)</span>
                  )}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-semibold text-[#425466]">
                  ภาพประกอบประกาศ
                </dt>
                <dd className="mt-1 text-sm text-[#425466]">
                  {redacted
                    ? "ใช้ภาพเสมือนแทนภาพจริงเพื่อไม่เปิดเผยป้ายหรือเลขที่ทรัพย์ก่อนการคัดกรอง"
                    : "ภาพถ่ายต้นฉบับที่ยังมีป้ายและรายละเอียดสถานที่ (ก่อนทีมดูแลอนุมัติ)"}
                </dd>
              </div>
            </dl>
          </div>

          {/* Console 2: Loan Estimator with Visual Split Bar */}
          <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#F6F9FC] lg:col-span-6">
            <div className="flex items-center justify-between gap-3 bg-[#0A2540] px-5 py-4 text-white">
              <div>
                <h3 className="text-sm font-bold text-white">
                  เครื่องคำนวณสินเชื่อเบื้องต้นในหน้าประกาศ
                </h3>
                <p className="text-xs text-[#CBD5E1]">
                  สมมติฐานดอกเบี้ย {annualRate}% ต่อปี (เพื่อประมาณการเท่านั้น)
                </p>
              </div>
              <Calculator
                className="h-5 w-5 shrink-0 text-[#E0B054]"
                aria-hidden="true"
              />
            </div>

            <div className="space-y-5 p-5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="loan-amount"
                    className="text-sm font-semibold text-[#0A2540]"
                  >
                    วงเงินสินเชื่อประมาณการ
                  </label>
                  <span className="text-base font-bold tabular-nums text-[#8A6212]">
                    {amountMillions} ล้านบาท
                  </span>
                </div>
                <input
                  id="loan-amount"
                  type="range"
                  min={2}
                  max={100}
                  step={1}
                  value={amountMillions}
                  onChange={(e) => setAmountMillions(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-[#0A2540]"
                />
                <div className="mt-1 flex justify-between text-xs tabular-nums text-[#425466]">
                  <span>2 ล้านบาท</span>
                  <span>100 ล้านบาท</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="loan-years"
                    className="text-sm font-semibold text-[#0A2540]"
                  >
                    ระยะเวลาผ่อนชำระ
                  </label>
                  <span className="text-base font-bold tabular-nums text-[#8A6212]">
                    {years} ปี
                  </span>
                </div>
                <input
                  id="loan-years"
                  type="range"
                  min={5}
                  max={30}
                  step={1}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-[#0A2540]"
                />
                <div className="mt-1 flex justify-between text-xs tabular-nums text-[#425466]">
                  <span>5 ปี</span>
                  <span>30 ปี</span>
                </div>
              </div>

              {/* Principal vs Interest visual proportion bar */}
              <div className="border-t border-[#E3E8EE] pt-4">
                <div className="flex items-baseline justify-between text-xs text-[#425466]">
                  <span>เงินต้น {principalShare}%</span>
                  <span>ดอกเบี้ยประมาณการ {100 - principalShare}%</span>
                </div>
                <div
                  className="mt-1.5 flex h-2 w-full overflow-hidden rounded-full bg-[#CBD5E1]"
                  aria-hidden="true"
                >
                  <div
                    style={{ width: `${principalShare}%` }}
                    className="h-full bg-[#0A2540] transition-all duration-150"
                  />
                  <div
                    style={{ width: `${100 - principalShare}%` }}
                    className="h-full bg-[#8A6212] transition-all duration-150"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#E3E8EE] pt-4">
                <div>
                  <p className="text-sm font-medium text-[#425466]">
                    ค่างวดผ่อนชำระประมาณการต่อเดือน
                  </p>
                  <p className="mt-1 text-3xl font-bold tabular-nums text-[#0A2540]">
                    {monthly.toLocaleString("th-TH")}{" "}
                    <span className="text-base font-medium text-[#425466]">
                      บาท / เดือน
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#425466]">ดอกเบี้ยรวมโดยประมาณ</p>
                  <p className="text-sm font-bold tabular-nums text-[#0A2540]">
                    {(totalInterest / 1_000_000).toFixed(2)} ล้านบาท
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#425466]">
                ตัวเลขนี้เป็นการคำนวณเชิงคณิตศาสตร์เบื้องต้น
                เงื่อนไขจริงขึ้นอยู่กับสถาบันการเงินที่พิจารณา
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
