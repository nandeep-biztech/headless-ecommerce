import * as Tabs from "@radix-ui/react-tabs";
import { ProductAPI, ReviewAPI } from "headless-api-wrapper-types";
import { HeadingElement, RatingProps } from "headless-ui-components/Utilities";
import RenderHtml from "../RenderHtml";
import {
  AdditionalInformation,
  ReviewForm,
  ReviewSection,
} from "headless-ui-components/ProductDetails";
import { Alert, AlertProps } from "headless-ui-components/Utilities/Alert";
import { useLocalization } from "@/contexts/LocalizationContext";
import ReviewSectionSkeleton from "../ProductDetail/ReviewSectionSkeleton";
import {
  reviewFormErrorLocalization,
  reviewFormLocalization,
} from "../ProductDetail/DetailLocalization";
import { ReviewFormData } from "headless-ui-components/ProductDetails/Review";
import { PRODUCT_DETAIL_TABS } from "../../constants/product";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAppConfig } from "headless-ui-components/contexts";
import { useSetting } from "@/contexts/SettingContext";

interface ProductDetailTabsProps {
  productDetails: ProductAPI.ProductDetailsResult;
  selectedTab: string;
  handleTabChange: (tab: string) => void;
  productReviews: ReviewAPI.ReviewData | null;
  isReviewsLoading: boolean;
  isReviewsLoadingMore: boolean;
  hasMoreReviews: boolean;
  setReviewsSentinelRef: (el: HTMLDivElement | null) => void;
  alert: AlertProps | null;
  clearAlert: () => void;
  ratingConfig: RatingProps;
  handleReviewFormSubmit: (
    data: ReviewFormData,
    reset: () => void
  ) => Promise<void>;
  loadReviewTab: () => Promise<void>;
}

const ProductDetailTabs = ({
  productDetails,
  selectedTab,
  handleTabChange,
  productReviews,
  isReviewsLoading,
  isReviewsLoadingMore,
  hasMoreReviews,
  setReviewsSentinelRef,
  alert,
  clearAlert,
  ratingConfig,
  handleReviewFormSubmit,
  loadReviewTab,
}: ProductDetailTabsProps) => {
  const { localization, storeURL } = useLocalization();
  const { ImageComponent } = useAppConfig();
  const { artistMarketPlaceSettings } = useSetting();
  const isArtistMarketplaceEnabled =
    artistMarketPlaceSettings.isArtistMarketplaceEnable;
  const reviewFormTranslation = reviewFormLocalization(localization);

  const tabs = [
    ...(productDetails?.customAttributes?.description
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
      loadReviewTab();
    }
  }, [tabs.length, selectedTab, loadReviewTab]);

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
          onValueChange={handleTabChange}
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
          {productDetails?.customAttributes?.description && (
            <Tabs.Content value={PRODUCT_DETAIL_TABS.DESCRIPTION} className="px-html-content">
              <RenderHtml
                htmlContent={
                  productDetails?.customAttributes?.description ?? ""
                }
              />
              {isArtistMarketplaceEnabled &&
                productDetails?.artistDetails && (
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <div className="flex items-start gap-4">
                      {productDetails.artistDetails.artistLogo && (
                        <div className="flex-shrink-0">
                          <ImageComponent
                            src={productDetails.artistDetails.artistLogo}
                            alt={
                              productDetails.artistDetails.artistName ||
                              "Artist logo"
                            }
                            width={48}
                            height={48}
                            className="rounded-full object-cover w-12 h-12"
                          />
                        </div>
                      )}
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">
                          {productDetails.artistDetails.artistName ||
                            "The Seagull"}
                        </h3>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          Vestibulum eu quamnec reque pellentesque ut quis
                          mauris. Vestibulum eu quamnec reque pellentesque ut
                          quis mauris. Vestibulum eu quamnec reque pellentesque
                          ut quis mauris.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
            </Tabs.Content>
          )}
          {Object.keys(productDetails?.additionalInformation ?? {}).length >
            0 && (
            <Tabs.Content value={PRODUCT_DETAIL_TABS.ADDITIONAL_INFORMATION}>
              <AdditionalInformation
                information={productDetails?.additionalInformation ?? {}}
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
                  ratingConfig={ratingConfig}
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

export default ProductDetailTabs;
