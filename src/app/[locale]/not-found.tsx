import { Link } from "@/i18n/routing";
import { ArrowLeft, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";

export default async function NotFoundPage(
  props: { params: Promise<{ locale: string }> }
) {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "NotFound" });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#6D68F6]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#FFA32A]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-lg">
        <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center border-2 border-slate-700 mx-auto mb-8">
          <SearchX className="h-10 w-10 text-slate-400" />
        </div>

        <h1 className="text-8xl font-black text-white mb-4 tracking-tight">
          404
        </h1>
        <p className="text-xl text-slate-400 font-medium mb-2">
          {t("title")}
        </p>
        <p className="text-slate-500 mb-10">
          {t("description")}
        </p>

        <Link href="/">
          <Button className="bg-[#6D68F6] hover:bg-[#5B55E2] text-white font-bold h-14 px-8 rounded-xl">
            <ArrowLeft className="mr-2 h-5 w-5" /> {t("back_home")}
          </Button>
        </Link>
      </div>
    </div>
  );
}
