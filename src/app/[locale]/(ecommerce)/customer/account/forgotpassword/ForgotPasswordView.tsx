"use client";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import { Alert, ForgotPasswordForm } from "headless-ui-components";
import React from "react";

const ForgotPasswordView = () => {
  const { localization } = useLocalization();
  const { handleForgotPassword, alert } = useAuthenticate();
  const formLocalization = {
    emailLabel: localization.customer.label.email,
    resetMyPasswordLabel: localization.customer.label.resetMyPassword,
  };
  const errorsLocalization = {
    emailRequired: localization.errors.email.required,
    emailInvalid: localization.errors.email.invalid,
  };
  return (
    <section>
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] text-center font-medium pb-6 xl:pb-10 pt-[20px] xl:pt-[54px] 2xl:pt-[70px]">
          {localization.forgotPassword.forgotYourPassword}
        </h2>
        <div className="*:border *:rounded-lg *:p-4 lg:*:p-7">
          <div className="w-full max-w-[680px] mx-auto">
            <p className="text-lightgray mb-5">
              {localization.forgotPassword.instruction}
            </p>
            {alert && <Alert message={alert.message} type={alert.type} />}
            <ForgotPasswordForm
              formLabelLocalization={formLocalization}
              errorsLocalization={errorsLocalization}
              onSubmit={handleForgotPassword}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForgotPasswordView;
