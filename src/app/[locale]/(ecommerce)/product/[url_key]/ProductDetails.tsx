"use client";
import React from "react";
import { HeadingElement, StockStatus } from "headless-ui-components";
interface Props {
	product: any;
	localization: {
		inStock: string;
		outOfStock: string;
	};
}
const ProductDetails = ({ product, localization }: Props) => {
	const stockStatusClass = (stockStatus: boolean, getType: string) => {
		const statusClass = stockStatus ? "bg-green-600" : "bg-error";
		const stockStatusText = stockStatus
			? localization.inStock
			: localization.outOfStock;
		return getType == "class" ? statusClass : stockStatusText;
	};
	const stockConfigureClasses = {
		divClass: "max-[767px]:w-full",
		pClass: `${stockStatusClass(
			product.stockItem.isInStock,
			"class"
		)} text-white text-[12px] font-semibold inline-block px-3 py-1 rounded-[100px]`
	};
	return (
		<>
			<HeadingElement
				type="h1"
				titleClass="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-3"
			>
				{product.name}
			</HeadingElement>
			<div className="flex flex-wrap items-center justify-between gap-y-2 md:gap-y-0">
				<StockStatus configureStatus={stockConfigureClasses} statusName={stockStatusClass(product.stockItem.isInStock, "name")}/>
				<div>
					<p className="text-lightgray md:text-lg">
						SKU: <span>{product.sku}</span>
					</p>
				</div>
			</div>
			<p className="mt-4 mb-4 md:mb-7 flex items-center">
				<span className="text-base lg:text-lg xl:text-xl text-lightgray me-2 line-through">
					${product.price}
				</span>
				<span className="text-xl lg:text-2xl 2xl:text-3xl font-bold">
					${product.finalPrice}
				</span>
			</p>
			{product.customAttribute?.shortDescription && (
				<p className="text-lightgray mb-4 md:mb-7 md:text-lg line-clamp-3">
					{product.customAttribute?.shortDescription}
				</p>)
			}
			<ul className="*:mb-2 mb-4 md:mb-7">
				<li className="md:text-lg">
					Buy 10 for <span className="font-semibold">$95.00</span> each and{" "}
					<span className="font-medium">save 4%</span>
				</li>
			</ul>
			{/* Additional list items can be added here */}
		</>
	);
};

export default ProductDetails;
