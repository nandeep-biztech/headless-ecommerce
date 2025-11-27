import CurrencyLanguageSkeleton from "@/components/Header/CurrencyLanguageSkeleton";
import { useLocalization } from "@/contexts/LocalizationContext";
import { Store } from "@/types/common.types";
import { generateLanguageHref } from "@/utils/helpers";
import { WidgetAPI } from "headless-api-wrapper-types";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { startTransition, useEffect, useState } from "react";
import Cookies from "js-cookie";
import { fetchClient } from "@/lib/fetchClient";
import { API_ROUTES } from "@/constants/apiRoutes";
import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useLogoContext } from "@/contexts/LogoContext";
import AccountInfo from "@/components/Header/AccountInfo";
import { useCustomerInfo } from "@/contexts/CustomerContext";

interface HeaderRightContentProps {
  headerData: WidgetAPI.GetHeaderInfoResponse;
  storeConfigurations: Store[];
}

const CurrencySelection = dynamic(
  () =>
    import("headless-ui-components/Header").then(
      (mod) => mod.CurrencySelection
    ),
  {
    ssr: false,
  }
);

const LanguageSelection = dynamic(
  () =>
    import("headless-ui-components/Header").then(
      (mod) => mod.LanguageSelection
    ),
  {
    ssr: false,
    loading: () => <CurrencyLanguageSkeleton />,
  }
);

const HeaderRightContent = ({
  headerData,
  storeConfigurations,
}: HeaderRightContentProps) => {
  const pathname = usePathname();
  const { storeURL, storeDetails } = useLocalization();
  const { setIsDrawerOpen } = useLogoContext();
  const { refetchCartDetails } = useCartDetails();
  const { updateCustomerInfo } = useCustomerInfo();
  const [selectedCurrency, setSelectedCurrency] = useState<string>(
    Cookies.get("CURRENT_CURRENCY") || ""
  );

  // Generate href for language selection
  const getLanguageHref = (item: WidgetAPI.LanguageAvailable) => {
    return generateLanguageHref(
      item,
      pathname,
      storeDetails,
      storeConfigurations
    );
  };
  const languageData = headerData?.data?.language ?? {
    available: [],
    defaultStoreCode: "",
  };
  const currencyData = headerData?.data?.currency ?? {
    available: [],
    default: "",
  };

  const handleCurrencySelection = (
    currencyCode: string,
    reloadPage: boolean = true,
    refetchCart: boolean = false
  ) => {
    startTransition(() => {
      Cookies.set("CURRENT_CURRENCY", currencyCode, {
        path: "/",
        expires: 365,
      });
      setSelectedCurrency(currencyCode);
    });

    (async () => {
      try {
        await fetchClient
          .endpoint(API_ROUTES.CHANGE_CURRENCY)
          .post({ currencyCode });

        if (reloadPage) {
          window.location.reload();
        } else if (refetchCart) {
          await refetchCartDetails();
        }
      } catch (error) {
        console.error(error);
      }
    })();
  };

  useEffect(() => {
    updateCustomerInfo?.();
  }, [updateCustomerInfo]);
  return (
    <div className="flex items-center">
      <div className="hidden xl:flex items-center gap-x-4 *:pe-4 *:border-r">
        {languageData.available.length > 1 && (
          <LanguageSelection
            ImageComponent={Image}
            LinkComponent={Link}
            type="desktop"
            language={languageData}
            currentStoreDetails={storeDetails}
            getLanguageHref={getLanguageHref}
          />
        )}
        {currencyData.available.length > 1 && (
          <CurrencySelection
            currency={currencyData}
            LinkComponent={Link}
            type="desktop"
            onCurrencySelect={handleCurrencySelection}
            selectedCurrency={selectedCurrency}
            homeLink={`${storeURL}${ROUTES.HOME}`}
          />
        )}
      </div>
      <AccountInfo setIsDrawerOpen={setIsDrawerOpen} />
    </div>
  );
};

export default HeaderRightContent;
