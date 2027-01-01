import { useRouteError, isRouteErrorResponse, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function ErrorPage() {
  const error = useRouteError();
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || "ja";

  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  const content = {
    ar: {
      title: isNotFound ? "الصفحة غير موجودة" : "حدث خطأ غير متوقع",
      desc: isNotFound
        ? "عذراً، الصفحة التي تبحث عنها غير متوفرة."
        : "نعتذر عن هذا الخلل، يرجى المحاولة مرة أخرى لاحقاً.",
      btn: "العودة إلى الرئيسية",
    },
    en: {
      title: isNotFound ? "Page Not Found" : "Something went wrong",
      desc: isNotFound
        ? "Sorry, the page you are looking for does not exist."
        : "We apologize for the inconvenience. Please try again later.",
      btn: "Back to Home",
    },
    ja: {
      title: isNotFound ? "ページが見つかりません" : "エラーが発生しました",
      desc: isNotFound
        ? "お探しのページは存在しないか、移動した可能性があります。"
        : "ご不便をおかけして申し訳ございません。しばらくしてからもう一度お試しください。",
      btn: "ホームに戻る",
    },
  }[lang === "ar" || lang === "en" ? lang : "ja"];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 text-center">
      <div className="border-gold-gradient rounded-2xl p-8 sm:p-12 max-w-lg w-full bg-[#0E0C08]">
        <p className="font-calligraphy text-gold-gradient text-6xl sm:text-7xl mb-4">
          {isNotFound ? "404" : "Error"}
        </p>
        <h1 className="text-gold-gradient text-2xl sm:text-3xl font-bold mb-3">
          {content.title}
        </h1>
        <p className="text-gray-300 text-sm sm:text-base leading-7 mb-8">
          {content.desc}
        </p>
        <Link
          to="/"
          className="inline-block btn-gold-dark rounded-md px-8 py-3 text-sm text-[#FAD46F] tracking-wider"
        >
          {content.btn}
        </Link>
      </div>
    </div>
  );
}
