"use client";
import { BannerSwiperKeys, bannerSwiperConfig } from "@/config/swiperConfig";
import { WidgetAPI } from "headless-api-wrapper-types";
import {
  DynamicHTMLRenderer,
  SwiperContentSlider,
} from "headless-ui-components/Utilities";
import Image from "next/image";
import { useEffect, useState } from "react";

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
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);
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
