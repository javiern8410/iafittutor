import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AIFitTutor - Tu Entrenador Personal con Inteligencia Artificial",
  description: "Logra tu cuerpo ideal en 30 días. Generamos un plan hiper-personalizado de entrenamiento y nutrición validado por la ciencia en menos de 2 minutos.",
  keywords: ["fitness", "entrenamiento", "inteligencia artificial", "plan de dieta", "bajar de peso", "ganar musculo"],
  authors: [{ name: "AIFitTutor Team" }],
  openGraph: {
    title: "AIFitTutor | Transforma tu Cuerpo en 30 Días",
    description: "La IA analiza tus 25 puntos biométricos y diseña la rutina y dieta perfectas para ti.",
    url: "https://aifittutor.com",
    siteName: "AIFitTutor",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIFitTutor | Transforma tu Cuerpo",
    description: "Generador de planes de entrenamiento con IA especializada.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-slate-50 antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
