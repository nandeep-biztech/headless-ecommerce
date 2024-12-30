"use client";
import { BannerSwiperKeys, bannerSwiperConfig } from "@/config/swiperConfig";
import { WidgetAPI } from "headless-api-wrapper-types";
import {
  DynamicHTMLRenderer,
  SwiperContentSlider,
} from "headless-ui-components";
import Image from "next/image";

interface Props {
  bannerDetails: WidgetAPI.Banner[];
  type: BannerSwiperKeys;
  sliderClassName?: string;
  isMobile?: boolean;
}

const BannerSlider = ({
  bannerDetails,
  type,
  sliderClassName = "rounded-lg static h-full",
  isMobile = false,
}: Props) => {
  const slides = bannerDetails.map((banner) => ({
    id: banner.id,
    Component: DynamicHTMLRenderer,
    props: {
      htmlContent: banner.description,
      components: {},
      ImageComponent: Image,
      imagePriority: true,
      isMobile,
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
