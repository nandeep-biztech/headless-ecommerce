import { useState, useCallback } from "react";
import { ReviewAPI } from "headless-api-wrapper-types";
import {
  fetchProductReviews,
  saveProductReview,
} from "@/actions/productDetails";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { ReviewFormData } from "headless-ui-components/ProductDetails/Review";

export const useProductReviews = (productSku: string) => {
  const [productReviews, setProductReviews] =
    useState<ReviewAPI.ReviewData | null>(null);
  const [isReviewsLoading, setIsReviewsLoading] = useState<boolean>(false);
  const [currentPageNumber, setCurrentPageNumber] = useState<number>(1);
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();
  const { isLoggedIn } = useCustomerInfo();

  const handleReviewFormSubmit = async (
    data: ReviewFormData,
    reset: () => void
  ) => {
    clearAlert();
    try {
      const response = await saveProductReview(data, isLoggedIn);
      if (response?.status === "success") {
        reset();
        showAlert(response.message ?? "", "success");
      } else {
        showAlert(response?.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error submitting review:", error);
    }
  };

  const fetchReviews = useCallback(async () => {
    try {
      setIsReviewsLoading(true);
      const getReviewListing: ReviewAPI.ReviewData | null =
        await fetchProductReviews({
          sku: productSku,
          pageNumber: currentPageNumber,
        });
      if (getReviewListing && "reviews" in getReviewListing) {
        setProductReviews({
          reviews: getReviewListing.reviews,
          reviewAttributes: getReviewListing.reviewAttributes,
          pagination: getReviewListing.pagination,
        });
      }
    } catch (error) {
      console.error("Error fetching Product Reviews:", error);
    } finally {
      setIsReviewsLoading(false);
    }
  }, [currentPageNumber, productSku]);

  return {
    productReviews,
    isReviewsLoading,
    fetchReviews,
    setCurrentPageNumber,
    handleReviewFormSubmit,
    alert,
    clearAlert,
  };
};
