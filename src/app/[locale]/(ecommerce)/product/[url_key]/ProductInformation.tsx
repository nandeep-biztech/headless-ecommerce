"use client";
import React, { useState } from "react";
import {
  AttributesSelector,
  CustomOptions,
  ProductPrice,
  TierPrices,
} from "headless-ui-components/ProductDetails";
import { HeadingElement, StockStatus, Rating } from "headless-ui-components/Utilities";
import RenderHtml from "@/components/RenderHtml";
import { ProductAPI } from "headless-api-wrapper-types";
import { selectedAttribute } from "./ProductDetails";
interface Props {
	product: ProductAPI.ProductDetailsResult;
	attribute: ProductAPI.ProductAttribute[];
	localization: {
		inStock: string;
		outOfStock: string;
	};
	unavailableVariants: ProductAPI.UnavailableVariants;
	attributeSelection: (updatedValues: selectedAttribute) => void;
}
const ProductInformation = ({
	product,
	attribute,
	localization,
	unavailableVariants,
	attributeSelection }: Props) => {
		const [selectedCustomOption, setSelectedCustomOption] = useState({});
		const ratingConfig = {
			emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
			fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
			fractions: 0.1,
			readonly: true,
			initialRating: product.rating
		};
	const stockStatusClass = (stockStatus: boolean, getType: string) => {
		const statusClass = stockStatus ? "bg-green-600" : "bg-error";
		const stockStatusText = stockStatus
			? localization.inStock
			: localization.outOfStock;
		return getType == "class" ? statusClass : stockStatusText;
	};
	const stockConfigureClasses = {
		divClass: "",
		pClass: `${stockStatusClass(
			product?.stock ?? true,
			"class"
		)} text-white text-[12px] font-semibold inline-block px-3 py-1 rounded-[100px]`
	};
	const handleCustomOptionChange = (optionId: number, selectedOption: ProductAPI.ProductOptionValue) => {
		setSelectedCustomOption(prevState => ({ ...prevState, [optionId]: selectedOption }));
		console.log(selectedCustomOption, "selectedCustomOption GD");
		// Logic to set the selected option data into Zod form
		// Example: form.setValue('customOption', selectedOption);
	};
	return (
		<>
			<HeadingElement
				type="h1"
				titleClass="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-3"
			>
				{product?.name}
			</HeadingElement>
			<div className="flex flex-wrap items-center justify-between gap-y-2 md:gap-y-0">
				<div className="flex flex-wrap items-center justify-between gap-x-2 max-[767px]:w-full">
					<StockStatus configureStatus={stockConfigureClasses} statusName={stockStatusClass(product?.stock?? true, "name")}/>
					{product?.reviewCount &&
					<div className="flex items-center justify-center space-x-1">
						<div className="flex">
							<Rating {...ratingConfig} />
						</div>
						{product.reviewCount && (product.reviewCount ?? 0) && (
							<p className="text-sm leading-4 text-lightgray">
								({product.reviewCount ?? 0})
							</p>
						)}
					</div>}
				</div>
				<div>
					<p className="text-lightgray md:text-lg">
						SKU: <span>{product?.sku}</span>
					</p>
				</div>
			</div>
			<ProductPrice mainPrice={product?.price?.toString()} finalPrice={product?.finalPrice?.toString()} />
			{product?.customAttributes?.shortDescription && (
				<p className="text-lightgray mb-4 md:mb-7 md:text-lg line-clamp-3">
					<RenderHtml htmlContent={product?.customAttributes?.shortDescription} />
				</p>)
			}
			{(product?.tierPrices && product?.finalPrice > 0) && (
				<TierPrices tierPrices={product?.tierPrices} mainPrice={product?.finalPrice} />
			)}
			{attribute &&
				<AttributesSelector
					attributes={attribute}
					unavailableVariants={unavailableVariants}
					allAttributesSelected={attributeSelection}
				/>
			}
			<CustomOptions
				options={product?.options}
				selectedCustomOption={selectedCustomOption}
				onOptionSelect={handleCustomOptionChange}
			/>
			<div className="bg-lightbg border-t px-4 py-7">
				<div className="flex justify-between mb-7">
					<div className="flex relative ms-[25px]">
						<button
							title="Minus Quantity"
							className="absolute -left-[22px] lg:-left-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
						>
							<i className="fa-solid fa-minus text-primary"></i>
						</button>
						<input
							type="text"
							placeholder="1"
							className="text-center text-slate-900 w-24 h-11 lg:h-[50px] bg-transparent border-y border-black outline-none px-8"
						/>
						<button
							title="Plus Quantity"
							className="absolute  -right-[22px] lg:-right-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
						>
							<i className="fa-solid fa-plus text-primary"></i>
						</button>
					</div>
					<div>
						<button
							title="Add To Cart"
							className="btn-common btn-primary transition-all duration-300 ease-in uppercase"
						>
							<i className="fa-solid fa-cart-shopping me-1 text-sm"></i>{" "}
							<span>Add To Cart</span>
						</button>
					</div>
				</div>
				<div className="flex gap-x-10">
					<button
						title="Add To Cart"
						className="text-lightgray hover:text-primary group transition-all duration-300 ease-in"
					>
						<i className="fa-regular fa-heart me-1 text-base text-lightgray group-hover:text-primary transition-all duration-300 ease-in"></i>{" "}
						Add To Wishlist
					</button>
				</div>
			</div>
		</>
	);
};

export default ProductInformation;
