"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@/i18n/routing";
import { CheckCircle2, Lock, ShieldCheck, Dumbbell, Activity, ChevronRight, Zap, ArrowLeft } from "lucide-react";
import { createClient } from "@/infrastructure/supabase/client";
import { createCheckoutSession } from "@/actions/checkout";
import { toast } from "sonner";
import { useWizardStore } from "@/features/wizard/store";
import { sendGAEvent } from "@next/third-parties/google";
import { useTranslations } from "next-intl";

const MIN_REQUIRED_ANSWERS = ["genero", "edad", "altura", "peso_actual", "objetivo_principal"];

function hasMinimumAnswers(answers: Record<string, string>) {
  return MIN_REQUIRED_ANSWERS.every((k) => answers[k]?.trim());
}

export default function CheckoutPage() {
  const t = useTranslations("Checkout");
  const { locale } = useParams<{ locale: string }>();
  const router = useRouter();
  const answers = useWizardStore((state) => state.answers);
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const answersValid = useRef(false);

  const supabase = createClient();

  // Wait for Zustand persist hydration and validate answers
  useEffect(() => {
    const unsub = useWizardStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });

    if (useWizardStore.persist.hasHydrated()) {
      setHydrated(true);
    }

    return () => unsub();
  }, []);

  useEffect(() => {
    if (hydrated) {
      answersValid.current = hasMinimumAnswers(answers);
      if (!answersValid.current) {
        // Only redirect if not already on the way back
        toast.error(t("error_answers_missing") || "Tus respuestas no están disponibles. Por favor, realiza el diagnóstico primero.");
        router.replace(`/${locale}/wizard`);
      }
    }
  }, [hydrated, answers, locale, router, t]);

  useEffect(() => {
    async function checkUser() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user || null);
      } catch (e) {
        console.error("Supabase config error:", e);
      } finally {
        setLoading(false);
      }
    }
    checkUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [supabase]);

  const handleEmailAuth = async (isSignUp: boolean) => {
    if (!email || !password) {
      toast.error(t("error_email_pass"));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error(t("error_email_invalid"));
      return;
    }

    setAuthLoading(true);
    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/${locale}/checkout`,
          }
        });
        if (error) throw error;
        setEmailSent(true);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success(t("success_login"));
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Error";
      toast.error(msg || t("error_auth"));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/${locale}/checkout`,
        },
      });
      if (error) throw error;
    } catch (error: unknown) {
      toast.error(t("error_google"));
    }
  };

  const handlePayment = async () => {
    if (!user) {
      toast.error(t("error_login_first"));
      return;
    }

    if (!hasMinimumAnswers(answers)) {
      toast.error(t("error_answers_missing") || "Tus respuestas no están disponibles. Vuelve al cuestionario.");
      router.replace(`/${locale}/wizard`);
      return;
    }

    try {
      setLoading(true);
      sendGAEvent("event", "checkout_started", { value: 3.99, currency: "EUR" });
      // Initiate Stripe Checkout using the Server Action
      const { url } = await createCheckoutSession(answers, locale);
      if (url) {
        window.location.href = url;
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Error";
      toast.error(msg || t("error_payment"));
    } finally {
      setLoading(false);
    }
  };

  if (!hydrated || (loading && !user)) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Activity className="h-10 w-10 text-[#6D68F6] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">

      {/* Ambient background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#6D68F6]/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#FFA32A]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-10 items-stretch relative z-10 py-10">

        {/* Left Side: Summary & Trust */}
        <div className="bg-slate-900/50 backdrop-blur-2xl border border-white/5 p-8 sm:p-12 rounded-[2.5rem] flex flex-col justify-between shadow-2xl">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-10 group">
              <div className="bg-[#FFA32A]/20 p-2 rounded-xl group-hover:bg-[#FFA32A]/30 transition-colors">
                <Zap className="h-6 w-6 text-[#FFA32A]" />
              </div>
              <span className="font-extrabold text-2xl tracking-tighter text-white">AIFit<span className="text-[#FFA32A]">Tutor</span></span>
            </Link>

            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-[1.1] tracking-tight">
              {t("title_ready")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D68F6] to-indigo-400">{t("title_ready_highlight")}</span>
            </h2>
            <p className="text-slate-400 mb-10 text-lg leading-relaxed font-medium">{t("subtitle")}</p>

            <ul className="space-y-5 mb-12">
              {[
                t("benefit1"),
                t("benefit2"),
                t("benefit3"),
                t("benefit4")
              ].map((item, i) => (
                <li key={i} className="flex items-center text-slate-200 font-semibold group">
                  <div className="bg-[#6D68F6]/20 p-1.5 rounded-lg mr-4 group-hover:bg-[#6D68F6]/40 transition-colors">
                    <CheckCircle2 className="h-5 w-5 text-[#6D68F6]" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 flex justify-between items-center group hover:border-[#FFA32A]/30 transition-all duration-500">
            <div>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-1">{t("total_price")}</p>
              <p className="text-4xl font-black text-white">3.99€ <span className="text-sm font-medium text-slate-500">{t("currency")}</span></p>
            </div>
            <div className="text-right">
              <div className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-black tracking-widest inline-flex items-center gap-1 mb-2">
                <Lock className="h-3 w-3" /> {t("secure_payment")}
              </div>
              <p className="text-[10px] text-slate-500 font-bold">{t("no_hidden_subs")}</p>
            </div>
          </div>
        </div>

        {/* Right Side: Auth & Payment */}
        <div className="bg-slate-900/50 backdrop-blur-2xl border border-white/5 p-8 sm:p-12 rounded-[2.5rem] flex flex-col justify-center shadow-2xl relative overflow-hidden">

          <div className="absolute top-0 right-0 w-32 h-32 bg-[#6D68F6]/10 blur-[60px] pointer-events-none" />

          {!user ? (
            emailSent ? (
              <div className="space-y-8 relative z-10 flex flex-col items-center justify-center text-center py-6">
                <div className="inline-block bg-[#FFA32A]/20 p-5 rounded-full mb-2 animate-pulse">
                  <CheckCircle2 className="h-12 w-12 text-[#FFA32A]" />
                </div>
                <h3 className="text-3xl font-black text-white mb-2 underline decoration-[#FFA32A] decoration-4 underline-offset-8">{t("check_email_title")}</h3>
                <div className="space-y-3 pt-4">
                  <p className="text-slate-400 font-medium text-lg leading-relaxed">
                    {t("check_email_desc1")} <br />
                    <span className="text-white font-bold">{email}</span>
                  </p>
                  <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-sm mx-auto">
                    {t("check_email_desc2")}
                  </p>
                </div>
                <Button
                  onClick={() => setEmailSent(false)}
                  variant="outline"
                  className="mt-8 border-white/10 text-slate-400 hover:text-white bg-transparent h-12 px-8 rounded-xl"
                >
                  {t("change_email")}
                </Button>
              </div>
            ) : (
              <div className="space-y-8 relative z-10">
                <div className="text-center mb-8">
                  <div className="inline-block bg-[#6D68F6]/20 p-3 rounded-full mb-6">
                    <ShieldCheck className="h-10 w-10 text-[#6D68F6]" />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-2 underline decoration-[#FFA32A] decoration-4 underline-offset-8">{t("secure_access")}</h3>
                  <p className="text-slate-400 font-medium pt-4">{t("save_answers_desc")}</p>
                </div>

                <div className="space-y-5">
                  <button
                    onClick={handleGoogleAuth}
                    className="w-full h-16 bg-white hover:bg-slate-100 text-slate-900 font-black rounded-2xl flex items-center justify-center gap-3 transition-all transform active:scale-95 shadow-xl group"
                  >
                    <svg className="w-6 h-6" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                    {t("continue_google")}
                  </button>

                  <div className="relative py-4">
                    <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10" /></div>
                    <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.2em]"><span className="bg-[#0f172a] px-4 text-slate-500">{t("or_direct_email")}</span></div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase ml-2 tracking-widest">{t("email_label")}</label>
                      <Input
                        type="email"
                        placeholder={t("email_placeholder")}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-slate-950/50 border-white/10 h-14 rounded-xl text-white font-medium focus:border-[#6D68F6]/50 focus:ring-[#6D68F6]/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase ml-2 tracking-widest">{t("password_label")}</label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-slate-950/50 border-white/10 h-14 rounded-xl text-white font-medium focus:border-[#6D68F6]/50 focus:ring-[#6D68F6]/20"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <Button onClick={() => handleEmailAuth(false)} disabled={authLoading} variant="outline" className="h-14 border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl active:scale-95 transition-all">{t("login_btn")}</Button>
                      <Button onClick={() => handleEmailAuth(true)} disabled={authLoading} className="h-14 bg-[#6D68F6] hover:bg-[#5B55E2] text-white font-black rounded-xl shadow-lg active:scale-95 transition-all">{t("register_btn")}</Button>
                    </div>
                  </div>
                </div>
              </div>
            )
          ) : (
            <div className="space-y-10 flex flex-col items-center justify-center text-center py-6 relative z-10">
              <div className="relative">
                <div className="absolute inset-0 bg-[#FFA32A]/20 blur-2xl rounded-full scale-150 animate-pulse" />
                <div className="w-24 h-24 bg-slate-950 rounded-3xl flex items-center justify-center border-2 border-[#FFA32A] shadow-[0_0_30px_rgba(255,163,42,0.3)] relative transition-transform hover:rotate-3 duration-500">
                  <Zap className="h-10 w-10 text-[#FFA32A]" />
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-3xl font-black text-white">{t("session_active")}</h3>
                <p className="text-slate-400 font-medium leading-relaxed">{t("auth_as")} <br /><span className="text-[#FFA32A] font-black text-lg">{user.email}</span></p>
              </div>

              <div className="w-full pt-6">
                <Button
                  onClick={handlePayment}
                  disabled={loading}
                  className="w-full bg-[#FFA32A] hover:bg-amber-400 text-slate-950 font-black h-20 text-2xl rounded-2xl shadow-[0_20px_40px_rgba(255,163,42,0.3)] transition-all transform hover:-translate-y-2 group flex items-center justify-center"
                >
                  <span className="flex items-center gap-3">
                    {loading ? t("processing_session") : t("pay_and_generate")}
                    {!loading && <ChevronRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />}
                  </span>
                </Button>
                <div className="flex items-center justify-center gap-2 mt-8 opacity-50">
                  <ShieldCheck className="h-4 w-4 text-slate-500" />
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t("digital_generation")}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="mt-20 text-slate-600 font-bold text-xs uppercase tracking-[0.3em] relative z-10 opacity-50">
        {t("footer_copyright")}
      </footer>
    </div>
  );
}
