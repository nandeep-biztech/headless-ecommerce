import { Metadata } from "next";
import { getPasswordSettings } from "@/actions/settings";
import { getLocaleDictionary } from "@/utils/dictionaries";
import RegisterView from "./RegisterView";

export const metadata: Metadata = {
  title: "Create New Account",
  description: "Headless VP",
};

const CustomerRegister = async () => {
  const lDic = await getLocaleDictionary();
  const config = await getPasswordSettings();

  return (
    <RegisterView
      config={config}
      formLocalization={{
        firstNameLabel: lDic.registration.label.firstName,
        lastNameLabel: lDic.registration.label.lastName,
        emailLabel: lDic.registration.label.email,
        passwordLabel: lDic.registration.label.password,
        confirmPasswordLabel: lDic.registration.label.confirmPassword,
        showPasswordLabel: lDic.registration.label.showPassword,
        createAccountLabel: lDic.registration.label.createAccount,
      }}
      viewLocalization={{
        createAccount: lDic.registration.createAccount,
        newCustomers: lDic.registration.newCustomers,
        ifYouHaveAnAccount: lDic.registration.ifYouHaveAnAccount,
        registerSuccess: lDic.messages.register.success,
        error: lDic.general.error,
      }}
      errorsLocalization={{
        firstNameRequired: lDic.errors.firstName.required,
        lastNameRequired: lDic.errors.lastName.required,
        emailRequired: lDic.errors.email.required,
        emailInvalid: lDic.errors.email.invalid,
        passwordMinLength: lDic.errors.password.minLength,
        passwordStrength: lDic.errors.password.strength,
        passwordsMismatch: lDic.errors.password.mismatch,
      }}
    />
  );
};

export default CustomerRegister;
