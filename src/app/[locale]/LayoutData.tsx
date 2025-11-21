import { fetchWebSiteSettings } from "@/actions/settings";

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
import { isDevelopment } from "@/utils/helpers";
import { AnalyticsBodyScripts } from "@/components/Analytics/AnalyticsLazyLoader";
import ProviderLayout from "@/contexts/ProviderLayout";
import { SettingsAPI } from "headless-api-wrapper-types";
import HeaderHomeStatic from "../home/HeaderHomeStatic";

const LayoutData = async ({
  children,
  localeToUse,
  settings,
}: {
  children: React.ReactNode;
  localeToUse: string;
  settings: SettingsAPI.SettingsResponse;
}) => {
  const lDic = await getLocaleDictionary();
  const isAnalyticsEnabled = process.env.NEXT_ENABLE_ANALYTICS === "true";

  const [storeURL, webSiteSettings, storeDetails, isPrintingPage] =
    await Promise.all([
      getCurrentStoreURL(),
      fetchWebSiteSettings(),
      getCurrentStoreDetails(),
      isPrintingRoute(),
    ]);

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
          isPrintingPage={isPrintingPage}
        >
          {!isPrintingPage && <HeaderHomeStatic />}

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
