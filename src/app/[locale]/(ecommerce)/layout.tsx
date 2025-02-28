import "@fortawesome/fontawesome-free/css/all.min.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "swiper/css/bundle";

import "@/app/globals.css";
import createApiClientInstance from "@/lib/apiClient";
import { getCookie } from "@/utils/cookies";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { WidgetAPI } from "headless-api-wrapper-types";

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
      .query({ customerToken: "" })
      .execute();
    return headerResponse;
  } catch (error) {
    console.error("Error fetching header data:", error);
    return null;
  }
};
// const fetchHeaderData = async () => {
//   try {
//     const storeDetails = fetchStoreDetailsFromCookies();
//     if (storeDetails?.storeId) {
//       const clientApi = await createApiClientInstance();
//       const headerResponse = await unstable_cache(
//         async () => {
//           return clientApi
//             .request("getHeaderInfo")
//             .query({ customerToken: "" })
//             .execute();
//         },
//         [`header-info-${storeDetails.storeId}`],
//         {
//           tags: [`header-info-${storeDetails.storeId}`],
//           revalidate: 3600,
//         }
//       )();
//       return headerResponse;
//     } else {
//       return null;
//     }
//   } catch (error) {
//     console.error("Error fetching header data:", error);
//     return null;
//   }
// };

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lDic = await getLocaleDictionary();
  const localeToUse =
    getCookie("CURRENT_LOCALE") ?? process.env.DEFAULT_LOCALE ?? "en";
  const headerData = (await fetchHeaderData()) ?? ({} as HeaderInfoResponse);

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
