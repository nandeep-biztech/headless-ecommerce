"use client";
import { featuredCategoriesSwiperConfig } from "@/config/swiperConfig";
import { CategoryCard } from "headless-ui-components/Category";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
import Image from "next/image";
import categoryProps from "./categoryProps";
import { CategoryAPI } from "headless-api-wrapper-types";
import Link from "next/link";
import { useCallback, useContext } from "react";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { generateRoute } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import { useRouter } from "nextjs-toploader/app";

interface Props {
  categories: CategoryAPI.ExploreCategories[];
}

const FeaturedCategorySlider = ({ categories }: Props) => {
  const router = useRouter();
  const { storeURL } = useContext(LocalizationContext);

  const handleCardClick = useCallback(
    (category: CategoryAPI.ExploreCategories) => {
      router.push(
        generateRoute(ROUTES.CATEGORY_PRODUCT_CMS_PAGE, {
          urlKey: category.customAttributes.urlKey ?? "",
        })
      );
    },
    [router]
  );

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
      onCardClick: handleCardClick,
      ...categoryProps,
    },
  }));
  return (
    <SwiperContentSlider
      slides={slides}
      config={featuredCategoriesSwiperConfig}
      className="mySwiper static"
    />
  );
};

export default FeaturedCategorySlider;
