import "@fortawesome/fontawesome-free/css/all.min.css";
import localFont from "next/font/local";
import "swiper/css/bundle";
import "@/app/globals.css";
import createApiClientInstance from "@/lib/apiClient";
import { getCookie } from "@/utils/cookies";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { SettingsAPI, WidgetAPI } from "headless-api-wrapper-types";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();
  const headersList = headers();
  const pathname = headersList.get("x-current-path") ?? "";
  const storeUrl = getCurrentStoreURL();

  const cleanPath = pathname.split("/").slice(2).join("/");
  const canonicalUrl = cleanPath ? storeUrl + "/" + cleanPath : storeUrl;

  return {
    title: lDic.general.loading,
    description: lDic.general.loading,
    alternates: {
      canonical: canonicalUrl,
    },
  };
};

const FooterSkeleton = dynamic(
  () => import("@/components/Footer/FooterSkeleton"),
  { ssr: false }
);
const Footer = dynamic(() => import("@/components/Footer/Footer"), {
  ssr: false,
  loading: () => <FooterSkeleton />,
});

import dynamic from "next/dynamic";
import Header from "@/components/Header";
import ProviderLayout from "@/contexts/ProviderLayout";
import { getCurrentStoreURL, isPrintingRoute } from "@/utils/store";
import { fetchSettings } from "@/actions/settings";
import { fetchWithCache } from "@/utils/cache";
import { Metadata } from "next";
import { headers } from "next/headers";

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
    getCookie("CURRENT_LOCALE") ?? process.env.DEFAULT_LOCALE ?? "en";
  const headerData = (await fetchHeaderData()) ?? ({} as HeaderInfoResponse);
  const settings =
    (await fetchSettings()) ?? ({} as SettingsAPI.SettingsResponse);

  const storeURL = getCurrentStoreURL();
  const isPrintingPage = isPrintingRoute();

  return (
    <html lang="en">
      <body className={`${dmSans.className} antialiased`}>
        <ProviderLayout
          localization={lDic}
          locale={localeToUse}
          storeURL={storeURL}
          logo={headerData?.data?.logo ?? null}
          settings={settings}
        >
          {!isPrintingPage && (
            <Header headerData={headerData} currentLocale={localeToUse} />
          )}
          {children}
          {!isPrintingPage && <Footer />}
        </ProviderLayout>
      </body>
    </html>
  );
}
