import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface HeroProps {
    logoSrc?: string;
    logoAlt?: string;
}

const NAV_ITEMS = [
    { key: "nav.home", to: "/", hash: "" },
    { key: "nav.about", to: "/", hash: "#about" },
    { key: "nav.menu", to: "/menu", hash: "" },
    { key: "nav.contact", to: "/", hash: "#contact" },
    { key: "nav.access", to: "/", hash: "#access" },
];

type LangCode = "ja" | "ar" | "en";

function CountryFlag({ code, className = "w-6 h-4" }: { code: LangCode; className?: string }) {
    if (code === "ja") {
        return (
            <svg
                viewBox="0 0 36 24"
                className={`${className} rounded-[2px] shadow-sm shrink-0`}
                aria-hidden="true"
            >
                <rect width="36" height="24" fill="#FFFFFF" />
                <circle cx="18" cy="12" r="6.2" fill="#BC002D" />
            </svg>
        );
    }
    if (code === "ar") {
        return (
            <svg
                viewBox="0 0 36 24"
                className={`${className} rounded-[2px] shadow-sm shrink-0`}
                aria-hidden="true"
            >
                <rect width="36" height="24" fill="#006C35" />
                <rect x="7" y="7.2" width="22" height="1.6" rx="0.8" fill="#FFFFFF" />
                <rect x="10" y="10.4" width="16" height="1.4" rx="0.7" fill="#FFFFFF" />
                <path d="M8.5 16.5L25.5 15.2L25.7 16.5L8.7 17.8Z" fill="#FFFFFF" />
                <path d="M25.2 14.6L28.5 15.6L25.6 17.2Z" fill="#FFFFFF" />
                <rect x="7.3" y="15.8" width="1.6" height="3.2" rx="0.5" fill="#FFFFFF" />
            </svg>
        );
    }

    return (
        <svg
            viewBox="0 0 36 24"
            className={`${className} rounded-[2px] shadow-sm shrink-0`}
            aria-hidden="true"
        >
            <rect width="36" height="24" fill="#FFFFFF" />
            <rect y="0" width="36" height="2.6" fill="#B22234" />
            <rect y="5.2" width="36" height="2.6" fill="#B22234" />
            <rect y="10.4" width="36" height="2.6" fill="#B22234" />
            <rect y="15.6" width="36" height="2.6" fill="#B22234" />
            <rect y="20.8" width="36" height="3.2" fill="#B22234" />
            <rect width="15.5" height="13" fill="#3C3B6E" />
            <circle cx="4" cy="3.5" r="0.9" fill="#FFFFFF" />
            <circle cx="8" cy="3.5" r="0.9" fill="#FFFFFF" />
            <circle cx="12" cy="3.5" r="0.9" fill="#FFFFFF" />
            <circle cx="6" cy="6.5" r="0.9" fill="#FFFFFF" />
            <circle cx="10" cy="6.5" r="0.9" fill="#FFFFFF" />
            <circle cx="4" cy="9.5" r="0.9" fill="#FFFFFF" />
            <circle cx="8" cy="9.5" r="0.9" fill="#FFFFFF" />
            <circle cx="12" cy="9.5" r="0.9" fill="#FFFFFF" />
        </svg>
    );
}

const LANGUAGES: { code: LangCode; label: string }[] = [
    { code: "ja", label: "日本語" },
    { code: "ar", label: "العربية" },
    { code: "en", label: "English" },
];

const ACTION_BUTTONS = [
    { key: "hero.dineIn", path: "/order/dine-in" },
    { key: "hero.delivery", path: "/order/delivery" },
    { key: "hero.takeout", path: "/order/takeout" },
    { key: "hero.reservation", path: "/reservation" },
];

