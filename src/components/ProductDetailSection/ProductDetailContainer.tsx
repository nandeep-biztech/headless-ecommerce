import { ProductAPI, WishlistAPI } from "headless-api-wrapper-types";
import { CartAPI } from "headless-api-wrapper-types";
import ImageGallery from "./ImageGallery";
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
import { useQTYAttributePriceCalculation } from "../ProductDetail/ProductDetailConfigurations";
import {
  COOKIE_STORAGE_KEY,
  NOT_LOGGED_IN_CUSTOMER_GROUP_ID,
} from "@/constants/customer";
import Cookies from "js-cookie";
import ProductDetailConfiguration from "./ProductDetailConfiguration";
import {
  fetchProductDetail,
  fetchRelatedProducts,
} from "@/actions/productDetails";
import TierPrices from "./TierPrices";
import ProductPrice from "./ProductPrice";
import { useCart } from "@/hooks/useCart";
import { useSearchParams } from "next/navigation";
import ProductDetailTabs from "./ProductDetailTabs";
import { useWishlist } from "@/hooks/useWishlist";
import { Alert } from "headless-ui-components/Utilities/Alert";
import Link from "next/link";
import CartFormSkeleton from "../ProductDetail/CartFormSkeleton";
import { useScrollTop } from "@/hooks/useScrollTop";
import { useProductReviews } from "@/hooks/useProductReviews";
import { SocialMediaSharable } from "headless-ui-components/ProductDetails";
import { generateRoute, isDesktop } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import { PRODUCT_DETAIL_TABS } from "@/constants";
import RelatedProducts from "./RelatedProducts";

interface ProductDetailContainerProps {
  baseProduct: ProductAPI.ProductDetailsResult;
  baseProductRelatedProducts: ProductAPI.Product[];
}

