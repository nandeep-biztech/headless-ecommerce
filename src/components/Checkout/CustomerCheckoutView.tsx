"use client";

import { CheckIcon } from "@radix-ui/react-icons";
import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useRouter } from "nextjs-toploader/app";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import { Breadcrumb } from "headless-ui-components/Utilities";
import {
  CheckUserAccount,
  CheckoutPaymentMethod,
  CheckoutShippingMethod,
} from "headless-ui-components/Checkout";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAddress } from "@/hooks/useAddress";
import { useCart } from "@/hooks/useCart";
import * as Checkbox from "@radix-ui/react-checkbox";
import { ApplyDiscount } from "headless-ui-components/Cart";
import { Alert } from "headless-ui-components/Utilities/Alert";
import CustomerAddressList from "./CustomerAddressList";
import GuestAddressForm from "./GuestAddressForm";
import { useCheckout } from "@/hooks/useCheckout";
import { useGTMEvents } from "@/hooks/useGTMEvents";
import { CartAPI } from "headless-api-wrapper-types";
import CheckoutPageSkeleton, {
  PaymentMethodSkeleton,
  ShippingMethodSkeleton,
} from "./CheckoutPageSkeleton";
import CustomerCheckoutSummary from "./CustomerCheckoutSummary";
import {
  generateRedirectUrl,
  isPaymentMethodRedirect,
  PURCHASEORDER,
} from "@/utils/paymentMethods";
import { LoginForm, LoginFormData } from "headless-ui-components/Auth";
import { useSetting } from "@/contexts/SettingContext";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const CustomerCheckoutView = () => {
  const router = useRouter();

  const userAccountTriggerValidationRef = useRef<() => Promise<boolean>>(() =>
    Promise.resolve(true)
  );
  const authUserAddressTriggerValidationRef = useRef<() => Promise<boolean>>(
    () => Promise.resolve(true)
  );
  const shippingTriggerValidationRef = useRef<() => Promise<boolean>>(() =>
    Promise.resolve(true)
  );
  const billingTriggerValidationRef = useRef<() => Promise<boolean>>(() =>
    Promise.resolve(true)
  );
  const shippingMethodTriggerValidationRef = useRef<() => Promise<boolean>>(
    () => Promise.resolve(true)
  );
  const paymentMethodTriggerValidationRef = useRef<() => Promise<boolean>>(() =>
    Promise.resolve(true)
  );

  const [isCheckoutPageValid, setIsCheckoutPageValid] = useState(false);
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [isCheckoutPageInitialized, setIsCheckoutPageInitialized] =
    useState(false);
  const [guestEmail, setGuestEmail] = useState("");

  const checkoutTrackedRef = useRef(false);
  const debouncedCheckEmailRef = useRef<{
    (email: string): void;
    cancel(): void;
  } | null>(null); // Ref for the debounced function

  const { storeURL, localization } = useLocalization();
  const {
    handleLogin,
    alert: loginAlert,
    clearAlert: clearLoginAlert,
  } = useAuthenticate();
  const { guestCheckoutSettings } = useSetting();
  const formLocalization = {
    emailLabel: localization.customer.label.email,
    passwordLabel: localization.customer.label.password,
    showPasswordLabel: localization.customer.label.showPassword,
    forgotPasswordLabel: localization.forgotPassword.forgotYourPassword,
    signInLabel: localization.customer.label.signIn,
  };
  const errorsLocalization = {
    emailRequired: localization.errors.email.required,
    emailInvalid: localization.errors.email.invalid,
    passwordRequired: localization.errors.password.required,
  };

  const {
    shippingAddress,
    billingAddress,
    cartDetails,
    isLoading,
    fetchShippingRates,
    hasCartError,
    shippingRates,
    fetchSavedCartDetails,
    defaultFormValues,
    setShippingMethodState,
    refetchCartTotal,
    shippingMethod,
    paymentMethodCode,
    setPaymentMethodCode,
    poNumber,
    setPoNumber,
    isFetchingShippingRates,
    isProceedToCheckout,
    isFetchingCartSummary,
    refetchCartDetails,
  } = useCartDetails();

  const { orderSummary } = cartDetails;

  const {
    isFetchingPaymentMethods,
    paymentMethods,
    fetchPaymentMethods,
    createOrder,
    orderComment,
    setOrderComment,
    alert: checkoutAlert,
  } = useCheckout();

  const {
    handleCoupon,
    alert: cartAlert,
    clearAlert: clearCartAlert,
  } = useCart();

  const {
    trackBeginCheckoutEvent,
    trackAddShippingInfoEvent,
    trackAddPaymentInfoEvent,
  } = useGTMEvents();

  const {
    isLoggedIn,
    isLoading: isCustomerInfoLoading,
    customerInfo,
  } = useCustomerInfo();
  const { checkCustomerExists, email, setEmail } = useAuthenticate();

  const {
    setSelectedCountry,
    selectedCountry,
    countries,
    states,
    fetchCountries,
    fetchStates,
    alert: addressAlert,
    showAlert,
    clearAlert: clearAddressALert,
  } = useAddress();

  useEffect(() => {
    if (
      !isLoading &&
      !isCustomerInfoLoading &&
      !isLoggedIn &&
      !guestCheckoutSettings.enabled
    ) {
      router.push(`${storeURL}${ROUTES.CART}`);
      return;
    }
    if ((cartDetails.cartCount == 0 || hasCartError) && !isLoading) {
      router.push(`${storeURL}${ROUTES.CART}`);
    }
    if (!isLoading && !isCustomerInfoLoading && !hasCartError) {
      setIsCheckoutPageValid(true);
    }
  }, [
    cartDetails,
    isLoading,
    isCustomerInfoLoading,
    isLoggedIn,
    guestCheckoutSettings.enabled,
  ]);

  useEffect(() => {
    if (isCheckoutPageValid) {
      initializeCheckout();
    }
  }, [isCheckoutPageValid]);

  useEffect(() => {
    if (
      shippingAddress.countryId &&
      selectedCountry !== shippingAddress.countryId
    )
      setSelectedCountry(shippingAddress.countryId);
  }, [shippingAddress.countryId]);

  useEffect(() => {
    (async () => {
      await fetchStates();
    })();
  }, [fetchStates, selectedCountry, shippingAddress.countryId]);

  useEffect(() => {
    if (shippingAddress.countryId) {
      (async () => {
        await fetchShippingRates();
      })();
    }
  }, [
    cartDetails.cartCount,
    shippingAddress.countryId,
    shippingAddress.regionId,
    shippingAddress.postcode,
  ]);

  useEffect(() => {
    (async () => {
      await refetchCartTotal();
      await fetchPaymentMethods();
    })();
  }, [
    shippingMethod.shippingCarrierCode,
    shippingMethod.shippingMethodCode,
    shippingAddress.countryId,
    shippingAddress.regionId,
    shippingAddress.postcode,
    billingAddress.countryId,
    billingAddress.regionId,
    billingAddress.postcode,
  ]);

  useEffect(() => {
    (async () => {
      await fetchPaymentMethods();
    })();
  }, [orderSummary?.grandTotal]);

  useEffect(() => {
    (async () => {
      await refetchCartDetails();
    })();
  }, [orderSummary?.subtotalInclTax]);

  useEffect(() => {
    if (checkoutAlert) {
      showAlert(checkoutAlert.message, checkoutAlert.type);
    }
  }, [checkoutAlert, showAlert]);

  // Track begin checkout event
  useEffect(() => {
    if (
      !checkoutTrackedRef.current &&
      isCheckoutPageValid &&
      isCheckoutPageInitialized &&
      cartDetails.items.length > 0
    ) {
      trackBeginCheckoutEvent(cartDetails.items);
      checkoutTrackedRef.current = true;
    }
  }, [
    isCheckoutPageValid,
    isCheckoutPageInitialized,
    cartDetails.items,
    trackBeginCheckoutEvent,
  ]);

  const handleCountrySelection = async (value: string | number) => {
    if (value) setSelectedCountry(String(value));
  };

  const debouncedCheckEmail = async (email: string) => {
    // Initialize debounced function if not already created
    if (!debouncedCheckEmailRef.current) {
      const _ = (await import("lodash")).default;
      debouncedCheckEmailRef.current = _.debounce(async (email: string) => {
        setGuestEmail(email);
        if (!isLoggedIn && !guestCheckoutSettings.enableGuestCheckoutLogin)
          return;
        const exists = await checkCustomerExists(email);
        if (exists) setEmail(email);
      }, 500);
    }

    debouncedCheckEmailRef.current(email);
  };

  const isFormValid = async () => {
    const validationPromises = [
      !isLoggedIn && userAccountTriggerValidationRef.current?.(),
      !isLoggedIn && shippingTriggerValidationRef.current?.(),
      !isLoggedIn && sameAsShipping
        ? Promise.resolve(true)
        : billingTriggerValidationRef.current?.(),
      isLoggedIn &&
        shippingAddress.addressId &&
        billingAddress.addressId &&
        shippingAddress.addressId !== "0" &&
        billingAddress.addressId !== "0",
      isLoggedIn && authUserAddressTriggerValidationRef.current?.(),
      shippingMethodTriggerValidationRef.current?.(),
      paymentMethodTriggerValidationRef.current?.(),
    ].filter(Boolean);

    if (!validationPromises.length) return;

    const results = await Promise.all(validationPromises);
    return results.every((result) => result);
  };

  const isValidBase64 = (str: string) => {
    try {
      const base64Regex =
        /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
      return base64Regex.test(str);
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const handleProceedToCheckout = async () => {
    const isValid = await isFormValid();
    if (isValid) {
      const customerEmail = isLoggedIn ? customerInfo?.email || "" : guestEmail;
      const response = await createOrder(
        customerEmail,
        sameAsShipping,
        cartDetails.items
      );
      if (response) {
        if (isPaymentMethodRedirect(paymentMethodCode)) {
          const redirectUrl = generateRedirectUrl(paymentMethodCode, response);
          if (redirectUrl !== "") {
            window.location.href = redirectUrl;
          } else {
            showAlert(localization.general.error, "error");
          }
        } else {
          if (
            isValidBase64(response.orderId.toString()) &&
            isValidBase64(response.incrementId.toString())
          ) {
            window.location.href = `${storeURL}${ROUTES.ORDER_SUCCESS}?orderId=${response.orderId}&incrementId=${response.incrementId}`;
          } else {
            const orderId = btoa(response.orderId.toString());
            const incrementId = btoa(response.incrementId.toString());
            window.location.href = `${storeURL}${ROUTES.ORDER_SUCCESS}?orderId=${orderId}&incrementId=${incrementId}`;
          }
        }
      }
    } else showAlert(localization.messages.checkout.formError, "error");
  };

  const handleShippingMethodChange = (
    shippingMethod: CartAPI.ShippingMethod
  ) => {
    setShippingMethodState({ ...shippingMethod });

    // Only fire event if selected method is different from default
    const defaultCarrierCode = defaultFormValues?.shippingCarrierCode || "";
    const defaultMethodCode = defaultFormValues?.shippingMethodCode || "";

    if (
      shippingMethod.shippingCarrierCode !== defaultCarrierCode ||
      shippingMethod.shippingMethodCode !== defaultMethodCode
    ) {
      const selectedRate = shippingRates.find(
        (rate) => rate.carrierCode === shippingMethod.shippingCarrierCode
      );

      if (selectedRate) {
        const carrierTitle =
          selectedRate.carrierTitle || shippingMethod.shippingCarrierCode;
        trackAddShippingInfoEvent(cartDetails.items, carrierTitle);
      }
    }
  };

  const handlePaymentMethodChange = (
    paymentMethodCode: string,
    poNumber?: string
  ) => {
    setPaymentMethodCode(paymentMethodCode);
    setPoNumber(poNumber || "");

    // Track payment info event when user selects a payment method
    if (paymentMethodCode) {
      // Find payment method title from paymentMethods array
      const selectedPaymentMethod = paymentMethods.find(
        (method) => method.code === paymentMethodCode
      );
      const paymentMethodTitle =
        selectedPaymentMethod?.title || paymentMethodCode;

      trackAddPaymentInfoEvent(cartDetails.items, paymentMethodTitle);
    }
  };

  const initializeCheckout = async () => {
    await Promise.all([
      fetchCountries(),
      fetchSavedCartDetails(),
      fetchPaymentMethods(),
    ]).finally(() => {
      setIsCheckoutPageInitialized(true);
    });
  };

  useEffect(() => {
    return () => {
      // Cancel any pending debounced calls
      if (debouncedCheckEmailRef.current) {
        debouncedCheckEmailRef.current.cancel();
      }
    };
  }, []);

  const mergedAlert = cartAlert || addressAlert;
  const mergedClearAlert = cartAlert ? clearCartAlert : clearAddressALert;

  const breadcrumbItems = [
    { label: localization.general.home, href: `${storeURL}` },
    {
      label: localization.checkout.checkout,
      href: `${storeURL}${ROUTES.CHECKOUT}`,
    },
  ];

  const handleLoginFormCheckout = async (
    data: LoginFormData,
    reset: () => void
  ) => {
    await handleLogin(data, reset, `${storeURL}${ROUTES.CHECKOUT}`);
  };

  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      {(!isCheckoutPageValid || !isCheckoutPageInitialized) && (
        <CheckoutPageSkeleton />
      )}
      {isCheckoutPageValid && isCheckoutPageInitialized && (
        <section className="">
          <div className="container">
            <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-10 text-center">
              {localization.checkout.checkout}
            </h2>
            {mergedAlert && (
              <Alert
                message={mergedAlert.message}
                type={mergedAlert.type}
                onClose={mergedClearAlert}
              />
            )}
            <div
              className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 ${
                isProceedToCheckout ? "pointer-events-none" : ""
              }`}
            >
              <div className="border rounded-lg p-3 lg:p-5 h-fit">
                <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
                  {!isLoggedIn
                    ? localization.checkout.shippingAddress
                    : localization.checkout.shippingAndBillingAddress}
                </h3>

                {!isLoggedIn && (
                  <>
                    {email === "" ? (
                      <form>
                        <CheckUserAccount
                          handleEmailChange={debouncedCheckEmail}
                          localization={{
                            emailLabel: localization.customer.label.email,
                            emailRequired: localization.errors.email.required,
                            emailInvalid: localization.errors.email.invalid,
                            emailNotice: localization.checkout.emailNotice,
                            accountAfterCheckout:
                              localization.checkout.accountAfterCheckout,
                            createAccount:
                              localization.registration.createAccount,
                          }}
                          registerUrl={`${storeURL}${ROUTES.REGISTER}`}
                          LinkComponent={Link}
                          triggerValidationRef={userAccountTriggerValidationRef}
                          urlClassName="text-primary font-bold underline underline-offset-2 uppercase mb-4 hover:decoration-transparent transition-all duration-300 ease-in"
                        />
                      </form>
                    ) : (
                      <div className="border-b pb-5">
                        <div className="mt-4">
                          <p className="font-semibold mb-4">
                            You already have an account with us. Sign in or
                            continue as guest.
                          </p>
                        </div>
                        {loginAlert && (
                          <Alert
                            message={loginAlert.message}
                            type={loginAlert.type}
                            onClose={clearLoginAlert}
                          />
                        )}
                        <LoginForm
                          defaultEmail={email}
                          formLabelLocalization={formLocalization}
                          errorsLocalization={errorsLocalization}
                          onSubmit={handleLoginFormCheckout}
                          forgotPasswordLink={`${storeURL}${ROUTES.FORGOT_PASSWORD}`}
                          LinkComponent={Link}
                        />
                      </div>
                    )}
                    <GuestAddressForm
                      sameAsShipping={sameAsShipping}
                      formType="shipping"
                      countries={countries}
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
                    triggerValidationRef={authUserAddressTriggerValidationRef}
                  />
                )}
              </div>

              <div className="*:mb-8">
                <div className="border rounded-lg p-3 lg:p-5 h-fit last:mb-0">
                  <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
                    {localization.checkout.shippingMethod}
                  </h3>
                  {isFetchingShippingRates && <ShippingMethodSkeleton />}
                  {!isFetchingShippingRates && (
                    <CheckoutShippingMethod
                      shippingRates={shippingRates}
                      localization={{
                        noQuotesAvailable:
                          localization.messages.cart.noQuotesAvailable,
                        shippingRequired:
                          localization.checkout.shippingRequired,
                      }}
                      triggerValidationRef={shippingMethodTriggerValidationRef}
                      defaultFormValues={{
                        shippingCarrierCode:
                          defaultFormValues?.shippingCarrierCode || "",
                        shippingMethodCode:
                          defaultFormValues?.shippingMethodCode || "",
                      }}
                      onShippingMethodChange={handleShippingMethodChange}
                    />
                  )}
                </div>

                <div className="border rounded-lg p-3 lg:p-5 h-fit last:mb-0">
                  <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
                    {localization.checkout.paymentMethod}
                  </h3>
                  {(isFetchingPaymentMethods || isFetchingCartSummary) && (
                    <PaymentMethodSkeleton className="space-y-3 pb-5" />
                  )}
                  {!isFetchingPaymentMethods && !isFetchingCartSummary && (
                    <CheckoutPaymentMethod
                      localization={{
                        paymentMethod: localization.checkout.paymentMethod,
                        paymentMethodRequired:
                          localization.checkout.paymentMethodRequired,
                        makeCheckPayable:
                          localization.checkout.makeCheckPayable,
                        sendCheckTo: localization.checkout.sendCheckTo,
                        poNumberRequired: localization.errors.poNumber.required,
                        poNumberLabel: localization.checkout.poNumberLabel,
                      }}
                      paymentMethods={paymentMethods}
                      paymentMethodCode={paymentMethodCode}
                      poNumber={poNumber}
                      triggerValidationRef={paymentMethodTriggerValidationRef}
                      onPaymentMethodChange={handlePaymentMethodChange}
                      isPurchaseOrder={PURCHASEORDER === paymentMethodCode}
                    />
                  )}
                  {!isLoggedIn && (
                    <>
                      <div className="flex items-start mt-4 mb-4 self-start">
                        <Checkbox.Root
                          className="flex size-5 min-w-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                          checked={sameAsShipping}
                          id="sameAsShipping"
                          title={
                            localization.checkout.billingAndShippingAddressSame
                          }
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
                          {localization.checkout.billingAndShippingAddressSame}
                        </label>
                      </div>
                      {!sameAsShipping && (
                        <GuestAddressForm
                          sameAsShipping={sameAsShipping}
                          formType="billing"
                          countries={countries}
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
              <CustomerCheckoutSummary
                isCheckoutPageInitialized={isCheckoutPageInitialized}
                handleProceedToCheckout={handleProceedToCheckout}
                orderComment={orderComment}
                setOrderComment={setOrderComment}
                isFetchingPaymentMethods={isFetchingPaymentMethods}
              />
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default CustomerCheckoutView;
