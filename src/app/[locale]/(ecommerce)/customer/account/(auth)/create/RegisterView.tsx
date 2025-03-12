"use client";

import { Alert } from "headless-ui-components/Utilities/Alert";
import { RegisterForm } from "headless-ui-components/Auth/Register";

import { useAuthenticate } from "@/hooks/useAuthenticate";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useCustomer } from "@/hooks/useCustomer";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSettingContext } from "@/contexts/SettingContext";

const RegisterView = () => {
  const { passwordSettings } = useSettingContext();
  const { isLoggedIn } = useCustomer();
  const router = useRouter();
  const { handleRegister, clearAlert, alert } = useAuthenticate();
  const { localization } = useLocalization();
  const formLocalization = {
    firstNameLabel: localization.customer.label.firstName,
    lastNameLabel: localization.customer.label.lastName,
    emailLabel: localization.customer.label.email,
    passwordLabel: localization.customer.label.password,
    confirmPasswordLabel: localization.customer.label.confirmPassword,
    showPasswordLabel: localization.customer.label.showPassword,
    createAccountLabel: localization.customer.label.createAccount,
  };
  const errorsLocalization = {
    firstNameRequired: localization.errors.firstName.required,
    lastNameRequired: localization.errors.lastName.required,
    emailRequired: localization.errors.email.required,
    emailInvalid: localization.errors.email.invalid,
    passwordMinLength: localization.errors.password.minLength,
    passwordStrength: localization.errors.password.strength,
    passwordsMismatch: localization.errors.password.mismatch,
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
          {localization.registration.createAccount}
        </h2>
        <div className="*:border *:rounded-lg *:p-4 lg:*:p-7">
          <div className="w-full max-w-[680px] mx-auto">
            <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
              {localization.registration.newCustomers}
            </h3>
            <p className="text-lightgray mb-5">
              {localization.registration.ifYouHaveAnAccount}
            </p>
            {alert && (
              <Alert
                message={alert.message}
                type={alert.type}
                onClose={clearAlert}
              />
            )}
            <RegisterForm
              config={passwordSettings}
              formLabelLocalization={formLocalization}
              errorsLocalization={errorsLocalization}
              onSubmit={handleRegister}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterView;
