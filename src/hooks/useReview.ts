"use client";

import { saveProductReview } from "@/actions/productDetails";
import { useLocalization } from "@/contexts/LocalizationContext";
import {
  ReviewFormData
} from "headless-ui-components/ProductDetails/Review";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useCustomerInfo } from "@/contexts/CustomerContext";

export const useReview = () => {
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();
  const { isLoggedIn } = useCustomerInfo();

  const handleReviewFormSubmit = async (data: ReviewFormData, reset: () => void) => {
    clearAlert();
    try {
      const response = await saveProductReview(data, isLoggedIn);
      if (response?.status === 'success') {
        reset();
        showAlert(
          response.message ?? "",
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
