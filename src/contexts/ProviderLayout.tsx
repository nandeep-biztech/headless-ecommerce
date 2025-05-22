"use client";
import { Dictionary } from "@/app/dictionaries/types";
import { LocalizationProvider } from "@/contexts/LocalizationContext";
import React, { useCallback, useEffect, useState } from "react";
import { CustomerProvider } from "./CustomerContext";
import { useRouter, useSearchParams } from "next/navigation";
import { AUTH_BROADHCAST_CHANNEL, LOCAL_STORAGE_KEY } from "@/constants/customer";
import { useCustomer } from "@/hooks/useCustomer";
import { WishlistProvider } from "./WishlistContext";
import { CartProvider } from "./CartContext";
import { LogoProvider } from "./LogoContext";
import { SettingsAPI, WidgetAPI } from "headless-api-wrapper-types";
import { SettingProvider } from "./SettingContext";
import { QuoteProvider } from "./QuoteContext";
import { createCustomerCart } from "@/actions/cart";
import { StoreDetails } from "@/utils/cookies";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

const ProviderLayout = ({
  children,
  localization,
  locale,
  storeURL,
  storeDetails,
  logo,
  settings,
}: {
  children: React.ReactNode;
  localization: Dictionary;
  locale: string;
  storeURL: string;
  storeDetails: StoreDetails | null;
  logo: WidgetAPI.Logo | null;
  settings: SettingsAPI.SettingsResponse;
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

  const handleSocialLoginParam = useCallback(
    (socialLoginParam: string | null) => {
      if (socialLoginParam === "true") {
        localStorage.setItem(LOCAL_STORAGE_KEY.IS_LOGGED_IN, 'true');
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

    broadcast.onmessage = (
      messageEvent: MessageEvent<{ type: "login" | "logout" }>
    ) => {
      const { type: eventType } = messageEvent.data;
      if (["login", "logout"].includes(eventType)) {
        window.location.reload();
      }
    };

    return () => {
      broadcast.close();
    };
  }, [router, searchParams, handleSocialLoginParam, fetchCustomerInfo]);
  console.log(settings.data, "settings.data GD")
  return (
    isReady && (
      <SettingProvider settings={settings}>
        <GoogleReCaptchaProvider
          reCaptchaKey={settings.data?.captcha?.reCaptchaSiteKey ?? ""}
          scriptProps={{
            async: false,
            defer: false,
            appendTo: "head",
            nonce: undefined
          }}
        >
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
                <CartProvider>
                  <WishlistProvider>
                    <QuoteProvider>{children}</QuoteProvider>
                  </WishlistProvider>
                </CartProvider>
              </CustomerProvider>
            </LocalizationProvider>
          </LogoProvider>
        </GoogleReCaptchaProvider>
      </SettingProvider>
    )
  );
};

export default ProviderLayout;
