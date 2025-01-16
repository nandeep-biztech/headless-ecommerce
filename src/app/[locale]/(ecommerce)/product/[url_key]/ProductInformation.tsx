"use client";
import React from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { CustomOptions, HeadingElement, ProductPrice, StockStatus } from "headless-ui-components";
import RenderHtml from "@/components/RenderHtml";
interface Props {
	product: any;
	localization: {
		inStock: string;
		outOfStock: string;
	};
}
const ProductInformation = ({ product, localization }: Props) => {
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
			product?.stockItem.isInStock,
			"class"
		)} text-white text-[12px] font-semibold inline-block px-3 py-1 rounded-[100px]`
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
				<StockStatus configureStatus={stockConfigureClasses} statusName={stockStatusClass(product?.stockItem.isInStock, "name")}/>
				<div>
					<p className="text-lightgray md:text-lg">
						SKU: <span>{product?.sku}</span>
					</p>
				</div>
			</div>
			<ProductPrice mainPrice={product?.price} finalPrice={product?.finalPrice} />
			{product?.customAttributes?.shortDescription && (
				<p className="text-lightgray mb-4 md:mb-7 md:text-lg line-clamp-3">
					<RenderHtml htmlContent={product?.customAttributes?.shortDescription} />
				</p>)
			}
			<ul className="*:mb-2 mb-4 md:mb-7">
				<li className="md:text-lg">
					Buy 10 for <span className="font-semibold">$95.00</span> each and{" "}
					<span className="font-medium">save 4%</span>
				</li>
			</ul>
			<div className="flex items-center gap-x-2.5 mb-4 md:mb-7">
				<h4 className="md:text-lg">Color:</h4>
				<div className="flex gap-x-1.5">
					<label aria-label="Red" className="inline-block relative">
						<input type="radio" name="colors" className="hidden peer" />
						<div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
							<span className="rounded-full w-9 h-9 min-w-9 bg-red-800 block"></span>
						</div>
						<i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
					</label>
					<label aria-label="Red" className="inline-block relative">
						<input type="radio" name="colors" className="hidden peer" />
						<div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
							<span className="rounded-full w-9 h-9 min-w-9 bg-yellow-400 block"></span>
						</div>
						<i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
					</label>
					<label aria-label="Red" className="inline-block relative">
						<input type="radio" name="colors" className="hidden peer" />
						<div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
							<span className="rounded-full w-9 h-9 min-w-9 bg-lime-300 block"></span>
						</div>
						<i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
					</label>
					<label aria-label="Red" className="inline-block relative">
						<input type="radio" name="colors" className="hidden peer" />
						<div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
							<span className="rounded-full w-9 h-9 min-w-9 bg-indigo-700 block"></span>
						</div>
						<i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
					</label>
					<label aria-label="Red" className="inline-block relative">
						<input type="radio" name="colors" className="hidden peer" />
						<div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
							<span className="rounded-full w-9 h-9 min-w-9 border-orange-600 block"></span>
						</div>
						<i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
					</label>
				</div>
			</div>
			<div className="flex items-center gap-x-2.5 mb-4 md:mb-7">
				<h4 className="md:text-lg">Size:</h4>
				<div className="flex gap-x-1.5">
					<label aria-label="Red" className="inline-block relative">
						<input type="radio" name="colors" className="hidden peer" />
						<div className="rounded-md w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center peer-checked:bg-cyan-700 *:peer-checked:text-white">
							<span>S</span>
						</div>
					</label>
					<label aria-label="Red" className="inline-block relative">
						<input type="radio" name="colors" className="hidden peer" />
						<div className="rounded-md w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center peer-checked:bg-cyan-700 *:peer-checked:text-white">
							<span>M</span>
						</div>
					</label>
				</div>
			</div>
			<div className="mb-5">
				<DropdownMenu.Root modal={false}>
					<label
						className="md:text-lg mb-1.5 block"
						htmlFor="Materials"
					>
						Materials
					</label>
					<DropdownMenu.Trigger
						title="Select option"
						className="select-dropdown w-full"
					>
						<div className="flex justify-between items-center">
							<p className="text-lightgray">Please Select</p>
							<i className="fa-solid fa-chevron-down text-sm"></i>
						</div>
					</DropdownMenu.Trigger>

					<DropdownMenu.Content
						className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
						align="center"
						sideOffset={2}
						style={{ minWidth: "var(--radix-popper-anchor-width)" }}
					>
						<DropdownMenu.Item
							className="select-dropdown-item"
							onSelect={() => alert("Profile selected")}
						>
							Material Item 1
						</DropdownMenu.Item>
						<DropdownMenu.Item
							className="select-dropdown-item"
							onSelect={() => alert("Settings selected")}
						>
							Material Item 2
						</DropdownMenu.Item>
						<DropdownMenu.Item
							className="select-dropdown-item"
							onSelect={() => alert("Logout selected")}
						>
							Material Item 3
						</DropdownMenu.Item>
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			</div>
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
