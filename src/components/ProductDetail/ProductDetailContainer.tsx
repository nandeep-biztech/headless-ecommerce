import dynamic from "next/dynamic";
import { ProductAPI, QuoteAPI, WishlistAPI } from "headless-api-wrapper-types";
import { CartAPI } from "headless-api-wrapper-types";

import ImageGallery from "./ImageGallery";
import { ProductZoomProvider } from "./ProductZoomContext";
import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import { productDetailLocalization } from "../ProductDetail/DetailLocalization";
import { useLocalization } from "@/contexts/LocalizationContext";
import RenderHtml from "../RenderHtml";
import { useProductDetail } from "@/hooks/useProductDetail";
import { NOT_LOGGED_IN_CUSTOMER_GROUP_ID } from "@/constants/customer";

import { useCart } from "@/hooks/useCart";
import { useSearchParams } from "next/navigation";
import ProductDetailTabs from "./ProductDetailTabs";
import { useWishlist } from "@/hooks/useWishlist";
import { Alert } from "headless-ui-components/Utilities/Alert";
import Link from "next/link";
import { useScrollTop } from "@/hooks/useScrollTop";
import { useProductReviews } from "@/hooks/useProductReviews";
import { useLazyLoadingList } from "@/hooks/useLazyLoadingList";
import {
  // ProductDetailStickyShareButtons,
  ProductPrice,
  TierPrices,
} from "headless-ui-components/ProductDetails";
import {
  // extractLanguageCode,
  // generateProductLink,
  generateRoute,
} from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import { DEFAULT_IMAGE_PATH, PRODUCT_DETAIL_TABS } from "@/constants";
import {
  productDetailMainGalleryConfig,
  productDetailThumbnailConfig,
} from "@/config/swiperConfig";
import { useProductPriceCalculation } from "@/hooks/useProductPriceCalculation";
import {
  AttributeOptions,
  ProductFormattedPrices,
} from "./ProductDetail.types";
import { useSetting } from "@/contexts/SettingContext";
import { fetchClient } from "@/lib/fetchClient";
import { API_ROUTES } from "@/constants/apiRoutes";
import RelatedProducts from "./RelatedProducts";
import RecentlyViewProducts from "./RecentlyViewProducts";
import { ProductSchema } from "headless-analytics-scripts";
import { BreadcrumbItem } from "@/types/productList.types";
import { useGTMEvents } from "@/hooks/useGTMEvents";
import { useQuoteDetails } from "headless-rfq/contexts";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { ArtistDetails } from "headless-artist-marketplace/ProductDetail";
import { isMobile } from "@/utils/helpers";
import { Rating } from "headless-ui-components/Utilities/Rating";


const ArtworkProductsContainerWrapper = dynamic(
  () => import("@/headless-artist-marketplace/components/ArtworkProductsContainerWrapper"),
  {
    ssr: false,
  }
);

const ArtistProductsContainerWrapper = dynamic(
  () => import("@/headless-artist-marketplace/components/ArtistProductsContainerWrapper"),
  {
    ssr: false,
  }
);
const ProductDetailConfiguration = dynamic(
  () => import("./ProductDetailConfiguration"),
  {
    ssr: true, // Keep SSR for SEO and initial render
  }
);
import ZoomSlot from "./ZoomSlot";

interface ProductDetailContainerProps {
  baseProduct: ProductAPI.ProductDetailsResult;
  breadcrumbs: BreadcrumbItem[];
}

