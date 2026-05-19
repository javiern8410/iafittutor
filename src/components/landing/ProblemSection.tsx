import { Zap, Activity, Target } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function ProblemSection() {
  const t = await getTranslations("ProblemSection");
  return (
    <section id="problem" className="w-full py-24 md:py-32 bg-white relative">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.1] mb-6">
            {t("title_part1")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">{t("title_highlight")}</span>
          </h2>
          <p className="text-slate-500 text-xl md:text-2xl leading-relaxed font-medium">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="group flex flex-col items-start gap-4 p-8 rounded-[2.5rem] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 hover:shadow-[0_20px_50px_rgba(109,104,246,0.15)] transition-all duration-300 hover:-translate-y-2">
              <div className="bg-red-50 text-red-500 p-5 rounded-3xl w-20 h-20 flex justify-center items-center group-hover:bg-red-500 group-hover:text-white transition-colors duration-500">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">{t("item1_title")}</h3>
              <p className="text-slate-500 text-lg leading-relaxed">{t("item1_desc")}</p>
            </div>

            <div className="group flex flex-col items-start gap-4 p-8 rounded-[2.5rem] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 hover:shadow-[0_20px_50px_rgba(109,104,246,0.15)] transition-all duration-300 hover:-translate-y-2">
              <div className="bg-red-50 text-red-500 p-5 rounded-3xl w-20 h-20 flex justify-center items-center group-hover:bg-red-500 group-hover:text-white transition-colors duration-500">
                <Activity className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">{t("item2_title")}</h3>
              <p className="text-slate-500 text-lg leading-relaxed">{t("item2_desc")}</p>
            </div>
          </div>

          <div className="relative h-[600px] w-full max-w-lg mx-auto lg:ml-auto">
            <div className="absolute inset-0 bg-[#6D68F6]/20 rounded-[3rem] blur-2xl transform scale-110" />

            <div className="relative h-full w-full rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white bg-slate-100 flex flex-col items-center justify-end pb-12 bg-[url('/images/image_ls8um3ls8um3ls8u.webp')] bg-cover bg-center group">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent group-hover:opacity-80 transition-opacity duration-700"></div>

              <div className="relative z-10 px-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="w-16 h-16 bg-[#FFA32A] rounded-2xl flex items-center justify-center mb-6 shadow-xl drop-shadow-[0_0_15px_rgba(255,163,42,0.8)]">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-4xl font-extrabold text-white mb-4 leading-tight">{t("highlight_title")}</h3>
                <p className="text-slate-300 text-lg font-medium leading-relaxed">{t("highlight_desc")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
