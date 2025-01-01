import { SettingsAPI } from "headless-api-wrapper-types";
import { RegisterFormProps } from "headless-ui-components";

export type RegisterViewProps = {
  config: SettingsAPI.PasswordSettings;
  formLocalization: RegisterFormProps["formLabelLocalization"];
  viewLocalization: {
    createAccount: string;
    newCustomers: string;
    ifYouHaveAnAccount: string;
    registerSuccess: string;
    error: string;
  };
  errorsLocalization: RegisterFormProps["errorsLocalization"];
};
