
"use client";
// NOTE  MC8yOmFIVnBZMlhsa0pIbm80bzZTVm81Y1E9PTo1NGEyNzI3OA==

import { MainLayout } from "@/components/layout/main-layout";
import { useLanguage } from "@/providers/LanguageProvider";
// NOTE  MS8yOmFIVnBZMlhsa0pIbm80bzZTVm81Y1E9PTo1NGEyNzI3OA==

export default function FullstackAnalysisPage() {
  const { t } = useLanguage();

  return (
    <MainLayout title={t("nav.fullstackAnalysis")}>
      <div className="-m-6 h-full">
        <iframe
          src="/gitnexus-web/index.html"
          className="h-full w-full border-0"
          title={t("nav.fullstackAnalysis")}
          allow="fullscreen"
        />
      </div>
    </MainLayout>
  );
}
