"use client";

import { WidgetAPI } from "headless-api-wrapper-types";
import { HeaderBanner } from "headless-ui-components/Header";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
import { useEffect, useState } from "react";
import { offerBarSwiperConfig } from "@/config/swiperConfig";

interface Props {
  headerData: WidgetAPI.GetHeaderInfoResponse;
}

const OfferBar = ({ headerData }: Props) => {
  const [visibleSlides, setVisibleSlides] = useState<WidgetAPI.SellItem[]>([]);

  const getHeaderSlides = (data: WidgetAPI.GetHeaderInfoResponse) => {
    if (!data?.data?.sell) return [];

    return visibleSlides.map((slide) => ({
      id: slide.ruleId,
      Component: HeaderBanner,
      props: {
        sell: slide,
        onClose: () => handleSlideClose(slide.ruleId),
      },
    }));
  };

  const handleSlideClose = (slideId: number) => {
    setVisibleSlides((prev) =>
      prev.filter((slide) => slide.ruleId !== slideId)
    );
  };

  useEffect(() => {
    if (headerData?.data?.sell) {
      setVisibleSlides(headerData.data.sell);
    }
  }, [headerData]);

  const headerSlides = getHeaderSlides(headerData);

  if (headerSlides.length === 0) return null;

  return (
    <SwiperContentSlider
      slides={headerSlides}
      config={offerBarSwiperConfig}
      className="mySwiper static"
    />
  );
};

export default OfferBar;
