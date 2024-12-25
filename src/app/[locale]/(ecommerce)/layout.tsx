import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/app/assets/styles/font.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "swiper/css/bundle";
import Header from "@/components/Header";
import Footer from "@/components/Footer/Footer";
import createApiClientInstance from "@/lib/apiClient";
import { WidgetAPI } from "headless-api-wrapper-types";
import { getCookie } from "@/utils/cookies";
import { getLocaleDictionary } from "@/utils/dictionaries";
import "@/app/globals.css";

const geistSans = localFont({
  src: "../../fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "../../fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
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
	const localization = {
		productSearchPlaceHolder: lDic.placeholders.productSearchPlaceHolder,
		noResultsFound: lDic.general.noResultsFound,
		loading: lDic.general.loading,
		viewAll: lDic.general.viewAll,
	};
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<Header headerData={headerData} currentLocale={localeToUse} localization={localization}/>
				{children}
				<Footer />
			</body>
		</html>
	);
}
