import { ProductAPI, QuoteAPI, WishlistAPI } from "headless-api-wrapper-types";
import { CartAPI } from "headless-api-wrapper-types";
import {
  HeadingElement,
  ImageGallery,
  Rating,
  StockStatus,
} from "headless-ui-components/Utilities";
import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import { productDetailLocalization } from "../ProductDetail/DetailLocalization";
import { useLocalization } from "@/contexts/LocalizationContext";
import RenderHtml from "../RenderHtml";
import { useProductDetail } from "@/hooks/useProductDetail";
import {
  COOKIE_STORAGE_KEY,
  NOT_LOGGED_IN_CUSTOMER_GROUP_ID,
} from "@/constants/customer";
import Cookies from "js-cookie";
import ProductDetailConfiguration from "./ProductDetailConfiguration";

import { useCart } from "@/hooks/useCart";
import { useSearchParams } from "next/navigation";
import ProductDetailTabs from "./ProductDetailTabs";
import { useWishlist } from "@/hooks/useWishlist";
import { Alert } from "headless-ui-components/Utilities/Alert";
import Link from "next/link";
import { useScrollTop } from "@/hooks/useScrollTop";
import { useProductReviews } from "@/hooks/useProductReviews";
import {
  ProductPrice,
  SocialMediaSharable,
  TierPrices,
} from "headless-ui-components/ProductDetails";
import { generateRoute, isDesktop } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import { DEFAULT_IMAGE_PATH, PRODUCT_DETAIL_TABS } from "@/constants";
import {
  productDetailMainGalleryConfig,
  productDetailThumbnailConfig,
} from "@/config/swiperConfig";
import { useQuote } from "@/hooks/useQuote";
import { useProductPriceCalculation } from "@/hooks/useProductPriceCalculation";
import {
  AttributeOptions,
  ProductFormattedPrices,
} from "./ProductDetail.types";
import { useSetting } from "@/contexts/SettingContext";
import Image from "next/image";
import RelatedProducts from "./RelatedProducts";
import RecentlyViewProducts from "./RecentlyViewProducts";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";

interface ProductDetailContainerProps {
  baseProduct: ProductAPI.ProductDetailsResult;
}

interface EditItemData {
  cartItemResponse?: CartAPI.CartItemEditResponse["data"];
  quoteItemResponse?: QuoteAPI.QuoteItemEditResponse["data"];
  wishlistItemResponse?: WishlistAPI.WishlistOptionsResponse["data"] | null;
}

