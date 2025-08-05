import { ProductAPI, QuoteAPI, WishlistAPI } from "headless-api-wrapper-types";
import { CartAPI } from "headless-api-wrapper-types";
import {
  HeadingElement,
  ImageGallery,
  Rating,
  StockStatus,
} from "headless-ui-components/Utilities";
import { useEffect, useMemo, useState } from "react";
import { productDetailLocalization } from "../ProductDetail/DetailLocalization";
import { useLocalization } from "@/contexts/LocalizationContext";
import RenderHtml from "../RenderHtml";
import { useProductDetail } from "@/hooks/useProductDetail";
import ProductDetailConfiguration from "./ProductDetailConfiguration";
import { fetchProductDetail } from "@/actions/productDetails";
import { useCart } from "@/hooks/useCart";
import { useSearchParams } from "next/navigation";
import { useWishlist } from "@/hooks/useWishlist";
import { Alert } from "headless-ui-components/Utilities/Alert";
import Link from "next/link";
import { useScrollTop } from "@/hooks/useScrollTop";
import {
  AttributeOptions,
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
import { ProductFormattedPrices } from "./ProductDetail.types";
import { useSetting } from "@/contexts/SettingContext";
import Image from "next/image";
import { useProductContext } from "@/contexts/ProductContext";

interface ProductDetailContainerProps {
  baseProduct: ProductAPI.ProductDetailsResult;
}

const ProductDetailContainer = ({
  baseProduct,
}: ProductDetailContainerProps) => {
  const searchParams = useSearchParams();

  const { designerSettings } = useSetting();
  const isRFQEnabled = designerSettings.rfqEnable && baseProduct.rfqEnable;

  const urlParams = useMemo(() => {
    if (searchParams.has("qty")) {
      return Object.fromEntries(searchParams.entries());
    }
    return {};
  }, [searchParams]);

  const {
    taxPriceDisplaySettings,
    selectedCurrency,
    processAttributes,
    alert: alertFromQuery,
    clearAlert: clearAlertFromQuery,
    stockConfigureClasses,
    stockStatusClass,
    customerGroupId,
  } = useProductDetail();

  const [productDetails, setProductDetails] =
    useState<ProductAPI.ProductDetailsResult>(baseProduct);

  // Get cart, quote, wishlist responses and processed data from context
  const {
    isFetchingCartItem,
    cartItemId,
    wishlistItemId,
    quoteItemId,
    quantity,
    prioritizedResponse,
    setCustomOptionsValues,
    setQuantity,
    setAttributeValues,
    setPrintingMethodValues,
  } = useProductContext();

  const [isFetchingVariant, setIsFetchingVariant] = useState(false);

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

  // hooks initialization
  const { handleScrollToTop } = useScrollTop();
  const {
    addItemToWishlist,
    alert: wishlistAlert,
    clearAlert: clearWishlistAlert,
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
    setValidateCartQuantity,
    validateCartQuantity,
    setIsAddToCartLoading,
    removeItemFromCart,
  } = useCart();
  const { localization, storeURL, locale: currentLocale } = useLocalization();
  const productConfigurationLocalization =
    productDetailLocalization(localization);
  const { setSelectedTab } = useProductContext();

  const { formatPrice, getFormattedProductPrices, getProductPrices } =
    useProductPriceCalculation(
      baseProduct,
      productDetails,
      customerGroupId,
      selectedCurrency(),
      currentLocale
    );
  const [priceBreakdown, setPriceBreakdown] = useState<ProductFormattedPrices>(
    getFormattedProductPrices(getProductPrices(quantity))
  );

  const {
    addToQuote,
    isAddToQuoteLoading,
    alert: quoteAlert,
    clearAlert: clearQuoteAlert,
  } = useQuote();

  const mergedAlert = wishlistAlert || cartAlert || quoteAlert;
  const mergedClearAlert = wishlistAlert
    ? clearWishlistAlert
    : cartAlert
    ? clearCartAlert
    : clearQuoteAlert;

  useEffect(() => {
    // Only process prioritizedResponse if it's different from the current state
    if (prioritizedResponse) {
      // Update custom options
      const newCustomOptions = prioritizedResponse?.options ?? [];
      setCustomOptionsValues(newCustomOptions);

      // Update quantity if available
      if ("qty" in prioritizedResponse) {
        setQuantity(prioritizedResponse?.qty ?? 1);
      }

      // Update attributes if available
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

      // Update printing methods if available
      if (
        prioritizedResponse &&
        "locations" in prioritizedResponse &&
        "printingMethods" in prioritizedResponse
      ) {
        const standardPrintingMethodId = prioritizedResponse.printingMethods
          .length
          ? prioritizedResponse.printingMethods[0]
          : null;

        const newLocations = prioritizedResponse.locations.map((location) => ({
          ...location,
          printingMethodId:
            standardPrintingMethodId ?? location.printingMethodId,
        }));

        setPrintingMethodValues(newLocations);
      }
    }

    // Handle URL parameters for attributes when no cart item is being edited
    if (
      Object.keys(urlParams).length &&
      !cartItemId &&
      !quoteItemId &&
      attributes.length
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

    // Handle quantity from URL parameters when no cart item is being edited
    if (urlParams.qty && !cartItemId && !quoteItemId)
      setQuantity(Number(urlParams.qty));
  }, [prioritizedResponse]);

  const fetchMatchingVariantDetails = async (
    matchingVariant: ProductAPI.ConfigurableProductLinks,
    isUpdatePrice: boolean
  ) => {
    if (isFetchingCartItem || isFetchingVariant) return;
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
                ImageComponent={Image}
              />
            </div>
            <div
              className={`w-full xl:w-[calc(100%-640px)] 2xl:w-[calc(100%-760px)] mt-10 xl:mt-0 xl:ps-16`}
            >
              <div
                className={
                  isFetchingVariant ? "pointer-events-none opacity-20" : ""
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
                    productDetails?.reviewCount &&
                      productDetails.reviewCount > 0
                  ) ? (
                    <div
                      className="flex items-center justify-center space-x-1 cursor-pointer"
                      onClick={() => {
                        handleScrollToTop("productDetailTabSection");
                        setSelectedTab(PRODUCT_DETAIL_TABS.REVIEWS);
                      }}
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
                      onClick={() => {
                        handleScrollToTop("productDetailTabSection");
                        setSelectedTab(PRODUCT_DETAIL_TABS.REVIEWS);
                      }}
                    >
                      {localization.products.firstReviewMessage}
                    </div>
                  )}
                </div>
                <p className="text-lightgray md:text-lg">
                  {localization.orderDetails.sku}:{" "}
                  <span>{productDetails?.sku}</span>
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
              {productDetails?.customAttributes?.shortDescription && (
                <div
                  className={`text-lightgray mb-4 md:mb-7 md:text-lg${
                    isFetchingVariant ? "pointer-events-none opacity-20" : ""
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
                currentProductDetails={productDetails}
                setPriceBreakdown={setPriceBreakdown}
                fetchMatchingVariantDetails={fetchMatchingVariantDetails}
                handleAddToWishlist={handleAddToWishlist}
                handleAddToCart={handleAddToCart}
                handleUpdateCartItem={updateCartItem}
                isAddToCartLoading={isAddToCartLoading}
                prepareAddToCartPayload={prepareAddToCartPayload}
                updateItemToWishlist={updateItemToWishlist}
                handleAddToQuote={handleAddToQuote}
                isAddToQuoteLoading={isAddToQuoteLoading}
                setValidateCartQuantity={setValidateCartQuantity}
                validateCartQuantity={validateCartQuantity}
              />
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
    </>
  );
};

export default ProductDetailContainer;
