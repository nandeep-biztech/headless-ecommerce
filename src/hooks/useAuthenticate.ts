"use client";

import {
  checkCustomer,
  forgotPasswordUser,
  loginUser,
  logoutUser,
  registerUser,
  resetPasswordUser,
  socialLoginUser,
} from "@/actions/auth";
import { revalidateProductSlider } from "@/actions/wishlist";
import { API_ROUTES } from "@/constants/apiRoutes";
import {
  AUTH_BROADHCAST_CHANNEL,
  LOCAL_STORAGE_KEY,
} from "@/constants/customer";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSetting } from "@/contexts/SettingContext";
import { trimSpaces } from "@/utils/trimSpaces";
import { AuthAPI } from "headless-api-wrapper-types";
import {
  ForgotPasswordFormData,
  LoginFormData,
  RegisterFormData,
  ResetPasswordFormData,
} from "headless-ui-components/Auth";
import { AlertType, useAlert } from "headless-ui-components/Utilities/Alert";

import {
  useSearchParams,
  useRouter as useNavigationRouter,
} from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { useCallback, useState } from "react";
import { useRecaptcha } from "./useRecaptcha";
export const useAuthenticate = () => {
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization, storeURL } = useLocalization();
  const router = useRouter();
  const navigationRouter = useNavigationRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const { tokenExpirySettings } = useSetting();
  const { generateRecaptchaToken } = useRecaptcha();

  const handleAlertFromQuery = useCallback(() => {
    const processWishlist = searchParams.get("processWishlist");
    const redirect = searchParams.get("redirect");
    if (processWishlist && redirect) {
      showAlert(
        localization.messages.wishlist.notLoggedIn,
        "info",
        `${storeURL}${ROUTES.LOGIN}`
      );
    }

    const alertType = searchParams.get("alert_type");
    const alertMessage = searchParams.get("alert_message");
    const emailParam = searchParams.get("email");

    if (alertType && alertMessage) {
      showAlert(alertMessage, alertType as AlertType);
    }

    // Remove query parameters from the URL after processing
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.delete("alert_type");
    newSearchParams.delete("alert_message");
    if (emailParam) {
      setEmail(emailParam);
      newSearchParams.delete("email");
    }

    if (alertType && alertMessage) {
      navigationRouter.replace(`?${newSearchParams.toString()}`);
    }

  }, [navigationRouter, searchParams, showAlert]);

  const handleRegister = async (data: RegisterFormData, reset: () => void) => {
    clearAlert();
    try {
      const _ = (await import("lodash")).default;
      const dataToSubmit = trimSpaces(_.omit(data, ["confirmPassword"]));
      const { origin } = new URL(storeURL);

      const response = await registerUser({
        ...dataToSubmit,
        redirectUrl: `${origin}${API_ROUTES.GET_ACCOUNT_VERIFY}`,
        reCaptchaToken: await generateRecaptchaToken("registration"),
      });
      if (response.status === "success") {
        reset();
        router.push(
          `${storeURL}${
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

  const handleLogin = async (
    data: LoginFormData,
    reset: () => void,
    redirectUrl?: string
  ) => {
    clearAlert();
    const dataToSubmit = {
      ...data,
      reCaptchaToken: await generateRecaptchaToken("login"),
    };
    try {
      const response = await loginUser(dataToSubmit, tokenExpirySettings);
      if (response.status === "success") {
        setEmail("");
        revalidateProductSlider();
        localStorage.setItem(LOCAL_STORAGE_KEY.IS_LOGGED_IN, "true");
        reset();
        showAlert(
          response.message || localization.messages.login.success,
          "success"
        );

        let redirectUrlToNavigate = `${storeURL}${ROUTES.HOME}`;
        if (redirectUrl) {
          redirectUrlToNavigate = redirectUrl;
        } else {
          redirectUrlToNavigate =
            searchParams.get("redirect") || `${storeURL}${ROUTES.HOME}`;
          const processWishlist = searchParams.get("processWishlist");
          if (processWishlist) {
            redirectUrlToNavigate += `?processWishlist=true`;
          }
        }
        const broadcast = new BroadcastChannel(AUTH_BROADHCAST_CHANNEL);
        broadcast.postMessage({ type: "login" });
        broadcast.close();
        window.location.href = redirectUrlToNavigate;
      } else {
        showAlert(response.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error registering user:", error);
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
      const dataToSubmit = {
        ...data,
        resetPasswordUrl: `${storeURL}${ROUTES.RESET_PASSWORD}`,
        reCaptchaToken: await generateRecaptchaToken("forgotPassword"),
      };
      const response = await forgotPasswordUser(dataToSubmit);
      if (response.status === "success") {
        reset();
        router.push(
          `${storeURL}${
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
      const _ = (await import("lodash")).default;
      const dataToSubmit = _.omit(data, ["confirmPassword"]);
      const response = await resetPasswordUser({
        ...dataToSubmit,
        id,
        resetToken: token,
        reCaptchaToken: await generateRecaptchaToken("resetPassword"),
      });
      if (response.status === "success") {
        reset();
        router.push(
          `${storeURL}${
            ROUTES.LOGIN
          }?alert_type=success&alert_message=${encodeURIComponent(
            response.message || localization.messages.resetPassword.success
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

  const handleLogout = async () => {
    try {
      const response = await logoutUser();
      if (response.status === "success") {
        localStorage.removeItem(LOCAL_STORAGE_KEY.IS_LOGGED_IN);
        const broadcast = new BroadcastChannel(AUTH_BROADHCAST_CHANNEL);
        broadcast.postMessage({ type: "logout" });
        broadcast.close();
        window.location.href = `${storeURL}${ROUTES.HOME}`;
      }
    } catch (error) {
      console.error("Something went wrong!", error);
    }
  };

  const checkCustomerExists = async (email: string): Promise<boolean> => {
    const response = await checkCustomer({
      email,
    });
    if (response?.status === "success") {
      return true;
    } else {
      return false;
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
    checkCustomerExists,
    email,
    setEmail,
  };
};
