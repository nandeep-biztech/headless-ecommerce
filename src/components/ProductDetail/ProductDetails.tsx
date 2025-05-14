"use client";

import { useLocalization } from "@/contexts/LocalizationContext";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import ImageGallery from "./ImageGallery";
import ProductInformation from "./ProductInformation";
import { ProductAPI } from "headless-api-wrapper-types";
import * as Tabs from "@radix-ui/react-tabs";
import {
  fetchProductBreadcrumbDetail,
  fetchProductDetail,
} from "@/actions/productDetails";
import { Breadcrumb, HeadingElement } from "headless-ui-components/Utilities";
import {
  AdditionalInformation,
  ReviewSection,
  ReviewForm,
} from "headless-ui-components/ProductDetails";
import { Alert } from "headless-ui-components/Utilities/Alert";
import RenderHtml from "@/components/RenderHtml";
import { useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { BreadcrumbItem } from "@/types/productList.types";
import Link from "next/link";
import ProductDetailsSkeleton from "./ProductDetailsSkeleton";
import { generateRoute } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import ReviewSectionSkeleton from "./ReviewSectionSkeleton";
import dynamic from "next/dynamic";
import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import { useReview } from "@/hooks/useReview";
import { useWishlist } from "@/hooks/useWishlist";
import { CartWishListFormData } from "headless-ui-components/Cart/CartForm";
import { useCart } from "@/hooks/useCart";
import { useScrollTop } from "@/hooks/useScrollTop";
import { Props } from "./ProductDetail.types";
import {
  reviewFormErrorLocalization,
  reviewFormLocalization,
} from "./DetailLocalization";
import { useProductReviews } from "@/hooks/useProductReviews";
import { addProductToCookie } from "@/utils/recentlyProducts";
import RecentlyViewProduct from "./RecentlyViewProduct";
import ProductSchema from "@/Schema/ProductSchema";
import BreadCrumbSchema from "@/Schema/BreadCrumbSchema";
import { useProductDetail } from "@/hooks/useProductDetail";
import { useSetting } from "@/contexts/SettingContext";
import { useDesignerTool } from "@/hooks/useDesignerTool";
import { useQuote } from "@/hooks/useQuote";

const RelatedProduct = dynamic(() => import("./RelatedProduct"), {
  ssr: false,
  loading: () => <ProductSliderSkeleton length={6} />,
});

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const ProductDetails = ({ productSku }: Props) => {
  const { alert: alertFromQuery, clearAlert: clearAlertFromQuery } =
    useProductDetail();
  const [currentSKU, setCurrentSKU] = useState<string>("");
  const [productDetails, setProductDetails] =
    useState<ProductAPI.ProductDetailsResult | null>(null);
  const [attributes, setAttributes] = useState<boolean>(false);
  const [attributesData, setAttributesData] = useState<
    ProductAPI.ProductAttribute[]
  >([]);
  const [customOptions, setCustomOptions] = useState<
    ProductAPI.ProductOption[]
  >([]);
  const [configurableProductLinks, setConfigurableProductLinks] = useState<
    ProductAPI.ConfigurableProductLinks[]
  >([]);
  const [unavailableVariants, setUnavailableVariants] =
    useState<ProductAPI.UnavailableVariants | null>(null);
  const [selectedTab, setSelectedTab] = useState<string>("tab1");
  const [currentPageNumber, setCurrentPageNumber] = useState<number>(1);
  const [displayBreadcrumbs, setDisplayBreadcrumbs] = useState<
    BreadcrumbItem[]
  >([]);
  const [isProductDetailLoading, setIsProductDetailLoading] = useState(true);
  const [configurableProduct, setConfigurableProduct] = useState<{
    id: string;
    sku: string;
    isPdEnable: boolean;
    designLink: string;
  }>({ id: "", sku: "", isPdEnable: false, designLink: ""});
  const [qtyEnabledAttribute, setQtyEnabledAttribute] = useState<
    string | undefined
  >("");
  const [rfqEnable, setRfqEnable] = useState<boolean>(false);
  const { localization, storeURL } = useLocalization();
  const searchParams = useSearchParams();
  const currentCategoryId = useMemo(
    () => searchParams.get("category_id") ?? "",
    [searchParams]
  );
  const router = useRouter();
  const { handleScrollToTop } = useScrollTop();
  const { productReviews, isReviewLoading, setGetReviews } = useProductReviews(
    productDetails?.sku ?? "",
    selectedTab,
    currentPageNumber
  );
  const { setUpDesignerData, redirectToDesignerTool } = useDesignerTool();

  const getBreadcrumbItems = (
    breadcrumbs: ProductAPI.BreadcrumbItem[] | null,
    productName: string
  ) => {
    const lastBreadcrumbIndex = breadcrumbs?.length
      ? breadcrumbs.length - 1
      : -1;
    const productBreadcrumbItems: BreadcrumbItem[] = breadcrumbs?.length
      ? breadcrumbs.map(({ name, urlKey }, index) => ({
          label: name,
          href:
            index === lastBreadcrumbIndex
              ? undefined
              : generateRoute(
                  `${storeURL}${ROUTES.CATEGORY_PRODUCT_CMS_PAGE}`,
                  {
                    urlKey,
                  }
                ),
        }))
      : [{ label: productDetails?.name ?? productName }];

    setDisplayBreadcrumbs([
      { label: "Home", href: `${storeURL}` },
      ...productBreadcrumbItems,
    ]);
  };

  useEffect(() => {
    const getterSetterProductData = async () => {
      try {
        const productData = await fetchProductDetail({ urlKey: productSku });
        setProductDetails(productData);
        if (!attributes) {
          setConfigurableProduct({
            sku: productData?.sku ?? "",
            id: productData?.id.toString() ?? "",
            isPdEnable: productData?.isPdEnable ?? false,
            designLink: productData?.designLink ?? ""
          });
          setAttributesData(productData?.attributes ?? []);
          setCustomOptions(productData?.options ?? []);
          setConfigurableProductLinks(
            productData?.configurableProductLinks ?? []
          );
          setUnavailableVariants(productData?.unavailableVariants ?? null);
          setQtyEnabledAttribute(productData?.qtyEnabledAttribute);
          setRfqEnable(productData?.rfqEnable || false);
          setAttributes(true);
        }
        const productBreadcrumbData = await fetchProductBreadcrumbDetail({
          categoryId: Number(currentCategoryId),
          sku: productData?.sku ?? "",
        });
        getBreadcrumbItems(
          productBreadcrumbData?.data ?? null,
          productData?.name ?? productSku
        );
      } catch (error) {
        console.error("Error fetching Product Details:", error);
      } finally {
        setIsProductDetailLoading(false);
      }
    };

    getterSetterProductData();
  }, []);

  useEffect(() => {
    const getVariantDetails = async () => {
      const variantDetails = await fetchProductDetail({ sku: currentSKU, configurableProductId: configurableProduct.id });
      setProductDetails(variantDetails);
    };

    if (attributes && currentSKU != "") {
      getVariantDetails();
    }
  }, [currentSKU, attributes]);

  const handleAttributeSelection = (
    matchingVariant: ProductAPI.ConfigurableProductLinks
  ) => {
    setCurrentSKU(matchingVariant.sku);
  };

  const handleTabChangeEvent = (tabValue: string) => {
    setSelectedTab(tabValue);
    if (tabValue === "tab3") {
      handleScrollToTop("tabSection");
    }
  };
  const retrieveMoreReviews = (pageNumber: number) => {
    handleScrollToTop("tabSection");
    setCurrentPageNumber(pageNumber);
    setGetReviews(true);
  };
  const reviewTabTitle = () => {
    return productDetails &&
      productDetails?.reviewCount &&
      productDetails?.reviewCount > 0
      ? `${localization.customer.reviews.title} (${productDetails.reviewCount})`
      : `${localization.customer.reviews.title}`;
  };

  const ratingConfig = {
    emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-1",
    fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-1",
    fractions: 1,
  };
  const { alert, clearAlert, handleReviewFormSubmit } = useReview();

  const {
    addItemToWishlist,
    updateItemToWishlist,
    alert: wishlistAlert,
    clearAlert: clearWishlistAlert,
  } = useWishlist();
  const handleWishlistClick = useCallback(
    async (
      data: CartWishListFormData,
      wishlistItemId: number,
      reset: () => void
    ) => {
      if (wishlistItemId > 0) {
        await updateItemToWishlist(
          {
            wishlistItemId,
            sku: configurableProduct.sku,
            ...data,
          },
          reset
        );
      } else {
        await addItemToWishlist(
          {
            sku: configurableProduct.sku,
            ...data,
          },
          true,
          reset
        );
      }
    },
    [addItemToWishlist, configurableProduct]
  );
  const handleDesignItClick = useCallback(
    (data: CartWishListFormData, reset: () => void) => {
      if (productDetails) {
        const requiredDesignerData = {
          productDetails: {
            id: productDetails.id.toString(),
            designLink: productDetails.designLink,
            configurableProductLinks: configurableProductLinks,
            customOptions: customOptions,
          },
          formData: data,
          configurableProduct: configurableProduct,
          qtyEnabledAttribute: Boolean(qtyEnabledAttribute),
        };
        const { designerLink, designerToolData } = setUpDesignerData(requiredDesignerData);
        redirectToDesignerTool(designerLink, designerToolData);
      }
      reset();
      return;
    },
    [productDetails]
  );

  const {
    addToCart,
    updateCartItem,
    alert: cartAlert,
    clearAlert: clearCartAlert,
    isAddToCartLoading,
    prepareAddToCartPayload,
  } = useCart();

  const {
    addToQuote,
    prepareAddToQuotePayload,
    isAddToQuoteLoading,
    alert: quoteAlert,
    clearAlert: clearQuoteAlert,
  } = useQuote();

  const { recentlyProductsSettings, desigerSettings } = useSetting();
  const handleCartClick = useCallback(
    async (data: CartWishListFormData, reset: () => void, itemId: string) => {
      if (itemId != "") {
        await updateCartItem(
          {
            items: [
              {
                sku: configurableProduct.sku,
                itemId: Number(itemId),
                qty: data.qty,
                productId: configurableProduct.id,
                attributes: data.attributes,
              },
            ],
            options: data.options,
          },
          reset
        );
      } else {
        await addToCart(
          prepareAddToCartPayload(
            data,
            configurableProduct,
            qtyEnabledAttribute
          ),
          reset
        );
      }
    },
    [
      addToCart,
      configurableProduct,
      prepareAddToCartPayload,
      qtyEnabledAttribute,
      updateCartItem,
    ]
  );

  const handleQuoteClick = useCallback(
    async (data: CartWishListFormData, reset: () => void) => {
      await addToQuote(
        prepareAddToQuotePayload(
          data,
          configurableProduct,
          qtyEnabledAttribute
        ),
        reset
      );
    },
    [
      addToQuote,
      configurableProduct,
      prepareAddToCartPayload,
      qtyEnabledAttribute,
    ]
  );

  const mergedAlert = wishlistAlert || cartAlert || quoteAlert;
  const mergedClearAlert = wishlistAlert
    ? clearWishlistAlert
    : cartAlert
    ? clearCartAlert
    : clearQuoteAlert;

  if (isProductDetailLoading && productDetails === undefined) {
    router.replace("/not-found");
  }

  if (!isProductDetailLoading && productDetails != undefined) {
    // Add to cookie with validation
    addProductToCookie(
      productDetails.id,
      productDetails.sku,
      recentlyProductsSettings.lifetime
    );
  }

  return (
    <>
      <BreadCrumbSchema breadcrumbs={displayBreadcrumbs} />
      <ProductSchema productDetails={productDetails} />
      {isProductDetailLoading ? (
        <ProductDetailsSkeleton />
      ) : (
        <>
          <Breadcrumb
            LinkComponent={BreadcrumbLink}
            items={displayBreadcrumbs}
          />
          <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
            <div className="container container-small">
              {mergedAlert && (
                <Alert
                  message={mergedAlert.message}
                  type={mergedAlert.type}
                  onClose={mergedClearAlert}
                  LinkComponent={Link}
                  link={mergedAlert.link}
                  linkText={mergedAlert.linkText}
                  afterLinkMessage={mergedAlert.afterLinkMessage}
                />
              )}
              {alertFromQuery && (
                <Alert
                  message={alertFromQuery.message}
                  type={alertFromQuery.type}
                  onClose={clearAlertFromQuery}
                />
              )}
              <div className="flex flex-wrap">
                <div className="w-full xl:w-[640px] 2xl:w-[760px]">
                  <ImageGallery
                    productImages={productDetails?.mediaGalleryEntries || []}
                  />
                </div>
                <div className="w-full xl:w-[calc(100%-640px)] 2xl:w-[calc(100%-760px)] mt-10 xl:mt-0 xl:ps-16">
                  {productDetails && (
                    <ProductInformation
                      product={productDetails}
                      attribute={attributesData}
                      customOptions={customOptions}
                      unavailableVariants={unavailableVariants ?? {}}
                      attributeSelection={handleAttributeSelection}
                      handleWishlistClick={handleWishlistClick}
                      handleDesignItClick={handleDesignItClick}
                      handleCartClick={handleCartClick}
                      handleQuoteClick={handleQuoteClick}
                      isAddToCartLoading={isAddToCartLoading}
                      isAddToQuoteLoading={isAddToQuoteLoading}
                      onReviewClick={() => handleTabChangeEvent("tab3")}
                      configurableProductLinks={configurableProductLinks}
                      qtyEnabledAttribute={qtyEnabledAttribute}
                      rfqEnable={desigerSettings.rfqEnable && rfqEnable}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
            <div className="container container-small" id="tabSection">
              <Tabs.Root
                className="w-full"
                defaultValue="tab1"
                value={selectedTab}
                onValueChange={handleTabChangeEvent}
              >
                <Tabs.List className="flex border-b mb-5 overflow-x-auto">
                  <Tabs.Trigger
                    className="uppercase text-nowrap font-bold md:border-b-2 transition-all duration-300 ease-in md:border-transparent md:data-[state=active]:border-black max-[767px]:*:data-[state=active]:text-primary !ml-0 py-2 mx-5 md:mx-12"
                    value="tab1"
                    title="Description"
                  >
                    <HeadingElement type="h2">Description</HeadingElement>
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    className="uppercase text-nowrap font-bold md:border-b-2 transition-all duration-300 ease-in md:border-transparent md:data-[state=active]:border-black max-[767px]:*:data-[state=active]:text-primary py-2 mx-5 md:mx-12 text-center"
                    value="tab2"
                    title="Additional information"
                  >
                    <HeadingElement type="h2">
                      Additional information
                    </HeadingElement>
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    className="uppercase text-nowrap font-bold md:border-b-2 transition-all duration-300 ease-in md:border-transparent md:data-[state=active]:border-black max-[767px]:*:data-[state=active]:text-primary py-2 mx-5 md:mx-12 text-center"
                    value="tab3"
                    title="Reviews"
                  >
                    <HeadingElement type="h2">
                      {reviewTabTitle()}
                    </HeadingElement>
                  </Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content className="" value="tab1">
                  <RenderHtml
                    htmlContent={
                      productDetails?.customAttributes?.description ?? ""
                    }
                  />
                </Tabs.Content>
                <Tabs.Content className="" value="tab2">
                  {Object.keys(productDetails?.additionalInformation ?? {})
                    .length > 0 ? (
                    <AdditionalInformation
                      information={productDetails?.additionalInformation ?? {}}
                    />
                  ) : (
                    <span>No Additional Information Available</span>
                  )}
                </Tabs.Content>
                <Tabs.Content className="" value="tab3">
                  {isReviewLoading ? (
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
                        errorsLocalization={reviewFormErrorLocalization(
                          localization
                        )}
                        onFormSubmit={handleReviewFormSubmit}
                      />
                    )}
                  </div>
                </Tabs.Content>
              </Tabs.Root>
            </div>
          </div>
          {productDetails && <RelatedProduct sku={productDetails.sku} />}
          {productDetails && (
            <RecentlyViewProduct
              productId={productDetails.id}
              maxProduct={recentlyProductsSettings.maxProducts}
            />
          )}
        </>
      )}
    </>
  );
};

export default ProductDetails;
