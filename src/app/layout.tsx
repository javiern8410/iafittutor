import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next"
import { GoogleAnalytics } from "@next/third-parties/google"

const inter = Inter({ subsets: ["latin"] });
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aifittutor.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "AiFitTutor: Plan de Entrenamiento Fitness con Inteligencia Artificial",
  description: "Transforme su fitness con AiFitTutor. Nuestro plan de entrenamiento personalizado, basado en biometría e inteligencia artificial, le garantiza resultados óptimos",
  keywords: ["fitness", "entrenamiento", "inteligencia artificial", "plan de dieta", "bajar de peso", "ganar musculo"],
  authors: [{ name: "AIFitTutor Team" }],
  openGraph: {
    title: "AIFitTutor | Transforma tu Cuerpo en 30 Días",
    description: "La IA analiza tus 25 puntos biométricos y diseña la rutina y dieta perfectas para ti.",
    url: SITE_URL,
    siteName: "AIFitTutor",
    images: [
      {
        url: "/images/og-main.png",
        width: 1200,
        height: 630,
        alt: "AIFitTutor - Tu Plan de Transformación con IA",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIFitTutor | Transforma tu Cuerpo",
    description: "Generador de planes de entrenamiento con IA especializada.",
    images: ["/images/og-main.png"],
  }
};

import { CookieConsent } from "@/components/common/CookieConsent";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-slate-50 antialiased`}>
        {children}
        <CookieConsent />
        <Toaster />
        <Analytics />
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || ""} />
      </body>
    </html>
  );
}
