"use client";
import swiperConfig from "@/config/swiperConfig";
import { CategoryCard, SwiperContentSlider } from "headless-ui-components";
import Image from "next/image";
import categoryProps from "./categoryProps";
import { CategoryAPI } from "headless-api-wrapper-types";
import Link from "next/link";
import { useContext } from "react";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { generateRoute } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";

interface Props {
  categories: CategoryAPI.ExploreCategories[];
}

const FeaturedCategorySlider = ({ categories }: Props) => {
  const { storeURL } = useContext(LocalizationContext);

  const slides = categories.map((category) => ({
    id: category.id,
    Component: CategoryCard,
    props: {
      ImageComponent: Image,
      LinkComponent: Link,
      categoryLink: generateRoute(
        `${storeURL}${ROUTES.CATEGORY_PRODUCT_CMS_PAGE}`,
        { urlKey: category.customAttributes.urlKey ?? "" }
      ),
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