export function Hero({
    logoSrc = "/imgs/logo.png",
    logoAlt = "Arabesc Restaurant & Cafe",
}: HeroProps) {
    const { t, i18n } = useTranslation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const [mobileLangOpen, setMobileLangOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const desktopLangRef = useRef<HTMLLIElement>(null);
    const location = useLocation();
    const navigate = useNavigate();

    const rawLang = (i18n.resolvedLanguage || i18n.language || "ja").split("-")[0];
    const currentLang: LangCode =
        rawLang === "ar" || rawLang === "en" ? rawLang : "ja";
    const isArabic = currentLang === "ar";
    const activeLanguage =
        LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                desktopLangRef.current &&
                !desktopLangRef.current.contains(e.target as Node)
            ) {
                setLangOpen(false);
            }
        }
        function handleEscape(e: KeyboardEvent) {
            if (e.key === "Escape") {
                setLangOpen(false);
                setMobileLangOpen(false);
                setMenuOpen(false);
            }
        }
        function handleScroll() {
            setScrolled(window.scrollY > 24);
        }

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleLanguageChange = (lng: LangCode) => {
        i18n.changeLanguage(lng);
        setLangOpen(false);
        setMobileLangOpen(false);
        setMenuOpen(false);
    };

    const handleNavClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        to: string,
        hash: string
    ) => {
        setMenuOpen(false);
        setMobileLangOpen(false);
        if (hash) {
            e.preventDefault();
            if (location.pathname !== to) {
                navigate(to);
                setTimeout(() => {
                    document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
                }, 80);
            } else {
                document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <section className="relative min-h-[460px] sm:min-h-[680px] flex flex-col justify-between bg-[#14110D] text-white overflow-x-clip">
            {/* طبقات الخلفية والـ Overlay بمقاس مطابق تماماً للـ section */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover opacity-35"
                    style={{
                        backgroundImage: "url('/imgs/main.jpg')",
                        backgroundPosition: "top center",
                        backgroundRepeat: "no-repeat",
                    }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,143,15,0.14)_0%,transparent_65%)]" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-[#14110D]" />
            </div>

            {/* شريط التنقل */}
            <nav
                dir="ltr"
                className={`sticky top-0 z-30 w-full transition-all duration-300 ${
                    scrolled
                        ? "bg-[#0D0B08]/88 backdrop-blur-md border-b border-[#C98F0F]/35 shadow-[0_10px_30px_rgba(0,0,0,0.55)]"
                        : "bg-transparent"
                }`}
            >
                <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-4">
                    <NavLink
                        to="/"
                        onClick={() => {
                            setMenuOpen(false);
                            setLangOpen(false);
                        }}
                        className="inline-flex items-center shrink-0 group"
                    >
                        <img
                            src={logoSrc}
                            alt={logoAlt}
                            className={`w-auto object-contain transition-all duration-300 drop-shadow-[0_0_16px_rgba(250,212,111,0.35)] group-hover:scale-[1.03] ${
                                scrolled ? "h-14 sm:h-16 md:h-20" : "h-20 sm:h-24 md:h-36"
                            }`}
                        />
                    </NavLink>

                    {/* روابط سطح المكتب */}
                    <ul
                        dir="ltr"
                        className="hidden lg:flex items-center gap-6 xl:gap-8 text-[22px] leading-none font-medium"
                    >
                        {NAV_ITEMS.map((item) => {
                            const target = item.hash ? `${item.to}${item.hash}` : item.to;
                            return (
                                <li key={item.key} className="shrink-0">
                                    <NavLink
                                        to={target}
                                        end={item.to === "/" && !item.hash}
                                        onClick={(e) => handleNavClick(e, item.to, item.hash)}
                                        className={({ isActive }) =>
                                            `relative whitespace-nowrap text-gold-gradient transition hover:opacity-90 after:content-[''] after:absolute after:left-0 after:-bottom-2.5 after:h-[1.5px] after:bg-gradient-to-r after:from-transparent after:via-[#FAD46F] after:to-transparent after:transition-all after:duration-300 ${
                                                isActive && !item.hash
                                                    ? "after:w-full"
                                                    : "after:w-0 hover:after:w-full"
                                            }`
                                        }
                                    >
                                        {t(item.key)}
                                    </NavLink>
                                </li>
                            );
                        })}

                        {/* قائمة اللغة للابتوب */}
                        <li ref={desktopLangRef} className="relative shrink-0" dir="ltr">
                            <button
                                type="button"
                                onClick={() => setLangOpen((prev) => !prev)}
                                aria-expanded={langOpen}
                                aria-label="Select Language"
                                className="flex items-center gap-2.5 bg-[#0D0B08]/90 hover:bg-[#18140E] border border-[#C98F0F]/75 text-[#FAD46F] text-sm font-sans px-3.5 py-2 rounded-lg shadow-[0_0_14px_rgba(201,143,15,0.22)] transition cursor-pointer"
                            >
                                <CountryFlag code={activeLanguage.code} className="w-5 h-3.5" />
                                <span className="tracking-wide whitespace-nowrap">
                                    {activeLanguage.label}
                                </span>
                                <svg
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    className={`w-4 h-4 text-[#FAD46F] transition-transform duration-200 ${
                                        langOpen ? "rotate-180" : ""
                                    }`}
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>

                            <div
                                className={`absolute right-0 mt-2 w-44 rounded-xl bg-[#0D0B08]/96 backdrop-blur-md border border-[#C98F0F]/75 shadow-[0_14px_34px_rgba(0,0,0,0.75)] overflow-hidden py-1 z-50 origin-top-right transition-all duration-200 ${
                                    langOpen
                                        ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                                        : "opacity-0 scale-95 -translate-y-1.5 pointer-events-none"
                                }`}
                            >
                                {LANGUAGES.map((lang) => {
                                    const selected = lang.code === currentLang;
                                    return (
                                        <button
                                            key={lang.code}
                                            type="button"
                                            onClick={() => handleLanguageChange(lang.code)}
                                            className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-sans transition cursor-pointer ${
                                                selected
                                                    ? "bg-[#C98F0F]/20 text-[#FAD46F] font-semibold"
                                                    : "text-gray-200 hover:bg-[#C98F0F]/10 hover:text-[#FAD46F]"
                                            }`}
                                        >
                                            <span className="flex items-center gap-2.5">
                                                <CountryFlag code={lang.code} className="w-5 h-3.5" />
                                                <span>{lang.label}</span>
                                            </span>
                                            {selected && <span className="text-[#FAD46F] text-xs">✓</span>}
                                        </button>
                                    );
                                })}
                            </div>
                        </li>
                    </ul>

                    {/* زر الهامبرغر للجوال */}
                    <button
                        type="button"
                        onClick={() => {
                            setMenuOpen((prev) => {
                                const next = !prev;
                                if (!next) setMobileLangOpen(false);
                                return next;
                            });
                        }}
                        aria-expanded={menuOpen}
                        aria-label="Toggle navigation menu"
                        className="lg:hidden bg-gold-gradient w-12 h-11 rounded-md flex flex-col items-center justify-center gap-1.5 shadow-[0_0_16px_rgba(201,143,15,0.45)] cursor-pointer shrink-0"
                    >
                        <span
                            className={`w-6 h-[2.5px] bg-white rounded-full transition-transform duration-200 ${
                                menuOpen ? "translate-y-[8px] rotate-45" : ""
                            }`}
                        />
                        <span
                            className={`w-6 h-[2.5px] bg-white rounded-full transition-opacity duration-200 ${
                                menuOpen ? "opacity-0" : ""
                            }`}
                        />
                        <span
                            className={`w-6 h-[2.5px] bg-white rounded-full transition-transform duration-200 ${
                                menuOpen ? "-translate-y-[8px] -rotate-45" : ""
                            }`}
                        />
                    </button>
                </div>

                {/* قائمة الجوال المنسدلة */}
                <div
                    dir={isArabic ? "rtl" : "ltr"}
                    className={`lg:hidden relative z-30 w-full grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        menuOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0 pointer-events-none"
                    }`}
                >
                    <div className="overflow-hidden bg-[#120F0B]/98 backdrop-blur-md text-[#FAD46F] border-t border-b border-[#C98F0F]/50 shadow-2xl">
                        <ul className="flex flex-col divide-y divide-[#C98F0F]/15 text-[22px] leading-snug">
                            {NAV_ITEMS.map((item, idx) => {
                                const target = item.hash ? `${item.to}${item.hash}` : item.to;
                                return (
                                    <li
                                        key={item.key}
                                        className={`transition-all duration-300 ${
                                            menuOpen
                                                ? "translate-y-0 opacity-100"
                                                : "-translate-y-2 opacity-0"
                                        }`}
                                        style={{ transitionDelay: menuOpen ? `${idx * 45}ms` : "0ms" }}
                                    >
                                        <NavLink
                                            to={target}
                                            end={item.to === "/" && !item.hash}
                                            onClick={(e) => handleNavClick(e, item.to, item.hash)}
                                            className="block py-3.5 px-6 text-center text-gold-gradient font-medium hover:bg-[#C98F0F]/10 transition"
                                        >
                                            {t(item.key)}
                                        </NavLink>
                                    </li>
                                );
                            })}
                        </ul>

                        {/* قائمة اللغة للجوال */}
                        <div className="border-t border-[#C98F0F]/25 bg-black/35">
                            <button
                                type="button"
                                onClick={() => setMobileLangOpen((prev) => !prev)}
                                aria-expanded={mobileLangOpen}
                                className="w-full py-3.5 px-6 flex items-center justify-center gap-3 text-lg font-medium cursor-pointer"
                            >
                                <CountryFlag code={activeLanguage.code} className="w-7 h-5" />
                                <span className="text-gold-gradient">{activeLanguage.label}</span>
                                <svg
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    className={`w-5 h-5 text-[#C98F0F] transition-transform duration-200 ${
                                        mobileLangOpen ? "rotate-180" : ""
                                    }`}
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>

                            <div
                                className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                                    mobileLangOpen
                                        ? "grid-rows-[1fr] opacity-100"
                                        : "grid-rows-[0fr] opacity-0 pointer-events-none"
                                }`}
                            >
                                <div className="overflow-hidden px-6 pb-4 flex flex-col gap-2">
                                    {LANGUAGES.map((lang) => {
                                        const selected = lang.code === currentLang;
                                        return (
                                            <button
                                                key={lang.code}
                                                type="button"
                                                onClick={() => handleLanguageChange(lang.code)}
                                                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg border text-base transition cursor-pointer ${
                                                    selected
                                                        ? "border-[#FAD46F] bg-[#C98F0F]/20 text-[#FAD46F] font-semibold"
                                                        : "border-[#C98F0F]/25 bg-[#0D0B08]/70 text-gray-200 hover:border-[#C98F0F]/60"
                                                }`}
                                            >
                                                <span className="flex items-center gap-3">
                                                    <CountryFlag code={lang.code} className="w-6 h-4" />
                                                    <span>{lang.label}</span>
                                                </span>
                                                {selected && <span className="text-[#FAD46F]">✓</span>}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* العنوان والأزرار */}
            <div className="relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-16 text-center">
                <div className="flex items-center justify-center gap-3 mb-4 opacity-85" aria-hidden="true">
                    <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C98F0F]" />
                    <span className="w-2 h-2 rotate-45 border border-[#FAD46F]" />
                    <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C98F0F]" />
                </div>

                <h2
                    className={`text-gold-gradient text-3xl sm:text-5xl md:text-6xl font-bold leading-[1.4] py-1.5 overflow-visible drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)] ${
                        isArabic ? "tracking-normal" : "tracking-wider"
                    }`}
                >
                    {t("hero.welcome")}
                </h2>
                <p
                    className={`text-gold-gradient text-base sm:text-xl md:text-2xl mt-2.5 sm:mt-4 leading-[1.55] opacity-95 max-w-2xl mx-auto ${
                        isArabic ? "tracking-normal" : "tracking-widest"
                    }`}
                >
                    {t("hero.subtitle")}
                </p>

                <div className="grid grid-cols-2 gap-3.5 sm:gap-5 max-w-xl mx-auto mt-8 sm:mt-11">
                    {ACTION_BUTTONS.map((btn) => (
                        <button
                            key={btn.key}
                            type="button"
                            onClick={() => navigate(btn.path)}
                            className="hero-btn-frame cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                        >
                            <span className="hero-btn-inner py-3.5 sm:py-4 px-3 sm:px-6 text-base sm:text-2xl font-medium text-[#FAD46F] leading-snug flex items-center justify-center">
                                {t(btn.key)}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* خط سفلي ذهبي خفيف */}
            <div
                aria-hidden="true"
                className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C98F0F]/45 to-transparent"
            />
        </section>
    );
}