"use client";

import { LocalizationProvider } from "@/contexts/LocalizationContext";
import React, { useCallback, useEffect, useState } from "react";
import { CustomerProvider } from "./CustomerContext";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AUTH_BROADHCAST_CHANNEL,
  LOCAL_STORAGE_KEY,
} from "@/constants/customer";
import { useCustomer } from "@/hooks/useCustomer";
import { WishlistProvider } from "./WishlistContext";
import { CartProvider } from "./CartContext";
import { LogoProvider } from "./LogoContext";
import { Dictionary, SettingsAPI, WidgetAPI } from "headless-api-wrapper-types";
import { SettingProvider } from "./SettingContext";
import { QuoteProvider } from "./QuoteContext";
import { createCustomerCart } from "@/actions/cart";
import { Store } from "@/types/common.types";
import { DesignerOverlayProvider } from "./DesignerOverlayContext";
import { useRecaptcha } from "@/hooks/useRecaptcha";
import { AppConfigProvider } from "headless-ui-components";
import { API_ROUTES } from "@/constants/apiRoutes";
import { ROUTES } from "@/constants/route";
import Link from "next/link";
import Image from "next/image";
import { DEFAULT_IMAGE_PATH } from "@/constants";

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
  const [isReady, setIsReady] = useState(false);
  const {
    isLoggedIn,
    customerInfo,
    isLoading,
    fetchCustomerInfo,
    setCustomerInfo,
  } = useCustomer();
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
        await createCustomerCart(false);
        setIsReady(true);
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

  if (!isReady) return null;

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
