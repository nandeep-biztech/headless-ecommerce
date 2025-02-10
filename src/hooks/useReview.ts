"use client";

import { saveProductReview } from "@/actions/productDetails";
import { useLocalization } from "@/contexts/LocalizationContext";
import {
  ReviewFormData
} from "headless-ui-components/ProductDetails/Review";
import { useAlert } from "headless-ui-components/Utilities/Alert";

export const useReview = () => {
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();

  const handleReviewFormSubmit = async (data: ReviewFormData, reset: () => void) => {
    console.log(data, " data GD")
    clearAlert();
    try {
      const response = await saveProductReview(data);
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
