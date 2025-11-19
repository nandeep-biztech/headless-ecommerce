import { fetchSettings } from "@/actions/settings";

import { getCurrentStoreDetails, getCurrentStoreURL } from "@/utils/store";

import NextTopLoader from "nextjs-toploader";
import PerformanceOptimizer from "@/components/PerformanceOptimizer";
import { getLocaleDictionary } from "@/modules/translation";
import HeaderHome from "@/app/home/HeaderHome";
import ProviderLayout from "@/app/home/ProviderLayout";

const LayoutData = async ({
  children,
  localeToUse,
}: {
  children: React.ReactNode;
  localeToUse: string;
}) => {
  const lDic = await getLocaleDictionary();

  const [storeURL, settings, storeDetails] = await Promise.all(
    [
      getCurrentStoreURL(),
      fetchSettings(),
      getCurrentStoreDetails(),
    ]
  );

  return (
    <>
      <PerformanceOptimizer />
      <NextTopLoader showSpinner={false} color="#000000" height={5} />

      <ProviderLayout
        localization={lDic}
        locale={localeToUse}
        storeURL={storeURL}
        storeDetails={storeDetails}
        settings={settings}
      >
        <HeaderHome />
        {children}
      </ProviderLayout>
    </>
  );
};

export default LayoutData;
