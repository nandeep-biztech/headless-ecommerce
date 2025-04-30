"use client";
import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Gallery } from "headless-ui-components/ProductDetails";
import { SwiperContentSlider } from "headless-ui-components/Utilities";
import {
	productDetailThumbnailConfig,
	productDetailMainGalleryConfig,
} from "@/config/swiperConfig";
import { Swiper as SwiperType } from "swiper/types";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ProductAPI } from "headless-api-wrapper-types";
import { useLocalization } from "@/contexts/LocalizationContext";

type ImageConfig = {
	src: string;
	alt: string;
	title: string;
	imageClass: string;
	width: string;
	height: string;
};

const ImageGallery = ({ productImages }: { productImages: ProductAPI.MediaGalleryEntry[] }) => {
	const { localization } = useLocalization();
	const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
	const firstImageIndex = productImages.findIndex(image => image.types.includes("image"));
	const mainGallerySlides = useMemo(
		() =>
			productImages.map((image, index) => ({
				id: index,
				Component: Gallery,
				props: {
					configuration: {
						divClass:
							"cursor-pointer p-2 rounded-lg bg-graybg h-96 md:h-[650px]",
						imageConfig: {
							src: image.url,
							alt: image.label ? image.label : `${localization.products.productImage} ${productImages.indexOf(image) + 1}`,
							title: image.label ? image.label : `${localization.products.productImage} ${productImages.indexOf(image) + 1}`,
							imageClass: "object-contain w-full h-full",
							width: "540",
							height: "540",
						} as ImageConfig,
					},
					ImageComponent: Image,
				},
			})),
		[productImages]
	);
	const thumbnailSlides = useMemo(
		() =>
			productImages.map((image, index) => ({
				id: index,
				Component: Gallery,
				props: {
					configuration: {
						divClass:
							"cursor-pointer p-2 rounded-lg bg-graybg h-[100px] mt-4 md:mt-0",
						imageConfig: {
							src: image.url,
							alt: image.label ? image.label : `${localization.products.thumbnailImage} ${productImages.indexOf(image) + 1}`,
							title: image.label ? image.label : `${localization.products.thumbnailImage} ${productImages.indexOf(image) + 1}`,
							imageClass: "w-full h-full object-contain",
							width: "88",
							height: "88",
						} as ImageConfig,
					},
					ImageComponent: Image,
				},
			})),
		[productImages]
	);
	if (productImages.length === 0) {
		return (
			<div>
				<Image
					src={DEFAULT_IMAGE_PATH}
					alt={localization.products.noImageAvailable}
					width={540}
					height={540}
				/>
			</div>
		); // Fallback for no images
	}
	return (
		<div className="product-detail-slider flex flex-col-reverse md:flex-row w-full">
			{/* Main Gallery */}
			<SwiperContentSlider
				slides={mainGallerySlides}
				config={{
					thumbs: { swiper: thumbsSwiper! },
					...productDetailMainGalleryConfig,
					initialSlide: firstImageIndex >= 0 ? firstImageIndex : 0
				}}
				className="mySwiper2 w-full md:w-[calc(100%-100px)] h-full md:h-[650px] md:ms-3"
			/>

			{/* Thumbnail Navigation */}
			<SwiperContentSlider
				slides={thumbnailSlides}
				swiperProps={{
					onSwiper: (swiper) => setThumbsSwiper(swiper),
				}}
				config={productDetailThumbnailConfig}
				className="mySwiper w-full md:w-[100px] md:h-[650px] -order-1"
			/>
		</div>
	);
};

export default ImageGallery;
