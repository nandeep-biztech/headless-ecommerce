import createApiClientInstance from "@/lib/apiClient";
import { WidgetAPI } from "headless-api-wrapper-types";
import Header from "@/components/Header";
import FooterWrapper from "@/components/Footer/FooterWrapper";
import ProviderLayout from "@/contexts/ProviderLayout";
import { fetchSettings, fetchWebSiteSettings } from "@/actions/settings";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";

import {
  getCurrentStoreDetails,
  getCurrentStoreURL,
  isPrintingRoute,
} from "@/utils/store";

import NextTopLoader from "nextjs-toploader";

import { getStoreConfigurations, isDevelopment } from "@/utils/helpers";
import WarningPage from "@/components/WarningPage";

import PerformanceOptimizer from "@/components/PerformanceOptimizer";
import { getLocaleDictionary } from "@/modules/translation";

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

const LayoutData = async ({
  children,
  localeToUse,
}: {
  children: React.ReactNode;
  localeToUse: string;
}) => {
  const lDic = await getLocaleDictionary();

  const [
    storeURL,
    settings,
    webSiteSettings,
    headerInfo,
    storeDetails,
    isPrintingPage,
  ] = await Promise.all([
    getCurrentStoreURL(),
    fetchSettings(),
    fetchWebSiteSettings(),
    fetchHeaderData(),
    getCurrentStoreDetails(),
    isPrintingRoute(),
  ]);
  const headerData = headerInfo ?? ({} as HeaderInfoResponse);

  return (
    <>
      <PerformanceOptimizer />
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
                  ? process.env.NEXT_PUBLIC_ALLOWED_DEV_ORIGINS?.split(",") ??
                    []
                  : []
              }
            />
          )}
        </ProviderLayout>
      ) : (
        <WarningPage
          message={webSiteSettings.message ?? lDic.messages.general.comingSoon}
        />
      )}
    </>
  );
};

export default LayoutData;
