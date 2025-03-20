import { useState, useEffect } from "react";
import { ReviewAPI } from "headless-api-wrapper-types";
import { fetchProductReviews } from "@/actions/productDetails";

export const useProductReviews = (productSku: string, selectedTab: string, currentPageNumber: number) => {
  const [productReviews, setProductReviews] = useState<ReviewAPI.ReviewData | null>(null);
  const [isReviewLoading, setIsReviewLoading] = useState(true);
  const [getReviews, setGetReviews] = useState<boolean>(false);

  useEffect(() => {
    const fetchReviews = async () => {
      if (selectedTab === "tab3" && productSku) {
        try {
          setIsReviewLoading(true);
          const getReviewListing: ReviewAPI.ReviewData | null = await fetchProductReviews({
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
          setGetReviews(false);
        } catch (error) {
          console.error("Error fetching Product Reviews:", error);
        } finally {
          setIsReviewLoading(false);
        }
      }
    };
    fetchReviews();
  }, [selectedTab, getReviews, productSku, currentPageNumber]);

  return {
    productReviews,
    isReviewLoading,
    setGetReviews,
  };
};
