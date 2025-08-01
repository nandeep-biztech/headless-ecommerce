import * as Tabs from "@radix-ui/react-tabs";
import { HeadingElement, RatingProps } from "headless-ui-components/Utilities";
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
import { useEffect, useMemo, useCallback } from "react";
import { useScrollTop } from "@/hooks/useScrollTop";
import { useProductContext } from "@/contexts/ProductContext";
import { useProductReviews } from "@/hooks/useProductReviews";

const ProductDetailTabs = () => {
  const { localization } = useLocalization();
  const { productDetails, selectedTab, setSelectedTab } = useProductContext();
  const { handleScrollToTop } = useScrollTop();

  const reviewFormTranslation = useMemo(
    () => reviewFormLocalization(localization),
    [localization]
  );

  const tabs = useMemo(() => {
    const tabsArray = [
      ...(productDetails?.description
        ? [
            {
              id: PRODUCT_DETAIL_TABS.DESCRIPTION,
              title: reviewFormTranslation.descriptionTabTitle,
            },
          ]
        : []),
      ...(Object.keys(productDetails?.additionalInformation ?? {}).length > 0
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
    return tabsArray;
  }, [
    productDetails?.description,
    productDetails?.additionalInformation,
    reviewFormTranslation,
  ]);

  // If only reviews tab exists, automatically select it
  const currentTab = useMemo(() => {
    return tabs.find((tab) => tab.id === selectedTab)
      ? selectedTab
      : tabs[0]?.id || PRODUCT_DETAIL_TABS.REVIEWS;
  }, [tabs, selectedTab]);

  const reviewTabTitle = useCallback(() => {
    return productDetails &&
      productDetails?.reviewCount &&
      productDetails?.reviewCount > 0
      ? `${reviewFormTranslation.reviewsTabTitle} (${productDetails.reviewCount})`
      : `${reviewFormTranslation.reviewsTabTitle}`;
  }, [productDetails?.reviewCount, reviewFormTranslation.reviewsTabTitle]);

  const {
    productReviews,
    isReviewsLoading,
    fetchReviews,
    setCurrentPageNumber,
    alert,
    clearAlert,
    handleReviewFormSubmit,
  } = useProductReviews(productDetails?.sku || "");

  const handlePageChange = useCallback(
    async (pageNumber: number) => {
      handleScrollToTop("productDetailTabSection");
      setCurrentPageNumber(pageNumber);
      await fetchReviews();
    },
    [handleScrollToTop, setCurrentPageNumber, fetchReviews]
  );

  // Auto-select reviews tab if it's the only tab available
  useEffect(() => {
    if (
      productDetails &&
      tabs.length === 1 &&
      tabs[0].id === PRODUCT_DETAIL_TABS.REVIEWS &&
      selectedTab !== PRODUCT_DETAIL_TABS.REVIEWS
    ) {
      setSelectedTab(PRODUCT_DETAIL_TABS.REVIEWS);
    }
  }, [tabs.length, selectedTab, productDetails]);

  // Fetch reviews when tab changes to reviews
  useEffect(() => {
    if (selectedTab === PRODUCT_DETAIL_TABS.REVIEWS && productDetails?.sku) {
      fetchReviews();
    }
  }, [selectedTab, productDetails?.sku, fetchReviews]);

  const getRatingConfig = useCallback(
    ({ isReadonly = false, initialRating = 0 } = {}): RatingProps => ({
      emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
      filledSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
      readOnly: isReadonly,
      ...(isReadonly && { readonly: true, value: initialRating }),
    }),
    []
  );

  const reviewSectionLocalization = useMemo(
    () => ({
      headingText: localization.general.customerReviews,
      noReview: localization.products.noReview,
      prevLabel: localization.pagination.prevLabel,
      nextLabel: localization.pagination.nextLabel,
      reviewedBy: localization.customer.reviews.reviewedBy,
      postedOn: localization.customer.reviews.postedOn,
    }),
    [localization]
  );

  const reviewFormLocalizationData = useMemo(
    () => reviewFormLocalization(localization),
    [localization]
  );

  const reviewFormErrorLocalizationData = useMemo(
    () => reviewFormErrorLocalization(localization),
    [localization]
  );

  // Early return if productDetails are not found
  if (!productDetails) {
    return null;
  }

  return (
    <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container container-small" id="productDetailTabSection">
        <Tabs.Root
          className="w-full"
          defaultValue="tab1"
          value={currentTab}
          onValueChange={setSelectedTab}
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
                <HeadingElement type="h2">
                  {tab.id === PRODUCT_DETAIL_TABS.REVIEWS
                    ? reviewTabTitle()
                    : tab.title}
                </HeadingElement>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {productDetails?.description && (
            <Tabs.Content value={PRODUCT_DETAIL_TABS.DESCRIPTION}>
              <RenderHtml htmlContent={productDetails?.description ?? ""} />
            </Tabs.Content>
          )}
          {Object.keys(productDetails?.additionalInformation ?? {}).length >
            0 && (
            <Tabs.Content value={PRODUCT_DETAIL_TABS.ADDITIONAL_INFORMATION}>
              <AdditionalInformation
                information={productDetails?.additionalInformation ?? {}}
              />
            </Tabs.Content>
          )}
          <Tabs.Content value={PRODUCT_DETAIL_TABS.REVIEWS}>
            {isReviewsLoading ? (
              <ReviewSectionSkeleton />
            ) : (
              <ReviewSection
                localization={reviewSectionLocalization}
                productReviews={productReviews}
                onLoadMore={handlePageChange}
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
                  sku={productDetails.sku || ""}
                  title={productDetails.name || ""}
                  ratingConfig={getRatingConfig()}
                  localization={reviewFormLocalizationData}
                  ratingDetail={productReviews.reviewAttributes}
                  errorsLocalization={reviewFormErrorLocalizationData}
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

export default ProductDetailTabs;
