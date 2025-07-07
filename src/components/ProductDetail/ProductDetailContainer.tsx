import { ProductAPI, QuoteAPI, WishlistAPI } from "headless-api-wrapper-types";
import { CartAPI } from "headless-api-wrapper-types";
import {
  HeadingElement,
  Rating,
  StockStatus,
} from "headless-ui-components/Utilities";
import { useEffect, useMemo, useState } from "react";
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
import { fetchProductDetail } from "@/actions/productDetails";
import { useCart } from "@/hooks/useCart";
import { useSearchParams } from "next/navigation";
import ProductDetailTabs from "./ProductDetailTabs";
import { useWishlist } from "@/hooks/useWishlist";
import { Alert } from "headless-ui-components/Utilities/Alert";
import Link from "next/link";
import CartFormSkeleton from "../ProductDetail/CartFormSkeleton";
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
import RelatedProducts from "./RelatedProducts";
import {
  productDetailMainGalleryConfig,
  productDetailThumbnailConfig,
} from "@/config/swiperConfig";
import ImageGallery from "./ImageGallery";
import { useQuote } from "@/hooks/useQuote";
import { useProductPriceCalculation } from "@/hooks/useProductPriceCalculation";
import {
  AttributeOptions,
  ProductFormattedPrices,
} from "./ProductDetail.types";
import { useSetting } from "@/contexts/SettingContext";
import { ProductFormData } from "headless-ui-components/Cart/CartForm";

interface ProductDetailContainerProps {
  baseProduct: ProductAPI.ProductDetailsResult;
  baseProductRelatedProducts: ProductAPI.Product[];
  isBaseProductRelatedProductsLoading: boolean;
}

