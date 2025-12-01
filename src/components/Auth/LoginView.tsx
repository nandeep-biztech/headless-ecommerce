"use client";

import { useLocalization } from "@/contexts/LocalizationContext";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import { useCustomer } from "@/hooks/useCustomer";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { LoginForm, LoginFormData } from "headless-ui-components/Auth/Login";
import React, { useEffect, useState } from "react";
import { useRouter } from "nextjs-toploader/app";
import { ROUTES } from "@/constants/route";
import Link from "next/link";
import SocialView from "./SocialView";
import { useSetting } from "@/contexts/SettingContext";

const LoginView = ({
  isFormInDisableGuestCheckoutPopup = false,
  setIsDisableGuestCheckoutOpen,
}: {
  isFormInDisableGuestCheckoutPopup?: boolean;
  setIsDisableGuestCheckoutOpen?: (isOpen: boolean) => void;
}) => {
  const { socialSettings } = useSetting();
  const { isLoggedIn } = useCustomer();
  const router = useRouter();
  const { localization, storeURL } = useLocalization();
  const { handleLogin, clearAlert, alert, email, handleAlertFromQuery } =
    useAuthenticate();
  const isGoogleLoginEnabled = !!socialSettings.google;
  const isFacebookLoginEnabled = !!socialSettings.facebook;
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  useEffect(() => {
    if (isLoggedIn) {
      router.push("/");
    }
  }, [isLoggedIn, router]);

  useEffect(() => {
    handleAlertFromQuery();
  }, [handleAlertFromQuery]);

  const handleLoginWithGuestCheckout = async (
    data: LoginFormData,
    reset: () => void
  ) => {
    setIsSubmitting(true);
    await handleLogin(
      data,
      reset,
      isFormInDisableGuestCheckoutPopup
        ? `${storeURL}${ROUTES.CHECKOUT}`
        : undefined
    );
    setIsSubmitting(false);
  };

  return (
    <section
      className={`${
        isFormInDisableGuestCheckoutPopup && isSubmitting
          ? "opacity-30 pointer-events-none"
          : ""
      }`}
    >
      <div
        className={
          isFormInDisableGuestCheckoutPopup
            ? "container px-0 md:px-5"
            : "container"
        }
      >
        {!isFormInDisableGuestCheckoutPopup && (
          <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] text-center font-medium pb-6 xl:pb-10 pt-[20px] xl:pt-[54px] 2xl:pt-[70px]">
            {localization.login.customerLogin}
          </h2>
        )}
        <div
          className={`gap-8 *:border *:rounded-lg *:p-4 lg:*:p-7 ${
            isFormInDisableGuestCheckoutPopup
              ? "flex flex-wrap items-start"
              : "grid grid-cols-1 xl:grid-cols-2"
          }`}
        >
          <div
            className={
              isFormInDisableGuestCheckoutPopup
                ? "w-full md:max-w-[calc(50%-1rem)] md:order-2"
                : ""
            }
          >
            <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
              {isFormInDisableGuestCheckoutPopup
                ? localization.registration.checkoutUsingYourAccount
                : localization.login.registeredCustomers}
            </h3>
            <p className="text-lightgray mb-5">
              {localization.login.ifYouHaveAnAccount}
            </p>
            {alert && (
              <Alert
                message={alert.message}
                type={alert.type}
                onClose={clearAlert}
              />
            )}
            <LoginForm
              defaultEmail={email}
              formLabelLocalization={formLocalization}
              errorsLocalization={errorsLocalization}
              onSubmit={handleLoginWithGuestCheckout}
              forgotPasswordLink={`${storeURL}${ROUTES.FORGOT_PASSWORD}`}
              LinkComponent={Link}
            />
            {(isGoogleLoginEnabled || isFacebookLoginEnabled) && (
              <SocialView
                isGoogleLoginEnabled={isGoogleLoginEnabled}
                isFacebookLoginEnabled={isFacebookLoginEnabled}
              />
            )}
          </div>
          <div
            className={
              isFormInDisableGuestCheckoutPopup
                ? "md:max-w-[calc(50%-1rem)]"
                : "max-h-[492px]"
            }
          >
            <h4 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
              {isFormInDisableGuestCheckoutPopup
                ? localization.registration.checkoutAsNewCustomer
                : localization.registration.newCustomers}
            </h4>
            <p className="text-lightgray mb-5">
              {localization.registration.benefits}
            </p>
            <div className="mt-9">
              <Link
                href={`${storeURL}${ROUTES.REGISTER}`}
                onClick={() => {
                  if (isFormInDisableGuestCheckoutPopup) {
                    setIsDisableGuestCheckoutOpen?.(false);
                  }
                }}
                title={localization.customer.label.createAccount}
                className="btn btn-primary w-full md:w-56 uppercase !px-2 flex justify-center items-center transition-all duration-300 ease-in"
              >
                <span>{localization.customer.label.createAccount}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoginView;
