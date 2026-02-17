"use client";

import { useState, useMemo, useRef, useLayoutEffect, useEffect } from "react";
import { SwiperOptions, Swiper as SwiperType } from "swiper/types";
import { ProductAPI } from "headless-api-wrapper-types";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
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

interface ImageGalleryProps {
    productImages: ProductAPI.MediaGalleryEntry[];
    productDetailMainGalleryConfig: SwiperOptions;
    productDetailThumbnailConfig: SwiperOptions;
    defaultImagePath: string;
    ImageComponent: React.ComponentType<any>;
    isMobile: boolean;
    initialImageIndex?: number; // Index of the image that was rendered initially on server
}

const getProductGallerySlides = (
    productImages: ProductAPI.MediaGalleryEntry[],
    imageClass: string,
    containerClass: string,
    ImageComponent: React.ComponentType<any>,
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
                    width: type === "thumbnail" ? "100" : "540",
                    height: type === "thumbnail" ? "100" : "540",
                } as ImageConfig,
            },
            distance: 10,
            zoomContainerWidth: slideWidth,
            zoomContainerHeight: slideWidth,
            zoomLensScale: 3,
            ImageComponent: ImageComponent,
            isMobile: isMobile,
        },
    }));

const ImageGallery = ({
    productImages,
    productDetailMainGalleryConfig,
    productDetailThumbnailConfig,
    defaultImagePath,
    ImageComponent,
    isMobile,
    initialImageIndex,
}: ImageGalleryProps) => {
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

    // Use the initial image index if provided, otherwise find the first image with type "image"
    const firstImageIndex = useMemo(() => {
        if (initialImageIndex !== undefined && initialImageIndex >= 0) {
            return initialImageIndex;
        }
        return (productImages ?? []).findIndex((image) => image.types.includes("image"));
    }, [productImages, initialImageIndex]);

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

    const mainGallerySlides = useMemo(
        () =>
            getProductGallerySlides(
                productImages,
                "object-contain w-full h-full",
                "aspect-square max-h-full",
                ImageComponent,
                "main",
                isMobile,
                slideWidth,
            ),
        [ImageComponent, productImages, slideWidth, isMobile]
    );

    const thumbnailSlides = useMemo(
        () =>
            getProductGallerySlides(
                productImages,
                "w-full h-full object-contain",
                "xl:xl:h-[100px] mt-4 md:mt-0 bg-graybg",
                ImageComponent,
                "thumbnail",
                isMobile
            ),
        [ImageComponent, productImages, isMobile]
    );

    if (productImages.length === 0) {
        return (
            <div>
                <ImageComponent
                    src={defaultImagePath}
                    alt="No image available"
                    width={540}
                    height={540}
                />
            </div>
        );
    }

    // Show static thumbnails initially to prevent layout shift
    const showStaticThumbnails = !isSwiperReady && productImages.length > 0;

    return (
        <div className="product-detail-slider flex flex-col-reverse md:flex-row w-full">
            {/* Main Gallery */}
            <div ref={mainGalleryRef} className="w-full md:w-[calc(100%-100px)] md:ms-3 relative">
                {/* Show first image immediately before Swiper loads - in normal flow, no overlap */}
                {!isSwiperReady && firstImage && (
                    <div className="w-full aspect-square bg-gray-50 flex items-center justify-center">
                        <ImageComponent
                            src={firstImage.url || defaultImagePath}
                            alt={firstImage.label || "Product image"}
                            title={firstImage.label || "Product image"}
                            width={540}
                            height={540}
                            className="object-contain w-full h-full"
                            fetchPriority="high"
                            priority={true}
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) calc(100vw - 100px), (max-width: 1280px) 50vw, (max-width: 1920px) 640px, 760px"
                        />
                    </div>
                )}

                {/* Swiper slider - initializes in background, replaces first image once ready */}
                <div
                    ref={swiperContainerRef}
                    className={isSwiperReady ? "w-full block" : "w-full hidden"}
                    style={{
                        transition: isSwiperReady ? 'opacity 0.2s ease-in' : 'none'
                    }}
                >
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

            {/* Thumbnail Navigation - show static thumbnails initially, then Swiper */}
            {showStaticThumbnails ? (
                <div className="mySwiper w-full md:w-[100px] md:h-[650px] lg:h-[350px] xl:h-[650px] -order-1 flex flex-col gap-2 md:gap-4 mt-4 md:mt-0">
                    <div className="flex flex-row md:flex-col gap-2.5 md:pe-3 mt-4 md:mt-0">
                        <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]"></div>
                        <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]"></div>
                        <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]"></div>
                        <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]"></div>
                        <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px] hidden md:block"></div>
                        <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px] hidden md:block"></div>
                    </div>
                </div>
            ) : (
                <SwiperContentSlider
                    slides={thumbnailSlides}
                    swiperProps={{ onSwiper: setThumbsSwiper }}
                    config={productDetailThumbnailConfig}
                    className="mySwiper w-full md:w-[100px] md:h-[650px] lg:h-[350px] xl:h-[650px] -order-1"
                />
            )}
        </div>
    );
};

export default ImageGallery;

