import { CheckCircle2, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrackedWizardLink } from "@/components/common/TrackedWizardLink";
import { getTranslations } from "next-intl/server";

export async function PricingSection() {
  const t = await getTranslations("PricingSection");
  return (
    <section id="pricing" className="w-full py-20 lg:py-48 bg-white relative overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl relative z-10">
        <div className="bg-[#0A0A0A] rounded-[2.5rem] lg:rounded-[3.5rem] p-6 sm:p-10 lg:p-20 relative overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.3)] flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 border border-white/10">

          <div className="absolute top-0 right-0 p-8 z-30 hidden md:block">
            <div className="bg-gradient-to-r from-red-500 to-rose-400 text-white text-sm font-black px-8 py-3 rounded-full shadow-[0_10px_30px_rgba(239,68,68,0.5)] animate-bounce tracking-widest border border-white/20">
              {t("badge")}
            </div>
          </div>

          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#6D68F6]/40 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-[#FFA32A]/20 rounded-full blur-[120px] pointer-events-none" />

          <div className="flex-1 space-y-6 lg:space-y-8 relative z-20 w-full">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] drop-shadow-2xl text-center lg:text-left">
              {t("title_part1")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D68F6] to-indigo-300">{t("title_highlight")}</span>
            </h2>
            <ul className="space-y-4 lg:space-y-6 pt-4 lg:pt-6">
              <li className="flex items-start lg:items-center text-slate-300 text-base sm:text-lg md:text-2xl font-semibold hover:text-white transition-colors duration-300">
                <CheckCircle2 className="h-6 w-6 lg:h-8 lg:w-8 text-[#FFA32A] mr-3 lg:mr-5 shrink-0 drop-shadow-[0_0_10px_rgba(255,163,42,0.8)] mt-0.5 lg:mt-0" />
                {t("feature1")}
              </li>
              <li className="flex items-start lg:items-center text-slate-300 text-base sm:text-lg md:text-2xl font-semibold hover:text-white transition-colors duration-300">
                <CheckCircle2 className="h-6 w-6 lg:h-8 lg:w-8 text-[#FFA32A] mr-3 lg:mr-5 shrink-0 drop-shadow-[0_0_10px_rgba(255,163,42,0.8)] mt-0.5 lg:mt-0" />
                {t("feature2")}
              </li>
              <li className="flex items-start lg:items-center text-slate-300 text-base sm:text-lg md:text-2xl font-semibold hover:text-white transition-colors duration-300">
                <CheckCircle2 className="h-6 w-6 lg:h-8 lg:w-8 text-[#FFA32A] mr-3 lg:mr-5 shrink-0 drop-shadow-[0_0_10px_rgba(255,163,42,0.8)] mt-0.5 lg:mt-0" />
                {t("feature3")}
              </li>
            </ul>
          </div>

          <div className="bg-white/10 backdrop-blur-2xl rounded-[2rem] lg:rounded-[3rem] p-6 sm:p-10 md:p-12 text-center w-full lg:max-w-[480px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20 relative z-20 transform lg:hover:scale-105 transition-transform duration-500">
            <div className="inline-block bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-slate-300 font-bold mb-4 sm:mb-6 text-xs sm:text-sm tracking-widest uppercase">{t("real_value")} <span className="line-through decoration-red-500 decoration-[2px] sm:decoration-[3px] ml-1 sm:ml-2 text-white">{t("price_strike")}</span></div>
            <div className="text-6xl sm:text-[5rem] lg:text-[5.5rem] font-black text-white mb-2 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] leading-none">
              {t("price_actual")}
            </div>
            <p className="text-lg sm:text-xl text-slate-300 mb-6 lg:mb-10 font-bold block">{t("price_subtitle")}</p>
            <TrackedWizardLink location="pricing" className="block w-full">
              <Button className="w-full bg-[#FFA32A] hover:bg-amber-400 text-slate-900 font-black h-16 sm:h-20 lg:h-24 rounded-2xl lg:rounded-[2rem] text-xl sm:text-2xl lg:text-3xl transition-all shadow-[0_0_30px_rgba(255,163,42,0.5)] lg:hover:shadow-[0_0_50px_rgba(255,163,42,0.8)] transform lg:hover:-translate-y-1">
                {t("cta")}
              </Button>
            </TrackedWizardLink>
            <div className="flex flex-col items-center justify-center gap-2 lg:gap-3 mt-6 lg:mt-8">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 lg:w-6 lg:h-6 text-emerald-400 shrink-0" />
                <p className="text-xs sm:text-sm text-slate-400 font-bold">{t("secure")}</p>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium max-w-[280px] leading-tight">
                {t("privacy")}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
