import * as Tabs from "@radix-ui/react-tabs";
import { ProductAPI } from "headless-api-wrapper-types";
import { HeadingElement } from "headless-ui-components/Utilities";
import RenderHtml from "../RenderHtml";
import { AdditionalInformation } from "headless-ui-components/ProductDetails";
import { AlertProps } from "headless-ui-components/Utilities/Alert";
import { useState } from "react";
import { useScrollTop } from "@/hooks/useScrollTop";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useProductReviews } from "@/hooks/useProductReviews";

interface ProductDetailTabsProps {
  productDetails: ProductAPI.ProductDetailsResult;
  tabs: { id: string; title: string }[];
  initialTab: string;
  handleTabChange: (tab: string) => void;
}

const ProductDetailTabs = ({
  productDetails,
  tabs,
  initialTab,
  handleTabChange,
}: ProductDetailTabsProps) => {
  const { localization } = useLocalization();
  const { handleScrollToTop } = useScrollTop();
  const [selectedTab, setSelectedTab] = useState<string>(initialTab);
  // const [currentPageNumber, setCurrentPageNumber] = useState<number>(1);

  // const { productReviews, isReviewLoading, setGetReviews } = useProductReviews(
  //   productDetails?.sku ?? "",
  //   selectedTab,
  //   currentPageNumber
  // );

  const handleTabChangeEvent = (tab: string) => {
    setSelectedTab(tab);
    if (tab === "tab3") {
      handleScrollToTop("tabSection");
    }
    handleTabChange(tab);
  };

  // const retrieveMoreReviews = (pageNumber: number) => {
  //   handleScrollToTop("tabSection");
  //   setCurrentPageNumber(pageNumber);
  //   setGetReviews(true);
  // };

  const reviewTabTitle = () => {
    return productDetails &&
      productDetails?.reviewCount &&
      productDetails?.reviewCount > 0
      ? `${localization.customer.reviews.title} (${productDetails.reviewCount})`
      : `${localization.customer.reviews.title}`;
  };

  // const ratingConfig = {
  //   emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-1",
  //   fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-1",
  //   fractions: 1,
  // };

  return (
    <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container container-small" id="tabSection">
        <Tabs.Root
          className="w-full"
          defaultValue="tab1"
          value={selectedTab}
          onValueChange={handleTabChangeEvent}
        >
          <Tabs.List className="flex border-b mb-5 overflow-x-auto">
            {tabs.map((tab) => (
              <Tabs.Trigger
                key={tab.id}
                className="uppercase text-nowrap font-bold md:border-b-2 transition-all duration-300 ease-in md:border-transparent md:data-[state=active]:border-black max-[767px]:*:data-[state=active]:text-primary !ml-0 py-2 mx-5 md:mx-12"
                value={tab.id}
                title={tab.id === "reviews" ? reviewTabTitle() : tab.title}
              >
                <HeadingElement type="h2">
                  {tab.id === "reviews" ? reviewTabTitle() : tab.title}
                </HeadingElement>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <Tabs.Content value="description">
            <RenderHtml
              htmlContent={productDetails?.customAttributes?.description ?? ""}
            />
          </Tabs.Content>
          <Tabs.Content value="additionalInformation">
            {Object.keys(productDetails?.additionalInformation ?? {}).length >
            0 ? (
              <AdditionalInformation
                information={productDetails?.additionalInformation ?? {}}
              />
            ) : (
              <span>No Additional Information Available</span>
            )}
          </Tabs.Content>
          <Tabs.Content className="" value="tab3">
            {/* {isReviewLoading ? (
              <ReviewSectionSkeleton />
            ) : (
              <ReviewSection
                localization={{
                  headingText: localization.general.customerReviews,
                  noReview: localization.products.noReview,
                  prevLabel: localization.pagination.prevLabel,
                  nextLabel: localization.pagination.nextLabel,
                }}
                productReviews={productReviews}
                onLoadMore={retrieveMoreReviews}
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
            </div> */}
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </div>
  );
};

export default ProductDetailTabs;
