import { useTranslation } from "react-i18next";

export function NoticeCard() {
  const { t } = useTranslation();

  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      <div className="border-gold-gradient rounded-2xl p-6 sm:p-10 shadow-sm text-sm sm:text-base leading-8 space-y-5">
        <p>{t("notice.p1")}</p>
        <p>{t("notice.p2")}</p>
        <p>{t("notice.p3")}</p>
        <p>{t("notice.p4")}</p>

        <div className="pt-4 space-y-2 text-[#2C2A26]">
          <p className="font-semibold">{t("notice.date")}</p>
          <p>{t("notice.store")}</p>
          <p className="pt-3 text-xs sm:text-sm text-[#5A5448]">{t("notice.footer")}</p>
        </div>
      </div>
    </section>
  );
}
