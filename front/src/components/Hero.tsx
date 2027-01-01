import { useTranslation } from "react-i18next";

export function Hero() {
  const { t, i18n } = useTranslation();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  const currentLang = i18n.resolvedLanguage || "ja";

  return (
    <section className="relative min-h-[480px] flex flex-col justify-between bg-[#14110D] text-white">
      {/* استبدل الرابط بصورة الأطباق من مجلد public */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/80"
      />

      {/* شريط التنقل */}
      <nav className="relative z-10 max-w-6xl w-full mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
        <a href="#" className="flex flex-col leading-none">
          <span className="font-thuluth text-gold-gradient text-2xl">أرابيسك</span>
          <span className="font-calligraphy text-gold-gradient text-xs">Arabesc</span>
        </a>

        <ul className="flex flex-wrap items-center gap-5 md:gap-7 text-sm text-gold-gradient">
          <li><a href="#" className="hover:opacity-80 transition">{t("nav.home")}</a></li>
          <li><a href="#about" className="hover:opacity-80 transition">{t("nav.about")}</a></li>
          <li><a href="#menu" className="hover:opacity-80 transition">{t("nav.menu")}</a></li>
          <li><a href="#contact" className="hover:opacity-80 transition">{t("nav.contact")}</a></li>
          <li><a href="#access" className="hover:opacity-80 transition">{t("nav.access")}</a></li>
          <li>
            <select
              value={currentLang}
              onChange={handleLanguageChange}
              aria-label="Language"
              className="bg-black/60 border border-[#C98F0F]/60 text-[#FAD46F] text-xs px-2.5 py-1.5 rounded outline-none cursor-pointer"
            >
              <option value="ja">🇯🇵 日本語</option>
              <option value="ar">🇸🇦 العربية</option>
              <option value="en">🇺🇸 English</option>
            </select>
          </li>
        </ul>
      </nav>

      {/* العنوان والأزرار */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-16 text-center">
        <h2 className="text-gold-gradient text-3xl sm:text-4xl md:text-5xl tracking-wider drop-shadow">
          {t("hero.welcome")}
        </h2>
        <p className="text-gold-gradient text-base sm:text-lg mt-4 tracking-widest opacity-90">
          {t("hero.subtitle")}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto mt-10">
          <button className="btn-gold-dark rounded-md py-3 px-6 text-sm text-[#FAD46F] tracking-wider cursor-pointer">
            {t("hero.dineIn")}
          </button>
          <button className="btn-gold-dark rounded-md py-3 px-6 text-sm text-[#FAD46F] tracking-wider cursor-pointer">
            {t("hero.delivery")}
          </button>
          <button className="btn-gold-dark rounded-md py-3 px-6 text-sm text-[#FAD46F] tracking-wider cursor-pointer">
            {t("hero.takeout")}
          </button>
          <button className="btn-gold-dark rounded-md py-3 px-6 text-sm text-[#FAD46F] tracking-wider cursor-pointer">
            {t("hero.reservation")}
          </button>
        </div>
      </div>

      <div className="h-4" />
    </section>
  );
}
