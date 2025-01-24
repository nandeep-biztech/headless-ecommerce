"use client";
import swiperConfig from "@/config/swiperConfig";
import { ProductAPI } from "headless-api-wrapper-types";
import { ProductCard, SwiperContentSlider } from "headless-ui-components";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useCallback, useContext } from "react";
import { getProductDetailUrl } from "@/utils/category";
import { useRouter } from "next/navigation";

type ProductSliderProps = {
  products: ProductAPI.Product[];
};

const ProductSlider = ({ products }: ProductSliderProps) => {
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
      ratingConfig: {
        emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
        fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
        initialRating: product.rating,
        readonly: true,
        fractions: 0.1,
      },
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
      config={swiperConfig}
      className="mySwiper static"
    />
  );
};

export default ProductSlider;
