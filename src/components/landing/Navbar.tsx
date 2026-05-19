"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrackedWizardLink } from "@/components/common/TrackedWizardLink";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { useTranslations } from "next-intl";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const t = useTranslations("Navbar");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out border-b ${isScrolled
        ? "h-16 bg-white/70 backdrop-blur-2xl border-slate-200/50 shadow-[0_8px_30px_rgba(0,0,0,0.05)] flex items-center px-6 lg:px-14"
        : "h-28 bg-transparent border-transparent flex items-center px-6 lg:px-16"
        }`}
    >
      <Link className="flex items-center justify-center gap-3 group" href="/">
        <div className={`rounded-xl bg-gradient-to-br from-[#FFA32A] to-orange-500 flex items-center justify-center shadow-[0_10px_20px_rgba(255,163,42,0.3)] transition-all duration-300 ${isScrolled ? 'w-10 h-10' : 'w-12 h-12'}`}>
          <Zap className={`text-white group-hover:scale-110 transition-transform ${isScrolled ? 'h-5 w-5' : 'h-6 w-6'}`} />
        </div>
        <span className={`font-black tracking-tight transition-all duration-300 ${isScrolled ? 'text-2xl text-slate-800' : 'text-3xl text-white drop-shadow-md'}`}>
          AIFit<span className="text-[#FFA32A]">Tutor</span>
        </span>
      </Link>
      <nav className="ml-auto flex items-center gap-6 md:gap-10">
        <div className="hidden md:flex items-center gap-10">
          <Link className={`text-sm font-bold transition-all ${isScrolled ? 'text-slate-600 hover:text-[#FFA32A]' : 'text-white/90 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]'}`} href="#problem">
            {t("problem")}
          </Link>
          <Link className={`text-sm font-bold transition-all ${isScrolled ? 'text-slate-600 hover:text-[#FFA32A]' : 'text-white/90 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]'}`} href="#solution">
            {t("solution")}
          </Link>
          <Link className={`text-sm font-bold transition-all ${isScrolled ? 'text-slate-600 hover:text-[#FFA32A]' : 'text-white/90 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]'}`} href="#pricing">
            {t("pricing")}
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <LanguageSwitcher isScrolled={isScrolled} />
          <TrackedWizardLink location="navbar">
            <Button className={`hidden sm:flex bg-[#FFA32A] hover:bg-[#F29415] text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl ${isScrolled ? 'h-11 px-6' : 'h-14 px-8 text-lg'}`}>
              {t("cta")}
            </Button>
          </TrackedWizardLink>
        </div>
      </nav>
    </header>
  );
}
