import { useState, useCallback, useRef, useMemo } from "react";
import { ReviewAPI } from "headless-api-wrapper-types";
import { saveProductReview } from "@/actions/productDetails";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { ReviewFormData } from "headless-ui-components/ProductDetails/Review";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { useRecaptcha } from "./useRecaptcha";

export const useProductReviews = (productSku: string) => {
  const [productReviews, setProductReviews] =
    useState<ReviewAPI.ReviewData | null>(null);
  const [isReviewsLoading, setIsReviewsLoading] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const reviewsStateRef = useRef<{
    reviews: ReviewAPI.ReviewData | null;
    currentPage: number;
    hasMore: boolean;
    isLoading: boolean;
    isLoadingMore: boolean;
  }>({
    reviews: null,
    currentPage: 1,
    hasMore: true,
    isLoading: false,
    isLoadingMore: false,
  });
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();
  const { isLoggedIn } = useCustomerInfo();
  const { generateRecaptchaToken } = useRecaptcha();
  
  const handleReviewFormSubmit = async (
    data: ReviewFormData,
    reset: () => void
  ) => {
    clearAlert();
    try {
      const reCaptchaToken = await generateRecaptchaToken("submitProductReview");
      const response = await saveProductReview(
        data,
        isLoggedIn,
        reCaptchaToken
      );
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

  const fetchReviews = useCallback(
    async (pageNumber: number = 1, append: boolean = false) => {
      try {
        // Check if all reviews are already loaded before making API call
        if (append) {
          const currentState = reviewsStateRef.current;
          const totalReviews = currentState.reviews?.pagination?.total || 0;
          const loadedReviewsCount = currentState.reviews?.reviews?.length || 0;

          // If all reviews are already loaded, don't fetch
          if (totalReviews > 0 && loadedReviewsCount >= totalReviews) {
            setProductReviews((prev) => {
              if (!prev) return prev;

              const newState: ReviewAPI.ReviewData = {
                ...prev,
                reviews: prev.reviews ?? [],
                reviewAttributes: prev.reviewAttributes ?? [],
                pagination: {
                  ...prev.pagination,
                },
              };

              reviewsStateRef.current = {
                reviews: newState,
                currentPage: prev.pagination.currentPage || 1,
                hasMore: false,
                isLoading: false,
                isLoadingMore: false,
              };

              return newState;
            });
            setIsLoadingMore(false);
            return;
          }
        }

        if (append) {
          // When appending, preserve existing reviews and only set loading state
          setIsLoadingMore(true);
          reviewsStateRef.current.isLoadingMore = true;
        } else {
          // When not appending (initial load or reset), set loading state
          setIsReviewsLoading(true);
          reviewsStateRef.current.isLoading = true;
          setIsLoadingMore(false);
          reviewsStateRef.current.isLoadingMore = false;
        }

        const apiResponse: ReviewAPI.ReviewData | null = await fetchClient
          .endpoint(API_ROUTES.GET_PRODUCT_REVIEWS)
          .get({
            sku: productSku,
            pageNumber,
          });

        if (!apiResponse) {
          if (!append) {
            setProductReviews(null);
            reviewsStateRef.current.reviews = null;
          }
          return;
        }

        setProductReviews((prev) => {
          // When appending, merge with existing reviews; otherwise replace
          const updatedReviews = append
            ? [...(prev?.reviews || []), ...(apiResponse.reviews || [])]
            : apiResponse.reviews || [];

          const pagination = apiResponse.pagination;
          const totalReviews = pagination?.total || 0;
          const loadedReviewsCount = updatedReviews.length;
          const allReviewsLoaded =
            totalReviews > 0 && loadedReviewsCount >= totalReviews;

          const hasMoreReviews =
            !allReviewsLoaded &&
            totalReviews > 0 &&
            (pagination?.nextPage !== undefined
              ? pagination.nextPage > pagination.currentPage
              : pageNumber * (pagination?.limit || 10) < totalReviews);

          const newState: ReviewAPI.ReviewData = {
            reviews: updatedReviews,
            reviewAttributes: apiResponse.reviewAttributes ?? [],
            pagination: {
              ...pagination,
              currentPage: pageNumber,
            },
          };

          reviewsStateRef.current = {
            reviews: newState,
            currentPage: pageNumber,
            hasMore: hasMoreReviews,
            isLoading: false,
            isLoadingMore: false,
          };

          return newState;
        });
      } catch (error) {
        console.error("Error fetching Product Reviews:", error);
        if (!append) {
          setProductReviews(null);
          reviewsStateRef.current.reviews = null;
        }
      } finally {
        setIsReviewsLoading(false);
        setIsLoadingMore(false);
        reviewsStateRef.current.isLoading = false;
        reviewsStateRef.current.isLoadingMore = false;
      }
    },
    [productSku]
  );

  // Calculate hasMore based on current state
  const hasMore = useMemo(() => {
    if (!productReviews) return false;
    const totalReviews = productReviews.pagination?.total || 0;
    const loadedReviewsCount = productReviews.reviews?.length || 0;
    const allReviewsLoaded =
      totalReviews >= 0 && loadedReviewsCount >= totalReviews;
    
    if (allReviewsLoaded) return false;
    
    const pagination = productReviews.pagination;
    const currentPage = pagination?.currentPage || 1;
    const pageSize = pagination?.limit || 10;
    
    // Check if there are more pages
    return (
      pagination?.nextPage !== undefined
        ? pagination.nextPage > currentPage
        : currentPage * pageSize < totalReviews
    );
  }, [productReviews]);

  return {
    productReviews,
    isReviewsLoading,
    isLoadingMore,
    fetchReviews,
    handleReviewFormSubmit,
    alert,
    clearAlert,
    hasMore,
    currentPage: reviewsStateRef.current.currentPage,
  };
};
