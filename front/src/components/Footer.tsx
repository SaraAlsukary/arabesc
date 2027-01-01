import { useTranslation } from "react-i18next";

const SOCIALS = [
  { label: "Email", bg: "bg-blue-600", icon: "✉", href: "mailto:contact@arabesc.jp" },
  { label: "Facebook", bg: "bg-[#4267B2]", icon: "f", href: "#" },
  {
    label: "Instagram",
    bg: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600",
    icon: "◎",
    href: "#",
  },
  { label: "Phone", bg: "bg-green-500", icon: "☎", href: "tel:07085318689" },
  { label: "LINE", bg: "bg-[#06C755]", icon: "L", href: "#" },
  { label: "WhatsApp", bg: "bg-[#25D366]", icon: "✆", href: "#" },
];

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer id="contact" className="bg-black text-white border-t-2 border-[#C98F0F]">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10 items-center text-center md:text-start">
        {/* الشعار */}
        <div className="flex flex-col items-center md:items-start">
          <span className="font-thuluth text-gold-gradient text-4xl">أرابيسك</span>
          <span className="font-calligraphy text-gold-gradient text-2xl -mt-1">Arabesc</span>
          <span className="font-calligraphy text-teal-500 text-xs tracking-wider mt-0.5">
            Restaurant &amp; Cafe
          </span>
        </div>

        {/* أيقونات التواصل */}
        <div className="flex flex-col items-center">
          <h3 className="text-gold-gradient text-xl font-bold mb-5">
            {t("footer.contact")}
          </h3>
          <div className="flex items-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className={`${s.bg} w-8 h-8 rounded-md flex items-center justify-center text-white text-sm font-bold hover:scale-110 transition-transform`}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* العنوان */}
        <div className="text-xs sm:text-sm leading-7 text-gray-200 md:justify-self-end">
          <p>{t("footer.address1")}</p>
          <p>{t("footer.address2")}</p>
          <p className="mt-1" dir="ltr">Tel: 070-8531-8689</p>
          <p dir="ltr">Email: contact@arabesc.jp</p>
        </div>
      </div>

      {/* شريط الحقوق */}
      <div className="border-t border-[#C98F0F]/80 py-4 text-center text-[11px] text-gray-300 tracking-wide" dir="ltr">
        著作権 © 2027{" "}
        <span className="font-calligraphy text-gold-gradient text-xs">ARABESC</span> | 提供{" "}
        <span className="font-calligraphy text-rose-400 text-xs">SAWA GROUP</span>
      </div>
    </footer>
  );
}
