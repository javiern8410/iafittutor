"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie-consent", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-2rem)] max-w-lg">
      <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 p-4 sm:p-5 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col sm:flex-row items-center gap-4 justify-between animate-in slide-in-from-bottom-5 duration-700">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-slate-200 leading-relaxed">
            Utilizamos cookies para optimizar tu experiencia y analizar el tráfico de AIFitTutor. Al continuar navegando, aceptas nuestra{" "}
            <Link href="/privacy" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4 font-bold decoration-indigo-400/30">
              política de cookies y privacidad
            </Link>.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            onClick={acceptCookies}
            variant="default"
            size="sm"
            className="bg-[#6D68F6] hover:bg-indigo-500 text-white font-bold rounded-xl px-6 h-10 transition-all active:scale-95"
          >
            Aceptar
          </Button>
          {/* <button 
            onClick={() => setIsVisible(false)}
            className="p-2 text-slate-400 hover:text-white transition-colors"
            title="Cerrar"
          >
            <X className="h-4 w-4" />
          </button> */}
        </div>
      </div>
    </div>
  );
}
