"use client";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useAddress } from "@/hooks/useAddress";
import { useCart } from "@/hooks/useCart";
import { QuoteView } from "headless-rfq/Quote";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useLocalization } from "@/contexts/LocalizationContext";
import { ROUTES } from "@/constants/route";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { useRouter } from "next/navigation";
import EmptyCart from "@/components/Cart/EmptyCart";
import {
  addNewAddressErrorLocalization,
  addNewAddressFormLocalization,
} from "@/components/Address/addressLocalization";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import { LoginFormData } from "headless-ui-components/Auth/Login";
import { useAccountAddress } from "@/hooks/useAccountAddress";

const CustomerQuoteView = () => {
  const router = useRouter();
  const {
    isLoggedIn,
    customerInfo,
    isLoading: customerInfoLoading,
  } = useCustomerInfo();
  const { storeURL, localization } = useLocalization();
  const { shippingAddress, setShippingAddressState } = useCart();
  const [isLoadingAddress, setIsLoadingAddress] = useState(true);

  const {
    checkCustomerExists,
    email,
    setEmail,
    handleLogin,
    alert: loginAlert,
    clearAlert: clearLoginAlert,
  } = useAuthenticate();

  const { fetchCustomerAddress, customerAddress } =
    useAccountAddress({
      isDefault: 1,
    });

  useEffect(() => {
    if (isLoggedIn && !customerInfoLoading) {
      (async () => {
        await fetchCustomerAddress(1, 1);
        setIsLoadingAddress(false);
      })();
    }
    if (!isLoggedIn && !customerInfoLoading) {
      setIsLoadingAddress(false);
    }
  }, [isLoggedIn, customerInfoLoading]);

  useEffect(() => {
    if (customerAddress && customerAddress[0]) {
      setShippingAddressState(customerAddress[0]);
    }
  }, [customerAddress, setShippingAddressState]);

  const {
    countries,
    states,
    fetchCountries,
    fetchStates,
    selectedCountry,
    setSelectedCountry,
    defaultCountry,
  } = useAddress();

  useEffect(() => {
    fetchCountries();
  }, []);

  useEffect(() => {
    (async () => {
      await fetchStates();
    })();
  }, [fetchStates, selectedCountry]);

  const handleLoginForm = async (data: LoginFormData, reset: () => void) => {
    await handleLogin(data, reset, `${storeURL}${ROUTES.QUOTE}`);
  };

  return (
    <QuoteView
      isLoggedIn={isLoggedIn}
      customerInfo={customerInfo}
      isLoadingAddress={isLoadingAddress}
      email={email}
      setEmail={setEmail}
      defaultAddress={customerAddress[0]}
      checkCustomerExists={checkCustomerExists}
      shippingAddress={shippingAddress}
      setShippingAddressState={setShippingAddressState}
      setSelectedCountry={setSelectedCountry}
      LinkComponent={Link}
      ImageComponent={Image}
      EmptyCart={() => (
        <EmptyCart
          handleContinueShopping={() =>
            router.push(`${storeURL}${ROUTES.HOME}`)
          }
          emptyMessage={localization.quote.emptyQuote}
        />
      )}
      DEFAULT_IMAGE_PATH={DEFAULT_IMAGE_PATH}
      countries={countries}
      states={states}
      defaultCountry={defaultCountry}
      addNewAddressFormLocalization={addNewAddressFormLocalization}
      addNewAddressErrorLocalization={addNewAddressErrorLocalization}
      loginAlert={loginAlert}
      clearLoginAlert={clearLoginAlert}
      handleLoginForm={handleLoginForm}
    />
  );
};

export default CustomerQuoteView;
