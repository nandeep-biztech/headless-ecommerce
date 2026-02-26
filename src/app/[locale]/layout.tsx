// PERFORMANCE: force-dynamic disables static optimization for all pages.
// If required for locale/cookies only, consider moving to route groups that need it.
// See PAGE_SPEED_PERFORMANCE_REPORT.md
export const dynamic = "force-dynamic";
import localFont from "next/font/local";
import "@/app/globals.css";
import { getCookie } from "@/utils/cookies";
import { getCurrentStoreURL } from "@/utils/store";
import { Metadata } from "next";
import { headers } from "next/headers";
import { convertLocaleToBCP47 } from "@/utils/helpers";
import LayoutData from "./LayoutData";
import Head from "./head";
import FontAwesomeStylesheet from "@/components/FontAwesomeStylesheet";
import SwiperStylesheet from "@/components/SwiperStylesheet";
import { AnalyticsHeadScripts } from "@/components/Analytics/AnalyticsLazyLoader";
import { fetchSettings } from "@/actions/settings";
import { SettingsAPI } from "headless-api-wrapper-types";
import { SpeedInsights } from '@vercel/speed-insights/next';

export const generateMetadata = async (): Promise<Metadata> => {
  const headersList = await headers();
  const pathname = headersList.get("x-current-path") ?? "";
  const storeUrl = await getCurrentStoreURL();
  const canonicalUrl = `${storeUrl}${pathname}`;

  return {
    robots: {
      index: false,
      follow: false,
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
};

const dmSans = localFont({
  src: [
    {
      path: "../fonts/DM-Sans/DMSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/DM-Sans/DMSans-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/DM-Sans/DMSans-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/DM-Sans/DMSans-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap", // fastest, avoids CLS
  preload: false, // remove blocking font preload
  fallback: ["system-ui", "arial"],
  variable: "--font-dm-sans",
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [locale, settings] = await Promise.all([
    getCookie("CURRENT_LOCALE"),
    fetchSettings() ?? ({} as SettingsAPI.SettingsResponse),
  ]);

  const localeToUse = locale ?? process.env.DEFAULT_LOCALE ?? "en";

  return (
    <html lang={convertLocaleToBCP47(localeToUse)}>
      <head>
        <Head />
        <AnalyticsHeadScripts
          headerHtml={settings.data?.miscellaneous?.header ?? ""}
          gaId={
            settings.data?.miscellaneous?.googleTagManager?.googleAnalytics
              ?.enabled
              ? settings.data?.miscellaneous?.googleTagManager?.googleAnalytics
                  ?.measurementId ?? ""
              : ""
          }
          metaPixelId={
            settings.data?.miscellaneous?.metaPixel?.enabled
              ? settings.data?.miscellaneous?.metaPixel?.metaPixelId ?? ""
              : ""
          }
          adWordsId={
            settings.data?.miscellaneous?.googleTagManager?.googleAdWords
              ?.enabled
              ? settings.data?.miscellaneous?.googleTagManager?.googleAdWords
                  ?.conversionId ?? ""
              : ""
          }
          locale={localeToUse}
        />
      </head>
      <body className={`${dmSans.variable} ${dmSans.className} antialiased`}>
        <FontAwesomeStylesheet />
        <SwiperStylesheet />
        <LayoutData localeToUse={localeToUse} settings={settings}>
          {children}
          <SpeedInsights />
        </LayoutData>
      </body>
    </html>
  );
}
