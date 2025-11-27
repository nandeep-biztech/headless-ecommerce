import { fetchSettings, fetchWebSiteSettings } from "@/actions/settings";

import {
  getCurrentStoreDetails,
  getCurrentStoreURL,
  isPrintingRoute,
} from "@/utils/store";

import NextTopLoader from "nextjs-toploader";
import WarningPage from "@/components/WarningPage";

import PerformanceOptimizer from "@/components/PerformanceOptimizer";
import { getLocaleDictionary } from "@/modules/translation";
import FooterWrapper from "@/components/Footer/FooterWrapper";
import { getStoreConfigurations, isDevelopment } from "@/utils/helpers";
import { AnalyticsBodyScripts } from "@/components/Analytics/AnalyticsLazyLoader";
import fetchHeaderData from "../home/header";
import { SettingsAPI, WidgetAPI } from "headless-api-wrapper-types";
import ProviderLayout from "../home/ProviderLayout";
import HeaderWrapper from "../home/HeaderWrapper";

const LayoutData = async ({
  children,
  localeToUse,
}: {
  children: React.ReactNode;
  localeToUse: string;
  settings: SettingsAPI.SettingsResponse;
}) => {
  const lDic = await getLocaleDictionary();
  const isAnalyticsEnabled = process.env.NEXT_ENABLE_ANALYTICS === "true";

  const [
    storeURL,
    settings,
    webSiteSettings,
    storeDetails,
    isPrintingPage,
    headerInfo,
  ] = await Promise.all([
    getCurrentStoreURL(),
    fetchSettings(),
    fetchWebSiteSettings(),
    getCurrentStoreDetails(),
    isPrintingRoute(),
    fetchHeaderData(),
  ]);

  const headerData = headerInfo ?? ({} as WidgetAPI.GetHeaderInfoResponse);

  return (
    <>
      <PerformanceOptimizer />
      {isAnalyticsEnabled && (
        <AnalyticsBodyScripts
          metaPixelId={
            settings.data?.miscellaneous?.metaPixel?.enabled
              ? settings.data?.miscellaneous?.metaPixel?.metaPixelId ?? ""
              : ""
          }
        />
      )}
      <NextTopLoader showSpinner={false} color="#000000" height={5} />
      {webSiteSettings.status === "success" ? (
        <ProviderLayout
          localization={lDic}
          locale={localeToUse}
          storeURL={storeURL}
          storeDetails={storeDetails}
          settings={settings}
          logo={headerData?.data?.logo ?? null}
          isPrintingPage={isPrintingPage}
        >
          {!isPrintingPage && (
            <HeaderWrapper
              headerData={headerData}
              storeURL={storeURL}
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
