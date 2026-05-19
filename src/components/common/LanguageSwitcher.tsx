"use client";

import { useRouter } from "next/navigation";
import { usePathname } from "@/i18n/routing";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import { useLocale } from "next-intl";

export function LanguageSwitcher({ isScrolled }: { isScrolled: boolean }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const handleLanguageChange = () => {
    const newLocale = locale === "en" ? "es" : "en";
    const cleanPath = pathname || "/";

    startTransition(() => {
      router.replace(`/${newLocale}${cleanPath}`);
    });
  };

  const currentLang = locale === "en" ? "EN" : "ES";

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
