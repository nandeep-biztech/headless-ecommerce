"use client";
import {
  DynamicHTMLRenderer,
  SwiperContentSlider,
} from "headless-ui-components";
import React from "react";
import { brandedBannerSwiperConfig } from "@/config/swiperConfig";

interface BannerDetails {
  title: string;
  description: string;
  image_url: string;
  button_text: string;
  button_url: string;
  sort_order: string;
}

interface Props {
  bannerDetails: BannerDetails[];
}

const BrandedBannerSlider = ({ bannerDetails }: Props) => {
  const slides = bannerDetails.map((banner) => ({
    id: parseInt(banner.sort_order, 10),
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
