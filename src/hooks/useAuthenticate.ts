"use client";

import {
  forgotPasswordUser,
  loginUser,
  logoutUser,
  registerUser,
  resetPasswordUser,
  socialLoginUser,
} from "@/actions/customer";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { AuthAPI } from "headless-api-wrapper-types";
import {
  AlertType,
  ForgotPasswordFormData,
  LoginFormData,
  RegisterFormData,
  ResetPasswordFormData,
  useAlert,
} from "headless-ui-components";
import { omit } from "lodash";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export const useAuthenticate = () => {
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization, locale } = useLocalization();
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleAlertFromQuery = useCallback(() => {
    const alertType = searchParams.get("alert_type");
    const alertMessage = searchParams.get("alert_message");

    if (alertType && alertMessage) {
      showAlert(alertMessage, alertType as AlertType);

      // Remove query parameters from the URL after processing
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.delete("alert_type");
      newSearchParams.delete("alert_message");

      router.replace(`?${newSearchParams.toString()}`);
    }
  }, [router, searchParams, showAlert]);

  const handleRegister = async (data: RegisterFormData, reset: () => void) => {
    clearAlert();
    try {
      const dataToSubmit = omit(data, ["confirmPassword", "showPassword"]);
      const response = await registerUser(dataToSubmit);
      if (response.status === "success") {
        reset();
        router.push(
          `/${locale}${
            ROUTES.LOGIN
          }?alert_type=success&alert_message=${encodeURIComponent(
            response.message || localization.messages.register.success
          )}`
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
        window.location.href = `/${locale}${ROUTES.HOME}`;
      } else {
        showAlert(response.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error registering user:", error);
      showAlert(localization.general.error, "error");
    }
  };

  const socialLogin = async (
    data: Omit<AuthAPI.SocialLoginBody, "storeId">
  ) => {
    clearAlert();
    try {
      const response = await socialLoginUser(data);
      if (response.status === "success") {
        return response.data;
      }
      showAlert(localization.general.error, "error");
      return null;
    } catch (error) {
      console.error("Error for social login:", error);
    }
  };

  const handleForgotPassword = async (
    data: ForgotPasswordFormData,
    reset: () => void
  ) => {
    clearAlert();
    try {
      const baseUrl = `${window.location.protocol}//${window.location.host}/`;
      const dataToSubmit = {
        ...data,
        resetPasswordUrl: `${baseUrl}${locale}${ROUTES.RESET_PASSWORD}`,
      };
      const response = await forgotPasswordUser(dataToSubmit);
      if (response.status === "success") {
        reset();
        router.push(
          `/${locale}${
            ROUTES.LOGIN
          }?alert_type=success&alert_message=${encodeURIComponent(
            response.message || localization.messages.forgotPassword.success
          )}`
        );
      } else {
        showAlert(response.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error sending forgot password link:", error);
      showAlert(localization.general.error, "error");
    }
  };

  const handleResetPassword = async (
    data: ResetPasswordFormData,
    id: number,
    token: string,
    reset: () => void
  ) => {
    clearAlert();
    try {
      const dataToSubmit = omit(data, ["confirmPassword", "showPassword"]);
      const response = await resetPasswordUser({
        ...dataToSubmit,
        id,
        resetToken: token,
      });
      if (response.status === "success") {
        reset();
        showAlert(
          response.message || localization.messages.resetPassword.success,
          "success"
        );
        window.location.href = `/${locale}${ROUTES.LOGIN}`;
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
        window.location.href = `/${locale}${ROUTES.HOME}`;
      }
    } catch (error) {
      console.error("Something went wrong!", error);
    }
  };

  return {
    handleRegister,
    handleLogin,
    socialLogin,
    handleForgotPassword,
    handleResetPassword,
    handleLogout,
    alert,
    clearAlert,
    handleAlertFromQuery,
  };
};
