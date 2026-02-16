"use client";

import { useState, useMemo, useRef, useLayoutEffect } from "react";
import Image from "next/image";
import { SwiperOptions, Swiper as SwiperType } from "swiper/types";
import { ProductAPI } from "headless-api-wrapper-types";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
import ZoomableSlide from "./ZoomableSlide";

const DEFAULT_ZOOM_SIZE = 540;

type ImageConfig = {
  src: string;
  alt: string;
  title: string;
  imageClass: string;
  width: string;
  height: string;
};

interface ImageGalleryProps {
  productImages: ProductAPI.MediaGalleryEntry[];
  productDetailMainGalleryConfig: SwiperOptions;
  productDetailThumbnailConfig: SwiperOptions;
  defaultImagePath: string;
  isMobile: boolean;
}

const ImageGallery = ({
  productImages,
  productDetailMainGalleryConfig,
  productDetailThumbnailConfig,
  defaultImagePath,
  isMobile,
}: ImageGalleryProps) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [slideWidth, setSlideWidth] = useState(DEFAULT_ZOOM_SIZE);
  const mainGalleryRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = mainGalleryRef.current;
    if (!container) return;

    const measure = () => {
      const slide = container.querySelector(".swiper-slide");
      if (slide) {
        const width = (slide as HTMLElement).offsetWidth;
        if (width > 0) setSlideWidth(width);
      }
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(container);

    return () => resizeObserver.disconnect();
  }, [productImages.length]);

  /* ==============
     MAIN SLIDES 
  ============== */

  const mainSlides = useMemo(
    () =>
      productImages.map((image, index) => ({
        id: index,
        Component: ZoomableSlide,
        props: {
          type: "main",
          configuration: {
            divClass: "cursor-crosshair p-2 rounded-lg aspect-square",
            imageConfig: {
              src: image.url,
              alt: image.label,
              title: image.label,
              imageClass: "object-contain w-full h-full",
              width: "800",
              height: "800",
            } as ImageConfig,
          },
          distance: 10,
          zoomContainerWidth: slideWidth,
          zoomContainerHeight: slideWidth,
          zoomLensScale: 2,
          isMobile: isMobile,
        },
      })),
    [productImages, slideWidth, isMobile]
  );

  /* =============
     THUMBNAILS
  ============= */

  const thumbnailSlides = useMemo(
    () =>
      productImages.map((image, index) => ({
        id: index,
        Component: () => (
          <div className="mt-4 bg-graybg p-1">
            <Image
              src={image.url ?? defaultImagePath}
              alt={image.label ?? ""}
              width={100}
              height={100}
              className="object-contain w-full h-full"
            />
          </div>
        ),
        props: {}
      })),
    [productImages, defaultImagePath]
  );

  const firstImageIndex = useMemo(
    () =>
      (productImages ?? []).findIndex((image) => image.types.includes("image")),
    [productImages]
  );

  if (productImages.length === 0) {
    return (
      <Image
        src={defaultImagePath}
        alt="No image available"
        width={540}
        height={540}
      />
    );
  }

  return (
    <div
      ref={mainGalleryRef}
      className="product-detail-slider flex flex-col-reverse md:flex-row w-full"
    >
      {/* Main Slider */}
      <SwiperContentSlider
        slides={mainSlides}
        config={{
          thumbs: { swiper: thumbsSwiper! },
          ...productDetailMainGalleryConfig,
          initialSlide: firstImageIndex >= 0 ? firstImageIndex : 0,
        }}
        className="w-full md:w-[calc(100%-100px)] md:ms-3"
      />

      {/* Thumbnails */}
      <SwiperContentSlider
        slides={thumbnailSlides}
        swiperProps={{ onSwiper: setThumbsSwiper }}
        config={productDetailThumbnailConfig}
        className="w-full md:w-[100px] md:h-[650px] -order-1"
      />
    </div>
  );
};

export default ImageGallery;