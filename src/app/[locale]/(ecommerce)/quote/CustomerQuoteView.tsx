"use client";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { Breadcrumb, TaxOptions } from "headless-ui-components/Utilities";
import Link from "next/link";
import React, { useEffect } from "react";
import QuotePageSkeleton from "./QuotePageSkeleton";
import { useQuoteDetails } from "@/contexts/QuoteContext";
import EmptyCart from "../cart/EmptyCart";
import { useRouter } from "next/navigation";
import CustomerQuote from "./CustomerQuote";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import Image from "next/image";
import { useQuote } from "@/hooks/useQuote";
import { QuoteAPI } from "headless-api-wrapper-types";
import { Button } from "headless-ui-components/Utilities/Button";
import { AddNewAddressForm } from "headless-ui-components/Account";
import { useAddress } from "@/hooks/useAddress";
import {
  addNewAddressErrorLocalization,
  addNewAddressFormLocalization,
} from "@/app/[locale]/(ecommerce)/customer/account/(my-account)/address/addressLocalization";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { CheckUserAccount } from "headless-ui-components/Checkout";
import { useAuthenticate } from "@/hooks/useAuthenticate";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const CustomerQuoteView = () => {
  const router = useRouter();
  const { storeURL, localization } = useLocalization();
  const { isLoading, quoteDetails } = useQuoteDetails();
  const { isLoggedIn } = useCustomerInfo();

  const { setEmail } = useAuthenticate();

  const {
    handleQuantityChange,
    removeItemFromQuote,
    itemsBeingUpdated,
    isItemRemoving,
    clearCustomerQuote,
    isClearQuoteLoading,
    isQuantityUpdating,
    updateQuantity,
    itemQuantities,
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

  const handleCountrySelection = async (value: string | number) => {
    setSelectedCountry(String(value));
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

  const handleSubmitQuote = async () => {};

  const hasItems = quoteDetails?.items?.length > 0;
  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section className="mb-10">
        <div className="container">
          <h1 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-10 text-center">
            {localization.quote.quoteCart}
          </h1>
          {isLoading && <QuotePageSkeleton />}
          {!isLoading && !hasItems && (
            <EmptyCart
              handleContinueShopping={handleContinueShopping}
              emptyMessage={localization.quote.emptyQuote}
            />
          )}
          {!isLoading && hasItems && (
            <div className="flex flex-wrap">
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
                  }}
                  handleQuantityChange={handleQuantityChange}
                  handleItemAction={handleCartItemAction}
                  itemsBeingUpdated={itemsBeingUpdated}
                  isItemRemoving={isItemRemoving}
                  storeURL={storeURL}
                  displayPrice={TaxOptions.EXCLUDING_TAX}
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
                      <span>{localization.quote.clearQuote}</span>
                    </Button>

                    <Button
                      title={localization.quote.updateQuote}
                      className="flex justify-center items-center w-full md:w-auto !px-6 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900 md:min-w-48"
                      onClick={updateQuantity}
                      spinnerTextColorClassName="*:!text-slate-900"
                      loading={isQuantityUpdating}
                      disabled={
                        isClearQuoteLoading ||
                        isQuantityUpdating ||
                        itemQuantities === null
                      }
                    >
                      <i className="fa fa-refresh mr-2 text-sm"></i>
                      <span>{localization.quote.updateQuote}</span>
                    </Button>
                  </div>
                </div>
              </div>
              <div className="w-full mt-5 xl:mt-0 xl:w-[440px] xl:ps-8">
                <div className="p-5 rounded-lg">
                  <h2 className="text-xl 2xl:text-3xl border-b mb-5 pb-5 font-medium">
                    {localization.checkout.shippingAddress}
                  </h2>
                  {!isLoggedIn && (
                    <div className="border-b pb-5">
                      <form>
                        <CheckUserAccount
                          handleEmailChange={(email) => setEmail(email)}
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
                  />
                  <div className="w-full">
                    <button
                      title={localization.quote.submitQuote}
                      className="btn-common btn-primary w-full uppercase"
                      onClick={handleSubmitQuote}
                    >
                      <span>{localization.quote.submitQuote}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default CustomerQuoteView;
