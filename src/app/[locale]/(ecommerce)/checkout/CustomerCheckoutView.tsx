"use client";
import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useRouter } from "next/navigation";

import {
  addNewAddressErrorLocalization,
  addNewAddressFormLocalization,
} from "@/app/[locale]/(ecommerce)/customer/account/(my-account)/address/addressLocalization";

import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useAddress } from "@/hooks/useAddress";
import { useAuthenticate } from "@/hooks/useAuthenticate";

import {
  AddAddressFormData,
  AddNewAddressForm,
} from "headless-ui-components/Account";
import { Breadcrumb } from "headless-ui-components/Utilities";
import debounce from "lodash/debounce";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import CheckUserAccount from "./CheckUserAccount";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const CustomerCheckoutView = () => {
  const router = useRouter();
  const { storeURL, localization } = useLocalization();
  const { cartDetails, isLoading } = useCartDetails();
  const [isCheckoutPageValid, setIsCheckoutPageValid] = useState(false);
  const { isLoggedIn, isLoading: isCustomerInfoLoading } = useCustomerInfo();
  const { checkCustomerExists, email, setEmail } = useAuthenticate();
  const { shippingAddress, setShippingAddressState, fetchShippingRates } =
    useCartDetails();

  const {
    setSelectedCountry,
    selectedCountry,
    countries,
    states,
    fetchStates,
    fetchCountries,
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
  }, [fetchStates, selectedCountry]);

  useEffect(() => {
    if (cartDetails.cartCount == 0 && !isLoading) {
      router.push(`${storeURL}${ROUTES.CART}`);
    }
    if (!isLoading && !isCustomerInfoLoading) {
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

  const debouncedCheckEmail = useCallback(
    debounce(async (email: string) => {
      const exists = await checkCustomerExists(email);
      if (exists) setEmail(email);
    }, 500),
    []
  );

  const handleCountrySelection = async (value: string | number) => {
    setSelectedCountry(String(value));
    setShippingAddressState({ countryId: String(value) });
  };

  const debouncedPostcodeUpdate = useCallback(
    debounce((value) => {
      setShippingAddressState({ postcode: value });
    }, 500),
    []
  );

  const debouncedRegionUpdate = useCallback(
    debounce((value: string | number) => {
      setShippingAddressState({ region: String(value) });
    }, 500),
    []
  );

  const handleFieldChange = async (
    field: string,
    formData: AddAddressFormData
  ) => {
    if (field === "postcode") {
      debouncedPostcodeUpdate(formData.postcode);
    }
    if (field !== "countryId" && field !== "region" && field !== "postcode")
      setShippingAddressState({ ...formData });
  };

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
                  <AddNewAddressForm
                    className="px-5 py-4"
                    formFieldContainerClassName="grid grid-cols-1 gap-7"
                    displayDefaultBillingCheckbox={false}
                    displayDefaultShippingCheckbox={false}
                    addressDetails={shippingAddress}
                    countries={countries}
                    states={states}
                    localization={addNewAddressFormLocalization(localization)}
                    errorLocalization={addNewAddressErrorLocalization(
                      localization
                    )}
                    onCountrySelection={handleCountrySelection}
                    onStateSelection={debouncedRegionUpdate}
                    onFieldChange={handleFieldChange}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomerCheckoutView;
