import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { ChevronRight, Globe } from "lucide-react"
import { MatrixLogo } from "./MatrixLogo"

const inquirySchema = z.object({
  organizationType: z.enum(["clinic", "property", "b2b"]),
  organizationName: z.string().min(2, "กรุณากรอกชื่อองค์กรหรือโครงการ"),
  contactName: z.string().min(2, "กรุณากรอกชื่อผู้ติดต่อ"),
  contactChannel: z
    .string()
    .min(5, "กรุณาระบุอีเมลหรือเบอร์โทรสำหรับติดต่อกลับ"),
  message: z
    .string()
    .min(10, "กรุณาระบุรายละเอียดที่ต้องการหารืออย่างน้อย 10 ตัวอักษร"),
  pdpaAccepted: z.boolean().refine((v) => v === true, {
    message: "กรุณายืนยันความยินยอมตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)",
  }),
})

type InquiryValues = z.infer<typeof inquirySchema>

const ORG_HINTS: Record<InquiryValues["organizationType"], string> = {
  clinic:
    "เหมาะสำหรับหารือ LabMatrix 360°, ขนาดรายการตรวจ 100/200/300 Tests และหน้าร้าน LINE White Label",
  property:
    "เหมาะสำหรับหารือ HealthLiving 360°, Health Day, นัดเก็บตัวอย่างถึงบ้าน และสิทธิลูกบ้านรายโครงการ",
  b2b: "เหมาะสำหรับหารือความร่วมมือ Wendy AI, คู่ค้าอุปกรณ์/อสังหาฯ หรือการเชื่อมต่อพันธมิตร B2B",
}