const ProductDetailContainer = ({
  baseProduct,
}: ProductDetailContainerProps) => {
  const searchParams = useSearchParams();
  const { localization, storeURL, locale: currentLocale } = useLocalization();

  const { designerSettings } = useSetting();
  const isRFQEnabled = designerSettings.rfqEnable && baseProduct.rfqEnable;

  // Memoize URL params to prevent unnecessary re-renders
  const urlParams = useMemo(() => {
    if (searchParams.has("qty")) {
      return Object.fromEntries(searchParams.entries());
    }
    return {};
  }, [searchParams]);

  // Getters & States
  const customerGroupId = String(
    Cookies.get(COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID) ??
      NOT_LOGGED_IN_CUSTOMER_GROUP_ID
  );

  const {
    taxPriceDisplaySettings,
    selectedCurrency,
    getSelectedPrintingMethod,
    getPrintingMethods,
    processAttributes,
    alert: alertFromQuery,
    clearAlert: clearAlertFromQuery,
    getRatingConfig,
    stockConfigureClasses,
    stockStatusClass,
    processFormValues,
  } = useProductDetail();

  const [productDetails, setProductDetails] =
    useState<ProductAPI.ProductDetailsResult>(baseProduct);

  const { formatPrice, getFormattedProductPrices, getProductPrices } =
    useProductPriceCalculation(
      baseProduct,
      productDetails,
      customerGroupId,
      selectedCurrency(),
      currentLocale
    );

  const [quantity, setQuantity] = useState<number>(1);
  const [priceBreakdown, setPriceBreakdown] = useState<ProductFormattedPrices>(
    getFormattedProductPrices(getProductPrices(quantity))
  );
  const [isFetchingVariant, setIsFetchingVariant] = useState(false);
  const [customOptionsValues, setCustomOptionsValues] = useState(
    [] as CartAPI.CartItemOptions[]
  );
  const [attributeValues, setAttributeValues] = useState(
    {} as { [key: string]: AttributeOptions }
  );
  const [printingMethodValues, setPrintingMethodValues] = useState(
    [] as QuoteAPI.QuoteItemEditResult["locations"]
  );

  // Memoize search params to prevent unnecessary re-renders
  const cartItemId = useMemo(
    () => searchParams.get("cart_item_id") ?? "",
    [searchParams]
  );
  const wishlistItemId = useMemo(
    () => Number(searchParams.get("wishlist_item_id")) ?? 0,
    [searchParams]
  );
  const quoteItemId = useMemo(
    () => Number(searchParams.get("quote_item_id")) ?? 0,
    [searchParams]
  );

  // Memoize attributes to prevent unnecessary recalculations
  const attributes = useMemo(() => {
    return processAttributes(
      baseProduct.attributes ?? [],
      cartItemId || wishlistItemId || quoteItemId
        ? undefined
        : baseProduct.qtyEnabledAttribute
    );
  }, [
    processAttributes,
    baseProduct.attributes,
    baseProduct.qtyEnabledAttribute,
    cartItemId,
    quoteItemId,
    wishlistItemId,
  ]);

  const [editItemData, setEditItemData] = useState<EditItemData>({});
  const [selectedTab, setSelectedTab] = useState<string>(
    PRODUCT_DETAIL_TABS.DESCRIPTION
  );

  // Track if edit data has already been fetched to prevent duplicate calls
  const hasFetchedEditDataRef = useRef(false);
  const isInitializedRef = useRef(false);

  // Determine update states
  const isUpdateCartItem = Boolean(
    editItemData.cartItemResponse &&
      Object.keys(editItemData.cartItemResponse).length
  );

  const isUpdateWishlistItem = Boolean(
    editItemData.wishlistItemResponse &&
      Object.keys(editItemData.wishlistItemResponse).length
  );

  // hooks initialization
  const { handleScrollToTop } = useScrollTop();
  const {
    addItemToWishlist,
    alert: wishlistAlert,
    clearAlert: clearWishlistAlert,
    fetchWishlistItem,
    updateItemToWishlist,
    removeItemFromWishlist,
  } = useWishlist();
  const {
    addToCart,
    updateCartItem,
    alert: cartAlert,
    clearAlert: clearCartAlert,
    isAddToCartLoading,
    prepareAddToCartPayload,
    fetchCartItem,
    isFetchingCartItem,
    setIsFetchingCartItem,
    setValidateCartQuantity,
    validateCartQuantity,
    setIsAddToCartLoading,
    removeItemFromCart,
  } = useCart();
  const productConfigurationLocalization =
    productDetailLocalization(localization);
  const {
    productReviews,
    isReviewsLoading,
    fetchReviews,
    setCurrentPageNumber,
    alert,
    clearAlert,
    handleReviewFormSubmit,
  } = useProductReviews(baseProduct.sku);
  const {
    addToQuote,
    isAddToQuoteLoading,
    alert: quoteAlert,
    clearAlert: clearQuoteAlert,
    fetchQuoteItem,
  } = useQuote();

  const mergedAlert = wishlistAlert || cartAlert || quoteAlert;
  const mergedClearAlert = wishlistAlert
    ? clearWishlistAlert
    : cartAlert
    ? clearCartAlert
    : clearQuoteAlert;

  // Memoize fetchMatchingVariantDetails to prevent unnecessary re-renders
  const fetchMatchingVariantDetails = useCallback(
    async (
      matchingVariant: ProductAPI.ConfigurableProductLinks,
      isUpdatePrice: boolean
    ) => {
      if (isFetchingCartItem || isFetchingVariant) return;
      setIsFetchingVariant(true);
      try {
        const variantDetails: ProductAPI.ProductDetailsResult =
          await fetchClient.endpoint(API_ROUTES.GET_PRODUCT_DETAILS).get({
            sku: matchingVariant.sku,
            configurableProductId: baseProduct.id,
          });

        if (!variantDetails) {
          throw new Error(`Variant API failed.`);
        }

        setProductDetails(variantDetails);
        if (
          !baseProduct.qtyEnabledAttribute ||
          isUpdatePrice ||
          Object.keys(urlParams).length > 1
        ) {
          setPriceBreakdown(getFormattedProductPrices(getProductPrices()));
        }
      } catch (error) {
        console.error("Error fetching variant details:", error);
      } finally {
        setIsFetchingVariant(false);
      }
    },
    [
      isFetchingCartItem,
      isFetchingVariant,
      baseProduct.id,
      baseProduct.qtyEnabledAttribute,
      urlParams,
      getFormattedProductPrices,
      getProductPrices,
    ]
  );

  // Optimized data fetching with better state management
  useEffect(() => {
    // Initialize quantity from URL params
    if (urlParams.qty && !isInitializedRef.current) {
      setQuantity(Number(urlParams.qty));
    }

    // If no cart/wishlist/quote item IDs, set loading to false immediately
    if (!cartItemId && !wishlistItemId && !quoteItemId) {
      setIsFetchingCartItem(false);
      hasFetchedEditDataRef.current = false;
      isInitializedRef.current = true;
      return;
    }

    // If we've already fetched the edit data, don't fetch again
    if (hasFetchedEditDataRef.current) {
      return;
    }

    const fetchEditData = async () => {
      try {
        hasFetchedEditDataRef.current = true;

        // Fetch all edit data in parallel using Next.js API routes

        const [cartResponse, quoteResponse, wishlistResponse]: [
          CartAPI.CartItemEditResponse["data"] | null,
          QuoteAPI.QuoteItemEditResult | null,
          WishlistAPI.WishlistOptionsResponse["data"] | null
        ] = await Promise.all([
          cartItemId ? fetchCartItem(cartItemId) : Promise.resolve(null),
          quoteItemId ? fetchQuoteItem(quoteItemId) : Promise.resolve(null),
          wishlistItemId
            ? fetchWishlistItem(wishlistItemId)
            : Promise.resolve(null),
        ]);

        // Determine prioritized response
        let prioritizedResponse:
          | CartAPI.CartItemEditResponse["data"]
          | QuoteAPI.QuoteItemEditResult
          | WishlistAPI.WishlistOptionsResponse["data"]
          | null = null;

        if (cartItemId && cartResponse) {
          prioritizedResponse = cartResponse;
        } else if (quoteItemId && quoteResponse) {
          prioritizedResponse = quoteResponse;
        } else if (wishlistItemId && wishlistResponse) {
          prioritizedResponse = wishlistResponse;
        }

        // Update edit item data in one batch
        setEditItemData({
          cartItemResponse: cartResponse || undefined,
          quoteItemResponse: quoteResponse || undefined,
          wishlistItemResponse: wishlistResponse || null,
        });

        // Process prioritized response
        if (prioritizedResponse) {
          setCustomOptionsValues(prioritizedResponse?.options ?? []);

          if ("qty" in prioritizedResponse) {
            setQuantity(prioritizedResponse?.qty ?? 1);
          }

          if (
            "attributes" in prioritizedResponse &&
            prioritizedResponse?.attributes.length
          ) {
            const attributeOptionValues = Object.fromEntries(
              prioritizedResponse.attributes
                .map((attr) => {
                  const productAttribute = attributes.find(
                    (attribute) => attribute.id === attr.optionId?.toString()
                  );
                  return productAttribute && attr.optionValue && attr.optionId
                    ? ([
                        productAttribute.attributeCode,
                        {
                          id: attr.optionValue.toString(),
                          label: attr.label,
                          optionId: attr.optionId.toString(),
                          optionValue: attr.optionValue.toString(),
                        },
                      ] as [string, AttributeOptions])
                    : null;
                })
                .filter(
                  (entry): entry is [string, AttributeOptions] => entry !== null
                )
            );
            setAttributeValues(attributeOptionValues);
          }

          if (
            prioritizedResponse &&
            "locations" in prioritizedResponse &&
            "printingMethods" in prioritizedResponse
          ) {
            const standardPrintingMethodId = prioritizedResponse.printingMethods
              .length
              ? prioritizedResponse.printingMethods[0]
              : null;

            const newLocations = prioritizedResponse.locations.map(
              (location) => ({
                ...location,
                printingMethodId:
                  standardPrintingMethodId ?? location.printingMethodId,
              })
            );

            setPrintingMethodValues(newLocations);
          }
        }
      } catch (error) {
        console.error("Error fetching edit items:", error);
      } finally {
        setIsFetchingCartItem(false);
        isInitializedRef.current = true;
      }
    };

    fetchEditData();
  }, [
    cartItemId,
    wishlistItemId,
    quoteItemId,
    attributes,
    setIsFetchingCartItem,
  ]);

  // Start loading reviews data early for better performance
  useEffect(() => {
    if (baseProduct.sku) {
      fetchReviews();
    }
  }, [baseProduct.sku, fetchReviews]);

  // Handle URL parameters for attributes when no cart item is being edited
  useEffect(() => {
    if (
      Object.keys(urlParams).length &&
      !cartItemId &&
      attributes.length &&
      isInitializedRef.current
    ) {
      const attributeValuesObject = Object.fromEntries(
        attributes
          .map((attribute) => {
            const selectedOptionId = urlParams[attribute.id];
            const selectedOption = selectedOptionId
              ? attribute.options.find(
                  (option) => option.id === selectedOptionId
                )
              : null;

            return selectedOption
              ? ([
                  attribute.attributeCode,
                  {
                    id: selectedOptionId,
                    label: attribute.label,
                    optionId: attribute.id.toString(),
                    optionValue: selectedOptionId,
                  },
                ] as [string, AttributeOptions])
              : null;
          })
          .filter(
            (entry): entry is [string, AttributeOptions] => entry !== null
          )
      );
      setAttributeValues(attributeValuesObject);
    }
  }, [urlParams, cartItemId, attributes]);

  // Reset fetch flags when item IDs change
  useEffect(() => {
    hasFetchedEditDataRef.current = false;
    isInitializedRef.current = false;
  }, [cartItemId, wishlistItemId, quoteItemId]);

  const loadReviewTab = useCallback(async () => {
    setSelectedTab(PRODUCT_DETAIL_TABS.REVIEWS);
    await fetchReviews();
  }, [fetchReviews]);

  const handleTabChange = useCallback(
    async (tab: string) => {
      setSelectedTab(tab);
      if (tab === "reviews") {
        handleScrollToTop("productDetailTabSection");
        await fetchReviews();
      }
    },
    [handleScrollToTop, fetchReviews]
  );

  const handlePageChange = useCallback(
    async (pageNumber: number) => {
      handleScrollToTop("productDetailTabSection");
      setCurrentPageNumber(pageNumber);
      await fetchReviews();
    },
    [handleScrollToTop, setCurrentPageNumber, fetchReviews]
  );

  const handleAddToCart = useCallback(
    async (
      data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
      reset: () => void,
      isUpdateWishlistItem: boolean
    ): Promise<boolean> => {
      try {
        return await addToCart(data, reset, isUpdateWishlistItem).then(
          async (response) => {
            if (response) {
              if (isUpdateWishlistItem) {
                setIsAddToCartLoading(true);
                await removeItemFromWishlist({
                  sku: baseProduct.sku,
                  wishlistItemId: wishlistItemId,
                });
                setIsAddToCartLoading(false);
                setEditItemData((prev) => ({
                  ...prev,
                  wishlistItemResponse: null,
                }));
              }
              setProductDetails(baseProduct);
            }

            return response;
          }
        );
      } catch {
        return false;
      }
    },
    [
      addToCart,
      isUpdateWishlistItem,
      setIsAddToCartLoading,
      removeItemFromWishlist,
      baseProduct.sku,
      wishlistItemId,
      baseProduct,
    ]
  );

  const handleAddToWishlist = useCallback(
    async (
      payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
      isUpdateCartItem: boolean,
      reset?: () => void
    ): Promise<boolean> => {
      try {
        return await addItemToWishlist(payload, !isUpdateCartItem, reset).then(
          async (response) => {
            if (response) {
              if (isUpdateCartItem) {
                await removeItemFromCart(Number(cartItemId), true);
              } else {
                setProductDetails(baseProduct);
              }
            }
            return response;
          }
        );
      } catch {
        return false;
      }
    },
    [
      addItemToWishlist,
      isUpdateCartItem,
      removeItemFromCart,
      cartItemId,
      baseProduct,
    ]
  );

  const handleAddToQuote = useCallback(
    async (
      data: Omit<QuoteAPI.QuoteItemAddRequest, "storeId" | "quoteId">,
      reset: () => void,
      isUpdateWishlistItem: boolean,
      isUpdateQuoteItem: boolean
    ): Promise<boolean> => {
      try {
        return await addToQuote(data, reset, isUpdateQuoteItem).then(
          (response) => {
            if (response && !isUpdateWishlistItem) {
              setProductDetails(baseProduct);
            }
            return response;
          }
        );
      } catch {
        return false;
      }
    },
    [addToQuote, isUpdateWishlistItem, baseProduct]
  );

  const formattedTierPrices = useMemo(() => {
    return (
      productDetails?.tierPrices.map((tierPrice: ProductAPI.TierPrice) => ({
        ...tierPrice,
        formattedFixedPrice: formatPrice(tierPrice.fixedPrice),
      })) ?? []
    );
  }, [productDetails?.tierPrices, formatPrice]);

  return (
    <>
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
                productDetailMainGalleryConfig={productDetailMainGalleryConfig}
                productDetailThumbnailConfig={productDetailThumbnailConfig}
                defaultImagePath={DEFAULT_IMAGE_PATH}
                ImageComponent={Image}
              />
            </div>
            <div
              className={`w-full xl:w-[calc(100%-640px)] 2xl:w-[calc(100%-760px)] mt-10 xl:mt-0 xl:ps-16`}
            >
              <HeadingElement
                type="h1"
                titleClass="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-3"
              >
                {baseProduct?.name}
              </HeadingElement>
              <div
                className={`flex flex-wrap items-center justify-between gap-y-2${
                  isFetchingVariant ? "pointer-events-none opacity-20" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-x-2 max-[767px]:w-full">
                  <StockStatus
                    configureStatus={stockConfigureClasses(productDetails)}
                    statusName={stockStatusClass(
                      productDetails?.stock ?? true,
                      "name"
                    )}
                  />
                  {Boolean(
                    baseProduct?.reviewCount && baseProduct.reviewCount > 0
                  ) ? (
                    <div
                      className="flex items-center justify-center space-x-1 cursor-pointer"
                      onClick={loadReviewTab}
                    >
                      <div className="flex">
                        <Rating value={baseProduct.rating} />
                      </div>
                      {baseProduct?.reviewCount &&
                        baseProduct?.reviewCount > 0 && (
                          <p className="text-sm leading-4 text-lightgray">
                            ({baseProduct.reviewCount ?? 0})
                          </p>
                        )}
                    </div>
                  ) : (
                    <div
                      className="flex items-center justify-center space-x-1 cursor-pointer text-lightgray hover:text-primary transition-all duration-300 ease-in"
                      onClick={loadReviewTab}
                    >
                      {localization.products.firstReviewMessage}
                    </div>
                  )}
                </div>
                <p className="text-lightgray md:text-lg">
                  {localization.orderDetails.sku}:{" "}
                  <span className="font-medium">{baseProduct?.sku}</span>
                </p>
              </div>
              <ProductPrice
                basePrice={
                  isRFQEnabled
                    ? formatPrice(baseProduct.discountedPrice)
                    : priceBreakdown.basePriceExclTax
                }
                basePriceInclTax={
                  isRFQEnabled
                    ? formatPrice(baseProduct.discountedPrice)
                    : priceBreakdown.basePrice
                }
                finalPrice={
                  isRFQEnabled
                    ? formatPrice(baseProduct.discountedPrice)
                    : priceBreakdown.discountedPriceExclTax
                }
                finalPriceInclTax={
                  isRFQEnabled
                    ? formatPrice(baseProduct.discountedPrice)
                    : priceBreakdown.discountedPrice
                }
                displayPrice={taxPriceDisplaySettings.productCatalog}
                exclTaxPriceTitle={
                  productConfigurationLocalization.exclTaxPriceTitle
                }
                className={
                  isFetchingVariant ? "pointer-events-none opacity-20" : ""
                }
              />
              {baseProduct?.customAttributes?.shortDescription && (
                <div
                  className={`text-lightgray mb-4 md:mb-7 md:text-lg${
                    isFetchingVariant ? "pointer-events-none opacity-20" : ""
                  }`}
                >
                  <RenderHtml
                    htmlContent={
                      baseProduct?.customAttributes?.shortDescription
                    }
                  />
                </div>
              )}
              {productDetails?.tierPrices && (
                <TierPrices
                  tierPrices={formattedTierPrices}
                  className={
                    isFetchingVariant ? "pointer-events-none opacity-20" : ""
                  }
                  localization={{
                    buy: productConfigurationLocalization.buy,
                    for: productConfigurationLocalization.for,
                    eachAnd: productConfigurationLocalization.eachAnd,
                    savePercentage:
                      productConfigurationLocalization.savePercentage,
                  }}
                />
              )}
              <ProductDetailConfiguration
                className={
                  isFetchingCartItem || isFetchingVariant
                    ? "pointer-events-none opacity-20"
                    : ""
                }
                baseProduct={baseProduct}
                processAttributes={processAttributes}
                currentProductDetails={productDetails}
                getSelectedPrintingMethod={getSelectedPrintingMethod}
                getPrintingMethods={getPrintingMethods}
                customerGroupId={customerGroupId}
                currentLocale={currentLocale}
                currentCurrency={selectedCurrency}
                quantity={quantity}
                setQuantity={setQuantity}
                setPriceBreakdown={setPriceBreakdown}
                fetchMatchingVariantDetails={fetchMatchingVariantDetails}
                handleAddToWishlist={handleAddToWishlist}
                handleAddToCart={handleAddToCart}
                handleUpdateCartItem={updateCartItem}
                isAddToCartLoading={isAddToCartLoading}
                prepareAddToCartPayload={prepareAddToCartPayload}
                cartItemResponse={editItemData.cartItemResponse}
                quoteItemResponse={editItemData.quoteItemResponse}
                wishlistItemResponse={editItemData.wishlistItemResponse}
                updateItemToWishlist={updateItemToWishlist}
                handleAddToQuote={handleAddToQuote}
                isAddToQuoteLoading={isAddToQuoteLoading}
                setValidateCartQuantity={setValidateCartQuantity}
                validateCartQuantity={validateCartQuantity}
                processFormValues={processFormValues}
                setCustomOptionsValues={setCustomOptionsValues}
                setAttributeValues={setAttributeValues}
                attributeValues={attributeValues}
                customOptionsValues={customOptionsValues}
                printingMethodValues={printingMethodValues}
              />
              <SocialMediaSharable
                LinkComponent={Link}
                url={`${storeURL}${generateRoute(
                  ROUTES.CATEGORY_PRODUCT_CMS_PAGE,
                  {
                    urlKey: baseProduct.sku,
                  }
                )}`}
                title={baseProduct.name}
                localization={localization.socialMediaShare}
                isMobile={!isDesktop()}
              />
            </div>
          </div>
        </div>
      </div>
      <ProductDetailTabs
        selectedTab={selectedTab}
        productDetails={baseProduct}
        handleTabChange={handleTabChange}
        productReviews={productReviews}
        handlePageChange={handlePageChange}
        isReviewsLoading={isReviewsLoading}
        alert={alert}
        clearAlert={clearAlert}
        ratingConfig={getRatingConfig()}
        handleReviewFormSubmit={handleReviewFormSubmit}
        loadReviewTab={loadReviewTab}
      />
      {baseProduct?.sku && (
        <>
          <RelatedProducts sku={baseProduct.sku} />
          <RecentlyViewProducts sku={baseProduct.sku} />
        </>
      )}
    </>
  );
};

export default ProductDetailContainer;
