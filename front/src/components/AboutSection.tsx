import { useTranslation } from "react-i18next";

export function AboutSection() {
  const { t } = useTranslation();

  return (
    <section id="about" className="max-w-4xl mx-auto px-6 py-12 space-y-12">
      <div className="text-center space-y-5">
        <h2 className="text-gold-gradient text-2xl sm:text-3xl leading-snug font-bold">
          {t("about.title1")}
        </h2>
        <p className="text-sm sm:text-base leading-8 text-[#3A362E] text-start">
          {t("about.p1")}
        </p>
        <p className="text-sm sm:text-base leading-8 text-[#3A362E] text-start">
          {t("about.p2")}
        </p>
      </div>

      <div className="text-center space-y-4">
        <h2 className="text-gold-gradient text-2xl sm:text-3xl font-bold">
          {t("about.title2")}
        </h2>
        <p className="text-sm sm:text-base leading-8 text-[#3A362E] text-start">
          {t("about.p3")}
        </p>
      </div>
    </section>
  );
}
