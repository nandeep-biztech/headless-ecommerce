"use client";

import { useState, useMemo, useRef, useLayoutEffect, useEffect } from "react";
import Image from "next/image";
import { SwiperOptions, Swiper as SwiperType } from "swiper/types";
import { ProductAPI } from "headless-api-wrapper-types";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
import ZoomableSlide from "./ZoomableSlide";

const DEFAULT_ZOOM_SIZE = 540;

const PDP_IMAGE_SIZES =
  "(max-width: 768px) 100vw, (max-width: 1024px) calc(100vw - 100px), (max-width: 1280px) 50vw, (max-width: 1920px) 640px, 760px";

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
  initialImageIndex?: number; // Index of the image that was rendered initially on server
}

const ImageGallery = ({
  productImages,
  productDetailMainGalleryConfig,
  productDetailThumbnailConfig,
  defaultImagePath,
  isMobile,
  initialImageIndex,
}: ImageGalleryProps) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [slideWidth, setSlideWidth] = useState(DEFAULT_ZOOM_SIZE);
  const [isSwiperReady, setIsSwiperReady] = useState(false);
  const mainGalleryRef = useRef<HTMLDivElement>(null);
  const swiperContainerRef = useRef<HTMLDivElement>(null);
  const mainSwiperRef = useRef<SwiperType | null>(null);

  const THUMB_ACTIVE_CLASS = "swiper-slide-thumb-active";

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

  const firstImageIndex = useMemo(() => {
    if (initialImageIndex !== undefined && initialImageIndex >= 0) {
      return initialImageIndex;
    }
    return (productImages ?? []).findIndex((image) => image.types.includes("image"));
  }, [productImages, initialImageIndex]);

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
          isInitialSlide: index === firstImageIndex,
          sizes: PDP_IMAGE_SIZES,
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
    [productImages, slideWidth, isMobile, firstImageIndex]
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
              sizes="100px"
              loading="lazy"
              className="object-contain w-full h-full"
            />
          </div>
        ),
        props: {}
      })),
    [productImages, defaultImagePath]
  );

  // Get the initial image for immediate display - use the one that was rendered on server
  const firstImage = useMemo(() => {
    if (productImages.length === 0) return null;
    const index = firstImageIndex >= 0 ? firstImageIndex : 0;
    return productImages[index];
  }, [productImages, firstImageIndex]);

  // Detect when Swiper is ready
  useEffect(() => {
    if (!swiperContainerRef.current || productImages.length === 0) return;

    const checkSwiperReady = () => {
      // Check if Swiper is initialized by looking for the swiper-initialized class
      const swiperInstance = swiperContainerRef.current?.querySelector('.swiper-initialized');
      if (swiperInstance) {
        setIsSwiperReady(true);
        return true;
      }
      return false;
    };

    // Check immediately
    if (checkSwiperReady()) return;

    // Use MutationObserver to detect when Swiper initializes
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

    // Fallback: set ready after a short delay to ensure Swiper has time to initialize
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

  if (productImages.length === 0) {
    return (
      <Image
        src={defaultImagePath}
        alt="No image available"
        width={800}
        height={800}
        sizes={PDP_IMAGE_SIZES}
      />
    );
  }

  // Show static thumbnails initially to prevent layout shift
  const showStaticThumbnails = !isSwiperReady && productImages.length > 0;

  return (
    <div
      ref={mainGalleryRef}
      className="product-detail-slider flex flex-col-reverse md:flex-row w-full relative"
    >
      {/* Thumbnails first so they mount and set thumbsSwiper before main gallery needs it */}
      <div className="mySwiper w-full md:w-[100px] md:h-[650px] lg:h-[350px] xl:h-[650px] -order-1 relative">
        {showStaticThumbnails ? (
          <div className="flex flex-col gap-2 md:gap-4 bg-white h-full">
            <div className="flex flex-row md:flex-col gap-2.5 md:pe-3 mt-4 md:mt-0">
              <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]" />
              <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]" />
              <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]" />
              <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]" />
              <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px] hidden md:block" />
              <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px] hidden md:block" />
            </div>
          </div>
        ) : (
          <SwiperContentSlider
            slides={thumbnailSlides}
            swiperProps={{
              onSwiper: setThumbsSwiper,
              onTap: (thumbSwiper) => {
                const main = mainSwiperRef.current;
                if (!main || main.destroyed) return;
                const idx = thumbSwiper.clickedIndex;
                if (idx == null) return;
                if (main.params.loop) {
                  main.slideToLoop(idx);
                } else {
                  main.slideTo(idx);
                }
              },
            }}
            config={productDetailThumbnailConfig}
            className="w-full md:w-[100px] md:h-[650px]"
          />
        )}
      </div>

      {/* Main Image Container - shows static first image or Swiper, but never both */}
      <div className="w-full md:w-[calc(100%-100px)] md:ms-3 relative">
        {/* Show first image until main Swiper is ready */}
        {!isSwiperReady && firstImage && (
          <div className="w-full aspect-square bg-gray-50 flex items-center justify-center">
            <Image
              src={firstImage.url || defaultImagePath}
              alt={firstImage.label || "Product image"}
              title={firstImage.label || "Product image"}
              width={800}
              height={800}
              className="object-contain w-full h-full"
              fetchPriority="high"
              priority={true}
              sizes={PDP_IMAGE_SIZES}
            />
          </div>
        )}
        {/* Main Slider – only mount when thumbs swiper is ready so Thumbs module gets valid reference */}
        <div
          ref={swiperContainerRef}
          className={isSwiperReady ? "w-full block" : "w-full hidden"}
          style={{
            transition: isSwiperReady ? "opacity 0.2s ease-in" : "none",
          }}
        >
          {thumbsSwiper && (
            <SwiperContentSlider
              slides={mainSlides}
              config={{
                ...productDetailMainGalleryConfig,
                initialSlide: Math.max(firstImageIndex, 0),
              }}
              swiperProps={{
                onSwiper: (s) => {
                  mainSwiperRef.current = s;
                  if (thumbsSwiper && !thumbsSwiper.destroyed) {
                    thumbsSwiper.slides.forEach((slide, i) => {
                      slide.classList.toggle(THUMB_ACTIVE_CLASS, i === s.realIndex);
                    });
                  }
                },
                onSlideChange: (mainSwiper) => {
                  if (!thumbsSwiper || thumbsSwiper.destroyed) return;
                  thumbsSwiper.slides.forEach((slide, i) => {
                    slide.classList.toggle(THUMB_ACTIVE_CLASS, i === mainSwiper.realIndex);
                  });
                },
              }}
              className="w-full"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;