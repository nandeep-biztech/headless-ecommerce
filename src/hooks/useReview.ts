"use client";

import {
  forgotPasswordUser,
  loginUser,
  logoutUser,
  registerUser,
  resetPasswordUser,
  socialLoginUser,
} from "@/actions/auth";
import { saveProductReview } from "@/actions/productDetails";
import { AUTH_BROADHCAST_CHANNEL } from "@/constants/customer";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { trimSpaces } from "@/utils/trimSpaces";
import { AuthAPI } from "headless-api-wrapper-types";
import {
  AlertType,
  ForgotPasswordFormData,
  LoginFormData,
  ReviewFormData,
  RegisterFormData,
  ResetPasswordFormData,
  useAlert,
} from "headless-ui-components";
import omit from "lodash/omit";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export const useReview = () => {
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();

  const handleReviewFormSubmit = async (data: ReviewFormData, reset: () => void) => {
    console.log(data, " data GD")
    clearAlert();
    try {
      const response = await saveProductReview(data);
      console.log(response, "response GD")
      if (response?.status === 'success') {
        reset();
        showAlert(
          response.message,
          "success"
        );
      } else {
        showAlert(response?.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error submitting review:", error);
    }
  };

  return {
    handleReviewFormSubmit,
    alert,
    clearAlert,
  };
};
