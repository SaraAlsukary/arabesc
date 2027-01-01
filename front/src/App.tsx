import { Suspense, useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { router } from "./router";
import { LoadingPage } from "./components/LoadingPage";

export function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const currentLang = i18n.resolvedLanguage || "ja";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  }, [i18n.resolvedLanguage]);

  return (
    <Suspense fallback={<LoadingPage />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;
