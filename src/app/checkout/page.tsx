"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Lock, ShieldCheck, Dumbbell, Activity } from "lucide-react";
import { createClient } from "@/infrastructure/supabase/client";
import { createCheckoutSession } from "@/actions/checkout";
import { toast } from "sonner";
import { useWizardStore } from "@/features/wizard/store";

export default function CheckoutPage() {
  const answers = useWizardStore((state) => state.answers);
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const supabase = createClient();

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
    
    // Auth state listener
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
    });
    
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [supabase]);

  const handleEmailAuth = async (isSignUp: boolean) => {
    if (!email || !password) {
      toast.error("Por favor, ingresa correo y contraseña.");
      return;
    }
    
    setAuthLoading(true);
    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        toast.success("Revisa tu correo para confirmar tu cuenta.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Inicio de sesión exitoso.");
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Error";
      toast.error(msg || "Error en la autenticación.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({ provider: 'google' });
      if (error) throw error;
    } catch (error: unknown) {
      toast.error("Error al conectar con Google.");
    }
  };

  const handlePayment = async () => {
    if (!user) {
      toast.error("Debes iniciar sesión primero.");
      return;
    }
    
    try {
      setLoading(true);
      // Initiate Stripe Checkout using the Server Action
      const { url } = await createCheckoutSession(answers);
      if (url) {
        window.location.href = url;
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Error";
      toast.error(msg || "Error al procesar el pago. Revisa las configuraciones de Stripe.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !user) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Activity className="h-10 w-10 text-emerald-500 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 items-start">
        
        {/* Left Side: Summary & Trust */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl">
          <div className="inline-block p-3 bg-emerald-500/10 rounded-2xl mb-6">
            <Dumbbell className="h-8 w-8 text-emerald-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Tu Plan está listo para ser generado.</h2>
          <p className="text-slate-400 mb-8">Nuestra inteligencia artificial usará tus 25 respuestas para calcular exactamente lo que tu cuerpo necesita. Obtendrás un PDF con:</p>
          
          <ul className="space-y-4 mb-8">
            <li className="flex items-center text-slate-300">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 mr-3" /> Rutina de 30 días progresiva
            </li>
            <li className="flex items-center text-slate-300">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 mr-3" /> Pautas nutricionales exactas
            </li>
            <li className="flex items-center text-slate-300">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 mr-3" /> Adaptado a tus lesiones e historial
            </li>
            <li className="flex items-center text-slate-300">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 mr-3" /> Enlace de descarga inmediato por correo
            </li>
          </ul>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex justify-between items-center">
            <div>
              <p className="text-slate-400 font-medium text-sm">Precio Total</p>
              <p className="text-3xl font-bold text-white">$3.99 USD</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500 flex items-center gap-1 justify-end"><Lock className="h-3 w-3"/> Pago Seguro</p>
            </div>
          </div>
        </div>

        {/* Right Side: Auth & Payment */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl">
          {!user ? (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Crea tu cuenta</h3>
                <p className="text-sm text-slate-400">Guarda tus respuestas y asocia tu plan a tu correo.</p>
              </div>

              <div className="space-y-4">
                <Button 
                  onClick={handleGoogleAuth} 
                  variant="outline" 
                  className="w-full h-12 border-slate-700 bg-white text-slate-900 hover:bg-slate-100 font-bold"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                  Continuar con Google
                </Button>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-700" /></div>
                  <div className="relative flex justify-center text-xs uppercase"><span className="bg-slate-900 px-2 text-slate-400">O con correo</span></div>
                </div>

                <div className="space-y-3">
                  <Input 
                    type="email" 
                    placeholder="tucorreo@ejemplo.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-slate-950 border-slate-700 h-12"
                  />
                  <Input 
                    type="password" 
                    placeholder="Contraseña" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-slate-950 border-slate-700 h-12"
                  />
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <Button onClick={() => handleEmailAuth(false)} disabled={authLoading} variant="outline" className="border-slate-700 hover:bg-slate-800 text-white">Inicia Sesión</Button>
                    <Button onClick={() => handleEmailAuth(true)} disabled={authLoading} className="bg-emerald-500 hover:bg-emerald-600 text-slate-950">Regístrate</Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8 flex flex-col items-center justify-center text-center py-6">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/30">
                <ShieldCheck className="h-8 w-8 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Cuenta Protegida</h3>
                <p className="text-slate-400">Has accedido como <br/><strong className="text-white">{user.email}</strong></p>
              </div>

              <div className="w-full">
                <Button 
                  onClick={handlePayment} 
                  disabled={loading}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold h-14 text-lg rounded-xl shadow-[0_0_30px_-5px_rgba(16,185,129,0.4)] transition-all"
                >
                  {loading ? "Procesando Sesión..." : "Pagar con Stripe"}
                </Button>
                <p className="text-xs text-slate-500 mt-4">Al pagar aceptas que los pagos procesados y servicios digitales no tienen reembolso tras el envío del PDF.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
