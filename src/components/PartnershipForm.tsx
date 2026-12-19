import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { ChevronRight } from "lucide-react"
import { GuideRails } from "@/components/GuideRails"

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

export function PartnershipForm() {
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
    <section id="contact" className="relative bg-[#F6F9FC] py-16 sm:py-24">
      <GuideRails variant="light" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#8A6212]">
              ติดต่อความร่วมมือ B2B
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0A2540] sm:text-4xl">
              พร้อมเริ่มต้นคุยกับทีม Matrix Station
            </h2>
            <p className="mt-4 max-w-[52ch] text-base text-[#425466]">
              สำหรับคลินิก ผู้พัฒนาโครงการที่อยู่อาศัย และคู่ค้า B2B
              กรุณาไม่กรอกข้อมูลสุขภาพหรือข้อมูลผู้ป่วยในแบบฟอร์มนี้
            </p>

            <dl className="mt-8 space-y-4 border-t border-[#CBD5E1] pt-6 text-sm">
              <div className="border-l-2 border-[#8A6212] pl-3">
                <dt className="font-semibold text-[#0A2540]">
                  ชื่อนิติบุคคลและเลขทะเบียน
                </dt>
                <dd className="mt-0.5 text-[#425466]">[ต้องถามเจ้าของ]</dd>
              </div>
              <div className="border-l-2 border-[#8A6212] pl-3">
                <dt className="font-semibold text-[#0A2540]">
                  อีเมล / โทรศัพท์ / LINE OA ทางการ
                </dt>
                <dd className="mt-0.5 text-[#425466]">[ต้องถามเจ้าของ]</dd>
              </div>
              <div className="border-l-2 border-[#8A6212] pl-3">
                <dt className="font-semibold text-[#0A2540]">
                  ปลายทางรับแบบฟอร์ม
                </dt>
                <dd className="mt-0.5 text-[#425466]">
                  โหมดทดสอบบนเครื่อง (พร้อมเชื่อม PHP / Webhook บน Hostinger เมื่อ CEO อนุมัติ)
                </dd>
              </div>
            </dl>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-xl border border-[#CBD5E1] bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="organizationType"
                  className="block text-sm font-semibold text-[#0A2540]"
                >
                  ประเภทองค์กร
                </label>
                <select
                  id="organizationType"
                  {...register("organizationType")}
                  className="mt-1.5 block w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base text-[#0A2540]"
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
                <p className="mt-1.5 text-sm text-[#425466]">
                  {ORG_HINTS[orgType]}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="organizationName"
                    className="block text-sm font-semibold text-[#0A2540]"
                  >
                    ชื่อคลินิก / โครงการ / บริษัท
                  </label>
                  <input
                    id="organizationName"
                    type="text"
                    placeholder="เช่น คลินิกตัวอย่าง จำกัด"
                    {...register("organizationName")}
                    className="mt-1.5 block w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base text-[#0A2540] placeholder:text-[#425466]"
                  />
                  {errors.organizationName && (
                    <p className="mt-1 text-sm text-[#B91C1C]">
                      {errors.organizationName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contactName"
                    className="block text-sm font-semibold text-[#0A2540]"
                  >
                    ชื่อผู้ติดต่อ
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    placeholder="ชื่อ-นามสกุลผู้ประสานงาน"
                    {...register("contactName")}
                    className="mt-1.5 block w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base text-[#0A2540] placeholder:text-[#425466]"
                  />
                  {errors.contactName && (
                    <p className="mt-1 text-sm text-[#B91C1C]">
                      {errors.contactName.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contactChannel"
                  className="block text-sm font-semibold text-[#0A2540]"
                >
                  อีเมลหรือเบอร์โทรศัพท์ติดต่อกลับ
                </label>
                <input
                  id="contactChannel"
                  type="text"
                  placeholder="name@company.co.th หรือ 02-xxx-xxxx"
                  {...register("contactChannel")}
                  className="mt-1.5 block w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base text-[#0A2540] placeholder:text-[#425466]"
                />
                {errors.contactChannel && (
                  <p className="mt-1 text-sm text-[#B91C1C]">
                    {errors.contactChannel.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-[#0A2540]"
                >
                  หัวข้อที่ต้องการหารือ (ห้ามกรอกข้อมูลผู้ป่วย)
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="ระบุขอบเขตความร่วมมือ จำนวนสาขาหรือโครงการที่สนใจ..."
                  {...register("message")}
                  className="mt-1.5 block w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base text-[#0A2540] placeholder:text-[#425466]"
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-[#B91C1C]">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-start gap-3 text-sm text-[#425466]">
                  <input
                    type="checkbox"
                    {...register("pdpaAccepted")}
                    className="mt-1 h-4 w-4 accent-[#0A2540]"
                  />
                  <span>
                    ยินยอมให้ใช้ข้อมูลติดต่อนี้เพื่อการประสานงานความร่วมมือทางธุรกิจตาม
                    พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)
                    โดยไม่มีการส่งต่อข้อมูลสู่แพลตฟอร์มโฆษณา
                  </span>
                </label>
                {errors.pdpaAccepted && (
                  <p className="mt-1 text-sm text-[#B91C1C]">
                    {errors.pdpaAccepted.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0A2540] px-6 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:bg-[#113052] active:scale-[0.98] disabled:opacity-60"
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
  )
}