const ProductDetailContainer = ({
  baseProduct,
  breadcrumbs,
}: ProductDetailContainerProps) => {
  const { customerInfo } = useCustomerInfo();
  const searchParams = useSearchParams();
  const { trackViewItemEvent } = useGTMEvents();
  const { localization, storeURL, locale: currentLocale } = useLocalization();

  const { designerSettings, artistMarketPlaceSettings } = useSetting();
  const isRFQEnabled = designerSettings.rfqEnable && baseProduct.rfqEnable;
  const isArtistMarketplaceEnabled =
    artistMarketPlaceSettings.isArtistMarketplaceEnable;

  const urlParams = useMemo(() => {
    if (searchParams.has("qty")) {
      return Object.fromEntries(searchParams.entries());
    }
    return {};
  }, [searchParams]);

  // Getters & States
  const customerGroupId = String(
    customerInfo?.customerGroupId ?? NOT_LOGGED_IN_CUSTOMER_GROUP_ID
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

  const hasQtyDrivenCustomOptions = Boolean(baseProduct.quantityOptions && Object.keys(baseProduct.quantityOptions).length > 0);

  const getDefaultQuantity = (): number => {
    if (hasQtyDrivenCustomOptions) {
      const quantityOptions = baseProduct.quantityOptions?.options ?? baseProduct.quantityOptions?.values ?? [];
      const firstOption = quantityOptions[0];
      if (firstOption?.title) {
        return Number(firstOption.title);
      }
    }
    return 1;
  };

  const [quantity, setQuantity] = useState<number>(getDefaultQuantity());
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

  // State for Mageworx replace main gallery images
  const [replaceMainGalleryImages, setReplaceMainGalleryImages] = useState<
    ProductAPI.MageworxImage[]
  >([]);

  // Track if edit data has already been fetched to prevent duplicate calls
  const hasFetchedEditDataRef = useRef(false);
  // Track if view item event has already been tracked for this product
  const lastTrackedProductIdRef = useRef<number | null>(null);
  const zoomSlotRef = useRef<HTMLDivElement>(null);
  const galleryColumnRef = useRef<HTMLDivElement>(null);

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
    isLoadingMore: isReviewsLoadingMore,
    fetchReviews,
    alert,
    clearAlert,
    handleReviewFormSubmit,
    hasMore: hasMoreReviews,
    currentPage: reviewsCurrentPage,
  } = useProductReviews(baseProduct.sku);
  const {
    addToQuote,
    isAddToQuoteLoading,
    alert: quoteAlert,
    clearAlert: clearQuoteAlert,
    fetchQuoteItem,
  } = useQuoteDetails();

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
    if (isFetchingCartItem || isFetchingVariant) return;
    setIsFetchingVariant(true);
    const variantDetails: ProductAPI.ProductDetailsResult = await fetchClient
      .endpoint(API_ROUTES.GET_PRODUCT_DETAILS)
      .get({
        sku: matchingVariant.sku,
        configurableProductId: baseProduct.id,
      });

    setIsFetchingVariant(false);
    if (variantDetails) {
      const primaryImages = variantDetails.mediaGalleryEntries ?? [];
      const fallbackImages = baseProduct.mediaGalleryEntries ?? [];
      const seenImageKeys = new Set<string>();
      const mergedMediaGalleryEntries = [
        ...primaryImages,
        ...fallbackImages,
      ].filter((entry) => {
        const key =
          entry?.id != null
            ? `id:${entry.id}`
            : entry?.file
              ? `file:${entry.file}`
              : entry?.url
                ? `url:${entry.url}`
                : JSON.stringify(entry);

        if (seenImageKeys.has(key)) return false;
        seenImageKeys.add(key);
        return true;
      });

      setProductDetails({
        ...baseProduct,
        ...variantDetails,
        mediaGalleryEntries: mergedMediaGalleryEntries,
      });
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
      if (urlParams.qty) setQuantity(Number(urlParams.qty));

      // If no cart/wishlist/quote item IDs, set loading to false immediately
      if (!cartItemId && !wishlistItemId && !quoteItemId) {
        setIsFetchingCartItem(false);
        hasFetchedEditDataRef.current = false; // Reset flag when no items
        const defaultCustomOptions = mergeCustomOptionsWithDefaults(
          baseProduct.options ?? [],
          undefined
        );
        setCustomOptionsValues(defaultCustomOptions);
        return;
      }

      // If we've already fetched the edit data, don't fetch again
      if (hasFetchedEditDataRef.current) {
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

        setCartItemResponse(cartResponse || null);
        setQuoteItemResponse(quoteResponse || null);
        setWishlistItemResponse(wishlistResponse || null);

        // Mark that we've successfully fetched the edit data
        hasFetchedEditDataRef.current = true;
        // Merge custom options with default values
        const mergedCustomOptions = mergeCustomOptionsWithDefaults(
          baseProduct.options ?? [],
          prioritizedResponse?.options
        );
        setCustomOptionsValues(mergedCustomOptions);

        if (prioritizedResponse) {
          if ("qty" in prioritizedResponse)
            setQuantity(prioritizedResponse?.qty ?? 1);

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
        console.error("Error fetching items:", error);
      } finally {
        setIsFetchingCartItem(false);
      }
    };

    // Handle URL parameters for attributes when no cart item is being edited
    if (
      Object.keys(urlParams).length &&
      !cartItemId &&
      attributes.length &&
      !quoteItemId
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

    fetchData();
  }, [cartItemId, wishlistItemId, quoteItemId, urlParams]);

  const loadReviewTab = useCallback(async () => {
    setSelectedTab(PRODUCT_DETAIL_TABS.REVIEWS);
  }, []);

  const handleTabChange = async (tab: string) => {
    setSelectedTab(tab);
    if (tab === PRODUCT_DETAIL_TABS.REVIEWS) {
      handleScrollToTop("productDetailTabSection");
    }
  };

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

  const handleAddToCart = async (
    data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
    reset: () => void,
    isUpdateWishlistItem: boolean
  ): Promise<boolean> => {
    try {
      return await addToCart(
        {
          ...data,
          items: data.items.map((item) => ({
            ...item,
            basePrice: Number(priceBreakdown.basePrice),
            discountedPrice: Number(priceBreakdown.discountedPrice),
          })),
        },
        reset,
        isUpdateWishlistItem
      ).then(async (response) => {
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
      });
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
              await removeItemFromCart(
                { itemId: Number(cartItemId) } as CartAPI.Item,
                true
              );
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

  const formattedTierPrices = useMemo(() => {
    return (
      productDetails?.tierPrices.map((tierPrice: ProductAPI.TierPrice) => ({
        ...tierPrice,
        formattedFixedPrice: formatPrice(tierPrice.fixedPrice),
      })) ?? []
    );
  }, [productDetails?.tierPrices, formatPrice]);

  const handleReplaceMainGalleryImagesChange = (
    images: ProductAPI.MageworxImage[]
  ) => {
    setReplaceMainGalleryImages(images);
  };

  // Convert MageworxImage to MediaGalleryEntry format - memoized
  const convertMageworxImageToMediaGalleryEntry = useCallback(
    (
      mageworxImage: ProductAPI.MageworxImage
    ): ProductAPI.MediaGalleryEntry => ({
      id: mageworxImage.optionTypeImageId,
      mediaType: mageworxImage.customMediaType,
      label: mageworxImage.titleText,
      position: mageworxImage.sortOrder,
      disabled: mageworxImage.disabled,
      types: ["image"],
      file: mageworxImage.value,
      url: mageworxImage.value,
    }),
    []
  );

  // Convert Mageworx images to MediaGalleryEntry format - memoized
  const mageworxImages = useMemo(() => {
    if (replaceMainGalleryImages.length === 0) {
      return [];
    }
    return replaceMainGalleryImages.map(
      convertMageworxImageToMediaGalleryEntry
    );
  }, [replaceMainGalleryImages, convertMageworxImageToMediaGalleryEntry]);

  // Merge original product images with Mageworx replace images
  const mergedProductImages = useMemo(() => {
    const originalImages = productDetails?.mediaGalleryEntries || [];

    // Filter out disabled images from both arrays
    const filteredMageworxImages = mageworxImages.filter(
      (image) => !image.disabled
    );
    const filteredOriginalImages = originalImages.filter(
      (image) => !image.disabled
    );

    if (filteredMageworxImages.length === 0) {
      return filteredOriginalImages;
    }

    // Merge with Mageworx images first, then original images
    return [...filteredMageworxImages, ...filteredOriginalImages];
  }, [mageworxImages, productDetails?.mediaGalleryEntries]);

  // Determine the initial image index - the one that should be shown first (same as server would render)
  const initialImageIndex = useMemo(() => {
    if (mergedProductImages.length === 0) return 0;
    // Find the first image with type "image" (same logic as server)
    const index = mergedProductImages.findIndex((image) =>
      image.types?.includes("image") && !image.disabled
    );
    return index >= 0 ? index : 0;
  }, [mergedProductImages]);

  // Helper function to merge default option values with prioritizedResponse values
  const mergeCustomOptionsWithDefaults = useCallback(
    (
      productOptions: ProductAPI.ProductOption[],
      prioritizedResponseOptions?: CartAPI.CartItemOptions[]
    ): CartAPI.CartItemOptions[] => {
      const mergedOptions: CartAPI.CartItemOptions[] = [];
      const prioritizedOptionsMap = new Map(
        (prioritizedResponseOptions || []).map((opt) => [
          opt.optionId?.toString(),
          opt,
        ])
      );

      // Option types that support multiple selections
      const multipleSelectionTypes = ["multiple", "checkbox"];

      productOptions.forEach((option) => {
        const optionId = option.optionId.toString();
        const existingOption = prioritizedOptionsMap.get(optionId);

        // If prioritizedResponse has a value for this option, use it
        if (existingOption?.optionValue) {
          mergedOptions.push(existingOption);
          return;
        }

        // Otherwise, find and set default value(s)
        const isMultipleSelection = multipleSelectionTypes.includes(
          option.type || ""
        );

        if (isMultipleSelection) {
          // For multiple selection, find all default values
          const defaultOptions = option.values?.filter(
            (value) => value.isDefault
          );
          if (defaultOptions && defaultOptions.length > 0) {
            mergedOptions.push({
              optionId: optionId,
              optionValue: defaultOptions
                .map((value) => value.optionTypeId.toString())
                .join(","),
            } as CartAPI.CartItemOptions);
          }
        } else {
          // For single selection, find the first default value
          const defaultOption = option.values?.find((value) => value.isDefault);
          if (defaultOption) {
            mergedOptions.push({
              optionId: optionId,
              optionValue: defaultOption.optionTypeId.toString(),
            } as CartAPI.CartItemOptions);
          }
        }
      });

      return mergedOptions;
    },
    []
  );

  const productDetailsForAnalytics = useMemo(() => {
    const productPrices = getProductPrices(quantity);
    const basePrice = Number(productPrices.basePrice) || 0;
    const discountedPrice = Number(productPrices.discountedPrice) || 0;
    const discountAmount =
      basePrice > discountedPrice ? basePrice - discountedPrice : null;
    const finalPriceWithoutCurrencyCode = discountAmount
      ? discountedPrice
      : basePrice;
    const categories = baseProduct.categoryLinks.map(
      (category) => category.categoryName ?? ""
    );
    return {
      ...baseProduct,
      ...productDetails,
      finalPriceWithoutCurrencyCode,
      quantity,
      discountAmount: discountAmount,
      priceWithoutCurrencyCode: basePrice,
      categories,
    };
  }, [baseProduct, productDetails, getProductPrices, quantity]);

  useEffect(() => {
    fetchReviews(1, false);
  }, [baseProduct, productDetails, fetchReviews]);

  useEffect(() => {
    // Only track if we haven't already tracked this product
    if (lastTrackedProductIdRef.current !== baseProduct.id) {
      lastTrackedProductIdRef.current = baseProduct.id;
      trackViewItemEvent(productDetailsForAnalytics);
    }
  }, [baseProduct.id, trackViewItemEvent, productDetailsForAnalytics]);

  // Move easy-magnify zoom div (#zoomTargeted) into the right column so it appears at the top
  useEffect(() => {
    if (typeof document === "undefined") return;
    const galleryColumn = galleryColumnRef.current;
    const zoomSlot = zoomSlotRef.current;
    if (!galleryColumn || !zoomSlot) return;

    const moveZoomToSlot = () => {
      const zoomEl = document.getElementById("zoomTargeted");
      if (zoomEl && zoomSlotRef.current && !zoomSlotRef.current.contains(zoomEl)) {
        zoomSlotRef.current.appendChild(zoomEl);
      }
    };

    const observer = new MutationObserver(() => {
      moveZoomToSlot();
    });
    observer.observe(galleryColumn, { childList: true, subtree: true });
    moveZoomToSlot();
    return () => observer.disconnect();
  }, []);

  const artistUrlKey = useMemo(() => {
    return baseProduct.artistDetails?.brandPageUrlKey?.split("/")[1] ?? "";
  }, [baseProduct.artistDetails?.brandPageUrlKey]);

  const artworkUrlKey = useMemo(() => {
    return baseProduct.artworkDetails?.viewDetailUrl?.split("/").pop() ?? "";
  }, [baseProduct.artworkDetails?.viewDetailUrl]);

  return (
    <>
      {/* Product Schema */}
      {!isReviewsLoading && (
        <ProductSchema
          productDetails={{
            name: baseProduct.name || "",
            mediaGalleryEntries:
              baseProduct.mediaGalleryEntries?.map((entry) => ({
                url: entry.url || "",
              })) || [],
            shortDescription: baseProduct.customAttributes?.shortDescription,
            sku: baseProduct.sku || "",
            ...(() => {
              const productPrices = getProductPrices(quantity);
              const basePrice = Number(productPrices.basePrice) || 0;
              const discountedPrice =
                Number(productPrices.discountedPrice) || 0;

              return {
                price: basePrice,
                discountPrice:
                  discountedPrice < basePrice ? discountedPrice : null,
              };
            })(),
            stock: baseProduct.stock || false,
            rating: baseProduct.rating || 0,
            reviewCount: baseProduct.reviewCount || 0,
            currency: selectedCurrency().currencyName,
            url: generateRoute(
              `${storeURL}${ROUTES.CATEGORY_PRODUCT_CMS_PAGE}`,
              {
                urlKey: baseProduct.customAttributes?.urlKey ?? "",
              }
            ),
          }}
          breadcrumbs={breadcrumbs?.slice(1, -1) || []}
          reviews={productReviews?.reviews?.map((review) => ({
            rating: review.rating,
            name: review.nickname,
            review: review.detail,
          }))}
        />
      )}
      <div className="">
        <div className="container container-small mx-auto px-4 py-7 md:py-10 !pb-0 mb-0">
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
          <ProductZoomProvider>
            <div className="flex flex-wrap items-start">
              {/*  
                lg:left-0 lg:sticky lg:top-[100px]
                TODO: Add the sticky position to the image gallery
              */}
              <div
                ref={galleryColumnRef}
                className="w-full lg:w-[50%] xl:w-[640px] 2xl:w-[760px] lg:left-0 lg:sticky lg:top-[100px]"
              >
                {/* Image gallery with proper sizing - no overlap */}
                <div className="w-full aspect-square">
                  <ImageGallery
                    productImages={mergedProductImages}
                    productDetailMainGalleryConfig={productDetailMainGalleryConfig}
                    productDetailThumbnailConfig={productDetailThumbnailConfig}
                    defaultImagePath={DEFAULT_IMAGE_PATH}
                    isMobile={isMobile()}
                    initialImageIndex={initialImageIndex}
                  />
                </div>
              </div>
              <div
                data-product-detail-right
                className={`relative w-full lg:w-[50%] xl:w-[calc(100%-640px)] 2xl:w-[calc(100%-760px)] mt-10 lg:mt-0 lg:ps-4 3xl:ps-16`}
              >
                <div
                  ref={zoomSlotRef}
                  id="product-detail-zoom-slot"
                  className="relative"
                >
                  <ZoomSlot />
                </div>
                <h1
                  className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] font-bold text-left leading-[1.2] mb-4 xl:mb-8"
                >
                  {baseProduct?.name}
                </h1>
                {isArtistMarketplaceEnabled && baseProduct?.artistDetails && (
                  <ArtistDetails artistDetails={baseProduct.artistDetails} />
                )}
                <div
                  className={`flex flex-wrap items-center justify-between gap-y-2${isFetchingVariant ? "pointer-events-none opacity-20" : ""
                    }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-x-2 max-[767px]:w-full">
                    <div className={stockConfigureClasses(productDetails)?.divClass}>
                      <p className={stockConfigureClasses(productDetails).pClass}>
                        {stockStatusClass(
                          productDetails?.stock ?? true,
                          "name"
                        )}
                      </p>
                    </div>

                    {Boolean(
                      baseProduct?.reviewCount && baseProduct.reviewCount > 0
                    ) ? (
                      <div
                        className="flex items-center justify-center space-x-1 cursor-pointer"
                        onClick={() =>
                          handleTabChange(PRODUCT_DETAIL_TABS.REVIEWS)
                        }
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
                        onClick={() =>
                          handleTabChange(PRODUCT_DETAIL_TABS.REVIEWS)
                        }
                      >
                        {localization.products.firstReviewMessage}
                      </div>
                    )}
                  </div>
                  <p className="text-black md:text-lg font-medium">
                    {localization.orderDetails.sku}:{" "}
                    <span className="font-light text-lightgray">
                      {baseProduct?.sku}
                    </span>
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
                    className={`text-lightgray mb-4 md:mb-7 md:text-base ${isFetchingVariant ? "pointer-events-none opacity-20" : ""
                      }`}
                  >
                    <RenderHtml
                      htmlContent={
                        baseProduct?.customAttributes?.shortDescription
                      }
                    />
                  </div>
                )}
                {Boolean(!hasQtyDrivenCustomOptions && productDetails?.tierPrices &&
                  productDetails?.tierPrices.length > 0) && (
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
                  priceBreakdown={priceBreakdown}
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
                  setCustomOptionsValues={setCustomOptionsValues}
                  setAttributeValues={setAttributeValues}
                  attributeValues={attributeValues}
                  customOptionsValues={customOptionsValues}
                  printingMethodValues={printingMethodValues}
                  handleReplaceMainGalleryImagesChange={
                    handleReplaceMainGalleryImagesChange
                  }
                />
                {/* <ProductDetailStickyShareButtons
                  baseProduct={baseProduct}
                  productDetails={productDetails}
                  storeURL={storeURL}
                  mergedProductImages={mergedProductImages}
                  generateProductLink={generateProductLink}
                  language={extractLanguageCode(currentLocale)}
                /> */}
              </div>
            </div>
          </ProductZoomProvider>
        </div>
      </div>
      <ProductDetailTabs
        selectedTab={selectedTab}
        productDetails={baseProduct}
        handleTabChange={handleTabChange}
        productReviews={productReviews}
        isReviewsLoading={isReviewsLoading}
        isReviewsLoadingMore={isReviewsLoadingMore}
        hasMoreReviews={hasMoreReviews}
        setReviewsSentinelRef={setReviewsSentinelRef}
        alert={alert}
        clearAlert={clearAlert}
        ratingConfig={getRatingConfig()}
        handleReviewFormSubmit={handleReviewFormSubmit}
        loadReviewTab={loadReviewTab}
      />
      {isArtistMarketplaceEnabled && baseProduct?.artistDetails && (
        <>
          <ArtworkProductsContainerWrapper
            artworkUrlKey={artworkUrlKey}
            artistUrlKey={artistUrlKey}
          />
          <ArtistProductsContainerWrapper
            artistDetails={
              baseProduct.artistDetails as ProductAPI.ArtistDetails
            }
            brandUrlKey={artistUrlKey}
          />
        </>
      )}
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
