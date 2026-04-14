"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export function LanguageSwitcher({ isScrolled }: { isScrolled: boolean }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();

  const handleLanguageChange = () => {
    // If we're on /en/xxx, switch to /es/xxx
    // If we're on /es/xxx, switch to /en/xxx
    // We assume next-intl locale exists at the start of the pathname
    const newLocale = pathname.startsWith('/en') ? 'es' : 'en';
    const cleanPath = pathname.replace(/^\/(en|es)/, '') || '/';
    
    startTransition(() => {
      // This sets the cookie and navigates natively because of next-intl middleware
      router.replace(`/${newLocale}${cleanPath}`);
    });
  };

  const currentLang = pathname.startsWith('/en') ? 'EN' : 'ES';

  return (
    <Button 
      variant="ghost" 
      size="sm" 
      onClick={handleLanguageChange}
      disabled={isPending}
      className={`font-semibold transition-all flex items-center gap-2 rounded-xl border ${
        isScrolled 
          ? "border-slate-200 text-slate-600 hover:bg-slate-100" 
          : "border-white/20 text-white hover:bg-white/10"
      }`}
    >
      <Globe className="h-4 w-4" />
      {currentLang}
    </Button>
  );
}
