function Lantern({ className = "", height = "h-36" }: { className?: string; height?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="w-[2px] h-12 bg-gold-gradient opacity-80" />
      <svg
        viewBox="0 0 64 110"
        className={`${height} w-auto drop-shadow-[0_0_14px_rgba(250,212,111,0.75)]`}
        fill="none"
      >
        <circle cx="32" cy="8" r="4" stroke="#FAD46F" strokeWidth="2.5" />
        <path d="M22 22 L32 12 L42 22 Z" fill="#C98F0F" stroke="#FAD46F" strokeWidth="1.5" />
        <rect x="18" y="22" width="28" height="6" rx="2" fill="#FAD46F" />
        <path
          d="M16 28 L48 28 L44 74 L20 74 Z"
          fill="url(#lanternGlow)"
          stroke="#C98F0F"
          strokeWidth="2.5"
        />
        <line x1="27" y1="28" x2="29" y2="74" stroke="#C98F0F" strokeWidth="1.5" />
        <line x1="37" y1="28" x2="35" y2="74" stroke="#C98F0F" strokeWidth="1.5" />
        <rect x="18" y="74" width="28" height="6" rx="2" fill="#FAD46F" />
        <path d="M22 80 L42 80 L32 94 Z" fill="#C98F0F" />
        <defs>
          <radialGradient id="lanternGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFFDE0" />
            <stop offset="50%" stopColor="#FAD46F" />
            <stop offset="100%" stopColor="#C98F0F" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

export function Banner() {
  return (
    <header className="relative bg-black overflow-hidden border-b border-[#C98F0F]/40" dir="ltr">
      {/* زخارف جانبية */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-0 top-0 bottom-0 w-24 opacity-35 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#FAD46F 1px, transparent 1px), radial-gradient(#C98F0F 1px, transparent 1px)",
          backgroundSize: "16px 16px",
          backgroundPosition: "0 0, 8px 8px",
          borderRight: "2px solid #C98F0F",
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute right-0 top-0 bottom-0 w-24 opacity-35 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#FAD46F 1px, transparent 1px), radial-gradient(#C98F0F 1px, transparent 1px)",
          backgroundSize: "16px 16px",
          backgroundPosition: "0 0, 8px 8px",
          borderLeft: "2px solid #C98F0F",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 pt-2 pb-10 flex items-center justify-center">
        <div className="hidden sm:flex items-start gap-2 md:gap-4 mr-4 md:mr-10 -mt-2">
          <Lantern height="h-28 md:h-36" />
          <Lantern height="h-20 md:h-28" className="mt-4" />
        </div>

        {/* الهوية البصرية ثابتة بخطوطها الأصلية */}
        <div className="text-center z-10 py-6">
          <h1 className="font-thuluth text-gold-gradient text-4xl sm:text-5xl md:text-6xl leading-relaxed tracking-wide">
            مطعم ومقهى أرابيسك
          </h1>
          <p className="font-calligraphy text-gold-gradient text-2xl sm:text-3xl md:text-4xl mt-1">
            Arabesc Restaurant &amp; Cafe
          </p>
          <p className="font-mincho text-gold-gradient text-lg sm:text-xl md:text-2xl mt-2 tracking-widest">
            アラベスク・レストラン＆カフェ
          </p>
        </div>

        <div className="hidden sm:flex items-start gap-2 md:gap-4 ml-4 md:ml-10 -mt-2">
          <Lantern height="h-20 md:h-28" className="mt-4" />
          <Lantern height="h-28 md:h-36" />
        </div>
      </div>
    </header>
  );
}
