"use client";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { Breadcrumb, TaxOptions } from "headless-ui-components/Utilities";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import QuotePageSkeleton, { QuoteItemsSkeleton } from "./QuotePageSkeleton";
import { useQuoteDetails } from "@/contexts/QuoteContext";
import EmptyCart from "@/components/Cart/EmptyCart";
import { useRouter } from "nextjs-toploader/app";
import { CustomerQuote } from "headless-ui-components/Quote";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import Image from "next/image";
import { useQuote } from "@/hooks/useQuote";
import { QuoteAPI } from "headless-api-wrapper-types";
import { Button } from "headless-ui-components/Utilities/Button";
import {
  AddAddressFormData,
  AddNewAddressForm,
} from "headless-ui-components/Account";
import { useAddress } from "@/hooks/useAddress";
import {
  addNewAddressErrorLocalization,
  addNewAddressFormLocalization,
} from "@/components/Address/addressLocalization";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { CheckUserAccount } from "headless-ui-components/Checkout";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { useCart } from "@/hooks/useCart";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const CustomerQuoteView = () => {
  const router = useRouter();

  const userAccountTriggerValidationRef = useRef<() => Promise<boolean>>(() =>
    Promise.resolve(true)
  );
  const shippingTriggerValidationRef = useRef<() => Promise<boolean>>(() =>
    Promise.resolve(true)
  );

  const { storeURL, localization } = useLocalization();
  const { isLoading, quoteDetails, refetchQuoteDetails } = useQuoteDetails();
  const { isLoggedIn, customerInfo } = useCustomerInfo();

  const [guestEmail, setGuestEmail] = useState("");

  const { shippingAddress, setShippingAddressState } = useCart();

  const {
    handleQuantityChange,
    removeItemFromQuote,
    itemsBeingUpdated,
    isItemRemoving,
    isQuantityUpdating,
    updateQuantity,
    itemQuantities,
    clearAlert,
    alert,
    isQuoteSubmitting,
    createQuote,
    validateQuoteQuantity,
    clearCustomerQuote,
    isClearQuoteLoading,
    handleAlertFromQuery,
  } = useQuote();

  const {
    countries,
    states,
    fetchCountries,
    fetchStates,
    selectedCountry,
    setSelectedCountry,
    defaultCountry,
  } = useAddress();
  const breadcrumbItems = [
    { label: localization.general.home, href: `${storeURL}` },
    {
      label: localization.quote.quote,
      href: `${storeURL}${ROUTES.QUOTE}`,
    },
  ];
  const handleContinueShopping = () => {
    router.push(`${storeURL}${ROUTES.HOME}`);
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  useEffect(() => {
    (async () => {
      await fetchStates();
    })();
  }, [fetchStates, selectedCountry]);

  useEffect(() => {
    handleAlertFromQuery();
    refetchQuoteDetails();
  }, []);

  const handleCountrySelection = async (value: string | number) => {
    setSelectedCountry(String(value));
    setShippingAddressState({ countryId: String(value) });
  };
  const handleRegionSelection = async (value: string | number) => {
    setShippingAddressState({ regionId: String(value) });
  };

  const isFormValid = async () => {
    const validationPromises = [
      !isLoggedIn && userAccountTriggerValidationRef.current?.(),
      shippingTriggerValidationRef.current?.(),
    ].filter(Boolean);

    if (!validationPromises.length) return;

    const results = await Promise.all(validationPromises);
    return results.every((result) => result);
  };

  const handleCartItemAction = async (
    item: QuoteAPI.QuoteItem,
    actionType: string
  ) => {
    switch (actionType) {
      case "delete":
        await removeItemFromQuote(item.itemId);
        break;
      default:
        console.warn("Unknown action type:", actionType);
    }
  };

  const handleFieldChange = async (
    field: string,
    formData: AddAddressFormData
  ) => {
    if (field !== "countryId" && field !== "regionId") {
      const updatedFormData = {
        ...formData,
        street: Array.isArray(formData.street)
          ? formData.street.filter((s): s is string => s !== undefined)
          : [formData.street],
      };
      setShippingAddressState(updatedFormData);
    }
  };

  const handleSubmitQuote = async () => {
    const isValid = await isFormValid();
    if (isValid) {
      const customerEmail = isLoggedIn ? customerInfo?.email || "" : guestEmail;
      await createQuote(customerEmail, shippingAddress);
    }
  };

  const generateEditQuoteLink = (item: QuoteAPI.QuoteItem) => {
    return `${storeURL}/${item.urlKey}?quote_item_id=${item.itemId}`;
  };

  const hasItems = quoteDetails?.items?.length > 0;
  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section className="mb-10">
        <div className="container">
          {alert && (
            <Alert
              message={alert.message}
              type={alert.type}
              onClose={clearAlert}
            />
          )}
          <h1 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-10 text-center">
            {localization.quote.quoteCart}
          </h1>

          {!isLoading && !hasItems && (
            <EmptyCart
              handleContinueShopping={handleContinueShopping}
              emptyMessage={localization.quote.emptyQuote}
            />
          )}
          {isLoading && !hasItems && <QuotePageSkeleton />}
          <div
            className={`flex flex-wrap ${
              isQuoteSubmitting ? "pointer-events-none" : ""
            }`}
          >
            {isLoading && hasItems && <QuoteItemsSkeleton />}

            {!isLoading && hasItems && (
              <div className="flex-1">
                <CustomerQuote
                  quoteDetails={quoteDetails}
                  defaultImage={DEFAULT_IMAGE_PATH}
                  ImageComponent={Image}
                  LinkComponent={Link}
                  localization={{
                    productHeader: localization.cart.item,
                    priceHeader: localization.cart.price,
                    quantityHeader: localization.cart.quantity,
                    subtotalHeader: localization.cart.subtotal,
                    edit: localization.cart.edit,
                    delete: localization.cart.delete,
                    quantityRequired: localization.errors.general.required,
                    minQuantity: localization.errors.general.minNumber.replace(
                      "{min}",
                      "0"
                    ),
                  }}
                  handleQuantityChange={handleQuantityChange}
                  handleItemAction={handleCartItemAction}
                  itemsBeingUpdated={itemsBeingUpdated}
                  isItemRemoving={isItemRemoving}
                  storeURL={storeURL}
                  displayPrice={TaxOptions.EXCLUDING_TAX}
                  validateQuoteQuantity={validateQuoteQuantity}
                  generateEditQuoteLink={generateEditQuoteLink}
                />
                <div className="flex flex-wrap justify-between mt-5 max-[767px]:gap-y-2 xl:gap-y-2 2xl:gap-y-0">
                  <div className="max-[767px]:w-full">
                    <button
                      title={localization.general.continueShopping}
                      className="btn btn-primary uppercase bg-transparent w-full md:w-auto !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                      onClick={handleContinueShopping}
                    >
                      <i className="fa fa-chevron-left mr-2 text-sm"></i>
                      <span>{localization.general.continueShopping}</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-x-3 w-full md:w-auto max-[767px]:gap-y-2">
                    <Button
                      title={localization.quote.clearQuote}
                      className="flex justify-center items-center w-full md:w-auto !px-6 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900 md:min-w-48"
                      onClick={clearCustomerQuote}
                      spinnerTextColorClassName="*:!text-slate-900"
                      loading={isClearQuoteLoading}
                      disabled={isClearQuoteLoading || isQuantityUpdating}
                    >
                      <span
                        className={`${isClearQuoteLoading ? "opacity-0" : ""}`}
                      >
                        {localization.quote.clearQuote}
                      </span>
                    </Button>
                    <Button
                      title={localization.quote.updateQuote}
                      className="flex justify-center items-center w-full md:w-auto !px-6 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900 md:min-w-48"
                      onClick={updateQuantity}
                      spinnerTextColorClassName="*:!text-slate-900"
                      loading={isQuantityUpdating}
                      disabled={isQuantityUpdating || itemQuantities === null}
                    >
                      <i
                        className={`fa fa-refresh mr-2 text-sm ${
                          isQuantityUpdating ? "opacity-0" : ""
                        }`}
                      ></i>
                      <span
                        className={`${isQuantityUpdating ? "opacity-0" : ""}`}
                      >
                        {localization.quote.updateQuote}
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            )}
            {hasItems && (
              <div className="w-full mt-5 xl:mt-0 xl:w-[540px] xl:ps-8">
                <div className="p-5 rounded-lg">
                  <h2 className="text-xl 2xl:text-3xl border-b mb-5 pb-5 font-medium">
                    {localization.checkout.shippingAddress}
                  </h2>
                  {!isLoggedIn && (
                    <div className="border-b pb-5">
                      <form>
                        <CheckUserAccount
                          handleEmailChange={(email) => setGuestEmail(email)}
                          localization={{
                            emailLabel: localization.customer.label.email,
                            emailRequired: localization.errors.email.required,
                            emailInvalid: localization.errors.email.invalid,
                            accountAfterCheckout:
                              localization.checkout.accountAfterCheckout,
                            createAccount:
                              localization.registration.createAccount,
                          }}
                          LinkComponent={Link}
                          triggerValidationRef={userAccountTriggerValidationRef}
                        />
                      </form>
                    </div>
                  )}
                  <AddNewAddressForm
                    className="py-4"
                    formFieldContainerClassName="grid grid-cols-1 gap-7"
                    displayDefaultBillingCheckbox={false}
                    displayDefaultShippingCheckbox={false}
                    addressDetails={[]}
                    countries={countries}
                    states={states}
                    defaultCountry={defaultCountry}
                    localization={addNewAddressFormLocalization(localization)}
                    errorLocalization={addNewAddressErrorLocalization(
                      localization
                    )}
                    onCountrySelection={handleCountrySelection}
                    onStateSelection={handleRegionSelection}
                    onFieldChange={handleFieldChange}
                    triggerValidationRef={shippingTriggerValidationRef}
                  />
                  <div className="w-full">
                    <Button
                      className="btn-common btn-primary w-full uppercase transition-all duration-300 ease-in flex justify-center items-center gap-x-1"
                      loading={isQuoteSubmitting}
                      disabled={isLoading}
                      title={localization.quote.submitQuote}
                      onClick={handleSubmitQuote}
                    >
                      <span
                        className={`${isQuoteSubmitting ? "opacity-0" : ""}`}
                      >
                        {localization.quote.submitQuote}
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomerQuoteView;
