"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { CheckIcon, ChevronDownIcon } from "@radix-ui/react-icons";
import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useRouter } from "next/navigation";

import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useAuthenticate } from "@/hooks/useAuthenticate";

import { Breadcrumb, TaxOptions } from "headless-ui-components/Utilities";
import debounce from "lodash/debounce";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import CheckUserAccount from "./CheckUserAccount";

import { useAddress } from "@/hooks/useAddress";
import { useCart } from "@/hooks/useCart";
import * as Checkbox from "@radix-ui/react-checkbox";

import { ApplyDiscount, MiniCartItems } from "headless-ui-components/Cart";
import { Alert } from "headless-ui-components/Utilities/Alert";

import CheckoutPaymentMethod from "./CheckoutPaymentMethod";
import CheckoutShippingMethod from "./CheckoutShippingMethod";
import CustomerAddressList from "./CustomerAddressList";
import GuestAddressForm from "./GuestAddressForm";
import { useCheckout } from "@/hooks/useCheckout";
import { CartAPI } from "headless-api-wrapper-types";
import CheckoutPageSkeleton, {
  PaymentMethodSkeleton,
  ShippingMethodSkeleton,
} from "./CheckoutPageSkeleton";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import Image from "next/image";
import MinicartSkeleton from "../cart/MinicartSkeleton";
import CartTotals from "@/components/CartTotals";
import CartSummarySkeleton from "../cart/CartSummarySkeleton";
import { useSetting } from "@/contexts/SettingContext";
import { Button } from "headless-ui-components/Utilities/Button";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const CustomerCheckoutView = () => {
  const router = useRouter();

  const userAccountTriggerValidationRef = useRef<() => Promise<boolean>>(null);
  const authUserAddressTriggerValidationRef =
    useRef<() => Promise<boolean>>(null);
  const shippingTriggerValidationRef = useRef<() => Promise<boolean>>(null);
  const billingTriggerValidationRef = useRef<() => Promise<boolean>>(null);
  const shippingMethodTriggerValidationRef =
    useRef<() => Promise<boolean>>(null);
  const paymentMethodTriggerValidationRef =
    useRef<() => Promise<boolean>>(null);

  const [isCheckoutPageValid, setIsCheckoutPageValid] = useState(false);
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [isCheckoutPageInitialized, setIsCheckoutPageInitialized] =
    useState(false);
  const [guestEmail, setGuestEmail] = useState("");

  const { cartTaxSettings } = useSetting();

  const { storeURL, localization } = useLocalization();

  const {
    isFetchingCartSummary,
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
    setPaymentMethodCode,
    isFetchingShippingRates,
    isProceedToCheckout,
  } = useCartDetails();

  const { orderSummary } = cartDetails;

  const {
    isFetchingPaymentMethods,
    paymentMethods,
    fetchPaymentMethods,
    createOrder,
    setOrderComment,
    orderComment,
  } = useCheckout();

  const {
    handleCoupon,
    alert: cartAlert,
    clearAlert: clearCartAlert,
  } = useCart();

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
    if ((cartDetails.cartCount == 0 || hasCartError) && !isLoading) {
      router.push(`${storeURL}${ROUTES.CART}`);
    }
    if (!isLoading && !isCustomerInfoLoading && !hasCartError) {
      setIsCheckoutPageValid(true);
    }
  }, [cartDetails, isLoading, isCustomerInfoLoading]);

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
    shippingAddress.countryId,
    shippingAddress.regionId,
    shippingAddress.postcode,
  ]);

  useEffect(() => {
    (async () => {
      await refetchCartTotal();
    })();
  }, [
    shippingMethod,
    shippingAddress.countryId,
    shippingAddress.regionId,
    shippingAddress.postcode,
    billingAddress.countryId,
    billingAddress.regionId,
    billingAddress.postcode,
  ]);

  const handleCountrySelection = async (value: string | number) => {
    setSelectedCountry(String(value));
  };

  const debouncedCheckEmail = useCallback(
    debounce(async (email: string) => {
      setGuestEmail(email);
      const exists = await checkCustomerExists(email);
      if (exists) setEmail(email);
    }, 500),
    []
  );

  const isFormValid = async () => {
    const validationPromises = [
      !isLoggedIn && userAccountTriggerValidationRef.current?.(),
      !isLoggedIn && shippingTriggerValidationRef.current?.(),
      !isLoggedIn && sameAsShipping
        ? Promise.resolve(true)
        : billingTriggerValidationRef.current?.(),
      isLoggedIn && shippingAddress.addressId && billingAddress.addressId,
      isLoggedIn && authUserAddressTriggerValidationRef.current?.(),
      shippingMethodTriggerValidationRef.current?.(),
      paymentMethodTriggerValidationRef.current?.(),
    ].filter(Boolean);

    if (!validationPromises.length) return;

    const results = await Promise.all(validationPromises);
    return results.every((result) => result);
  };

  const handleProceedToCheckout = async () => {
    const isValid = await isFormValid();
    if (isValid) {
      const customerEmail = isLoggedIn ? customerInfo?.email || "" : guestEmail;
      const response = await createOrder(customerEmail, sameAsShipping);
      if (response) {
        window.location.href = `${storeURL}${ROUTES.ORDER_SUCCESS}?orderId=${response.orderId}&incrementId=${response.incrementId}`;
      }
    } else showAlert(localization.messages.checkout.formError, "error");
  };

  const handleShippingMethodChange = (
    shippingMethod: CartAPI.ShippingMethod
  ) => {
    setShippingMethodState({ ...shippingMethod });
  };

  const handlePaymentMethodChange = (paymentMethodCode: string) => {
    setPaymentMethodCode(paymentMethodCode);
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

  const mergedAlert = cartAlert || addressAlert;
  const mergedClearAlert = cartAlert ? clearCartAlert : clearAddressALert;

  const breadcrumbItems = [
    { label: localization.general.home, href: `${storeURL}` },
    {
      label: localization.checkout.checkout,
      href: `${storeURL}${ROUTES.CHECKOUT}`,
    },
  ];

  const canPlaceOrder =
    shippingRates.length > 0 &&
    !isLoading &&
    !isFetchingCartSummary &&
    !isFetchingShippingRates;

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
                  {localization.checkout.shippingAddress}
                </h3>

                {!isLoggedIn && (
                  <>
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
                        triggerValidationRef={userAccountTriggerValidationRef}
                      />
                    </form>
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
                  {isFetchingPaymentMethods && (
                    <PaymentMethodSkeleton className="space-y-3 pb-5" />
                  )}
                  {!isFetchingPaymentMethods && (
                    <CheckoutPaymentMethod
                      localization={{
                        paymentMethod: localization.checkout.paymentMethod,
                        paymentMethodRequired:
                          localization.checkout.paymentMethodRequired,
                      }}
                      paymentMethods={paymentMethods}
                      triggerValidationRef={paymentMethodTriggerValidationRef}
                      onPaymentMethodChange={handlePaymentMethodChange}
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
              <div className="md:col-start-2 md:col-end-3 md:row-start-1 xl:col-start-3">
                <div className="bg-lightbg p-5 rounded-lg">
                  <h3 className="text-xl 2xl:text-3xl border-b mb-5 pb-5 font-medium">
                    Summary
                  </h3>
                  <Accordion.Root
                    className="w-full border-b pb-5"
                    type="single"
                    defaultValue="item-1"
                    collapsible
                  >
                    <Accordion.Item value="item-1">
                      <Accordion.Header>
                        <Accordion.Trigger
                          title="2 Items in Cart"
                          className="group flex justify-between w-full text-left text-lg lg:text-xl font-medium focus:outline-none border-b pb-5 data-[state=closed]:border-none data-[state=closed]:pb-0"
                        >
                          <span>{cartDetails.cartCount} Items in Cart</span>
                          <ChevronDownIcon
                            className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                            aria-hidden
                          />
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content className="max-h-[370px] overflow-y-auto scrollbar overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                        {isLoading && (
                          <MinicartSkeleton className="flex-grow h-full overflow-y-auto pt-8 scrollbar *:mb-6" />
                        )}
                        {!isLoading && (
                          <MiniCartItems
                            className="pt-8 *:mb-6"
                            itemContainerClassName="flex items-center last:mb-0"
                            cartDetails={cartDetails}
                            defaultImage={DEFAULT_IMAGE_PATH}
                            ImageComponent={Image}
                            LinkComponent={Link}
                            displaySingleQtyPrice={false}
                            localization={{
                              exclTaxPriceTitle:
                                localization.cart.exclTaxPriceTitle,
                              qty: localization.orderDetails.qty,
                            }}
                            storeURL={storeURL}
                            displayPrice={
                              cartTaxSettings?.price || TaxOptions.EXCLUDING_TAX
                            }
                          />
                        )}
                      </Accordion.Content>
                    </Accordion.Item>
                  </Accordion.Root>
                  {(isFetchingCartSummary || !isCheckoutPageInitialized) && (
                    <CartSummarySkeleton className="w-full mt-5" />
                  )}
                  {!isFetchingCartSummary && isCheckoutPageInitialized && (
                    <CartTotals className="bg-white rounded-md mt-5" />
                  )}
                </div>
                <div className="my-8">
                  <label
                    className="md:text-lg mb-1.5 block"
                    htmlFor="order-comment"
                  >
                    Order Comment
                  </label>
                  <textarea
                    id="order-comment"
                    name="order-comment"
                    className="w-full h-28 rounded-lg border focus:border-primary outline-none px-4 py-2 resize-none"
                    value={orderComment}
                    onChange={(e) => setOrderComment(e.target.value)}
                  />
                </div>
                <div className="w-full">
                  <Button
                    className="btn-common btn-primary w-full uppercase transition-all duration-300 ease-in flex justify-center items-center gap-x-1"
                    loading={isProceedToCheckout}
                    disabled={!canPlaceOrder}
                    title="Place Order"
                    onClick={handleProceedToCheckout}
                  >
                    <span>Place Order</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default CustomerCheckoutView;
