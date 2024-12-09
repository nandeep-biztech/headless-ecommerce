"use client";
import {
  DynamicHTMLRenderer,
  SwiperContentSlider,
} from "headless-ui-components";
import React from "react";
import { brandedBannerSwiperConfig } from "@/config/swiperConfig";
import { WidgetAPI } from "headless-api-wrapper-types";

interface Props {
  bannerDetails: WidgetAPI.Banner[];
}

const BrandedBannerSlider = ({ bannerDetails }: Props) => {
  const slides = bannerDetails.map((banner) => ({
    id: banner.id,
    Component: DynamicHTMLRenderer,
    props: { htmlContent: banner.description, components: {} },
  }));

  return (
    <SwiperContentSlider
      slides={slides}
      config={brandedBannerSwiperConfig}
      className="rounded-lg static h-full"
    />
  );
};

export default BrandedBannerSlider;
