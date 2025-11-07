"use client";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useAddress } from "@/hooks/useAddress";
import { useCart } from "@/hooks/useCart";
import { QuoteView } from "headless-rfq";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import { useLocalization } from "@/contexts/LocalizationContext";
import { ROUTES } from "@/constants/route";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { useRouter } from "next/navigation";
import EmptyCart from "@/components/Cart/EmptyCart";
import { addNewAddressErrorLocalization, addNewAddressFormLocalization } from "@/components/Address/addressLocalization";

const AddonCustomerQuoteView = () => {
  const router = useRouter();
  const { isLoggedIn, customerInfo } = useCustomerInfo();
  const { storeURL, localization } = useLocalization();
  const { shippingAddress, setShippingAddressState } = useCart();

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

  return (
    <QuoteView
      isLoggedIn={isLoggedIn}
      customerInfo={customerInfo}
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
    />
  );
};

export default AddonCustomerQuoteView;
