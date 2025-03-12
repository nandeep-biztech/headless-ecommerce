"use client";

import { ROUTES } from "@/constants/route";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCustomer } from "@/hooks/useCustomer";
import { AccountInformationForm } from "headless-ui-components/Account";
import { useSettingContext } from "@/contexts/SettingContext";


const MyAccountEditView = () => {
  const { passwordSettings } = useSettingContext();
  const { localization } = useLocalization();
  const { customerInfo, isLoggedIn, isLoading } = useCustomerInfo();
  const { handleCustomerInfoUpdate, clearAlert, alert } = useCustomer();
  const router = useRouter();
  const formLocalization = {
    firstNameLabel: localization.customer.label.firstName,
    lastNameLabel: localization.customer.label.lastName,
    emailLabel: localization.customer.label.email,
    currentPasswordLabel: localization.customer.label.currentPassword,
    newPasswordLabel: localization.customer.label.newPassword,
    confirmPasswordLabel: localization.customer.label.confirmPassword,
    showPasswordLabel: localization.customer.label.showPassword,
    changeEmailLabel: localization.customer.label.changeEmail,
    changePasswordLabel: localization.customer.label.changePassword,
    phoneNumberLabel: localization.customer.label.phoneNumber,
    companyNameLabel: localization.customer.label.companyName,
    saveAccountInformationLabel: localization.general.save,
  };
  const errorsLocalization = {
    firstNameRequired: localization.errors.firstName.required,
    lastNameRequired: localization.errors.lastName.required,
    emailRequired: localization.errors.email.required,
    emailInvalid: localization.errors.email.invalid,
    passwordRequired: localization.errors.password.required,
    passwordMinLength: localization.errors.password.minLength,
    passwordStrength: localization.errors.password.strength,
    passwordsMismatch: localization.errors.password.mismatch,
    invalidPhoneNumber: localization.errors.phoneNumber.invalid,
  };

  useEffect(() => {
    if (!isLoggedIn && !isLoading) {
      router.push(ROUTES.HOME);
    }
  }, [isLoggedIn, router, isLoading]);

  return (
    <>
      {alert && (
        <Alert message={alert.message} type={alert.type} onClose={clearAlert} />
      )}
      {customerInfo && (
        <AccountInformationForm
          customerInfo={customerInfo}
          config={passwordSettings}
          formLabelLocalization={formLocalization}
          errorsLocalization={errorsLocalization}
          onSubmit={handleCustomerInfoUpdate}
        />
      )}
    </>
  );
};

export default MyAccountEditView;
