"use client";

import { BannerSwiperKeys, bannerSwiperConfig } from "@/config/swiperConfig";
import { isMobile } from "@/utils/helpers";
import { WidgetAPI } from "headless-api-wrapper-types";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
import Image from "next/image";
import DynamicHTMLRenderer from "./DynamicHTMLRenderer";

interface Props {
  bannerDetails: WidgetAPI.Banner[];
  type: BannerSwiperKeys;
  sliderClassName?: string;
}

const BannerSlider = ({
  bannerDetails,
  type,
  sliderClassName = "rounded-lg static h-full",
}: Props) => {
  const slides = bannerDetails.map((banner, index) => ({
    id: banner.id,
    Component: DynamicHTMLRenderer,
    props: {
      htmlContent: banner.description,
      components: {},
      ImageComponent: Image,
      imagePriority: index === 0, // Only prioritize first image for LCP
      isMobile: isMobile(),
    },
  }));

  const config = bannerSwiperConfig[type];

  return (
    <SwiperContentSlider
      slides={slides}
      config={config}
      className={sliderClassName}
    />
  );
};

export default BannerSlider;
