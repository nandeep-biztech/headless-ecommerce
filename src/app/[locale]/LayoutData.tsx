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

import { SettingsAPI, WidgetAPI } from "headless-api-wrapper-types";
import ProviderLayout from "@/contexts/ProviderLayout";
import HeaderWrapper from "@/components/Header/HeaderWrapper";
import fetchHeaderData from "@/actions/header";
import { DevToolsWrapper } from "@/components/DevTools";
import { fetchWebSiteSettings } from "@/actions/settings";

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

  const [storeURL,webSiteSettings, storeDetails, isPrintingPage, headerInfo] =
    await Promise.all([
      getCurrentStoreURL(),
      fetchWebSiteSettings(lDic.messages.general.unexpectedError),
      getCurrentStoreDetails(),
      isPrintingRoute(),
      fetchHeaderData(),
    ]);

  const headerData = headerInfo ?? ({} as WidgetAPI.GetHeaderInfoResponse);

  return (
    <>
      <DevToolsWrapper />
      <PerformanceOptimizer />
      <AnalyticsBodyScripts
        metaPixelId={
          settings.data?.miscellaneous?.metaPixel?.enabled
            ? settings.data?.miscellaneous?.metaPixel?.metaPixelId ?? ""
            : ""
        }
      />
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
          <main role="main">{children}</main>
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
