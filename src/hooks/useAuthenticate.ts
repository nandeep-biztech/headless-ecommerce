"use client";

import {
  forgotPasswordUser,
  loginUser,
  logoutUser,
  registerUser,
} from "@/actions/customer";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import {
  ForgotPasswordFormData,
  LoginFormData,
  RegisterFormData,
  useAlert,
} from "headless-ui-components";
import { omit } from "lodash";

export const useAuthenticate = () => {
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization, locale } = useLocalization();

  const handleRegister = async (data: RegisterFormData, reset: () => void) => {
    clearAlert();
    try {
      const dataToSubmit = omit(data, ["confirmPassword", "showPassword"]);
      const response = await registerUser(dataToSubmit);
      if (response.status === "success") {
        reset();
        showAlert(
          response.message || localization.messages.register.success,
          "success"
        );
      } else {
        showAlert(response.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error registering user:", error);
      showAlert(localization.general.error, "error");
    }
  };

  const handleLogin = async (data: LoginFormData, reset: () => void) => {
    clearAlert();
    try {
      const dataToSubmit = omit(data, ["showPassword"]);
      const response = await loginUser(dataToSubmit);
      if (response.status === "success") {
        reset();
        showAlert(
          response.message || localization.messages.login.success,
          "success"
        );
        window.location.href = "/";
      } else {
        showAlert(response.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error registering user:", error);
      showAlert(localization.general.error, "error");
    }
  };

  const handleForgotPassword = async (
    data: ForgotPasswordFormData,
    reset: () => void
  ) => {
    clearAlert();
    try {
      const dataToSubmit = {
        ...data,
        resetPasswordUrl: `${locale}${ROUTES.RESET_PASSWORD}`,
      };
      const response = await forgotPasswordUser(dataToSubmit);
      console.log(response);
      if (response.status === "success") {
        reset();
        showAlert(
          response.message || localization.messages.forgotPassword.success,
          "success"
        );
      } else {
        showAlert(response.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error sending forgot password link:", error);
      showAlert(localization.general.error, "error");
    }
  };

  const handleLogout = async () => {
    try {
      const response = await logoutUser();
      if (response.status === "success") {
        window.location.href = "/";
      }
    } catch (error) {
      console.error("Something went wrong!", error);
    }
  };

  return {
    handleRegister,
    handleLogin,
    handleForgotPassword,
    handleLogout,
    alert,
  };
};
