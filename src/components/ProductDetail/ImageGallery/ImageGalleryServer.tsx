import Image from "next/image";
import { ProductAPI } from "headless-api-wrapper-types";
import ImageGalleryClient from "./ImageGalleryClient";

interface ImageGalleryServerProps {
  productImages: ProductAPI.MediaGalleryEntry[];
  productDetailMainGalleryConfig: any;
  productDetailThumbnailConfig: any;
  defaultImagePath: string;
  isMobile: boolean;
}

const ImageGalleryServer = ({
  productImages,
  productDetailMainGalleryConfig,
  productDetailThumbnailConfig,
  defaultImagePath,
  isMobile,
}: ImageGalleryServerProps) => {
  // Get the first image for server-side rendering
  const firstImageIndex = productImages?.findIndex((image) => 
    image.types?.includes("image") && !image.disabled
  ) ?? -1;
  
  const firstImage = firstImageIndex >= 0 
    ? productImages[firstImageIndex] 
    : productImages[0];

  if (!firstImage && productImages.length === 0) {
    return (
      <div className="w-full aspect-square bg-gray-50 flex items-center justify-center">
        <Image
          src={defaultImagePath}
          alt="No image available"
          width={540}
          height={540}
          className="object-contain w-full h-full"
        />
      </div>
    );
  }

  return (
    <div className="product-detail-slider flex flex-col-reverse md:flex-row w-full">
      {/* Main Gallery */}
      <div className="w-full md:w-[calc(100%-100px)] md:ms-3 relative">
        {/* Server-rendered first image - properly sized, no overlap */}
        {firstImage && (
          <div className="w-full aspect-square bg-gray-50 flex items-center justify-center">
            <Image
              src={firstImage.url || defaultImagePath}
              alt={firstImage.label || "Product image"}
              title={firstImage.label || "Product image"}
              width={540}
              height={540}
              className="object-contain w-full h-full"
              priority={true}
            />
          </div>
        )}
        
        {/* Client-side Swiper - replaces server image once loaded */}
        <ImageGalleryClient
          productImages={productImages}
          productDetailMainGalleryConfig={productDetailMainGalleryConfig}
          productDetailThumbnailConfig={productDetailThumbnailConfig}
          defaultImagePath={defaultImagePath}
          firstImageIndex={firstImageIndex >= 0 ? firstImageIndex : 0}
          isMobile={isMobile}
        />
      </div>
    </div>
  );
};

export default ImageGalleryServer;

