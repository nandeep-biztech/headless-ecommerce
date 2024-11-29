"use client";
import swiperConfig from "@/config/swiperConfig";
import { ProductAPI } from "headless-api-wrapper-types";
import { ProductCard, SwiperContentSlider } from "headless-ui-components";
import Image from "next/image";

type PopularProductSliderProps = {
  products: ProductAPI.Product[];
  localization: {
    shopNow: string;
    addToWishlist: string;
  };
};

const PopularProductSlider = ({
  products,
  localization,
}: PopularProductSliderProps) => {
  const slides = products.map((product) => ({
    id: product.id,
    Component: ProductCard,
    props: {
      ImageComponent: Image,
      product: product,
      localization: localization,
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

export default PopularProductSlider;
