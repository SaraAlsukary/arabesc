import { useTranslation } from "react-i18next";

export function OpeningHours() {
  const { t } = useTranslation();

  return (
    <section
      id="access"
      className="bg-[#0F0D0A] text-[#F5EFE2] py-20 sm:py-24 px-6 border-y border-[#C98F0F]/30"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* العمود الأول: العنوان فقط بمساحة تنفس واسعة */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C98F0F]">
              {t("hours.eyebrow", { defaultValue: "Hours & Access" })}
            </p>
            <h2 className="text-gold-gradient text-3xl sm:text-5xl font-bold leading-tight">
              {t("hours.title")}
            </h2>
            <p className="text-sm text-[#BFB5A2] leading-7 max-w-xs">
              {t("hours.note", {
                defaultValue: "Last order is taken 30 minutes before closing time.",
              })}
            </p>
          </div>

          {/* العمود الثاني: صفوف مفتوحة بخطوط رفيعة بدون أي بطاقات */}
          <div className="lg:col-span-8 lg:ps-10 lg:border-s lg:border-[#C98F0F]/25">
            <div className="divide-y divide-[#F5EFE2]/12 border-y border-[#F5EFE2]/12">
              {/* الأيام العادية */}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 py-6">
                <span className="text-base sm:text-lg text-[#D8CEB8]">
                  {t("hours.days")}
                </span>
                <span
                  dir="ltr"
                  className="text-2xl sm:text-4xl font-light tracking-tight text-white tabular-nums"
                >
                  11:00 <span className="text-[#C98F0F]">–</span> 22:00
                </span>
              </div>

              {/* الجمعة */}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 py-6">
                <span className="text-base sm:text-lg text-[#D8CEB8]">
                  {t("hours.friday")}
                </span>
                <span
                  dir="ltr"
                  className="text-2xl sm:text-4xl font-light tracking-tight text-white tabular-nums"
                >
                  16:00 <span className="text-[#C98F0F]">–</span> 22:00
                </span>
              </div>

              {/* آخر طلب ويوم الإغلاق في سطر سفلي واحد منقسم */}
              <div className="grid grid-cols-2 gap-6 py-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C98F0F] mb-1.5">
                    {t("hours.lastOrder")}
                  </p>
                  <p
                    dir="ltr"
                    className="text-xl sm:text-2xl font-medium text-[#FAD46F] tabular-nums"
                  >
                    21:30
                  </p>
                </div>

                <div className="ps-6 border-s border-[#F5EFE2]/12">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C98F0F] mb-1.5">
                    {t("hours.closed")}
                  </p>
                  <p className="text-xl sm:text-2xl font-medium text-[#F5EFE2]">
                    {t("hours.wednesday")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
