"use client";
import React from "react";
import { HeadingElement } from "headless-ui-components";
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
	return (
		<>
			<HeadingElement
				type="h1"
				titleClass="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-3"
			>
				{product.name}
			</HeadingElement>
			{/* <div className="flex flex-wrap items-center justify-between gap-y-2 md:gap-y-0">
				<div className="max-[767px]:w-full">
					<p
						className={`${stockStatusClass(
							product.stock_item.is_in_stock,
							"class"
						)} text-white text-[12px] font-semibold inline-block px-3 py-1 rounded-[100px]`}
					>
						{stockStatusClass(product.stock_item.is_in_stock, "name")}
					</p>
				</div>
				<div>
					<p className="text-lightgray md:text-lg">
						SKU: <span>tshirt-small1104-73228318</span>
					</p>
				</div>
			</div>
			<p className="mt-4 mb-4 md:mb-7 flex items-center">
				<span className="text-base lg:text-lg xl:text-xl text-lightgray me-2 line-through">
					$24.50
				</span>
				<span className="text-xl lg:text-2xl 2xl:text-3xl font-bold">
					$22.50
				</span>
			</p>
			<p className="text-lightgray mb-4 md:mb-7 md:text-lg line-clamp-3">
				Amet minim mollit non deserunt ullamco est sit aliqua amet sint. Velit
				officia consequat duis enim velit mollit. Exercitation veniam consequat
				sunt nostrud amet…
			</p>
			<ul className="*:mb-2 mb-4 md:mb-7">
				<li className="md:text-lg">
					Buy 10 for <span className="font-semibold">$95.00</span> each and{" "}
					<span className="font-medium">save 4%</span>
				</li>
			</ul> */}
			{/* Additional list items can be added here */}
		</>
	);
};

export default ProductDetails;
