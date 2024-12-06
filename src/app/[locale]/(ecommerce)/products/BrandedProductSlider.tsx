"use client";
import { ProductAPI } from "headless-api-wrapper-types";
import { ProductCard, SwiperContentSlider } from "headless-ui-components";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { DEFAULT_IMAGE_PATH } from "@/constants";

import { brandedProductSwiperConfig } from "@/config/swiperConfig";

interface Props {
  products: ProductAPI.Product[];
}

const BrandedProductSlider = ({ products }: Props) => {
  const slides = products.map((product) => ({
    id: product.id,
    Component: ProductCard,
    props: {
      ImageComponent: Image,
      LinkComponent: Link,
      product: product,
      productDetailURL: "/en",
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
