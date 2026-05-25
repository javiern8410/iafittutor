import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({ subsets: ["latin"] });
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.aifittutor.com";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    keywords: [
      "fitness",
      "training",
      "artificial intelligence",
      "diet plan",
      "weight loss",
      "gain muscle",
    ],
    authors: [{ name: "AIFitTutor Team" }],
    openGraph: {
      title: t("og_title"),
      description: t("og_description"),
      url: SITE_URL,
      siteName: "AIFitTutor",
      images: [
        {
          url: "/images/og-main.png",
          width: 1200,
          height: 630,
          alt: t("og_alt"),
        },
      ],
      locale: locale === "es" ? "es_ES" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("twitter_title"),
      description: t("twitter_description"),
      images: ["/images/og-main.png"],
    },
  };
}

import { CookieConsent } from "@/components/common/CookieConsent";

export default async function RootLayout(
  props: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
  }>,
) {
  const params = await props.params;
  const { locale } = params;
  const { children } = props;
  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale} className="scroll-smooth">
      <SpeedInsights />
      <body
        className={`${inter.className} bg-slate-950 text-slate-50 antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          {children}
          <CookieConsent />
          <Toaster />
          <Analytics />
          {process.env.NEXT_PUBLIC_GA_ID && (
            <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
          )}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
