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
import HeaderHome from "../home/HeaderHome";
import ProviderLayout from "../home/ProviderLayout";
import FooterWrapper from "@/components/Footer/FooterWrapper";
import { isDevelopment } from "@/utils/helpers";
import { AnalyticsBodyScripts } from "@/components/Analytics/AnalyticsLazyLoader";

const LayoutData = async ({
  children,
  localeToUse,
}: {
  children: React.ReactNode;
  localeToUse: string;
}) => {
  const lDic = await getLocaleDictionary();
  const isAnalyticsEnabled = process.env.NEXT_ENABLE_ANALYTICS === "true";

  const [storeURL, settings, webSiteSettings, storeDetails, isPrintingPage] =
    await Promise.all([
      getCurrentStoreURL(),
      fetchSettings(),
      fetchWebSiteSettings(),
      getCurrentStoreDetails(),
      isPrintingRoute(),
    ]);

  return (
    <>
      <PerformanceOptimizer />
      {isAnalyticsEnabled && (<AnalyticsBodyScripts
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
        >
          <HeaderHome />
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
