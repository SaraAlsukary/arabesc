export function LoadingPage() {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* هالة ذهبية خفيفة في الخلفية */}
      <div
        aria-hidden="true"
        className="w-64 h-64 rounded-full bg-gold-gradient opacity-15 blur-3xl animate-pulse absolute"
      />

      {/* حلقة دوران ذهبية حول الشعار */}
      <div className="relative flex items-center justify-center w-48 h-48">
        <div className="absolute inset-0 rounded-full border-2 border-[#C98F0F]/20" />
        <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[#FAD46F] animate-spin" />
        <div
          className="absolute inset-3 rounded-full border-b-2 border-[#C98F0F]/70 animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "2.2s" }}
        />

        {/* شعار المطعم */}
        <div className="flex flex-col items-center justify-center text-center animate-pulse">
          <span className="font-thuluth text-gold-gradient text-4xl leading-none">
            أرابيسك
          </span>
          <span className="font-calligraphy text-gold-gradient text-lg mt-1">
            Arabesc
          </span>
          <span className="font-calligraphy text-teal-500 text-[10px] tracking-widest mt-0.5">
            Restaurant &amp; Cafe
          </span>
        </div>
      </div>

      {/* شريط تحميل متدرج */}
      <div className="w-40 h-[2px] bg-[#C98F0F]/20 rounded-full overflow-hidden mt-8">
        <div className="h-full w-1/2 bg-gold-gradient rounded-full animate-loading-bar" />
      </div>
    </div>
  );
}
