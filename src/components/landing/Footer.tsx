import { Zap } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function Footer() {
  const t = await getTranslations("Footer");
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-16 flex flex-col sm:flex-row items-center justify-between px-6 lg:px-20 text-slate-500">
      <div className="flex items-center gap-3 mb-6 sm:mb-0">
        <div className="bg-[#FFA32A]/20 p-2 rounded-xl">
          <Zap className="h-6 w-6 text-[#FFA32A]" />
        </div>
        <span className="font-extrabold text-2xl tracking-tighter text-white">AIFit<span className="text-[#FFA32A]">Tutor</span></span>
      </div>
      <p className="text-lg font-medium text-slate-500">{t("copyright")}</p>
    </footer>
  );
}
