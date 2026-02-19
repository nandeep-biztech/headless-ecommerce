import { useCallback, useState } from "react";
import { useCart } from "./useCart";
import { ProductAPI } from "headless-api-wrapper-types";
import { getProductDetailUrl } from "@/utils/category";
import { useRouter } from "nextjs-toploader/app";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useWishlist } from "./useWishlist";
import { useWishlistItems } from "@/contexts/WishlistContext";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { Autoplay } from "swiper/modules";
import { useDesignerTool } from "./useDesignerTool";
import { useSetting } from "@/contexts/SettingContext";
import { useGTMEvents } from "./useGTMEvents";

export const useProductCard = (
  theme: string,
  title?: string,
  setNavbarOpen?: () => void
) => {
  const router = useRouter();
  const { storeURL, localization } = useLocalization();
  const {
    addToCartFromCard,
    alert: cartAlert,
    clearAlert: clearCartAlert,
  } = useCart();
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const {
    addItemToWishlist,
    alert: wishlistAlert,
    clearAlert: clearWishlistAlert,
    removeItemFromWishlist,
  } = useWishlist();
  const { wishlistItems } = useWishlistItems();
  const { setUpDesignerData, redirectToDesignerTool } = useDesignerTool();
  const { designerSettings } = useSetting();
  const { trackSelectItemEvent } = useGTMEvents();
  const { artistMarketPlaceSettings } = useSetting();
  const isArtistMarketplaceEnabled =
    artistMarketPlaceSettings.isArtistMarketplaceEnable;

  const handleShopNowClick = useCallback(
    async (product: ProductAPI.Product): Promise<boolean> => {
      return await addToCartFromCard(
        {
          items: [
            {
              sku: product.sku,
              qty: 1,
              productId: product.id.toString(),
              price: product.finalPriceWithoutCurrencyCode,
              basePrice: product.priceWithoutCurrencyCode,
              discountedPrice: product.finalPriceWithoutCurrencyCode,
            },
          ],
        },
        product.customAttributes.urlKey ?? ""
      );
    },
    [addToCartFromCard]
  );

  const handleCardClick = useCallback(
    (product: ProductAPI.Product) => {
      if (setNavbarOpen) setNavbarOpen();
      if (theme === "product-sliders" || theme === "mega-menu") {
        trackSelectItemEvent(product, {
          productListTitle: title ?? "",
        });
      }
      router.push(
        getProductDetailUrl(
          storeURL,
          product.customAttributes.urlKey,
          categoryId ?? undefined
        )
      );
    },
    [
      router,
      storeURL,
      categoryId,
      setNavbarOpen,
      title,
      trackSelectItemEvent,
      theme,
    ]
  );

  const handleDesignItClick = useCallback((product: ProductAPI.Product) => {
    if (product.typeId === "configurable") {
      router.push(
        getProductDetailUrl(
          storeURL,
          product.customAttributes.urlKey,
          categoryId ?? undefined
        )
      );
    } else {
      const requiredDesignerData = {
        productDetails: {
          id: product.id.toString(),
          designLink: product.designLink ?? "",
          configurableProductLinks: [],
          customOptions: [],
        },
        formData: {
          qty: 1,
          options: [],
          attributes: [],
          printingMethod: [],
        },
      };
      const { designerLink, designerToolData } =
        setUpDesignerData(requiredDesignerData);
      redirectToDesignerTool(designerLink, designerToolData);
    }
  }, []);

  const handleWishlistClick = useCallback(
    async (product: ProductAPI.Product): Promise<boolean> => {
      const action = product.isWishlist
        ? removeItemFromWishlist({ sku: product.sku })
        : addItemToWishlist({ sku: product.sku, qty: 1 });

      return await action.then((response) => {
        if (response) product.isWishlist = !product.isWishlist;
        return response;
      });
    },
    [addItemToWishlist, removeItemFromWishlist]
  );

  const checkProductInWishlist = useCallback(
    (products: ProductAPI.Product[]) => {
      return products.map((product) => ({
        ...product,
        isWishlist: wishlistItems?.includes(product.sku) || false,
      }));
    },
    [wishlistItems]
  );

  const getDefaultConfig = useCallback(
    (product: ProductAPI.Product) => ({
      defaultImagePath: DEFAULT_IMAGE_PATH,
      imageWidth: 200,
      imageHeight: 200,
      preloadImagePath: "/images/placeholder-px.png",
      localization: {
        isNew: localization.products.isNew,
        isOnSale: localization.products.isOnSale,
        addToWishlist: localization.products.addToWishlist,
        removeFromWishlist: localization.products.removeFromWishlist,
        edit: localization.cart.edit,
        designItButtonTitle: localization.products.designItButton,
        by: localization.general.by,
      },
      ratingConfig: {
        emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
        filledSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
        readOnly: true,
      },
      productDetailURL: getProductDetailUrl(
        storeURL,
        theme !== "product-list"
          ? product?.customAttributes?.urlKey ?? undefined
          : undefined
      ),
      wishlistEditURL: getProductDetailUrl(
        storeURL,
        theme === "product-list"
          ? product?.customAttributes?.urlKey ?? undefined
          : undefined
      ),
      shopNowButtonConfig: {
        title: localization.products.cart,
      },
      imageSliderConfig: {
        loop: true,
        modules: [Autoplay],
        speed: 2800,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },
      },
      product,
      onCardClick: handleCardClick,
      onShopNowClick: handleShopNowClick,
      onWishlistClick: handleWishlistClick,
      onDesignItClick: handleDesignItClick,
      isDesignerToolEnabled: designerSettings.isPdEnable,
      isArtistMarketPlaceEnabled: isArtistMarketplaceEnabled,
      showArtistName: isArtistMarketplaceEnabled,
      brandDetailURL: product.artistDetails?.brandPageUrlKey ? `${storeURL}/${product.artistDetails?.brandPageUrlKey}` : undefined,
    }),
    [
      localization.products,
      localization.cart,
      storeURL,
      designerSettings,
      handleCardClick,
      handleShopNowClick,
      handleWishlistClick,
      handleDesignItClick,
      theme,
    ]
  );

  return {
    addToCartFromCard,
    cartAlert,
    clearCartAlert,
    handleShopNowClick,
    handleCardClick,
    setCategoryId,
    handleWishlistClick,
    handleDesignItClick,
    wishlistAlert,
    clearWishlistAlert,
    checkProductInWishlist,
    getDefaultConfig,
  };
};