const ProductDetailContainer = ({
  baseProduct,
  baseProductRelatedProducts,
  isBaseProductRelatedProductsLoading,
}: ProductDetailContainerProps) => {
  const searchParams = useSearchParams();

  const { desigerSettings } = useSetting();
  const isRFQEnabled = desigerSettings.rfqEnable && baseProduct.rfqEnable;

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
  const currentLocale = Cookies.get("CURRENT_LOCALE");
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

  const [cartItemResponse, setCartItemResponse] = useState<
    CartAPI.CartItemEditResponse["data"] | undefined
  >();

  const [quoteItemResponse, setQuoteItemResponse] = useState<
    QuoteAPI.QuoteItemEditResponse["data"] | undefined
  >();

  const [wishlistItemResponse, setWishlistItemResponse] = useState<
    WishlistAPI.WishlistOptionsResponse["data"] | undefined | null
  >();

  const [selectedTab, setSelectedTab] = useState<string>(
    PRODUCT_DETAIL_TABS.DESCRIPTION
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
  const { localization, storeURL } = useLocalization();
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
  } = useProductReviews(productDetails.sku);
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

  const fetchMatchingVariantDetails = async (
    matchingVariant: ProductAPI.ConfigurableProductLinks,
    isUpdatePrice: boolean
  ) => {
    setIsFetchingVariant(true);
    const variantDetails = await fetchProductDetail({
      sku: matchingVariant.sku,
      configurableProductId: String(baseProduct.id),
    });
    setIsFetchingVariant(false);
    if (variantDetails) {
      setProductDetails(variantDetails);
      if (
        !baseProduct.qtyEnabledAttribute ||
        isUpdatePrice ||
        Object.keys(urlParams).length > 1
      ) {
        setPriceBreakdown(getFormattedProductPrices(getProductPrices()));
      }
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      console.log("fetchData");
      if (urlParams.qty) setQuantity(Number(urlParams.qty));

      if (!cartItemId && !wishlistItemId && !quoteItemId) {
        setIsFetchingCartItem(false);
        return;
      }

      try {
        const [cartResponse, quoteResponse, wishlistResponse] =
          await Promise.all([
            cartItemId ? fetchCartItem(cartItemId) : Promise.resolve(null),
            quoteItemId ? fetchQuoteItem(quoteItemId) : Promise.resolve(null),
            wishlistItemId
              ? fetchWishlistItem(wishlistItemId)
              : Promise.resolve(null),
          ]);
        console.log("quoteResponse", quoteResponse);
        setCartItemResponse(cartResponse || null);
        setQuoteItemResponse(quoteResponse || null);
        setWishlistItemResponse(wishlistResponse || null);

        const editResponse =
          (cartItemId ? cartResponse : quoteResponse) || null;
        setCustomOptionsValues(editResponse?.options ?? []);
        setQuantity(editResponse?.qty ?? 1);

        if (editResponse?.attributes.length) {
          const attributeOptionValues = Object.fromEntries(
            editResponse.attributes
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
          editResponse &&
          "locations" in editResponse &&
          "printingMethods" in editResponse
        ) {
          const standardPrintingMethodId = editResponse.printingMethods.length
            ? editResponse.printingMethods[0]
            : null;

          // Single state update to avoid multiple setState calls
          const newLocations = editResponse.locations.map((location) => ({
            ...location,
            printingMethodId:
              standardPrintingMethodId ?? location.printingMethodId,
          }));

          setPrintingMethodValues(newLocations);
        }
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setIsFetchingCartItem(false);
      }
    };

    if (Object.keys(urlParams).length && !cartItemId && attributes.length) {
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

    if (urlParams.qty && !cartItemId) setQuantity(Number(urlParams.qty));

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartItemId, wishlistItemId, quoteItemId]);

  const handleTabChange = async (tab: string) => {
    setSelectedTab(tab);
    if (tab === "reviews") {
      handleScrollToTop("productDetailTabSection");
      await fetchReviews();
    }
  };

  const handlePageChange = async (pageNumber: number) => {
    handleScrollToTop("productDetailTabSection");
    setCurrentPageNumber(pageNumber);
    await fetchReviews();
  };

  const [relatedProductStates, setRelatedProductStates] = useState<{
    relatedProducts: ProductAPI.Product[] | null;
    isLoading: boolean;
  }>({
    relatedProducts: null,
    isLoading: false,
  });

  useEffect(() => {
    setRelatedProductStates({
      relatedProducts: baseProductRelatedProducts,
      isLoading: isBaseProductRelatedProductsLoading,
    });
  }, [baseProductRelatedProducts, isBaseProductRelatedProductsLoading]);

  const handleAddToCart = async (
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
                sku: productDetails.sku,
                wishlistItemId: wishlistItemId,
              });
              setIsAddToCartLoading(false);
              setWishlistItemResponse(null);
            }
            setProductDetails(baseProduct);
          }

          return response;
        }
      );
    } catch {
      return false;
    }
  };

  const handleAddToWishlist = async (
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
  };

  const handleAddToQuote = async (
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
  };

  const formattedTierPrices = () => {
    return (
      productDetails?.tierPrices.map((tierPrice: ProductAPI.TierPrice) => ({
        ...tierPrice,
        formattedFixedPrice: formatPrice(tierPrice.fixedPrice),
      })) ?? []
    );
  };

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
              />
            </div>
            <div
              className={`w-full xl:w-[calc(100%-640px)] 2xl:w-[calc(100%-760px)] mt-10 xl:mt-0 xl:ps-16`}
            >
              {isFetchingVariant && (
                <>
                  <div className="mb-4">
                    <div className="skeleton rounded-lg h-12 w-3/4"></div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between mb-10">
                    <div className="flex items-center md:w-1/2">
                      <div className="skeleton rounded-lg h-9 w-32"></div>
                    </div>
                    <div className="md:w-1/2 flex lg:justify-end">
                      <div className="skeleton rounded-lg h-9 w-52"></div>
                    </div>
                  </div>
                  <div className="mb-4 md:mb-10">
                    <div className="skeleton rounded-lg h-4 w-full mb-1"></div>
                    <div className="skeleton rounded-lg h-4 w-5/6 mb-1"></div>
                    <div className="skeleton rounded-lg h-4 w-full mb-1"></div>
                  </div>
                </>
              )}
              {!isFetchingVariant && (
                <>
                  <div
                    className={
                      isFetchingVariant ? "pointer-events-none opacity-30" : ""
                    }
                  >
                    <HeadingElement
                      type="h1"
                      titleClass="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-3"
                    >
                      {productDetails?.name}
                    </HeadingElement>
                  </div>
                  <div
                    className={`flex flex-wrap items-center justify-between gap-y-2${
                      isFetchingVariant ? "pointer-events-none opacity-30" : ""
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
                        productDetails?.reviewCount &&
                          productDetails.reviewCount > 0
                      ) ? (
                        <div
                          className="flex items-center justify-center space-x-1 cursor-pointer"
                          onClick={() =>
                            handleTabChange(PRODUCT_DETAIL_TABS.REVIEWS)
                          }
                        >
                          <div className="flex">
                            <Rating value={productDetails.rating} />
                          </div>
                          {productDetails?.reviewCount &&
                            productDetails?.reviewCount > 0 && (
                              <p className="text-sm leading-4 text-lightgray">
                                ({productDetails.reviewCount ?? 0})
                              </p>
                            )}
                        </div>
                      ) : (
                        <div
                          className="flex items-center justify-center space-x-1 cursor-pointer text-lightgray hover:text-primary transition-all duration-300 ease-in"
                          onClick={() =>
                            handleTabChange(PRODUCT_DETAIL_TABS.REVIEWS)
                          }
                        >
                          {localization.products.firstReviewMessage}
                        </div>
                      )}
                    </div>
                    <p className="text-lightgray md:text-lg">
                      SKU: <span>{productDetails?.sku}</span>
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
                      isFetchingVariant ? "pointer-events-none opacity-30" : ""
                    }
                  />
                  {productDetails?.customAttributes?.shortDescription && (
                    <div
                      className={`text-lightgray mb-4 md:mb-7 md:text-lg${
                        isFetchingVariant
                          ? "pointer-events-none opacity-30"
                          : ""
                      }`}
                    >
                      <RenderHtml
                        htmlContent={
                          productDetails?.customAttributes?.shortDescription
                        }
                      />
                    </div>
                  )}
                  {productDetails?.tierPrices && (
                    <TierPrices
                      tierPrices={formattedTierPrices()}
                      className={
                        isFetchingVariant
                          ? "pointer-events-none opacity-30"
                          : ""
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
                </>
              )}
              {isFetchingCartItem && <CartFormSkeleton />}
              {!isFetchingCartItem && (
                <ProductDetailConfiguration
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
                  cartItemResponse={cartItemResponse}
                  quoteItemResponse={quoteItemResponse}
                  wishlistItemResponse={wishlistItemResponse}
                  updateItemToWishlist={updateItemToWishlist}
                  handleAddToQuote={handleAddToQuote}
                  isAddToQuoteLoading={isAddToQuoteLoading}
                  setValidateCartQuantity={setValidateCartQuantity}
                  validateCartQuantity={validateCartQuantity}
                  processFormValues={processFormValues}
                  setCartItemResponse={setCartItemResponse}
                  setWishlistItemResponse={setWishlistItemResponse}
                  setCustomOptionsValues={setCustomOptionsValues}
                  setAttributeValues={setAttributeValues}
                  attributeValues={attributeValues}
                  customOptionsValues={customOptionsValues}
                  printingMethodValues={printingMethodValues}
                />
              )}
              <SocialMediaSharable
                LinkComponent={Link}
                url={`${storeURL}${generateRoute(
                  ROUTES.CATEGORY_PRODUCT_CMS_PAGE,
                  {
                    urlKey: productDetails.sku,
                  }
                )}`}
                title={productDetails.name}
                localization={localization.socialMediaShare}
                isMobile={!isDesktop()}
              />
            </div>
          </div>
        </div>
      </div>
      <ProductDetailTabs
        selectedTab={selectedTab}
        productDetails={productDetails}
        handleTabChange={handleTabChange}
        productReviews={productReviews}
        handlePageChange={handlePageChange}
        isReviewsLoading={isReviewsLoading}
        alert={alert}
        clearAlert={clearAlert}
        ratingConfig={getRatingConfig()}
        handleReviewFormSubmit={handleReviewFormSubmit}
      />
      <RelatedProducts
        relatedProductsTitle={localization.products.relatedProducts}
        relatedProducts={relatedProductStates.relatedProducts ?? []}
        isRelatedProductsLoading={relatedProductStates.isLoading}
      />
    </>
  );
};

export default ProductDetailContainer;
