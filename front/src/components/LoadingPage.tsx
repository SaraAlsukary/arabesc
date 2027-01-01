interface LoadingPageProps {
  logoSrc?: string;
  logoAlt?: string;
}

function Lantern({
  className = "",
  height = "h-32 md:h-40",
  swingDelay = "0s",
}: {
  className?: string;
  height?: string;
  swingDelay?: string;
}) {
  return (
    <div
      className={`flex flex-col items-center origin-top animate-lantern-swing ${className}`}
      style={{ animationDelay: swingDelay }}
    >
      {/* خيط التعليق */}
      <div className="w-[2px] h-14 md:h-20 bg-gradient-to-b from-[#C98F0F]/30 via-[#FAD46F] to-[#C98F0F]" />

      {/* الفانوس الذهبي */}
      <svg
        viewBox="0 0 64 114"
        className={`${height} w-auto drop-shadow-[0_0_16px_rgba(250,212,111,0.75)]`}
        fill="none"
        aria-hidden="true"
      >
        <circle cx="32" cy="8" r="4" stroke="#FAD46F" strokeWidth="2.5" />
        <path d="M22 22 L32 12 L42 22 Z" fill="#C98F0F" stroke="#FAD46F" strokeWidth="1.5" />
        <rect x="18" y="22" width="28" height="6" rx="2" fill="#FAD46F" />

        <path
          d="M16 28 L48 28 L44 76 L20 76 Z"
          fill="url(#loadingLanternGlow)"
          stroke="#C98F0F"
          strokeWidth="2.5"
        />
        <line x1="27" y1="28" x2="29" y2="76" stroke="#C98F0F" strokeWidth="1.5" />
        <line x1="37" y1="28" x2="35" y2="76" stroke="#C98F0F" strokeWidth="1.5" />
        <path d="M18 52 H46" stroke="#C98F0F" strokeWidth="1.2" opacity="0.65" />

        <rect x="18" y="76" width="28" height="6" rx="2" fill="#FAD46F" />
        <path d="M22 82 L42 82 L32 98 Z" fill="#C98F0F" />
        <circle cx="32" cy="103" r="3" fill="#FAD46F" />

        <defs>
          <radialGradient id="loadingLanternGlow" cx="50%" cy="50%" r="58%">
            <stop offset="0%" stopColor="#FFFDE0" />
            <stop offset="55%" stopColor="#FAD46F" />
            <stop offset="100%" stopColor="#C98F0F" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

export function LoadingPage({
  logoSrc = "/imgs/logo.png",
  logoAlt = "Arabesc Restaurant & Cafe Logo",
}: LoadingPageProps) {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-between overflow-hidden px-4 py-6">
      {/* هالة ذهبية خلفية */}
      <div
        aria-hidden="true"
        className="w-80 h-80 rounded-full bg-gold-gradient opacity-15 blur-3xl animate-pulse absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />

      {/* الصف العلوي: الفوانيس المعلّقة */}
      <div className="relative z-10 w-full max-w-5xl flex items-start justify-between px-2 sm:px-8 -mt-6">
        <div className="flex items-start gap-2 sm:gap-5">
          <Lantern height="h-28 sm:h-36 md:h-44" swingDelay="0s" />
          <Lantern height="h-20 sm:h-28 md:h-32" className="mt-4" swingDelay="-1.2s" />
        </div>

        <div className="flex items-start gap-2 sm:gap-5">
          <Lantern height="h-20 sm:h-28 md:h-32" className="mt-4" swingDelay="-0.6s" />
          <Lantern height="h-28 sm:h-36 md:h-44" swingDelay="-1.8s" />
        </div>
      </div>

      {/* المنتصف: مكان اللوغو */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto">
        <div className="relative flex items-center justify-center w-44 h-44 sm:w-52 sm:h-52">
          {/* حلقات ذهبية دوارة حول اللوغو */}
          <div className="absolute inset-0 rounded-full border border-[#C98F0F]/25" />
          <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[#FAD46F] animate-spin" />
          <div
            className="absolute inset-3 rounded-full border-b-2 border-[#C98F0F]/75 animate-spin"
            style={{ animationDirection: "reverse", animationDuration: "2.4s" }}
          />

          {/* حاوية اللوغو */}
          <div className="w-22 h-22 sm:w-36 sm:h-36 rounded-full bg-black/80 border border-[#C98F0F]/40 flex items-center justify-center p-3 shadow-[0_0_25px_rgba(201,143,15,0.25)]">
            <img
              src={logoSrc}
              alt={logoAlt}
              className="w-full h-full object-contain animate-pulse"
            />
          </div>
        </div>
      </div>

      {/* الأسفل: شريط التحميل المتدرج */}
      <div className="relative z-10 flex flex-col items-center gap-3 pb-6">
        <div className="w-44 sm:w-52 h-[2px] bg-[#C98F0F]/20 rounded-full overflow-hidden">
          <div className="h-full w-1/2 bg-gold-gradient rounded-full animate-loading-bar" />
        </div>
      </div>
    </div>
  );
}