const ProductDetailContainer = ({
  baseProduct,
  baseProductRelatedProducts,
}: ProductDetailContainerProps) => {
  const { handleScrollToTop } = useScrollTop();
  const {
    addItemToWishlist,
    alert: wishlistAlert,
    clearAlert: clearWishlistAlert,
    fetchWishlistItem,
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
  } = useCart();
  const mergedAlert = wishlistAlert || cartAlert;
  const mergedClearAlert = wishlistAlert ? clearWishlistAlert : clearCartAlert;

  const {
    taxPriceDisplaySettings,
    calculateProductPrices,
    selectedCurrency,
    getSelectedPrintingMethod,
    getPrintingMethods,
    processAttributes,
    alert: alertFromQuery,
    clearAlert: clearAlertFromQuery,
  } = useProductDetail();
  const { localization, storeURL } = useLocalization();
  const productConfigurationLocalization =
    productDetailLocalization(localization);

  const customerGroupId = String(
    Cookies.get(COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID) ??
      NOT_LOGGED_IN_CUSTOMER_GROUP_ID
  );
  const currentLocale = Cookies.get("CURRENT_LOCALE");
  const { calculateFinalPrice, formatPrice } = useQTYAttributePriceCalculation(
    customerGroupId,
    selectedCurrency(),
    currentLocale
  );

  const [productDetails, setProductDetails] =
    useState<ProductAPI.ProductDetailsResult>(baseProduct);

  const [priceBreakdown, setPriceBreakdown] = useState(() => {
    return calculateProductPrices(
      productDetails,
      baseProduct.configurableProductLinks ?? [],
      formatPrice
    );
  });
  const [isFetchingVariant, setIsFetchingVariant] = useState(false);

  const getRatingConfig = ({ isReadonly = false, initialRating = 0 } = {}) => ({
    emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
    fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
    fractions: isReadonly ? 0.1 : 1,
    ...(isReadonly && { readonly: true, initialRating }),
  });

  const stockStatusClass = (stockStatus: boolean, getType: string) => {
    const statusClass = stockStatus ? "bg-green-600" : "bg-error";
    const stockStatusText = stockStatus
      ? productConfigurationLocalization.inStock
      : productConfigurationLocalization.outOfStock;
    return getType == "class" ? statusClass : stockStatusText;
  };
  const stockConfigureClasses = {
    divClass: "",
    pClass: `${stockStatusClass(
      productDetails?.stock ?? true,
      "class"
    )} text-white text-[12px] font-semibold inline-block px-3 py-1 rounded-[100px]`,
  };

  const fetchMatchingVariantDetails = async (
    matchingVariant: ProductAPI.ConfigurableProductLinks
  ) => {
    setIsFetchingVariant(true);
    const variantDetails = await fetchProductDetail({
      sku: matchingVariant.sku,
      configurableProductId: String(baseProduct.id),
    });
    if (variantDetails) {
      setProductDetails(variantDetails);
      const relatedProductsData = await fetchRelatedProducts({
        sku: variantDetails.sku,
      });
      setRelatedProducts(relatedProductsData);
    }
    setIsFetchingVariant(false);
  };

  const searchParams = useSearchParams();
  const cartItemId = useMemo(
    () => searchParams.get("cart_item_id") ?? "",
    [searchParams]
  );
  const wishlistItemId = useMemo(
    () => Number(searchParams.get("wishlist_item_id")) ?? 0,
    [searchParams]
  );

  const [cartItemResponse, setCartItemResponse] = useState<
    CartAPI.CartItemEditResponse["data"] | undefined
  >();

  const [wishlistItemResponse, setWishlistItemResponse] = useState<
    WishlistAPI.WishlistOptionsResponse["data"] | undefined | null
  >();

  useEffect(() => {
    const fetchData = async () => {
      if (!cartItemId && !wishlistItemId) {
        setIsFetchingCartItem(false);
        return;
      }

      try {
        const [cartResponse, wishlistResponse] = await Promise.all([
          cartItemId ? fetchCartItem(cartItemId) : Promise.resolve(null),
          wishlistItemId
            ? fetchWishlistItem(wishlistItemId)
            : Promise.resolve(null),
        ]);

        if (cartResponse) setCartItemResponse(cartResponse);
        if (wishlistResponse) setWishlistItemResponse(wishlistResponse);
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setIsFetchingCartItem(false);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartItemId, wishlistItemId]);

  const [selectedTab, setSelectedTab] = useState<string>(
    PRODUCT_DETAIL_TABS.DESCRIPTION
  );

  const {
    productReviews,
    isReviewsLoading,
    fetchReviews,
    setCurrentPageNumber,
    alert,
    clearAlert,
    handleReviewFormSubmit,
  } = useProductReviews(productDetails.sku);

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

  const [relatedProducts, setRelatedProducts] = useState<
    ProductAPI.Product[] | null
  >(baseProductRelatedProducts);

  const handleAddToCart = async (
    data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
    reset: () => void
  ): Promise<boolean> => {
    try {
      await addToCart(data, reset);
      setProductDetails(baseProduct);
      return true;
    } catch {
      return false;
    }
  };

  const handleAddToWishlist = async (
    payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
    isFromDetail?: boolean,
    reset?: () => void
  ): Promise<boolean> => {
    try {
      await addItemToWishlist(payload, isFromDetail, reset);
      setProductDetails(baseProduct);
      return true;
    } catch {
      return false;
    }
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
              />
            </div>
            <div
              className={`w-full xl:w-[calc(100%-640px)] 2xl:w-[calc(100%-760px)] mt-10 xl:mt-0 xl:ps-16`}
            >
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
                    configureStatus={stockConfigureClasses}
                    statusName={stockStatusClass(
                      productDetails?.stock ?? true,
                      "name"
                    )}
                  />
                  {Boolean(
                    productDetails?.reviewCount &&
                      productDetails.reviewCount > 0
                  ) && (
                    <div
                      className="flex items-center justify-center space-x-1 cursor-pointer"
                      onClick={() =>
                        handleTabChange(PRODUCT_DETAIL_TABS.REVIEWS)
                      }
                    >
                      <div className="flex">
                        <Rating
                          {...getRatingConfig({
                            isReadonly: true,
                            initialRating: productDetails.rating,
                          })}
                        />
                      </div>
                      {productDetails?.reviewCount &&
                        productDetails?.reviewCount > 0 && (
                          <p className="text-sm leading-4 text-lightgray">
                            ({productDetails.reviewCount ?? 0})
                          </p>
                        )}
                    </div>
                  )}
                </div>
                <p className="text-lightgray md:text-lg">
                  SKU: <span>{productDetails?.sku}</span>
                </p>
              </div>
              <ProductPrice
                basePrice={priceBreakdown.basePriceExclTax}
                basePriceInclTax={priceBreakdown.basePrice}
                finalPrice={priceBreakdown.discountedPriceExclTax}
                finalPriceInclTax={priceBreakdown.discountedPrice}
                displayPrice={taxPriceDisplaySettings.productCatalog}
                exclTaxPriceTitle={
                  productConfigurationLocalization.exclTaxPriceTitle
                }
                className={
                  isFetchingVariant ? "pointer-events-none opacity-30" : ""
                }
              />
              {productDetails?.customAttributes?.shortDescription && (
                <p
                  className={`text-lightgray mb-4 md:mb-7 md:text-lg line-clamp-3${
                    isFetchingVariant ? "pointer-events-none opacity-30" : ""
                  }`}
                >
                  <RenderHtml
                    htmlContent={
                      productDetails?.customAttributes?.shortDescription
                    }
                  />
                </p>
              )}
              {productDetails?.tierPrices && (
                <TierPrices
                  tierPrices={productDetails?.tierPrices}
                  className={
                    isFetchingVariant ? "pointer-events-none opacity-30" : ""
                  }
                  localization={{
                    buy: "Buy",
                    for: "for",
                    eachAnd: "each and",
                    savePercentage: "save {{save}}%",
                  }}
                />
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
                  setPriceBreakdown={setPriceBreakdown}
                  calculateProductPrices={calculateProductPrices}
                  calculateFinalPrice={calculateFinalPrice}
                  formatPrice={formatPrice}
                  fetchMatchingVariantDetails={fetchMatchingVariantDetails}
                  handleAddToWishlist={handleAddToWishlist}
                  handleAddToCart={handleAddToCart}
                  handleUpdateCartItem={updateCartItem}
                  isAddToCartLoading={isAddToCartLoading}
                  prepareAddToCartPayload={prepareAddToCartPayload}
                  cartItemResponse={cartItemResponse}
                  wishlistItemResponse={wishlistItemResponse}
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
        relatedProducts={relatedProducts ?? []}
        isRelatedProductsLoading={isFetchingVariant}
      />
    </>
  );
};

export default ProductDetailContainer;