export function PreFooterContact() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      organizationType: "clinic",
      organizationName: "",
      contactName: "",
      contactChannel: "",
      message: "",
      pdpaAccepted: false,
    },
  })

  const orgType = watch("organizationType")

  const onSubmit = (data: InquiryValues) => {
    toast.success("บันทึกแบบฟอร์มทดสอบเรียบร้อย (โหมดตัวอย่างบนเครื่อง)", {
      description: `รับเรื่องจาก ${data.organizationName} แล้ว · ยังไม่ได้ส่งข้อมูลออกภายนอกจนกว่าจะเชื่อมปลายทางจริง`,
    })
    reset({ ...data, message: "", pdpaAccepted: false })
  }

  return (
    <>
      {/* Stripe Pre-Footer CTA & Inquiry Row */}
      <section id="contact" className="bg-white text-[#0C1A2F]">
        <div className="mx-auto max-w-[1180px] border-x border-t border-[#E3E8EE] px-5 py-16 sm:px-10 sm:py-22 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-[28px] font-normal leading-[1.3] tracking-[-0.02em] text-[#0C1A2F] sm:text-[34px]">
                พร้อมเริ่มคุยกับทีม Matrix Station แล้วหรือยัง?{" "}
                <span className="text-[#394E67]">
                  ติดต่อเราเพื่อออกแบบขอบเขตแพลตฟอร์มที่เหมาะกับองค์กรของคุณ
                </span>
              </h2>
              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[#394E67]">
                สำหรับคลินิก ผู้พัฒนาโครงการที่อยู่อาศัย และคู่ค้า B2B
                กรุณาไม่กรอกข้อมูลสุขภาพหรือข้อมูลผู้ป่วยในแบบฟอร์มนี้
              </p>

              <dl className="mt-8 space-y-4 border-t border-[#E3E8EE] pt-6 text-sm">
                <div>
                  <dt className="font-semibold text-[#0C1A2F]">
                    ชื่อนิติบุคคลและเลขทะเบียน
                  </dt>
                  <dd className="mt-0.5 text-[#394E67]">[ต้องถามเจ้าของ]</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#0C1A2F]">
                    อีเมล / โทรศัพท์ / LINE OA ทางการ
                  </dt>
                  <dd className="mt-0.5 text-[#394E67]">[ต้องถามเจ้าของ]</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#0C1A2F]">
                    ปลายทางรับแบบฟอร์ม
                  </dt>
                  <dd className="mt-0.5 text-[#394E67]">
                    โหมดทดสอบบนเครื่อง (พร้อมเชื่อม PHP / Webhook บน Hostinger
                    เมื่อ CEO อนุมัติ)
                  </dd>
                </div>
              </dl>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-lg border border-[#E3E8EE] bg-[#F7F8FA] p-5 sm:p-8 lg:col-span-7"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="organizationType"
                    className="block text-sm font-medium text-[#0C1A2F]"
                  >
                    ประเภทองค์กร
                  </label>
                  <select
                    id="organizationType"
                    {...register("organizationType")}
                    className="mt-1.5 block w-full rounded-[6px] border border-[#D5DCE6] bg-white px-3.5 py-2.5 text-sm text-[#0C1A2F]"
                  >
                    <option value="clinic">
                      คลินิก / สถานพยาบาล (LabMatrix 360°)
                    </option>
                    <option value="property">
                      ผู้พัฒนาโครงการที่อยู่อาศัย (HealthLiving 360°)
                    </option>
                    <option value="b2b">
                      คู่ค้า / พันธมิตร B2B (Wendy AI & Ecosystem)
                    </option>
                  </select>
                  <p className="mt-1.5 text-xs text-[#394E67]">
                    {ORG_HINTS[orgType]}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="organizationName"
                      className="block text-sm font-medium text-[#0C1A2F]"
                    >
                      ชื่อคลินิก / โครงการ / บริษัท
                    </label>
                    <input
                      id="organizationName"
                      type="text"
                      placeholder="เช่น คลินิกตัวอย่าง จำกัด"
                      {...register("organizationName")}
                      className="mt-1.5 block w-full rounded-[6px] border border-[#D5DCE6] bg-white px-3.5 py-2.5 text-sm text-[#0C1A2F] placeholder:text-[#394E67]"
                    />
                    {errors.organizationName && (
                      <p className="mt-1 text-xs text-[#B91C1C]">
                        {errors.organizationName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contactName"
                      className="block text-sm font-medium text-[#0C1A2F]"
                    >
                      ชื่อผู้ติดต่อ
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      placeholder="ชื่อ-นามสกุลผู้ประสานงาน"
                      {...register("contactName")}
                      className="mt-1.5 block w-full rounded-[6px] border border-[#D5DCE6] bg-white px-3.5 py-2.5 text-sm text-[#0C1A2F] placeholder:text-[#394E67]"
                    />
                    {errors.contactName && (
                      <p className="mt-1 text-xs text-[#B91C1C]">
                        {errors.contactName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contactChannel"
                    className="block text-sm font-medium text-[#0C1A2F]"
                  >
                    อีเมลหรือเบอร์โทรศัพท์ติดต่อกลับ
                  </label>
                  <input
                    id="contactChannel"
                    type="text"
                    placeholder="name@company.co.th หรือ 02-xxx-xxxx"
                    {...register("contactChannel")}
                    className="mt-1.5 block w-full rounded-[6px] border border-[#D5DCE6] bg-white px-3.5 py-2.5 text-sm text-[#0C1A2F] placeholder:text-[#394E67]"
                  />
                  {errors.contactChannel && (
                    <p className="mt-1 text-xs text-[#B91C1C]">
                      {errors.contactChannel.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#0C1A2F]"
                  >
                    หัวข้อที่ต้องการหารือ (ห้ามกรอกข้อมูลผู้ป่วย)
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="ระบุขอบเขตความร่วมมือ จำนวนสาขาหรือโครงการที่สนใจ..."
                    {...register("message")}
                    className="mt-1.5 block w-full rounded-[6px] border border-[#D5DCE6] bg-white px-3.5 py-2.5 text-sm text-[#0C1A2F] placeholder:text-[#394E67]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#B91C1C]">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#394E67]">
                    <input
                      type="checkbox"
                      {...register("pdpaAccepted")}
                      className="mt-0.5 h-4 w-4 accent-[#0C1A2F]"
                    />
                    <span>
                      ยินยอมให้ใช้ข้อมูลติดต่อนี้เพื่อการประสานงานความร่วมมือทางธุรกิจตาม
                      พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)
                      โดยไม่มีการส่งต่อข้อมูลสู่แพลตฟอร์มโฆษณา
                    </span>
                  </label>
                  {errors.pdpaAccepted && (
                    <p className="mt-1 text-xs text-[#B91C1C]">
                      {errors.pdpaAccepted.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center justify-center gap-1.5 rounded-[6px] bg-[#0C1A2F] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1B2E4B] active:scale-[0.98] disabled:opacity-60"
                >
                  ส่งข้อความทดสอบ (โหมดบนเครื่อง)
                  <ChevronRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Stripe Architectural Multi-Column Footer */}
      <footer className="bg-white text-[#394E67]">
        <div className="mx-auto max-w-[1180px] border-x border-t border-[#E3E8EE]">
          <div className="grid gap-8 px-5 py-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:divide-x lg:divide-[#E3E8EE] lg:px-0 lg:py-0">
            <div className="lg:p-10">
              <p className="text-sm font-semibold text-[#0C1A2F]">แพลตฟอร์ม</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#bento-labmatrix" className="hover:text-[#0C1A2F]">
                    LabMatrix 360°
                  </a>
                </li>
                <li>
                  <a href="#bento-healthliving" className="hover:text-[#0C1A2F]">
                    HealthLiving 360°
                  </a>
                </li>
                <li>
                  <a href="#bento-wendy" className="hover:text-[#0C1A2F]">
                    Wendy AI
                  </a>
                </li>
                <li>
                  <a href="#suite" className="hover:text-[#0C1A2F]">
                    การเชื่อมต่อ 3 แพลตฟอร์ม
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:p-10">
              <p className="text-sm font-semibold text-[#0C1A2F]">
                โซลูชันตามธุรกิจ
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#audiences" className="hover:text-[#0C1A2F]">
                    คลินิกและสถานพยาบาล
                  </a>
                </li>
                <li>
                  <a href="#audiences" className="hover:text-[#0C1A2F]">
                    โครงการบ้านและคอนโด
                  </a>
                </li>
                <li>
                  <a href="#audiences" className="hover:text-[#0C1A2F]">
                    ตลาดกลางคู่ค้า B2B
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:p-10">
              <p className="text-sm font-semibold text-[#0C1A2F]">
                ธรรมาภิบาลและสถานะ
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#architecture" className="hover:text-[#0C1A2F]">
                    โครงสร้างแยกข้อมูลรายลูกค้า
                  </a>
                </li>
                <li>
                  <a href="#governance-rules" className="hover:text-[#0C1A2F]">
                    หลักการคุ้มครองข้อมูล 5 ข้อ
                  </a>
                </li>
                <li>
                  <a href="#governance-rules" className="hover:text-[#0C1A2F]">
                    การเปิดเผยสถานะโครงการ
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:p-10">
              <p className="text-sm font-semibold text-[#0C1A2F]">บริษัท</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#solutions" className="hover:text-[#0C1A2F]">
                    แพลตฟอร์มของ Matrix Station
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#0C1A2F]">
                    ติดต่อความร่วมมือ B2B
                  </a>
                </li>
                <li className="pt-2 text-xs text-[#394E67]">
                  Connecting Business. Transforming{"\u00A0"}Lives.
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[#E3E8EE] px-5 py-6 text-xs sm:flex-row sm:items-center sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-center gap-4">
              <MatrixLogo variant="dark" size="sm" />
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0C1A2F]">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                ไทย (ไทย)
              </span>
              <span>ต้นแบบหน้าเว็บสำหรับตรวจภายใน</span>
            </div>
            <p>
              เนื้อหาด้านสุขภาพและ PDPA รอตรวจทานโดย General Counsel ก่อนขึ้นออนไลน์
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}