"use client";
import { Dictionary } from "@/app/dictionaries/types";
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
import { useCart } from "@/hooks/useCart";

const ProviderLayout = ({
  children,
  localization,
  locale,
  storeURL,
}: {
  children: React.ReactNode;
  localization: Dictionary;
  locale: string;
  storeURL: string;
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

  const {
    isLoading: isLoadingCart,
    cartDetails,
    fetchCartDetails,
    createCart,
    fetchCartTotal,
  } = useCart();

  const handleSocialLoginParam = useCallback(
    (socialLoginParam: string | null) => {
      if (socialLoginParam === "true") {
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
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    (async () => {
      if (!cartId) {
        await createCart();
      }
      await fetchCartDetails();
    })();

    if (socialLoginParam === "true") {
      broadcast.postMessage({ type: "login" });
    } else {
      setIsReady(true);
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
  }, [
    router,
    searchParams,
    handleSocialLoginParam,
    fetchCustomerInfo,
    createCart,
    fetchCartDetails,
  ]);
  return (
    isReady && (
      <LocalizationProvider
        localization={localization}
        locale={locale}
        storeURL={storeURL}
      >
        <CustomerProvider
          customerInfo={customerInfo}
          isLoggedIn={isLoggedIn}
          isLoading={isLoading}
          fetchCustomerInfo={fetchCustomerInfo}
          setCustomerInfo={setCustomerInfo}
        >
          <CartProvider
            cartDetails={cartDetails}
            isLoading={isLoadingCart}
            fetchCartDetails={fetchCartDetails}
            createCart={createCart}
            fetchCartTotal={fetchCartTotal}
          >
            <WishlistProvider>{children}</WishlistProvider>
          </CartProvider>
        </CustomerProvider>
      </LocalizationProvider>
    )
  );
};

export default ProviderLayout;
