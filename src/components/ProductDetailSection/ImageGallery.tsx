import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Gallery } from "headless-ui-components/ProductDetails";
import { SwiperContentSlider } from "headless-ui-components/Utilities";
import { Swiper as SwiperType } from "swiper/types";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ProductAPI } from "headless-api-wrapper-types";
import {
  productDetailThumbnailConfig,
  productDetailMainGalleryConfig,
} from "@/config/swiperConfig";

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
}

const generateGallerySlides = (
  productImages: ProductAPI.MediaGalleryEntry[],
  imageClass: string,
  height: string
) =>
  productImages.map((image, index) => ({
    id: index,
    Component: Gallery,
    props: {
      configuration: {
        divClass: `cursor-pointer p-2 rounded-lg bg-graybg ${height}`,
        imageConfig: {
          src: image.url,
          alt: `Image ${index + 1}`,
          title: `Image ${index + 1}`,
          imageClass,
          width: "540",
          height: "540",
        } as ImageConfig,
      },
      ImageComponent: Image,
    },
  }));

const ImageGallery: React.FC<ImageGalleryProps> = ({ productImages }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  const firstImageIndex = useMemo(
    () => productImages.findIndex((image) => image.types.includes("image")),
    [productImages]
  );

  const mainGallerySlides = useMemo(
    () =>
      generateGallerySlides(
        productImages,
        "object-contain w-full h-full",
        "h-96 md:h-[650px]"
      ),
    [productImages]
  );

  const thumbnailSlides = useMemo(
    () =>
      generateGallerySlides(
        productImages,
        "w-full h-full object-contain",
        "h-[100px] mt-4 md:mt-0"
      ),
    [productImages]
  );

  if (productImages.length === 0) {
    return (
      <div>
        <Image
          src={DEFAULT_IMAGE_PATH}
          alt="No image available"
          width={540}
          height={540}
        />
      </div>
    );
  }

  return (
    <div className="product-detail-slider flex flex-col-reverse md:flex-row w-full">
      {/* Main Gallery */}
      <SwiperContentSlider
        slides={mainGallerySlides}
        config={{
          thumbs: { swiper: thumbsSwiper! },
          ...productDetailMainGalleryConfig,
          initialSlide: firstImageIndex >= 0 ? firstImageIndex : 0,
        }}
        className="mySwiper2 w-full md:w-[calc(100%-100px)] h-full md:h-[650px] md:ms-3"
      />

      {/* Thumbnail Navigation */}
      <SwiperContentSlider
        slides={thumbnailSlides}
        swiperProps={{ onSwiper: setThumbsSwiper }}
        config={productDetailThumbnailConfig}
        className="mySwiper w-full md:w-[100px] md:h-[650px] -order-1"
      />
    </div>
  );
};

export default ImageGallery;
