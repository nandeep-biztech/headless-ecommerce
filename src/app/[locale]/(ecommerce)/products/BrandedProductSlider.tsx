"use client";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ProductAPI } from "headless-api-wrapper-types";
import { ProductCard, SwiperContentSlider } from "headless-ui-components";
import Image from "next/image";
import Link from "next/link";
import { Autoplay } from "swiper/modules";
import { brandedProductSwiperConfig } from "@/config/swiperConfig";
import { getProductDetailUrl } from "@/utils/category";
import { useContext, useCallback } from "react";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useRouter } from "next/navigation";

interface Props {
  products: ProductAPI.Product[];
}

const BrandedProductSlider = ({ products }: Props) => {
  const router = useRouter();
  const { storeURL, localization } = useContext(LocalizationContext);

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

  const slides = products.map((product) => ({
    id: product.id,
    Component: ProductCard,
    props: {
      ImageComponent: Image,
      LinkComponent: Link,
      product: product,
      localization: {
        isNew: localization.products.isNew,
        isOnSale: localization.products.isOnSale,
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
      showRatings: false,
      cardTheme: "modern",
      wishlistButtonConfig: {
        title: localization.products.addToWishlist,
      },
      shopNowButtonConfig: {
        title: localization.products.shopNow,
      },
      onCardClick: handleCardClick,
      onShopNowClick: handleShopNowClick,
    },
  }));

  return (
    <SwiperContentSlider
      slides={slides}
      config={brandedProductSwiperConfig}
      className="rounded-lg static"
    />
  );
};

export default BrandedProductSlider;
