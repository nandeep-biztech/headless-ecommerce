import React from "react";
import ImageGallery from "./ImageGallery";
import ProductDetails from "./ProductDetails";
import ColorSizeSelector from "./ColorSizeSelector";
import ReviewSection from "./ReviewSection";
import {
	productImages,
	productDetails,
} from "@/app/[locale]/(ecommerce)/product/data";
import { getLocaleDictionary } from "@/utils/dictionaries";

const Detail = async () => {
	const lDic = await getLocaleDictionary();
	return (
		<div>
			<div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
				<div className="container container-small">
					<div className="flex flex-wrap">
						<div className="w-full xl:w-[640px] 2xl:w-[760px]">
							<ImageGallery productImages={productImages} />
						</div>
						<div className="flex-1 mt-10 xl:mt-0 xl:ps-16">
							{/* <ProductDetails
								product={productDetails}
								localization={{
									inStock: lDic.products.inStock,
									outOfStock: lDic.products.outOfStock,
								}}
							/> */}
							{/* <ColorSizeSelector /> */}
							{/* <ReviewSection /> */}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Detail;
