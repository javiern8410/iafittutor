"use client";

import { useEffect } from "react";
import { Link } from "@/i18n/routing";
import { ArrowLeft, RefreshCw, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import * as Sentry from "@sentry/nextjs";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("ErrorPage");

  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#FF6B6B]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#6D68F6]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-lg">
        <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center border-2 border-red-900/50 mx-auto mb-8">
          <AlertTriangle className="h-10 w-10 text-red-400" />
        </div>

        <h1 className="text-4xl font-black text-white mb-4 tracking-tight">
          {t("title")}
        </h1>
        <p className="text-slate-400 mb-10">
          {t("description")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={reset}
            className="bg-[#6D68F6] hover:bg-[#5B55E2] text-white font-bold h-14 px-8 rounded-xl"
          >
            <RefreshCw className="mr-2 h-5 w-5" /> {t("reset")}
          </Button>

          <Link href="/">
            <Button
              variant="outline"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 font-bold h-14 px-8 rounded-xl"
            >
              <ArrowLeft className="mr-2 h-5 w-5" /> {t("back_home")}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
