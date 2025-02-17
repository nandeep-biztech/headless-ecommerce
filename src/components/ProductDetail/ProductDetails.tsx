"use client";

import { useLocalization } from "@/contexts/LocalizationContext";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import ImageGallery from "./ImageGallery";
import ProductInformation from "./ProductInformation";
import { CartAPI, ProductAPI, ReviewAPI } from "headless-api-wrapper-types";
import * as Tabs from "@radix-ui/react-tabs";
import {
  fetchProductBreadcrumbDetail,
  fetchProductDetail,
  fetchProductReviews,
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
import { BreadcrumbItem } from "@/types/productList.types";
import Link from "next/link";
import ProductDetailsSkeleton from "./ProductDetailsSkeleton";
import { generateRoute, toCamelCase } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import ReviewSectionSkeleton from "./ReviewSectionSkeleton";
import dynamic from "next/dynamic";
import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import { useReview } from "@/hooks/useReview";
import { useWishlist } from "@/hooks/useWishlist";
import { DEFAULT_QUANTITY } from "@/constants";
import { CartWishListFormData } from "headless-ui-components/Cart/CartForm";
import { useCart } from "@/hooks/useCart";

const RelatedProduct = dynamic(() => import("./RelatedProduct"), {
  ssr: false,
  loading: () => <ProductSliderSkeleton length={6} />,
});

export interface AttributeOptions {
  id: string;
  label: string;
  value: string;
}

export interface SelectedAttribute {
  [key: string]: AttributeOptions | null;
}

interface Props {
  productSku: string;
}

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const ProductDetails = ({ productSku }: Props) => {
  const [currentSKU, setCurrentSKU] = useState<string>("");
  const [productDetails, setProductDetails] =
    useState<ProductAPI.ProductDetailsResult | null>(null);
  const [attributes, setAttributes] = useState<boolean>(false);
  const [attributesData, setAttributesData] = useState<
    ProductAPI.ProductAttribute[]
  >([]);
  const [configurableProductLinks, setConfigurableProductLinks] = useState<
    ProductAPI.ConfigurableProductLinks[]
  >([]);
  const [unavailableVariants, setUnavailableVariants] =
    useState<ProductAPI.UnavailableVariants | null>(null);
  const [productReviews, setProductReviews] =
    useState<ReviewAPI.ReviewData | null>(null);
  const [selectedTab, setSelectedTab] = useState<string>("tab1");
  const [getReviews, setGetReviews] = useState<boolean>(false);
  const [currentPageNumber, setCurrentPageNumber] = useState<number>(1);
  const [displayBreadcrumbs, setDisplayBreadcrumbs] = useState<
    BreadcrumbItem[]
  >([]);
  const [isProductDetailLoading, setIsProductDetailLoading] = useState(true);
  const [isReviewLoading, setIsReviewLoading] = useState(true);
  const { localization, storeURL } = useLocalization();
  const searchParams = useSearchParams();
  const currentCategoryId = useMemo(
    () => searchParams.get("category_id") ?? "",
    [searchParams]
  );

  const [, setSelectedConfigurations] = useState<
    CartAPI.AddToCartAttribute[]
  >([]);
  const [selectedCustomOptions, setSelectedCustomOptions] = useState<
    CartAPI.AddToCartOption[]
  >([]);
  const [quantity, setQuantity] = useState<number>(DEFAULT_QUANTITY);
  const [configurableProductSku, setConfigurableProductSku] =
    useState<string>("");

  const getBreadcrumbItems = (
    breadcrumbs: ProductAPI.BreadcrumbItem[] | null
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
      : [{ label: productDetails?.name ?? productSku }];

    setDisplayBreadcrumbs([
      { label: "Home", href: `${storeURL}` },
      ...productBreadcrumbItems,
    ]);
  };

  useEffect(() => {
    const getterSetterProductData = async () => {
      try {
        const productData = await fetchProductDetail({ sku: productSku });
        setProductDetails(productData);
        if (!attributes) {
          setConfigurableProductSku(productData?.sku ?? "");
          setAttributesData(productData?.attributes ?? []);
          setConfigurableProductLinks(
            productData?.configurableProductLinks ?? []
          );
          setUnavailableVariants(productData?.unavailableVariants ?? null);
          setAttributes(true);
        }
        const productBreadcrumbData = await fetchProductBreadcrumbDetail({
          categoryId: Number(currentCategoryId),
          sku: productSku,
        });
        getBreadcrumbItems(productBreadcrumbData?.data ?? null);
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
      const variantDetails = await fetchProductDetail({ sku: currentSKU });
      setProductDetails(variantDetails);
    };

    if (attributes && currentSKU != "") {
      getVariantDetails();
    }
  }, [currentSKU, attributes]);

  const fetchMatchingSKU = (
    selectedAttributes: { [key: string]: string },
    details: ProductAPI.ConfigurableProductLinks[]
  ) => {
    const matchingVariant = details.find((detail) =>
      Object.keys(selectedAttributes).every(
        (key) =>
          detail[key as keyof ProductAPI.ConfigurableProductLinks] ===
          selectedAttributes[key]
      )
    );
    if (matchingVariant) {
      return matchingVariant.sku;
    }
    return "";
  };

  const handleAttributeSelection = (selectedAttributes: SelectedAttribute) => {
    const modifiedSelectedAttributes: { [key: string]: string } = {};
    const configurations = [];
    for (const key in selectedAttributes) {
      if (selectedAttributes[key]) {
        modifiedSelectedAttributes[toCamelCase(key)] =
          selectedAttributes[key].id;
        const attribute = attributesData.find(
          (attribute) => attribute.label === key
        );
        if (attribute) {
          configurations.push({
            optionId: attribute.id,
            optionValue: modifiedSelectedAttributes[toCamelCase(key)],
          });
        }
      }
    }
    setSelectedConfigurations(configurations);
    const variantSku = fetchMatchingSKU(
      modifiedSelectedAttributes,
      configurableProductLinks
    );
    setCurrentSKU(variantSku);
  };

  const handleTabChangeEvent = (tabValue: string) => {
    setSelectedTab(tabValue); // Update the selected tab
  };
  const retrieveMoreReviews = (pageNumber: number) => {
    setCurrentPageNumber(pageNumber);
    setGetReviews(true);
  };
  useEffect(() => {
    const fetchReviews = async () => {
      if (selectedTab === "tab3" && productDetails?.sku) {
        try {
          setIsReviewLoading(true);
          const getReviewListing: ReviewAPI.ReviewData | null =
            await fetchProductReviews({
              sku: productDetails?.sku,
              pageNumber: currentPageNumber,
            });
          if (getReviewListing && "reviews" in getReviewListing) {
            setProductReviews({
              reviews: getReviewListing.reviews,
              reviewAttributes: getReviewListing.reviewAttributes, // Add this line
              pagination: getReviewListing.pagination, // Add this line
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
  }, [selectedTab, getReviews, productDetails?.sku, currentPageNumber]);
  const reviewTabTitle = () => {
    return productDetails && productDetails?.reviewCount > 0
      ? `Reviews (${productDetails.reviewCount})`
      : `Reviews`;
  };

  const ratingConfig = {
    emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-1",
    fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-1",
    fractions: 1,
  };
  const { alert, clearAlert, handleReviewFormSubmit } = useReview();

  const productDetailLocalization = {
    inStock: localization.products.inStock,
    outOfStock: localization.products.outOfStock,
    required: localization.errors.general.required,
    maxLength: localization.errors.general.maxLength,
    allowedFiles: localization.errors.general.allowedFiles,
  };

  const reviewFormErrorLocalization = {
    nickNameRequired: localization.errors.nickname.required,
    titleRequired: localization.errors.title.required,
    detailRequired: localization.errors.detail.required,
  };

  const {
    addItemToWishlist,
    alert: wishlistAlert,
    clearAlert: clearWishlistAlert,
  } = useWishlist();
  const handleWishlistClick = useCallback(async (data: CartWishListFormData) => {
    await addItemToWishlist(
      {
        sku: configurableProductSku,
        qty: quantity,
        ...data,
      },
      true
    );
  }, [
    addItemToWishlist,
    configurableProductSku,
    quantity,
  ]);

  const {
    addToCart,
    alert: cartAlert,
    clearAlert: clearCartAlert,
    isAddToCartLoading,
  } = useCart();
  const handleCartClick = useCallback(async (data: CartWishListFormData) => {
    await addToCart(
      {
        sku: configurableProductSku,
        qty: quantity,
        ...data,
      },
    );
  }, [
    addToCart,
    configurableProductSku,
    quantity,
  ]);

  const mergedAlert = wishlistAlert || cartAlert
  const mergedClearAlert = clearWishlistAlert || clearCartAlert

  const handleCustomOptionChange = (
    selectedCustomOption: CartAPI.AddToCartOption
  ) => {
    setSelectedCustomOptions((prevOptions) =>
      prevOptions
        .map((option) =>
          option.optionId === selectedCustomOption.optionId
            ? { ...option, ...selectedCustomOption }
            : option
        )
        .some((option) => option.optionId === selectedCustomOption.optionId)
        ? prevOptions.map((option) =>
            option.optionId === selectedCustomOption.optionId
              ? { ...option, ...selectedCustomOption }
              : option
          )
        : [...prevOptions, selectedCustomOption]
    );
  };

  return (
    <>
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
              <div className="flex flex-wrap">
                <div className="w-full xl:w-[640px] 2xl:w-[760px]">
                  <ImageGallery
                    productImages={productDetails?.mediaGalleryEntries || []}
                  />
                </div>
                <div className="flex-1 mt-10 xl:mt-0 xl:ps-16">
                  {productDetails && (
                    <ProductInformation
                      product={productDetails}
                      attribute={attributesData}
                      localization={productDetailLocalization}
                      unavailableVariants={unavailableVariants ?? {}}
                      attributeSelection={handleAttributeSelection}
                      handleWishlistClick={handleWishlistClick}
                      quantity={quantity}
                      setQuantity={setQuantity}
                      handleCustomOptionChange={handleCustomOptionChange}
                      selectedCustomOptions={selectedCustomOptions}
                      handleCartClick={handleCartClick}
                      isAddToCartLoading={isAddToCartLoading}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
            <div className="container container-small">
              <Tabs.Root
                className="w-full"
                defaultValue="tab1"
                onValueChange={handleTabChangeEvent}
              >
                <Tabs.List className="flex border-b mb-5 overflow-x-auto">
                  <Tabs.Trigger
                    className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black !ml-0 py-2 mx-5 md:mx-12"
                    value="tab1"
                    title="Description"
                  >
                    <HeadingElement type="h2">Description</HeadingElement>
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black py-2 mx-5 md:mx-12 text-center"
                    value="tab2"
                    title="Additional information"
                  >
                    <HeadingElement type="h2">
                      Additional information
                    </HeadingElement>
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black py-2 mx-5 md:mx-12 text-center"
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
                        ratingConfig={ratingConfig}
                        ratingDetail={productReviews.reviewAttributes}
                        errorsLocalization={reviewFormErrorLocalization}
                        onFormSubmit={handleReviewFormSubmit}
                      />
                    )}
                  </div>
                </Tabs.Content>
              </Tabs.Root>
            </div>
          </div>
          {productDetails && <RelatedProduct sku={productDetails.sku} />}
        </>
      )}
    </>
  );
};

export default ProductDetails;
