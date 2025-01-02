"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs, EffectFade } from "swiper/modules";
import Image from "next/image";
import { SwiperContentSlider } from "headless-ui-components";
import { productDetailSwiperConfig } from "@/config/swiperConfig";
import { Swiper as SwiperType } from "swiper/types";

const ImageGallery = ({ productImages }: { productImages: string[] }) => {
	const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
	return (
		<div className="product-detail-slider flex flex-col-reverse md:flex-row w-full">
			{/* Main Gallery */}
			<SwiperContentSlider
				slides={productImages.map((image, index) => ({
					id: index,
					Component: ({ src, alt, title }) => (
						<div className="cursor-pointer p-2 rounded-lg bg-graybg h-96 md:h-[650px]">
							<Image
								src={src}
								alt={alt}
								title={title}
								className="object-contain w-full h-full"
								width="540"
								height="540"
							/>
						</div>
					),
					props: {
						src: image,
						alt: `Product Image ${productImages.indexOf(image) + 1}`,
						title: `Product Image ${productImages.indexOf(image) + 1}`,
					},
				}))}
				config={{
					thumbs: { swiper: thumbsSwiper ?? null },
					modules: [FreeMode, Navigation, Thumbs, EffectFade],
					effect: "fade",
					fadeEffect: { crossFade: true },
				}}
				className="mySwiper2 w-full md:w-[calc(100%-100px)] h-full md:h-[650px] md:ms-3"
			/>
			{/* <Swiper
				thumbs={{ swiper: thumbsSwiper! }}
				modules={[FreeMode, Navigation, Thumbs, EffectFade]}
				effect="fade"
				fadeEffect={{ crossFade: true }}
				className="mySwiper2 w-full md:w-[calc(100%-100px)] h-full md:h-[650px] md:ms-3"
			>
				{productImages.map((image) => (
					<SwiperSlide key={image}>
						<div className="cursor-pointer p-2 rounded-lg bg-graybg h-96 md:h-[650px]">
							<Image
								src={image}
								alt={`Product Image ${productImages.indexOf(image) + 1}`}
								title={`Product Image ${productImages.indexOf(image) + 1}`}
								className="object-contain w-full h-full"
								width="540"
								height="540"
							/>
						</div>
					</SwiperSlide>
				))}
			</Swiper> */}

			{/* Thumbnail Navigation */}
			<SwiperContentSlider
				slides={productImages.map((image) => ({
					id: image, // Assuming image is unique, otherwise use a unique identifier
					Component: ({ src, alt, title }) => (
						<div className="cursor-pointer p-2 rounded-lg bg-graybg h-[100px] mt-4 md:mt-0">
							<Image
								src={src}
								alt={alt}
								title={title}
								width="88"
								height="88"
								className="w-full h-full object-contain"
							/>
						</div>
					),
					props: {
						src: image,
						alt: `Thumbnail Image ${productImages.indexOf(image) + 1}`,
						title: `Thumbnail Image ${productImages.indexOf(image) + 1}`,
					},
				}))}
				config={{
					onSwiper: (swiper) => setThumbsSwiper(swiper),
					spaceBetween: 10,
					slidesPerView: 4,
					freeMode: true,
					watchSlidesProgress: true,
					modules: [FreeMode, Navigation, Thumbs],
					breakpoints: {
						768: {
							slidesPerView: 6,
							direction: "vertical",
						},
					},
				}}
				className="mySwiper w-full md:w-[100px] md:h-[650px] -order-1"
			/>
			{/* <Swiper
				onSwiper={setThumbsSwiper}
				spaceBetween={10}
				slidesPerView={4}
				freeMode={true}
				watchSlidesProgress={true}
				modules={[FreeMode, Navigation, Thumbs]}
				className="mySwiper w-full md:w-[100px] md:h-[650px] -order-1"
				breakpoints={{
					768: {
						slidesPerView: 6,
						direction: "vertical",
					},
				}}
			>
				{productImages.map((image) => (
					<SwiperSlide key={image}>
						<div className="cursor-pointer p-2 rounded-lg bg-graybg h-[100px] mt-4 md:mt-0">
							<Image
								src={image}
								alt={`Thumbnail Image ${productImages.indexOf(image) + 1}`}
								title={`Thumbnail Image ${productImages.indexOf(image) + 1}`}
								width="88"
								height="88"
								className="w-full h-full object-contain"
							/>
						</div>
					</SwiperSlide>
				))}
			</Swiper> */}
		</div>
	);
};

export default ImageGallery;
