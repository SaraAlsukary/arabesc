import { useEffect, useRef, useState } from "react";

interface ChatButtonProps {
  email?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  phone?: string;
  lineUrl?: string;
  whatsappUrl?: string;
}

export function ChatButton({
  email = "contact@arabesc.jp",
  facebookUrl = "https://www.facebook.com/share/1DqdqLroFW/?mibextid=wwXIfr",
  instagramUrl = "https://www.instagram.com/arabesc_restaurant_cafe?igsh=dXowNXhqb3Vwc2N2&utm_source=qr",
  phone = "070-8531",
  lineUrl = "https://line.me/ti/p/KjvSZgHUmW",
  whatsappUrl = "https://api.whatsapp.com/send/?phone=817085318689&text&type=phone_number&app_absent=0",
}: ChatButtonProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent | TouchEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, { passive: true });
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const items = [
    {
      label: "Email",
      href: `mailto:${email}`,
      external: false,
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm8 5.5L4.5 7.5v1.8L12 13l7.5-3.7V7.5L12 11.5z" />
        </svg>
      ),
    },
    {
      label: "Facebook",
      href: facebookUrl,
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.2h2.8V21h3.2z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: instagramUrl,
      external: true,
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 stroke-current fill-none"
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
      href: `tel:${phone}`,
      external: false,
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.8 21 3 13.2 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1L6.6 10.8z" />
        </svg>
      ),
    },
    {
      label: "LINE",
      href: lineUrl,
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <path
            d="M12 3.5c-5.25 0-9.5 3.43-9.5 7.66 0 3.79 3.38 6.97 7.95 7.56.31.07.73.2.84.47.1.24.06.62.03.87l-.14.82c-.04.24-.19.95.83.52s5.53-3.26 7.55-5.58c1.4-1.53 1.94-3.1 1.94-4.6 0-4.23-4.25-7.66-9.5-7.66z"
            fill="currentColor"
          />
          <text
            x="12"
            y="13.5"
            textAnchor="middle"
            fontSize="6.4"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            className="fill-[#0D0B08] group-hover:fill-[#FAD46F] transition-colors"
          >
            LINE
          </text>
        </svg>
      ),
    },
    {
      label: "WhatsApp",
      href: whatsappUrl,
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M12 2.5A9.5 9.5 0 0 0 3.7 16.8L2.5 21.5l4.8-1.2A9.5 9.5 0 1 0 12 2.5zm4.9 13.4c-.2.6-1.2 1.1-1.7 1.2-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-5-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3 0-1.4.7-2.1 1-2.4.3-.3.6-.4.8-.4h.6c.2 0 .5 0 .7.5.3.6.9 2.2 1 2.3.1.2.1.4 0 .6-.1.2-.2.4-.4.6l-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.8.8 2.1 1 .3.1.5.2.6.4.1.2.1.9-.1 1.5z" />
          <path d="M18.5 4.5v2h2v1.6h-2v2h-1.6v-2h-2V6.5h2v-2h1.6z" />
        </svg>
      ),
    },
  ];

  return (
    <div
      ref={containerRef}
      className="fixed bottom-26 right-5 md:bottom-8 md:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none"
    >
      {/* قائمة أيقونات السوشال ميديا */}
      <div
        className={`flex flex-col items-end gap-2.5 transition-[opacity,transform] duration-200 origin-bottom ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        {items.map((item, idx) => (
          <div key={item.label} className="relative flex items-center group">
            <span className="pointer-events-none mr-2.5 px-2.5 py-1 rounded-md bg-[#0D0B08]/95 border border-[#C98F0F]/60 text-[#FAD46F] text-xs font-medium tracking-wide whitespace-nowrap shadow-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-[opacity,transform] duration-150">
              {item.label}
            </span>

            <a
              href={item.href}
              aria-label={item.label}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${(items.length - idx) * 25}ms` : "0ms" }}
              className="w-[52px] h-[52px] rounded-2xl bg-gradient-to-b from-[#1A1611] to-[#0B0907] border border-[#C98F0F]/75 text-[#FAD46F] shadow-[0_8px_22px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(250,212,111,0.18)] flex items-center justify-center hover:border-[#FAD46F] hover:text-white hover:shadow-[0_0_18px_rgba(201,143,15,0.45)] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAD46F] transition-[transform,color,border-color,box-shadow]"
            >
              {item.icon}
            </a>
          </div>
        ))}
      </div>

      {/* الزر الرئيسي الاحترافي */}
      <button
        type="button"
        aria-label={open ? "Close chat menu" : "Open chat menu"}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`pointer-events-auto group relative w-[58px] h-[58px] rounded-full bg-gradient-to-br from-[#F3C85B] via-[#C98F0F] to-[#7A5305] p-[1.5px] shadow-[0_10px_28px_rgba(0,0,0,0.7),0_0_22px_rgba(201,143,15,0.45)] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAD46F] transition-[transform,box-shadow] cursor-pointer ${
          open ? "ring-2 ring-[#FAD46F]/60 shadow-[0_0_28px_rgba(250,212,111,0.55)]" : ""
        }`}
      >
        <span className="w-full h-full rounded-full bg-[#120F0B]/90 backdrop-blur-md flex items-center justify-center text-[#FAD46F] group-hover:bg-[#1B1610]/90 transition-colors">
          <svg
            viewBox="0 0 24 24"
            className={`w-6 h-6 fill-current transition-[opacity,transform] duration-200 ${
              open ? "opacity-0 scale-50 -rotate-90 absolute" : "opacity-100 scale-100 rotate-0"
            }`}
            aria-hidden="true"
          >
            <path d="M12 3C6.477 3 2 6.805 2 11.5c0 2.043.86 3.916 2.29 5.382L3 21l4.65-1.55C9.005 19.805 10.47 20 12 20c5.523 0 10-3.805 10-8.5S17.523 3 12 3zm-4 9.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm4 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm4 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z" />
          </svg>

          <svg
            viewBox="0 0 24 24"
            className={`w-6 h-6 stroke-current fill-none transition-[opacity,transform] duration-200 ${
              open ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 rotate-90 absolute"
            }`}
            strokeWidth="2.4"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </span>
      </button>
    </div>
  );
}
