"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { ProductAPI } from "headless-api-wrapper-types";
import RenderHtml from "../RenderHtml";
import {
  AdditionalInformation,
  ReviewForm,
  ReviewSection,
} from "headless-ui-components/ProductDetails";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { useLocalization } from "@/contexts/LocalizationContext";
import ReviewSectionSkeleton from "../ProductDetail/ReviewSectionSkeleton";
import {
  reviewFormErrorLocalization,
  reviewFormLocalization,
} from "../ProductDetail/DetailLocalization";
import { PRODUCT_DETAIL_TABS } from "../../constants/product";
import { useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useProductReviews } from "@/hooks/useProductReviews";
import { useLazyLoadingList } from "@/hooks/useLazyLoadingList";
import { useScrollTop } from "@/hooks/useScrollTop";
import { useProductDetail } from "@/hooks/useProductDetail";

interface ProductDetailTabsContentProps {
  productDetails: ProductAPI.ProductDetailsResult;
  selectedTab: string;
  handleTabChange: (tab: string) => void;
}

const ProductDetailTabsContent = ({
  productDetails,
  selectedTab,
  handleTabChange,
}: ProductDetailTabsContentProps) => {
  const { localization, storeURL } = useLocalization();
  const reviewFormTranslation = reviewFormLocalization(localization);
  const { handleScrollToTop } = useScrollTop();
  const { getRatingConfig } = useProductDetail();

  // Reviews fetching logic - only fetched when tabs component is visible
  const {
    productReviews,
    isReviewsLoading,
    isLoadingMore: isReviewsLoadingMore,
    fetchReviews,
    alert,
    clearAlert,
    handleReviewFormSubmit,
    hasMore: hasMoreReviews,
    currentPage: reviewsCurrentPage,
  } = useProductReviews(productDetails.sku);

  // Lazy loading for reviews
  const handleLoadMoreReviews = useCallback(() => {
    const nextPage = reviewsCurrentPage + 1;
    fetchReviews(nextPage, true);
  }, [reviewsCurrentPage, fetchReviews]);

  const { setSentinelRef: setReviewsSentinelRef } = useLazyLoadingList({
    onLoadMore: handleLoadMoreReviews,
    hasMore: hasMoreReviews,
    isLoading: isReviewsLoading,
    isLoadingMore: isReviewsLoadingMore,
    isDisabled: false,
    rootMargin: "300px",
    threshold: 0.1,
  });

  // Fetch reviews when component mounts (only when visible due to lazy loading)
  useEffect(() => {
    fetchReviews(1, false);
  }, [productDetails.sku, fetchReviews]);

  const tabs = [
    ...(productDetails?.customAttributes?.description
      ? [
          {
            id: PRODUCT_DETAIL_TABS.DESCRIPTION,
            title: reviewFormTranslation.descriptionTabTitle,
          },
        ]
      : []),
    ...(productDetails?.additionalInformation &&
      (productDetails.additionalInformation as ProductAPI.AdditionalInformation[]).filter(
        (item) => item.key !== "Size Chart"
      ).length > 0
      ? [
          {
            id: PRODUCT_DETAIL_TABS.ADDITIONAL_INFORMATION,
            title: reviewFormTranslation.additionalInformationTabTitle,
          },
        ]
      : []),
    {
      id: PRODUCT_DETAIL_TABS.REVIEWS,
      title: reviewFormTranslation.reviewsTabTitle,
    },
  ];

  // If only reviews tab exists, automatically select it
  const currentTab = tabs.find((tab) => tab.id === selectedTab)
    ? selectedTab
    : tabs[0]?.id || PRODUCT_DETAIL_TABS.REVIEWS;

  // Auto-select reviews tab if it's the only tab available
  useEffect(() => {
    if (
      tabs.length === 1 &&
      tabs[0].id === PRODUCT_DETAIL_TABS.REVIEWS &&
      selectedTab !== PRODUCT_DETAIL_TABS.REVIEWS
    ) {
      handleTabChange(PRODUCT_DETAIL_TABS.REVIEWS);
    }
  }, [tabs.length, selectedTab, handleTabChange]);

  const reviewTabTitle = () => {
    return productDetails &&
      productDetails?.reviewCount &&
      productDetails?.reviewCount > 0
      ? `${reviewFormTranslation.reviewsTabTitle} (${productDetails.reviewCount})`
      : `${reviewFormTranslation.reviewsTabTitle}`;
  };

  return (
    <div className="pt-[40px] xl:pt-[54px] 2xl:pt-[70px]">
      <div className="container container-small" id="productDetailTabSection">
        <Tabs.Root
          className="w-full"
          defaultValue="tab1"
          value={currentTab}
          onValueChange={(tab) => {
            handleTabChange(tab);
            if (tab === PRODUCT_DETAIL_TABS.REVIEWS) {
              handleScrollToTop("productDetailTabSection");
            }
          }}
        >
          <Tabs.List className="flex border-b mb-5 overflow-x-auto">
            {tabs.map((tab) => (
              <Tabs.Trigger
                key={tab.id}
                className="uppercase text-nowrap font-bold md:border-b-2 transition-all duration-300 ease-in md:border-transparent md:data-[state=active]:border-black max-[767px]:*:data-[state=active]:text-primary !ml-0 py-2 mx-5 md:mx-12"
                value={tab.id}
                title={
                  tab.id === PRODUCT_DETAIL_TABS.REVIEWS
                    ? reviewTabTitle()
                    : tab.title
                }
              >
                <h2 className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] font-bold text-left leading-[1.2] mb-4 xl:mb-8">
                  {tab.id === PRODUCT_DETAIL_TABS.REVIEWS
                    ? reviewTabTitle()
                    : tab.title}
                </h2>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {productDetails?.customAttributes?.description && (
            <Tabs.Content value={PRODUCT_DETAIL_TABS.DESCRIPTION} className="px-html-content">
              <RenderHtml
                htmlContent={
                  productDetails?.customAttributes?.description ?? ""
                }
              />
            </Tabs.Content>
          )}
          {productDetails?.additionalInformation &&
            (productDetails.additionalInformation as ProductAPI.AdditionalInformation[]).some(
              (item) => item.key !== "Size Chart"
            ) && (
              <Tabs.Content value={PRODUCT_DETAIL_TABS.ADDITIONAL_INFORMATION}>
                <AdditionalInformation
                  information={
                    (productDetails.additionalInformation as ProductAPI.AdditionalInformation[]).filter(
                      (item) => item.key !== "Size Chart"
                    ) ?? {}
                  }
                  LinkComponent={Link}
                  ImageComponent={Image}
                  storeURL={storeURL}
                />
              </Tabs.Content>
            )}
          <Tabs.Content value={PRODUCT_DETAIL_TABS.REVIEWS}>
            {isReviewsLoading ? (
              <ReviewSectionSkeleton />
            ) : (
              <ReviewSection
                localization={{
                  headingText: localization.general.customerReviews,
                  noReview: localization.products.noReview,
                  prevLabel: localization.pagination.prevLabel,
                  nextLabel: localization.pagination.nextLabel,
                  reviewedBy: localization.customer.reviews.reviewedBy,
                  postedOn: localization.customer.reviews.postedOn,
                }}
                productReviews={productReviews}
                isLoadingMore={isReviewsLoadingMore}
                hasMore={hasMoreReviews}
                setSentinelRef={setReviewsSentinelRef}
              />
            )}
            <div>
              {alert && (
                <Alert
                  message={alert.message}
                  type={alert.type}
                  onClose={clearAlert}
                />
              )}
              {productDetails && productReviews && (
                <ReviewForm
                  sku={productDetails.sku}
                  title={productDetails.name}
                  ratingConfig={getRatingConfig()}
                  localization={reviewFormLocalization(localization)}
                  ratingDetail={productReviews.reviewAttributes}
                  errorsLocalization={reviewFormErrorLocalization(localization)}
                  onFormSubmit={handleReviewFormSubmit}
                />
              )}
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </div>
  );
};

export default ProductDetailTabsContent;

