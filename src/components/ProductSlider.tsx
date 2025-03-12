"use client";
import swiperConfig from "@/config/swiperConfig";
import { ProductAPI } from "headless-api-wrapper-types";

import { Alert } from "headless-ui-components/Utilities/Alert";
import { SwiperContentSlider } from "headless-ui-components/Utilities";
import { ProductCard } from "headless-ui-components/Product";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useCallback, useContext } from "react";
import { getProductDetailUrl } from "@/utils/category";
import { useRouter } from "next/navigation";
import { useWishlist } from "@/hooks/useWishlist";
import { useWishlistContext } from "@/contexts/WishlistContext";

type ProductSliderProps = {
  products: ProductAPI.Product[];
};

const ProductSlider = ({ products }: ProductSliderProps) => {
  const router = useRouter();
  const { storeURL, localization } = useContext(LocalizationContext);
  const { addItemToWishlist, removeItemFromWishlist, alert, clearAlert } =
    useWishlist();
  const { wishlistItems } = useWishlistContext();

  // Map products and check if they exist in wishlist
  const productsWithWishlist = products.map((product) => ({
    ...product,
    isWishlist: wishlistItems?.includes(product.sku) || false,
  }));

  const handleCardClick = useCallback(
    (product: ProductAPI.Product) => {
      router.push(
        getProductDetailUrl(storeURL, product.customAttributes.urlKey)
      );
    },
    [router, storeURL]
  );

  const handleShopNowClick = useCallback(
    (product: ProductAPI.Product) => {
      handleCardClick(product);
    },
    [handleCardClick]
  );

  const handleWishlistClick = useCallback(
    async (product: ProductAPI.Product) => {
      const action = product.isWishlist
        ? removeItemFromWishlist({ sku: product.sku })
        : addItemToWishlist({ sku: product.sku, qty: 1 });

      await action.then((response) => {
        if (response) product.isWishlist = !product.isWishlist;
      });
    },
    [addItemToWishlist, removeItemFromWishlist]
  );

  const slides = productsWithWishlist.map((product) => ({
    id: product.id,
    Component: ProductCard,
    props: {
      ImageComponent: Image,
      LinkComponent: Link,
      product: product,
      localization: {
        isNew: localization.products.isNew,
        isOnSale: localization.products.isOnSale,
        addToWishlist: localization.products.addToWishlist,
        removeFromWishlist: localization.products.removeFromWishlist,
      },
      productDetailURL: getProductDetailUrl(
        storeURL,
        product.customAttributes.urlKey
      ),
      imageSliderConfig: {
        loop: true,
        modules: [Autoplay],
        speed: 2800,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },
      },
      defaultImagePath: DEFAULT_IMAGE_PATH,
      ratingConfig: {
        emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
        fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
        initialRating: product.rating,
        readonly: true,
        fractions: 0.1,
      },
      shopNowButtonConfig: {
        title: localization.products.shopNow,
      },
      onCardClick: handleCardClick,
      onShopNowClick: handleShopNowClick,
      onWishlistClick: handleWishlistClick,
    },
  }));

  return (
    <>
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={clearAlert}
          LinkComponent={Link}
          link={alert.link}
          linkText={alert.linkText}
          afterLinkMessage={alert.afterLinkMessage}
        />
      )}
      <SwiperContentSlider
        slides={slides}
        config={swiperConfig}
        className="mySwiper static"
      />
    </>
  );
};

export default ProductSlider;
