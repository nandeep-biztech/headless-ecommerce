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
import { useCallback, useEffect, useRef, useState } from "react";
import CheckUserAccount from "./CheckUserAccount";

import { useAddress } from "@/hooks/useAddress";
import { useCart } from "@/hooks/useCart";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { ApplyDiscount } from "headless-ui-components/Cart";
import { Alert } from "headless-ui-components/Utilities/Alert";

import CheckoutPaymentMethod from "./CheckoutPaymentMethod";
import CheckoutShippingMethod from "./CheckoutShippingMethod";
import CustomerAddressList from "./CustomerAddressList";
import GuestAddressForm from "./GuestAddressForm";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const CustomerCheckoutView = () => {
  const shippingTriggerValidationRef = useRef<() => Promise<boolean>>(null);
  const billingTriggerValidationRef = useRef<() => Promise<boolean>>(null);
  const shippingMethodTriggerValidationRef =
    useRef<() => Promise<boolean>>(null);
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

  const { handleCoupon } = useCart();
  const [isCheckoutPageValid, setIsCheckoutPageValid] = useState(false);
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const { isLoggedIn, isLoading: isCustomerInfoLoading } = useCustomerInfo();
  const { checkCustomerExists, email, setEmail } = useAuthenticate();
  const { orderSummary } = cartDetails;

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

  const handleExternalValidation = async () => {
    if (
      !shippingTriggerValidationRef.current ||
      (!billingTriggerValidationRef.current && !sameAsShipping) ||
      !shippingMethodTriggerValidationRef.current ||
      shippingRates.length === 0
    ) {
      return;
    }
    const isValidShippingAddress =
      await shippingTriggerValidationRef.current?.();
    const isValidBillingAddress = await billingTriggerValidationRef.current?.();
    const isValidShippingMethod =
      await shippingMethodTriggerValidationRef.current?.();
    if (
      isValidShippingAddress &&
      (isValidBillingAddress || sameAsShipping) &&
      isValidShippingMethod
    ) {
      console.log("form is valid");
    } else {
      console.log("form is not valid");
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
                {localization.checkout.shippingAddress}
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
                      registerUrl={`${storeURL}${ROUTES.REGISTER}`}
                    />
                  </form>
                  <GuestAddressForm
                    sameAsShipping={sameAsShipping}
                    formType="shipping"
                    countries={countries}
                    states={states}
                    handleCountrySelection={handleCountrySelection}
                    triggerValidationRef={shippingTriggerValidationRef}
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
            <div className="*:mb-8">
              <CheckoutShippingMethod
                shippingRates={shippingRates}
                localization={{
                  noQuotesAvailable:
                    localization.messages.cart.noQuotesAvailable,
                  shippingMethod: localization.checkout.shippingMethod,
                }}
                triggerValidationRef={shippingMethodTriggerValidationRef}
              />
              <div className="border rounded-lg p-3 lg:p-5 h-fit last:mb-0">
                <CheckoutPaymentMethod
                  localization={{
                    paymentMethod: localization.checkout.paymentMethod,
                  }}
                />
                {!isLoggedIn && (
                  <>
                    <div className="flex items-start mt-4 mb-4">
                      <Checkbox.Root
                        className="flex size-5 min-w-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                        checked={sameAsShipping}
                        id="sameAsShipping"
                        title="My billing and shipping address are the same"
                        onCheckedChange={() => {
                          setSameAsShipping(!sameAsShipping);
                        }}
                      >
                        <Checkbox.Indicator>
                          <CheckIcon />
                        </Checkbox.Indicator>
                      </Checkbox.Root>
                      <label
                        className="pl-2 !leading-6 cursor-pointer lg:text-lg text-lightgray"
                        htmlFor="sameAsShipping"
                      >
                        My billing and shipping address are the same
                      </label>
                    </div>
                    {!sameAsShipping && (
                      <GuestAddressForm
                        sameAsShipping={sameAsShipping}
                        formType="billing"
                        countries={countries}
                        states={states}
                        handleCountrySelection={handleCountrySelection}
                        triggerValidationRef={billingTriggerValidationRef}
                      />
                    )}
                  </>
                )}

                <ApplyDiscount
                  containerClassName="pb-5"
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
              </div>
            </div>
            <div className="w-full">
              <button
                title="Proceed To checkout"
                className="btn-common btn-primary w-full uppercase transition-all duration-300 ease-in"
                onClick={handleExternalValidation}
              >
                <span>Place Order</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomerCheckoutView;
