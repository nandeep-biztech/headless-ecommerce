import "@fortawesome/fontawesome-free/css/all.min.css";
import localFont from "next/font/local";
import "swiper/css/bundle";
import "@/app/globals.css";
import createApiClientInstance from "@/lib/apiClient";
import { getCookie } from "@/utils/cookies";
import { getLocaleDictionary } from "@/modules/translation";
import { SettingsAPI, WidgetAPI } from "headless-api-wrapper-types";
import Header from "@/components/Header";
import FooterWrapper from "@/components/Footer/FooterWrapper";
import ProviderLayout from "@/contexts/ProviderLayout";
import {
  getCurrentStoreDetails,
  getCurrentStoreURL,
  isPrintingRoute,
} from "@/utils/store";
import { fetchSettings, fetchWebSiteSettings } from "@/actions/settings";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import { Metadata } from "next";
import { headers } from "next/headers";
import NextTopLoader from "nextjs-toploader";
import { getStoreConfigurations, isDevelopment } from "@/utils/helpers";
import ScrollPreserver from "@/components/ScrollPreserver";
import WarningPage from "@/components/WarningPage";
import AnalyticsWrapper from "@/components/Analytics/AnalyticsWrapper";
import ChunkPreloader from "@/components/ChunkPreloader";
import { NoScriptProvider } from "headless-analytics-scripts";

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
      path: "../../fonts/DM-Sans/DMSans-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../fonts/DM-Sans/DMSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/DM-Sans/DMSans-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../fonts/DM-Sans/DMSans-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../fonts/DM-Sans/DMSans-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../fonts/DM-Sans/DMSans-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  display: "swap",
  preload: true,
  fallback: [
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "sans-serif",
  ],
  adjustFontFallback: false,
});

type HeaderInfoResponse = WidgetAPI.GetHeaderInfoResponse;

const fetchHeaderData = async (): Promise<HeaderInfoResponse | null> => {
  try {
    const client = await createApiClientInstance();
    const response = await fetchWithCache(
      async () => {
        return client.request("getHeaderInfo").execute();
      },
      {
        cacheTitle: "header",
        tagsTitle: "header",
        additionalParamsList: ["storeId"],
      }
    );

    return response;
  } catch (error) {
    console.error("Error fetching header data:", error);
    return null;
  }
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lDic = await getLocaleDictionary();
  const localeToUse =
    (await getCookie("CURRENT_LOCALE")) ?? process.env.DEFAULT_LOCALE ?? "en";
  const headerData = (await fetchHeaderData()) ?? ({} as HeaderInfoResponse);
  const settings =
    (await fetchSettings()) ?? ({} as SettingsAPI.SettingsResponse);
  const webSiteSettings = await fetchWebSiteSettings();

  const storeURL = await getCurrentStoreURL();
  const storeDetails = await getCurrentStoreDetails();
  const isPrintingPage = await isPrintingRoute();

  return (
    <ScrollPreserver>
      <html lang={localeToUse}>
        <head>
          {/* Preconnect to external analytics domains for better performance */}
          <link rel="preconnect" href="https://www.googletagmanager.com" />
          <link rel="preconnect" href="https://connect.facebook.net" />
          <link rel="dns-prefetch" href="https://www.google-analytics.com" />
          <link rel="dns-prefetch" href="https://www.facebook.com" />

          <AnalyticsWrapper
            headerHtml={settings.data?.miscellaneous?.header ?? ""}
            gaId={
              settings.data?.miscellaneous?.googleTagManager?.googleAnalytics
                ?.enabled
                ? settings.data?.miscellaneous?.googleTagManager
                    ?.googleAnalytics?.measurementId ?? ""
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
        <body className={`${dmSans.className} antialiased`}>
          <NoScriptProvider
            metaPixelId={settings.data?.miscellaneous?.metaPixel?.metaPixelId}
          />
          <ChunkPreloader />
          <NextTopLoader showSpinner={false} color="#000000" height={5} />
          {webSiteSettings.status === "success" ? (
            <ProviderLayout
              localization={lDic}
              locale={localeToUse}
              storeURL={storeURL}
              storeDetails={storeDetails}
              logo={headerData?.data?.logo ?? null}
              settings={settings}
              isPrintingPage={isPrintingPage}
            >
              {!isPrintingPage && (
                <Header
                  headerData={headerData}
                  storeConfigurations={getStoreConfigurations()}
                />
              )}
              {children}
              {!isPrintingPage && (
                <FooterWrapper
                  settings={settings}
                  localDomains={
                    isDevelopment()
                      ? process.env.NEXT_PUBLIC_ALLOWED_DEV_ORIGINS?.split(
                          ","
                        ) ?? []
                      : []
                  }
                />
              )}
            </ProviderLayout>
          ) : (
            <WarningPage
              message={
                webSiteSettings.message ?? lDic.messages.general.comingSoon
              }
            />
          )}
        </body>
      </html>
    </ScrollPreserver>
  );
}
