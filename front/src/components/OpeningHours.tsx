import { useTranslation } from "react-i18next";

export function OpeningHours() {
  const { t } = useTranslation();

  return (
    <section id="access" className="bg-white py-14 px-6 border-t border-b border-gray-100">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div>
          <h2 className="text-gold-gradient text-3xl font-bold mb-4">{t("hours.title")}</h2>
          <p className="text-sm sm:text-base tracking-widest">{t("hours.days")}</p>
          <p className="text-base sm:text-lg mt-1 font-medium" dir="ltr">11:00 – 22:00</p>
        </div>

        <hr className="border-t border-[#2C2A26]/60" />

        <div>
          <p className="text-sm sm:text-base">{t("hours.friday")}</p>
          <p className="text-base sm:text-lg mt-1 font-medium" dir="ltr">16:00 – 22:00</p>
        </div>

        <hr className="border-t border-[#2C2A26]/60" />

        <div>
          <h3 className="text-gold-gradient text-2xl sm:text-3xl font-bold mb-3">
            {t("hours.lastOrder")}
          </h3>
          <p className="text-base sm:text-lg font-medium" dir="ltr">21:30</p>
        </div>

        <hr className="border-t border-[#2C2A26]/60" />

        <div>
          <h3 className="text-gold-gradient text-2xl sm:text-3xl font-bold mb-3">
            {t("hours.closed")}
          </h3>
          <p className="text-sm sm:text-base">{t("hours.wednesday")}</p>
        </div>
      </div>
    </section>
  );
}
