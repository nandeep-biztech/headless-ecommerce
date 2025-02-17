"use client";

import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { ReviewAPI } from "headless-api-wrapper-types";
import { useCallback, useEffect, useState } from "react";

export const useAccountReview = () => {
  const [customerReviews, setCustomerReviews] = useState<ReviewAPI.GetReviewsResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCustomerReview = useCallback(async () => {
    setIsLoading(true);
    try {
      const response: ReviewAPI.GetReviewsResponse | null = await fetchClient
        .endpoint(API_ROUTES.GET_ACCOUNT_REVIEW)
        .get();
        console.log(response, "GetReviewsResponse GD")
      if (response?.status === "success" && response.data) {
        setCustomerReviews(response.data);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Failed to fetch customer info:", error);
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCustomerReview();
  }, []);

  return {
    customerReviews,
    isLoading,
    fetchCustomerReview
  };
};
