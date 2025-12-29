"use client";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { API_ROUTES } from "@/constants/apiRoutes";
import {
  AUTH_BROADHCAST_CHANNEL,
  LOCAL_STORAGE_KEY,
} from "@/constants/customer";
import { ROUTES } from "@/constants/route";
import { CartProvider } from "@/contexts/CartContext";
import { CustomerProvider } from "@/contexts/CustomerContext";
import { LocalizationProvider } from "@/contexts/LocalizationContext";
import { LogoProvider } from "@/contexts/LogoContext";
import { QuoteProvider } from "@/contexts/QuoteContext";
import { SettingProvider } from "@/contexts/SettingContext";
import { WishlistProvider } from "@/contexts/WishlistContext";
import { useCart } from "@/hooks/useCart";
import { useCustomer } from "@/hooks/useCustomer";
import { useRecaptcha } from "@/hooks/useRecaptcha";
import { Store } from "@/types/common.types";
import { Dictionary, SettingsAPI, WidgetAPI } from "headless-api-wrapper-types";
import { DesignerOverlayProvider } from "headless-form-based/contexts";
import { AppConfigProvider } from "headless-ui-components/contexts";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect } from "react";
import ScrollToTop from "@/components/ScrollToTop";

const ProviderLayout = ({
  children,
  localization,
  locale,
  storeURL,
  storeDetails,
  logo,
  settings,
  isPrintingPage,
}: {
  children: React.ReactNode;
  localization: Dictionary;
  locale: string;
  storeURL: string;
  storeDetails: Store | null;
  logo: WidgetAPI.Logo | null;
  settings: SettingsAPI.SettingsResponse;
  isPrintingPage: boolean;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    isLoggedIn,
    customerInfo,
    isLoading,
    fetchCustomerInfo,
    setCustomerInfo,
  } = useCustomer();

  const { createCart } = useCart();

  // Initialize reCAPTCHA (handles lazy loading automatically)
  useRecaptcha(settings.data?.captcha?.reCaptchaSiteKey, isPrintingPage);

  const handleSocialLoginParam = useCallback(
    (socialLoginParam: string | null) => {
      if (socialLoginParam === "true") {
        localStorage.setItem(LOCAL_STORAGE_KEY.IS_LOGGED_IN, "true");
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.delete("socialLogin");
        router.replace(`?${newSearchParams.toString()}`);
      }
    },
    [router, searchParams]
  );

  useEffect(() => {
    const socialLoginParam = searchParams.get("socialLogin");
    const broadcast = new BroadcastChannel(AUTH_BROADHCAST_CHANNEL);

    handleSocialLoginParam(socialLoginParam);
    fetchCustomerInfo();

    if (socialLoginParam === "true") {
      broadcast.postMessage({ type: "login" });
    } else {
      (async () => {
        await createCart(false);
      })();
    }

    const handleMessage = (
      messageEvent: MessageEvent<{ type: "login" | "logout" }>
    ) => {
      const { type: eventType } = messageEvent.data;
      if (["login", "logout"].includes(eventType)) {
        window.location.reload();
      }
    };

    broadcast.onmessage = handleMessage;

    // Add beforeunload event listener to close the channel for bfcache compatibility
    const handleBeforeUnload = () => {
      broadcast.close();
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      broadcast.close();
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [router, searchParams, handleSocialLoginParam, fetchCustomerInfo]);
  return (
    <SettingProvider settings={settings}>
      <LogoProvider logo={logo}>
        <LocalizationProvider
          localization={localization}
          locale={locale}
          storeURL={storeURL}
          storeDetails={storeDetails}
        >
          <CustomerProvider
            customerInfo={customerInfo}
            isLoggedIn={isLoggedIn}
            isLoading={isLoading}
            fetchCustomerInfo={fetchCustomerInfo}
            setCustomerInfo={setCustomerInfo}
          >
            <AppConfigProvider
              API_ROUTES={API_ROUTES}
              ROUTES={ROUTES}
              router={router}
              searchParams={searchParams}
              localization={localization}
              storeURL={storeURL}
              LinkComponent={Link}
              ImageComponent={Image}
              defaultImagePath={DEFAULT_IMAGE_PATH}
            >
              <CartProvider>
                <WishlistProvider>
                  <QuoteProvider>
                    <DesignerOverlayProvider>
                      {children}
                      {!isPrintingPage && <ScrollToTop />}
                    </DesignerOverlayProvider>
                  </QuoteProvider>
                </WishlistProvider>
              </CartProvider>
            </AppConfigProvider>
          </CustomerProvider>
        </LocalizationProvider>
      </LogoProvider>
    </SettingProvider>
  );
};

export default ProviderLayout;
