import { useState, useCallback } from "react";
import { ReviewAPI } from "headless-api-wrapper-types";
import { saveProductReview } from "@/actions/productDetails";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { ReviewFormData } from "headless-ui-components/ProductDetails/Review";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";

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

      const apiResponse: ReviewAPI.ReviewData | null = await fetchClient
        .endpoint(API_ROUTES.GET_PRODUCT_REVIEWS)
        .get({
          sku: productSku,
          pageNumber: currentPageNumber,
        });

      if (!apiResponse) {
        setProductReviews(null);
        return;
      }

      setProductReviews({
        reviews: apiResponse.reviews,
        reviewAttributes: apiResponse.reviewAttributes,
        pagination: apiResponse.pagination,
      });
    } catch (error) {
      console.error("Error fetching Product Reviews:", error);
      setProductReviews(null);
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
