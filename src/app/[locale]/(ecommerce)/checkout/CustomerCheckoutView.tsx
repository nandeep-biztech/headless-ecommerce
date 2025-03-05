"use client";
import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useRouter } from "next/navigation";

import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useAuthenticate } from "@/hooks/useAuthenticate";

import { Breadcrumb } from "headless-ui-components/Utilities";
import debounce from "lodash/debounce";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import CheckUserAccount from "./CheckUserAccount";
import GuestShippingAddressForm from "./GuestShippingAddressForm";
import CustomerAddressList from "./CustomerAddressList";
import { useAddress } from "@/hooks/useAddress";
import { Alert } from "headless-ui-components/Utilities/Alert";
import CheckoutShippingMethod from "./CheckoutShippingMethod";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const CustomerCheckoutView = () => {
  const router = useRouter();
  const { storeURL, localization } = useLocalization();
  const {
    shippingAddress,
    cartDetails,
    isLoading,
    setShippingAddressState,
    fetchShippingRates,
    hasCartError,
    shippingRates,
    fetchSavedCartDetails,
    fetchShippingSettings,
  } = useCartDetails();
  const [isCheckoutPageValid, setIsCheckoutPageValid] = useState(false);
  const { isLoggedIn, isLoading: isCustomerInfoLoading } = useCustomerInfo();
  const { checkCustomerExists, email, setEmail } = useAuthenticate();

  const {
    setSelectedCountry,
    selectedCountry,
    countries,
    states,
    fetchStates,
    fetchCountries,
    alert,
    showAlert,
    clearAlert,
  } = useAddress();

  useEffect(() => {
    (async () => {
      await fetchCountries();
    })();
  }, [fetchCountries]);

  useEffect(() => {
    (async () => {
      await fetchStates();
    })();
  }, [fetchStates, selectedCountry, shippingAddress.countryId]);

  useEffect(() => {
    if (
      shippingAddress.countryId &&
      selectedCountry !== shippingAddress.countryId
    )
      setSelectedCountry(shippingAddress.countryId);
  }, [shippingAddress.countryId]);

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
    (async () => {
      await fetchSavedCartDetails();
      await fetchShippingSettings();
    })();
  }, [fetchSavedCartDetails, fetchShippingSettings]);

  const handleCountrySelection = async (
    value: string | number,
    setShippingAddress = true
  ) => {
    setSelectedCountry(String(value));
    if (setShippingAddress)
      setShippingAddressState({ countryId: String(value) });
  };

  const debouncedCheckEmail = useCallback(
    debounce(async (email: string) => {
      const exists = await checkCustomerExists(email);
      if (exists) setEmail(email);
    }, 500),
    []
  );

  useEffect(() => {
    if ((cartDetails.cartCount == 0 || hasCartError) && !isLoading) {
      router.push(`${storeURL}${ROUTES.CART}`);
    }
    if (!isLoading && !isCustomerInfoLoading && !hasCartError) {
      setIsCheckoutPageValid(true);
    }
  }, [cartDetails, isLoading, isCustomerInfoLoading]);

  const breadcrumbItems = [
    { label: localization.general.home, href: `${storeURL}` },
    {
      label: localization.checkout.checkout,
      href: `${storeURL}${ROUTES.CHECKOUT}`,
    },
  ];

  useEffect(() => {
    if (email !== "") {
      router.push(
        `${storeURL}${ROUTES.LOGIN}?redirect=${storeURL}${
          ROUTES.CHECKOUT
        }&email=${email}&alert_type=info&alert_message=${encodeURIComponent(
          localization.checkout.emailExists
        )}`
      );
    }
  }, [email]);

  if (!isCheckoutPageValid) {
    return null;
  }

  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section className="">
        <div className="container container-small">
          <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-10 text-center">
            {localization.checkout.checkout}
          </h2>
          {alert && (
            <Alert
              message={alert.message}
              type={alert.type}
              onClose={clearAlert}
            />
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <div className="border rounded-lg p-3 lg:p-5 h-fit">
              <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
                Shipping Address
              </h3>

              {!isLoggedIn && (
                <>
                  <form>
                    <CheckUserAccount
                      handleEmailChange={debouncedCheckEmail}
                      localization={{
                        emailLabel: localization.customer.label.email,
                        emailInvalid: localization.errors.email.invalid,
                        emailNotice: localization.checkout.emailNotice,
                        accountAfterCheckout:
                          localization.checkout.accountAfterCheckout,
                        createAccount: localization.registration.createAccount,
                      }}
                    />
                  </form>
                  <GuestShippingAddressForm
                    countries={countries}
                    states={states}
                    handleCountrySelection={handleCountrySelection}
                  />
                </>
              )}
              {isLoggedIn && (
                <CustomerAddressList
                  countries={countries}
                  states={states}
                  handleCountrySelection={handleCountrySelection}
                  showAlert={showAlert}
                />
              )}
            </div>
            <CheckoutShippingMethod
              shippingRates={shippingRates}
              localization={{
                noQuotesAvailable: localization.messages.cart.noQuotesAvailable,
                shippingMethod: localization.checkout.shippingMethod,
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomerCheckoutView;
