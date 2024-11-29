"use client";
import Image from "next/image";
import { ProductAPI } from "headless-api-wrapper-types";
import {
  BrandedProductCard,
  SwiperContentSlider,
} from "headless-ui-components";
import { brandedProductSwiperConfig } from "@/config/swiperConfig";

interface Props {
  products: ProductAPI.Product[];
}

const BrandedProductSlider = ({ products }: Props) => {
  const slides = products.map((product) => ({
    id: product.id,
    Component: BrandedProductCard,
    props: {
      ImageComponent: Image,
      product: product,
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
