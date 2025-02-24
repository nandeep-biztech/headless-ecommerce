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
import CartSummarySkeleton from "./CartSummarySkeleton";

interface CustomerCartSummaryProps {
  handleCoupon: (
    data: CartAPI.ApplyCouponRequest,
    reset: () => void,
    isCouponApplied: boolean
  ) => void;
}

const CustomerCartSummary = ({ handleCoupon }: CustomerCartSummaryProps) => {
  const {
    countries,
    fetchCountries,
    states,
    fetchStates,
    fetchShippingSettings,
  } = useAddress();
  const {
    cartDetails: { orderSummary },
    isFetchingCartSummary,
    setShippingAddressState,
    setShippingMethodState,
    shippingRates,
    hasCartError,
  } = useCartDetails();

  const { localization } = useLocalization();
  const [isTaxExpanded, setIsTaxExpanded] = useState(false);

  const debouncedPostcodeUpdate = useCallback(
    debounce((updatedFormData) => {
      setShippingAddressState(updatedFormData);
    }, 500),
    []
  );

  const handleFieldChange = async (
    field: CartShippingFormFieldType,
    value: string,
    formData: CartShippingFormData
  ) => {
    if (
      field === "countryId" ||
      field === "shippingMethodCode" ||
      field === "shippingCarrierCode"
    ) {
      localStorage.setItem("cartShippingData", JSON.stringify(formData));
    }
    const { shippingMethodCode, shippingCarrierCode, ...updatedFormData } =
      formData;

    switch (field) {
      case "countryId":
        setShippingAddressState(updatedFormData);
        fetchStates(value);
        break;
      case "regionId":
        setShippingAddressState(updatedFormData);
        break;
      case "region":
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
      await fetchShippingSettings();
    })();
  }, [fetchCountries, fetchShippingSettings]);

  const savedShippingData = localStorage.getItem("cartShippingData");
  let parsedData: CartShippingFormData = {
    countryId: "",
    regionId: "",
    region: "",
    postcode: "",
    shippingMethodCode: "",
    shippingCarrierCode: "",
  };

  if (savedShippingData) {
    parsedData = { ...parsedData, ...JSON.parse(savedShippingData) };
  }

  const hasTaxBreakdown =
    orderSummary?.taxDetails?.tax && orderSummary.taxDetails.tax.length > 0;

  return (
    <div className="w-full mt-5 xl:mt-0 xl:w-[440px] xl:ps-8">
      <div className="bg-lightbg p-5 rounded-lg">
        <h2 className="text-xl 2xl:text-3xl border-b mb-5 pb-5 font-medium">
          {localization.general.summary}
        </h2>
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
              <CartShippingForm
                defaultFormValues={parsedData}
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
                  postalCodePlaceholder: localization.placeholders.postalCode,
                }}
                isFetchingCartSummary={isFetchingCartSummary}
              />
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
                <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                  <p className="flex-1 border-r">
                    {localization.cart.subtotal}
                  </p>
                  <p className="w-28 text-right break-all">{orderSummary.subtotal}</p>
                </div>
                <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                  <h4 className="flex-1 border-r">
                    {orderSummary.shippingTitle || localization.cart.shipping}
                  </h4>
                  <h4 className="w-28 text-right break-all">
                    {orderSummary.shippingAmount}
                  </h4>
                </div>
                <div
                  className={`flex justify-between items-center ${
                    hasTaxBreakdown ? "cursor-pointer" : ""
                  } *:text-lightgray *:lg:text-lg *:leading-8 *:p-2.5 ${
                    !isTaxExpanded && "border-b"
                  }`}
                  onClick={() => {
                    if (hasTaxBreakdown) setIsTaxExpanded(!isTaxExpanded);
                  }}
                >
                  <p className={`flex-1 ${!isTaxExpanded && "border-r"}`}>
                    {orderSummary.taxDetails?.title || localization.cart.tax}
                  </p>
                  <p className="w-28 text-right break-all">
                    {orderSummary.taxDetails?.value}
                    {hasTaxBreakdown && (
                      <span className="ml-2 text-sm">
                        {isTaxExpanded ? (
                          <i className="fa fa-chevron-up" />
                        ) : (
                          <i className="fa fa-chevron-down" />
                        )}
                      </span>
                    )}
                  </p>
                </div>
                {isTaxExpanded && hasTaxBreakdown && (
                  <div className="*:p-2.5">
                    {orderSummary.taxDetails.tax.map((taxItem, index) => (
                      <div
                        className="flex w-full *:text-gray-600 *:lg:text-lg *:leading-8 last:border-b"
                        key={index}
                      >
                        <p className="flex-1">
                          {taxItem.title} ({taxItem.percent}%)
                        </p>
                        <p className="w-28 text-right break-all">{taxItem.taxAmount}</p>
                      </div>
                    ))}
                  </div>
                )}
                {orderSummary?.discountAmount !== 0 && (
                  <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                    <p className="flex-1 border-r">
                      {orderSummary.couponTitle || localization.cart.discount}
                    </p>
                    <p className="w-28 text-right break-all">
                      {orderSummary.discountAmount}
                    </p>
                  </div>
                )}
                <div className="flex *:font-bold text-lg *:lg:text-xl *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                  <p className="flex-1 border-r">
                    {localization.cart.orderTotal}
                  </p>
                  <p className="w-28 text-right break-all">{orderSummary.grandTotal}</p>
                </div>
              </div>
            )}
            {!hasCartError && (
              <div className="w-full">
                <button
                  title={localization.cart.checkout}
                  className="btn-common btn-primary w-full uppercase"
                >
                  <span>{localization.cart.checkout}</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CustomerCartSummary;
