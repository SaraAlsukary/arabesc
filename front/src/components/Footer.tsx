import { useTranslation } from "react-i18next";

interface FooterProps {
  logoSrc?: string;
  logoAlt?: string;
}

interface SocialItem {
  label: string;
  href: string;
  external: boolean;
  icon: React.ReactNode;
}

const SOCIALS: SocialItem[] = [
  {
    label: "Email",
    href: "mailto:contact@arabesc.jp",
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm8 5.5L4.5 7.5v1.8L12 13l7.5-3.7V7.5L12 11.5z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1DqdqLroFW/?mibextid=wwXIfr",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.2h2.8V21h3.2z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/arabesc_restaurant_cafe?igsh=dXowNXhqb3Vwc2N2&utm_source=qr",
    external: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 stroke-current fill-none"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    label: "Phone",
    href: "tel:07085318689",
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.8 21 3 13.2 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1L6.6 10.8z" />
      </svg>
    ),
  },
  {
    label: "LINE",
    href: "https://line.me/ti/p/KjvSZgHUmW",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <path
          d="M12 3.5c-5.25 0-9.5 3.43-9.5 7.66 0 3.79 3.38 6.97 7.95 7.56.31.07.73.2.84.47.1.24.06.62.03.87l-.14.82c-.04.24-.19.95.83.52s5.53-3.26 7.55-5.58c1.4-1.53 1.94-3.1 1.94-4.6 0-4.23-4.25-7.66-9.5-7.66z"
          fill="currentColor"
        />
        <text
          x="12"
          y="13.5"
          textAnchor="middle"
          fontSize="6.2"
          fontWeight="800"
          fontFamily="system-ui, -apple-system, sans-serif"
          className="fill-[#16120D] group-hover:fill-[#FAD46F] transition-colors"
        >
          LINE
        </text>
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send/?phone=817085318689&text&type=phone_number&app_absent=0",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M12 2.5A9.5 9.5 0 0 0 3.7 16.8L2.5 21.5l4.8-1.2A9.5 9.5 0 1 0 12 2.5zm4.9 13.4c-.2.6-1.2 1.1-1.7 1.2-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-5-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3 0-1.4.7-2.1 1-2.4.3-.3.6-.4.8-.4h.6c.2 0 .5 0 .7.5.3.6.9 2.2 1 2.3.1.2.1.4 0 .6-.1.2-.2.4-.4.6l-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.8.8 2.1 1 .3.1.5.2.6.4.1.2.1.9-.1 1.5z" />
      </svg>
    ),
  },
];

export function Footer({
  logoSrc = "/imgs/logo.png",
  logoAlt = "Arabesc Restaurant & Cafe",
}: FooterProps) {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative bg-gradient-to-b from-[#120F0B] via-[#0B0907] to-black text-white border-t border-[#C98F0F]/70 overflow-hidden"
    >
      {/* توهج ذهبي علوي خفيف */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_at_top,rgba(201,143,15,0.16)_0%,transparent_70%)]"
      />

      <div className="relative max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10 items-center text-center md:text-start">
        {/* لوغو المطعم والعبارة */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <img
            src={logoSrc}
            alt={logoAlt}
            className="h-30 sm:h-60 w-auto object-contain drop-shadow-[0_0_14px_rgba(250,212,111,0.3)]"
          />
        </div>

        {/* أيقونات التواصل */}
        <div className="flex flex-col items-center">
          <h3 className="text-gold-gradient text-xl font-bold tracking-wide">
            {t("footer.contact")}
          </h3>
          <div className="flex items-center justify-center gap-2.5 my-4" aria-hidden="true">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#C98F0F]/80" />
            <span className="w-1.5 h-1.5 rotate-45 border border-[#FAD46F]" />
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#C98F0F]/80" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                title={s.label}
                target={s.external ? "_blank" : undefined}
                rel={s.external ? "noopener noreferrer" : undefined}
                className="group w-10 h-10 rounded-xl bg-[#16120D] border border-[#C98F0F]/65 text-[#FAD46F] shadow-[0_6px_18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(250,212,111,0.14)] flex items-center justify-center hover:bg-[#241D13] hover:text-white hover:border-[#FAD46F] hover:shadow-[0_0_16px_rgba(250,212,111,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-[background-color,color,border-color,box-shadow,transform]"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* العنوان ومعلومات الاتصال */}
        <div className="rounded-2xl bg-[#120F0B]/85 border border-[#C98F0F]/30 px-6 py-5 text-sm sm:text-base leading-8 text-gray-200 md:justify-self-end md:text-start shadow-[inset_0_1px_0_rgba(250,212,111,0.08)]">
          <p className="text-[#FAD46F]/95 font-medium">{t("footer.address1")}</p>
          <p className="text-gray-300">{t("footer.address2")}</p>
          <div className="mt-3 pt-3 border-t border-[#C98F0F]/20 flex flex-col gap-1" dir="ltr">
            <a href="tel:07085318689" className="hover:text-[#FAD46F] transition-colors">
              Tel: 070-8531-8689
            </a>
            <a href="mailto:contact@arabesc.jp" className="hover:text-[#FAD46F] transition-colors">
              Email: contact@arabesc.jp
            </a>
          </div>
        </div>
      </div>

      {/* شريط الحقوق */}
      <div
        className="border-t border-[#C98F0F]/45 bg-black/70 py-4 px-2 text-center text-[10px] sm:text-xs text-gray-300 tracking-tight sm:tracking-wide whitespace-nowrap overflow-hidden"
        dir="ltr"
      >
        著作権 © {currentYear}{" "}
        <span className="font-calligraphy text-gold-gradient text-xs sm:text-sm mx-0.5">
          ARABESC
        </span>{" "}
        <span className="text-[#C98F0F]/60 mx-1 sm:mx-1.5">|</span> 提供{" "}
        <span className="font-calligraphy text-[#FAD46F] text-xs sm:text-sm mx-0.5">
          SAWA GROUP
        </span>
      </div>
    </footer>
  );
}