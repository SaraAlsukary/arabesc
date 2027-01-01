import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function NotFoundPage() {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || "ja";

  const content = {
    ar: {
      title: "الصفحة غير موجودة",
      desc: "يبدو أنك وصلت إلى رابط غير صحيح أو تم نقل الصفحة.",
      btn: "العودة إلى الرئيسية",
    },
    en: {
      title: "Page Not Found",
      desc: "The page you are looking for might have been moved or doesn't exist.",
      btn: "Back to Home",
    },
    ja: {
      title: "ページが見つかりません",
      desc: "お探しのページは削除されたか、URLが変更された可能性があります。",
      btn: "ホームに戻る",
    },
  }[lang === "ar" || lang === "en" ? lang : "ja"];

  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-20 text-center bg-cream">
      <div className="border-gold-gradient rounded-2xl p-8 sm:p-12 max-w-md w-full bg-white shadow-sm">
        <p className="font-calligraphy text-gold-gradient text-6xl font-bold mb-2">404</p>
        <h1 className="text-gold-gradient text-2xl font-bold mb-3">{content.title}</h1>
        <p className="text-sm text-[#5A5448] leading-7 mb-7">{content.desc}</p>
        <Link
          to="/"
          className="inline-block btn-gold-dark rounded-md px-7 py-2.5 text-sm text-[#FAD46F]"
        >
          {content.btn}
        </Link>
      </div>
    </section>
  );
}
