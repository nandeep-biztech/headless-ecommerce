"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { useEffect, useState, useRef } from "react";

import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useAddress } from "@/hooks/useAddress";
import { CartAPI } from "headless-api-wrapper-types";

import {
  CartShippingFormFieldType,
  CartShippingForm,
  CartShippingFormData,
  ApplyDiscount,
} from "headless-ui-components/Cart";

import CartSummarySkeleton, {
  FullSummarySkeleton,
} from "./CartSummarySkeleton";

import { useRouter } from "nextjs-toploader/app";
import { ROUTES } from "@/constants/route";
import CartTotals from "@/components/CartTotals";

interface CustomerCartSummaryProps {
  handleCoupon: (
    data: CartAPI.ApplyCouponRequest,
    reset: () => void,
    isCouponApplied: boolean
  ) => void;
}

const CustomerCartSummary = ({ handleCoupon }: CustomerCartSummaryProps) => {
  const [displayShippingForm, setDisplayShippingForm] = useState(false);
  const {
    countries,
    fetchCountries,
    states,
    fetchStates,
    setSelectedCountry,
    selectedCountry,
  } = useAddress();
  const {
    cartDetails: { orderSummary },
    isFetchingCartSummary,
    setShippingAddressState,
    setShippingMethodState,
    shippingRates,
    hasCartError,
    defaultFormValues,
    fetchSavedCartDetails,
    refetchCartTotal,
    shippingMethod,
    shippingAddress,
    fetchShippingRates,
  } = useCartDetails();

  const { storeURL, localization } = useLocalization();
  const router = useRouter();
  const debouncedUpdateRef = useRef<{
    (updatedFormData: {
      countryId: string;
      regionId: string | number | undefined;
      region: string;
      postcode: string;
    }): void;
    cancel(): void;
  } | null>(null); // Ref for the debounced function

  const handleProceedToCheckout = () => {
    router.push(`${storeURL}${ROUTES.CHECKOUT}`);
  };

  const handleFieldChange = async (
    field: CartShippingFormFieldType,
    formData: CartShippingFormData
  ) => {
    const { shippingMethodCode, shippingCarrierCode, ...updatedFormData } =
      formData;

    const newShippingAddressState = {
      countryId: updatedFormData.countryId,
      regionId: updatedFormData.regionId,
      region: updatedFormData.region,
      postcode: updatedFormData.postcode,
    };
    if (updatedFormData.countryId === "") return;
    if (selectedCountry !== updatedFormData.countryId)
      setSelectedCountry(updatedFormData.countryId);

    // Initialize debounced function if not already created
    if (!debouncedUpdateRef.current) {
      const _ = (await import("lodash")).default;
      debouncedUpdateRef.current = _.debounce((updatedFormData) => {
        setShippingAddressState({ ...updatedFormData });
      }, 500);
    }

    switch (field) {
      case "countryId":
      case "regionId":
        setShippingAddressState({
          ...newShippingAddressState,
        });
        break;
      case "region":
        debouncedUpdateRef.current(newShippingAddressState);
        break;
      case "postcode":
        debouncedUpdateRef.current(newShippingAddressState);
        break;
      case "shippingMethodCode":
      case "shippingCarrierCode":
        setShippingAddressState({
          ...newShippingAddressState,
        });
        setShippingMethodState({
          shippingCarrierCode: shippingMethodCode,
          shippingMethodCode: shippingCarrierCode,
        });
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    (async () => {
      await fetchCountries();
    })();
  }, [fetchCountries]);

  useEffect(() => {
    (async () => {
      await fetchStates();
    })();
  }, [fetchStates, selectedCountry]);

  useEffect(() => {
    (async () => {
      await fetchSavedCartDetails();
      setDisplayShippingForm(true);
    })();
  }, [fetchSavedCartDetails]);

  useEffect(() => {
    (async () => {
      if (
        shippingMethod.shippingCarrierCode !== "" &&
        shippingMethod.shippingMethodCode !== ""
      )
        await refetchCartTotal();
    })();
  }, [
    shippingMethod.shippingCarrierCode,
    shippingMethod.shippingMethodCode,
    shippingAddress.countryId,
    shippingAddress.regionId,
    shippingAddress.postcode,
  ]);

  useEffect(() => {
    (async () => {
      await fetchShippingRates();
    })();
  }, [
    shippingAddress.countryId,
    shippingAddress.regionId,
    shippingAddress.postcode,
  ]);

  useEffect(() => {
    return () => {
      // Cancel any pending debounced calls
      if (debouncedUpdateRef.current) {
        debouncedUpdateRef.current.cancel();
      }
    };
  }, []);

  return (
    <div className="w-full mt-5 xl:mt-0 xl:w-[540px] xl:ps-8">
      <div className="bg-lightbg p-5 rounded-lg">
        <h2 className="text-xl 2xl:text-3xl border-b mb-5 pb-5 font-medium">
          {localization.general.summary}
        </h2>
        {!displayShippingForm && <FullSummarySkeleton />}
        {displayShippingForm && (
          <>
            <Accordion.Root
              className="w-full"
              type="single"
              defaultValue="item-1"
              collapsible
            >
              <Accordion.Item
                value="item-1"
                className="border-b pb-5 mb-5 overflow-hidden"
              >
                <Accordion.Header>
                  <Accordion.Trigger
                    title={localization.cart.cartEstimatedShippingTax}
                    className="group flex justify-between w-full text-left text-lg lg:text-xl font-medium focus:outline-none"
                  >
                    <h3>{localization.cart.cartEstimatedShippingTax}</h3>
                    <ChevronDownIcon
                      className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                      aria-hidden
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                  <p className="text-lightgray mb-4 pt-4">
                    {localization.general.cartEstimatedShippingTaxDescription}
                  </p>
                  {displayShippingForm && (
                    <CartShippingForm
                      defaultFormValues={defaultFormValues}
                      countries={countries}
                      states={states}
                      shippingRates={shippingRates}
                      onFieldChange={handleFieldChange}
                      localization={{
                        countryFieldLabel: localization.cart.countryLabel,
                        regionFieldLabel: localization.cart.regionLabel,
                        countryPlaceholder: localization.placeholders.country,
                        regionPlaceholder: localization.placeholders.region,
                        emptyDropdownPlaceholder:
                          localization.placeholders.emptyDropdown,
                        postalCodeLabel: localization.cart.postalCodeLabel,
                        applyDiscountCode: localization.cart.applyDiscountCode,
                        applyDiscount: localization.cart.applyDiscount,
                        discountCodeLabel: localization.cart.discountCodeLabel,
                        regionTextFieldPlaceholder:
                          localization.placeholders.regionTextField,
                        postalCodePlaceholder:
                          localization.placeholders.postalCode,
                        noQuotesAvailable:
                          localization.messages.cart.noQuotesAvailable,
                      }}
                    />
                  )}
                </Accordion.Content>
              </Accordion.Item>
            </Accordion.Root>
            <ApplyDiscount
              localization={{
                applyDiscountCode: localization.cart.applyDiscountCode,
                discountCodeLabel: localization.cart.discountCodeLabel,
                applyDiscount: localization.cart.applyDiscount,
                cancelCoupon: localization.cart.cancelCoupon,
                couponCodeRequired:
                  localization.errors.couponCode.couponCodeRequired,
              }}
              couponCode={orderSummary?.couponCode}
              onSubmit={handleCoupon}
            />
            {isFetchingCartSummary && <CartSummarySkeleton />}
            {!isFetchingCartSummary && (
              <>
                <CartTotals />
                {!hasCartError && (
                  <div className="w-full">
                    <button
                      title={localization.cart.checkout}
                      className="btn-common btn-primary w-full uppercase"
                      onClick={handleProceedToCheckout}
                    >
                      <span>{localization.cart.checkout}</span>
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CustomerCartSummary;
