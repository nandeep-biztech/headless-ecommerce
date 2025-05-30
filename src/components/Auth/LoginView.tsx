"use client";

import { useLocalization } from "@/contexts/LocalizationContext";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import { useCustomer } from "@/hooks/useCustomer";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { LoginForm } from "headless-ui-components/Auth/Login";
import React, { useEffect } from "react";
import { useRouter } from "nextjs-toploader/app";
import { ROUTES } from "@/constants/route";
import Link from "next/link";
import SocialView from "./SocialView";
import { useSetting } from "@/contexts/SettingContext";

const LoginView = () => {
  const { socialSettings } = useSetting();
  const { isLoggedIn } = useCustomer();
  const router = useRouter();
  const { localization, storeURL } = useLocalization();
  const { handleLogin, clearAlert, alert, email, handleAlertFromQuery } =
    useAuthenticate();
  const isGoogleLoginEnabled = !!socialSettings.google;
  const isFacebookLoginEnabled = !!socialSettings.facebook;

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

  return (
    <section>
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] text-center font-medium pb-6 xl:pb-10 pt-[20px] xl:pt-[54px] 2xl:pt-[70px]">
          {localization.login.customerLogin}
        </h2>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 *:border *:rounded-lg *:p-4 lg:*:p-7">
          <div>
            <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
              {localization.login.registeredCustomers}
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
              onSubmit={handleLogin}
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
          <div className="max-h-[492px]">
            <h4 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
              {localization.registration.newCustomers}
            </h4>
            <p className="text-lightgray mb-5">
              {localization.registration.benefits}
            </p>
            <div className="mt-9">
              <Link
                href={`${storeURL}${ROUTES.REGISTER}`}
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
