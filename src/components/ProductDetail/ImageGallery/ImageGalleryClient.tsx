"use client";

import { useState, useMemo, useRef, useLayoutEffect, useEffect } from "react";
import { SwiperOptions, Swiper as SwiperType } from "swiper/types";
import { ProductAPI } from "headless-api-wrapper-types";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
import Image from "next/image";
import EasyMagnify from "./EasyMagnify";

const DEFAULT_ZOOM_SIZE = 540;

type ImageConfig = {
  src: string;
  alt: string;
  title: string;
  imageClass: string;
  width: string;
  height: string;
};

interface ImageGalleryClientProps {
  productImages: ProductAPI.MediaGalleryEntry[];
  productDetailMainGalleryConfig: SwiperOptions;
  productDetailThumbnailConfig: SwiperOptions;
  defaultImagePath: string;
  firstImageIndex: number;
  isMobile: boolean;
}

const getProductGallerySlides = (
  productImages: ProductAPI.MediaGalleryEntry[],
  imageClass: string,
  containerClass: string,
  type: "main" | "thumbnail",
  isMobile: boolean,
  slideWidth: number = DEFAULT_ZOOM_SIZE,
) =>
  productImages.map((image, index) => ({
    id: index,
    Component: EasyMagnify,
    props: {
      type,
      configuration: {
        divClass: `cursor-pointer p-2 rounded-lg ${containerClass}`,
        imageConfig: {
          src: image.url,
          alt: image.label,
          title: image.label,
          imageClass,
          width: "540",
          height: "540",
        } as ImageConfig,
      },
      distance: 10,
      zoomContainerWidth: slideWidth,
      zoomContainerHeight: slideWidth,
      zoomLensScale: 3,
      ImageComponent: Image,
      isMobile: isMobile,
    },
  }));

const ImageGalleryClient = ({
  productImages,
  productDetailMainGalleryConfig,
  productDetailThumbnailConfig,
  defaultImagePath,
  firstImageIndex,
  isMobile,
}: ImageGalleryClientProps) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [slideWidth, setSlideWidth] = useState(DEFAULT_ZOOM_SIZE);
  const [isSwiperReady, setIsSwiperReady] = useState(false);
  const mainGalleryRef = useRef<HTMLDivElement>(null);
  const swiperContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = mainGalleryRef.current;
    if (!container) return;

    const measureSlide = () => {
      const slide = container.querySelector(".swiper-slide");
      if (slide) {
        const width = (slide as HTMLElement).offsetWidth;
        if (width > 0) setSlideWidth(width);
      }
    };

    measureSlide();
    const raf = requestAnimationFrame(measureSlide);

    const resizeObserver = new ResizeObserver(measureSlide);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
    };
  }, [productImages.length]);

  // Detect when Swiper is ready
  useEffect(() => {
    if (!swiperContainerRef.current || productImages.length === 0) return;

    const checkSwiperReady = () => {
      const swiperInstance = swiperContainerRef.current?.querySelector('.swiper-initialized');
      if (swiperInstance) {
        setIsSwiperReady(true);
        return true;
      }
      return false;
    };

    if (checkSwiperReady()) return;

    const observer = new MutationObserver(() => {
      if (checkSwiperReady()) {
        observer.disconnect();
      }
    });

    if (swiperContainerRef.current) {
      observer.observe(swiperContainerRef.current, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class']
      });
    }

    const timeout = setTimeout(() => {
      if (!checkSwiperReady()) {
        setIsSwiperReady(true);
      }
      observer.disconnect();
    }, 300);

    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, [productImages.length]);

  const mainGallerySlides = useMemo(
    () =>
      getProductGallerySlides(
        productImages,
        "object-contain w-full h-full",
        "aspect-square max-h-full",
        "main",
        isMobile,
        slideWidth,
      ),
    [productImages, slideWidth, isMobile]
  );

  const thumbnailSlides = useMemo(
    () =>
      getProductGallerySlides(
        productImages,
        "w-full h-full object-contain",
        "xl:xl:h-[100px] mt-4 md:mt-0 bg-graybg",
        "thumbnail",
        isMobile
      ),
    [productImages, isMobile]
  );

  // Only render Swiper once ready - this will replace the server-rendered image
  if (!isSwiperReady || productImages.length === 0) {
    return null;
  }

  return (
    <>
      {/* Swiper slider - replaces server image */}
      <div
        ref={swiperContainerRef}
        className="absolute inset-0 z-10"
        style={{
          transition: 'opacity 0.2s ease-in'
        }}
      >
        <div ref={mainGalleryRef}>
          <SwiperContentSlider
            slides={mainGallerySlides}
            config={{
              thumbs: { swiper: thumbsSwiper! },
              ...productDetailMainGalleryConfig,
              initialSlide: firstImageIndex >= 0 ? firstImageIndex : 0,
            }}
            className="mySwiper2 w-full"
          />
        </div>
      </div>

      {/* Thumbnail Navigation */}
      <div className="absolute left-0 top-0 w-full md:w-[100px] md:h-[650px] lg:h-[350px] xl:h-[650px] z-20">
        <SwiperContentSlider
          slides={thumbnailSlides}
          swiperProps={{ onSwiper: setThumbsSwiper }}
          config={productDetailThumbnailConfig}
          className="mySwiper w-full md:w-[100px] md:h-[650px] lg:h-[350px] xl:h-[650px]"
        />
      </div>
    </>
  );
};

export default ImageGalleryClient;




