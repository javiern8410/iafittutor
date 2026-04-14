import { Link } from "@/i18n/routing";
import { ArrowLeft, FileText, ShieldAlert, CreditCard, Scale, HelpCircle, Copyright } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

export default function TermsPage() {
  const t = useTranslations("Terms");
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-indigo-500/30 relative">

      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[20%] right-[-5%] w-[500px] h-[500px] bg-[#6D68F6]/15 rounded-full blur-[120px]" />
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#FFA32A]/10 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10 lg:py-20 relative z-10">

        {/* Header */}
        <div className="mb-16">
          <Link href="/">
            <Button variant="ghost" className="text-slate-400 hover:bg-white/10 hover:text-white mb-8 group pl-0 px-4">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" /> {t("back_home")}
            </Button>
          </Link>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-6">
            {t("title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFA32A] to-amber-300">{t("title_highlight")}</span>
          </h1>
          <p className="text-slate-400 text-lg font-medium">{t("last_updated")}</p>
        </div>

        {/* Content Sections */}
        <div className="glass-panel space-y-12 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-3xl">

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <FileText className="h-6 w-6 text-[#FFA32A]" />
              <h2 className="text-2xl font-black tracking-tight">{t("section1_title")}</h2>
            </div>
            <p>
              {t("section1_desc")}
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <ShieldAlert className="h-6 w-6 text-rose-500" />
              <h2 className="text-2xl font-black tracking-tight">{t("section2_title")}</h2>
            </div>
            <p>
              {t("section2_desc")}
            </p>
            <div className="bg-rose-500/10 border border-rose-500/20 p-6 rounded-2xl">
              <p className="text-slate-200 font-bold mb-2 italic">{t("section2_important")}</p>
              <p className="text-sm">
                {t("section2_disclaimer")}
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <CreditCard className="h-6 w-6 text-emerald-400" />
              <h2 className="text-2xl font-black tracking-tight">{t("section3_title")}</h2>
            </div>
            <p>
              {t("section3_desc")}
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li>{t("section3_item1_desc")} <strong className="text-slate-200">{t("section3_item1_strong")}</strong>.</li>
              <li>{t("section3_item2")}</li>
            </ul>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <Copyright className="h-6 w-6 text-indigo-400" />
              <h2 className="text-2xl font-black tracking-tight">{t("section4_title")}</h2>
            </div>
            <p>
              {t("section4_desc")}
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <Scale className="h-6 w-6 text-amber-400" />
              <h2 className="text-2xl font-black tracking-tight">{t("section5_title")}</h2>
            </div>
            <p>
              {t("section5_desc")}
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <HelpCircle className="h-6 w-6 text-slate-400" />
              <h2 className="text-2xl font-black tracking-tight">{t("section6_title")}</h2>
            </div>
            <p>
              {t("section6_desc")}
            </p>
          </section>

        </div>

        {/* Footer info */}
        <div className="mt-16 text-center text-slate-500 text-sm flex flex-col items-center gap-4">
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white underline underline-offset-4">{t("footer_doc")}</Link>
          </div>
          <div>
            <p>{t("footer_copy")}</p>
            <p className="mt-2">{t("footer_contact")}</p>
          </div>
        </div>

      </div>
    </div>
  );
}
