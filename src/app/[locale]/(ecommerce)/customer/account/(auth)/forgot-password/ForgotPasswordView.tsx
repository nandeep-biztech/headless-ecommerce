"use client";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import { useCustomer } from "@/hooks/useCustomer";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { ForgotPasswordForm } from "headless-ui-components/Auth/ForgotPassword";
import { useRouter } from 'nextjs-toploader/app';
import { useEffect } from "react";

const ForgotPasswordView = () => {
  const { isLoggedIn } = useCustomer();
  const router = useRouter();
  const { localization } = useLocalization();
  const { handleForgotPassword, clearAlert, alert } = useAuthenticate();
  const formLocalization = {
    emailLabel: localization.customer.label.email,
    resetMyPasswordLabel: localization.customer.label.resetMyPassword,
  };
  const errorsLocalization = {
    emailRequired: localization.errors.email.required,
    emailInvalid: localization.errors.email.invalid,
  };

  useEffect(() => {
    if (isLoggedIn) {
      router.push("/");
    }
  }, [isLoggedIn, router]);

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
            {alert && (
              <Alert
                message={alert.message}
                type={alert.type}
                onClose={clearAlert}
              />
            )}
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
