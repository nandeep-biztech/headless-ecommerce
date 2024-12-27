import "@fortawesome/fontawesome-free/css/all.min.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "swiper/css/bundle";

import "@/app/globals.css";
import createApiClientInstance from "@/lib/apiClient";
import { getCookie } from "@/utils/cookies";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { WidgetAPI } from "headless-api-wrapper-types";
import { Suspense } from "react";
import { fetchMegaMenu } from "@/actions/megaMenu";

const FooterSkeleton = dynamic(
  () => import("@/components/Footer/FooterSkeleton"),
  { ssr: false }
);
const Footer = dynamic(() => import("@/components/Footer/Footer"), {
  ssr: false,
});
const Header = dynamic(() => import("@/components/Header"), { ssr: false });

import dynamic from "next/dynamic";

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

export const metadata: Metadata = {
  title: "Headless VP | Home",
  description: "Headless VP",
};

type HeaderInfoResponse = WidgetAPI.GetHeaderInfoResponse;
const fetchHeaderData = async () => {
  try {
    const client = await createApiClientInstance();
    const headerResponse: HeaderInfoResponse = await client
      .request("getHeaderInfo")
      .body({ customerToken: "" })
      .execute();
    return headerResponse;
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
  const megaMenuData = (await fetchMegaMenu()) ?? { megaMenuHtml: "" };
  const localization = {
    productSearchPlaceHolder: lDic.placeholders.productSearchPlaceHolder,
    noResultsFound: lDic.general.noResultsFound,
    loading: lDic.general.loading,
    viewAll: lDic.general.viewAll,
  };
  return (
    <html lang="en">
      <body className={`${dmSans.className} antialiased`}>
        <Header
          headerData={headerData}
          currentLocale={localeToUse}
          localization={localization}
          megaMenuData={megaMenuData}
        />
        {children}
        <Suspense fallback={<FooterSkeleton />}>
          <Footer />
        </Suspense>
      </body>
    </html>
  );
}
