"use client";
import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useRouter } from "next/navigation";

import { useCustomerInfo } from "@/contexts/CustomerContext";
import Link from "next/link";
import { Breadcrumb } from "headless-ui-components/Utilities";
import { useCallback, useEffect, useState } from "react";
import CheckUserAccount from "./CheckUserAccount";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import debounce from "lodash/debounce";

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
              <form>
                {!isLoggedIn && (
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
                )}
                <div className="mb-4">
                  <label
                    className="md:text-lg mb-1.5 block"
                    htmlFor="First Name"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    name="First Name"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomerCheckoutView;
