"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { useCallback, useEffect, useState } from "react";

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

import debounce from "lodash/debounce";
import CartSummarySkeleton, {
  FullSummarySkeleton,
} from "./CartSummarySkeleton";
import TotalPrice from "./TotalPrice";
import {
  DisplayFullTaxSummary,
  DisplayOrderTotalWithoutTax,
  TaxOptions,
} from "headless-ui-components/Utilities";
import TaxSummary from "./TaxSummary";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/route";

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
    cartTaxSettings,
    defaultFormValues,
    fetchShippingSettings,
    fetchSavedCartDetails,
    refetchCartTotal,
    shippingMethod,
    shippingAddress,
    fetchShippingRates,
  } = useCartDetails();

  const { storeURL, localization } = useLocalization();
  const router = useRouter();

  const debouncedPostcodeUpdate = useCallback(
    debounce((updatedFormData) => {
      setShippingAddressState({ postcode: updatedFormData.postcode });
    }, 500),
    []
  );

  const debouncedRegionUpdate = useCallback(
    debounce((updatedFormData) => {
      setShippingAddressState({ region: updatedFormData.region });
    }, 500),
    []
  );

  const handleProceedToCheckout = () => {
    router.push(`${storeURL}${ROUTES.CHECKOUT}`);
  };

  const handleFieldChange = async (
    field: CartShippingFormFieldType,
    value: string,
    formData: CartShippingFormData
  ) => {
    const { shippingMethodCode, shippingCarrierCode, ...updatedFormData } =
      formData;

    switch (field) {
      case "countryId":
        setShippingAddressState({ countryId: value });
        setSelectedCountry(value);
        break;
      case "regionId":
        setShippingAddressState({ regionId: value });
        break;
      case "region":
        debouncedRegionUpdate(updatedFormData);
        break;
      case "postcode":
        debouncedPostcodeUpdate(updatedFormData);
        break;
      case "shippingMethodCode":
      case "shippingCarrierCode":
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
      await fetchShippingSettings();
      setDisplayShippingForm(true);
    })();
  }, [fetchSavedCartDetails, fetchShippingSettings]);

  useEffect(() => {
    (async () => {
      await refetchCartTotal();
    })();
  }, [shippingMethod, shippingAddress]);

  useEffect(() => {
    (async () => {
      await fetchShippingRates();
    })();
  }, [
    shippingAddress.countryId,
    shippingAddress.regionId,
    shippingAddress.postcode,
  ]);

  const generateShippingMessage = (text: string, title: string): string => {
    if (text) {
      const match = text.match(/\((.*?)\)/);
      return match ? `${title} (${match[1]})` : title;
    }
    return title;
  };

  return (
    <div className="w-full mt-5 xl:mt-0 xl:w-[440px] xl:ps-8">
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
                      defaultFormValues={{
                        ...defaultFormValues,
                        regionId: defaultFormValues?.regionId?.toString()
                      }}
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
                {orderSummary && (
                  <div className="bg-white rounded-md my-8 md:my-12">
                    <TotalPrice
                      className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0"
                      titleClassName="flex-1 border-r"
                      priceClassName="w-28 text-right break-all"
                      price={orderSummary.subtotal}
                      inclTaxPrice={orderSummary.subtotalInclTax}
                      displayPrice={
                        cartTaxSettings?.subtotal || TaxOptions.EXCLUDING_TAX
                      }
                      localization={{
                        priceTitle: localization.cart.subtotal,
                        exclTaxPriceTitle:
                          localization.cart.subTotalExclTaxPriceTitle,
                        inclTaxPriceTitle:
                          localization.cart.subTotalInclTaxPriceTitle,
                      }}
                    />

                    <TotalPrice
                      className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0"
                      titleClassName="flex-1 border-r"
                      priceClassName="w-28 text-right break-all"
                      price={orderSummary.shippingAmount}
                      inclTaxPrice={orderSummary.shippingInclTax}
                      displayPrice={
                        cartTaxSettings?.shipping || TaxOptions.EXCLUDING_TAX
                      }
                      localization={{
                        priceTitle: localization.cart.shipping,
                        exclTaxPriceTitle: generateShippingMessage(
                          orderSummary.shippingTitle,
                          localization.cart.shippingExclTaxPriceTitle
                        ),

                        inclTaxPriceTitle: generateShippingMessage(
                          orderSummary.shippingTitle,
                          localization.cart.shippingInclTaxPriceTitle
                        ),
                      }}
                    />
                    <TaxSummary
                      displayFullTaxSummary={
                        cartTaxSettings?.fullSummary || DisplayFullTaxSummary.NO
                      }
                      taxDetails={orderSummary.taxDetails}
                      taxTitle={localization.cart.tax}
                    />

                    {orderSummary?.discount !== 0 && (
                      <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                        <p className="flex-1 border-r">
                          {orderSummary.couponTitle ||
                            localization.cart.discount}
                        </p>
                        <p className="w-28 text-right break-all">
                          {orderSummary.discountAmount}
                        </p>
                      </div>
                    )}
                    <TotalPrice
                      className="flex *:font-bold text-lg *:lg:text-xl *:leading-8 *:p-2.5 *:border-b *:last:border-b-0"
                      titleClassName="flex-1 border-r"
                      priceClassName="w-28 text-right break-all"
                      price={orderSummary.grandTotal}
                      inclTaxPrice={orderSummary.grandTotalInclTax}
                      displayPrice={
                        cartTaxSettings?.grandtotal ||
                        DisplayOrderTotalWithoutTax.NO
                      }
                      localization={{
                        priceTitle: localization.cart.orderTotal,
                        exclTaxPriceTitle:
                          localization.cart.orderTotalExclTaxPriceTitle,
                        inclTaxPriceTitle:
                          localization.cart.orderTotalInclTaxPriceTitle,
                      }}
                      displayType="yes_no"
                    />
                  </div>
                )}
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
