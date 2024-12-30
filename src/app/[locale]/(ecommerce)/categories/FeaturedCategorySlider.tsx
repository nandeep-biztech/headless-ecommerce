"use client";
import swiperConfig from "@/config/swiperConfig";
import { CategoryCard, SwiperContentSlider } from "headless-ui-components";
import Image from "next/image";
import categoryProps from "./categoryProps";
import { CategoryAPI } from "headless-api-wrapper-types";
import Link from "next/link";

interface Props {
  categories: CategoryAPI.ExploreCategories[];
}

const FeaturedCategorySlider = ({ categories }: Props) => {
  const slides = categories.map((category) => ({
    id: category.id,
    Component: CategoryCard,
    props: {
      ImageComponent: Image,
      LinkComponent: Link,
      categoryLink: `/category/${category.customAttributes.urlKey}`,
      category: category,
      ...categoryProps,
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

export default FeaturedCategorySlider;
