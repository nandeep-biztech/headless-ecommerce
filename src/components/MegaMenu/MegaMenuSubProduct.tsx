import React from "react";
import Image from "next/image";

interface Props {
	isOpen: boolean;
	type: string;
}

const MegaMenuSubProduct = ({ isOpen, type }: Props) => {
	return type == "product" ? (
		<div
			className={`w-full ${
				isOpen ? "block" : "hidden"
			} xl:block relative mb-3 xl:mt-0 xl:w-auto xl:absolute xl:invisible xl:opacity-0 xl:pointer-events-none bg-white z-10 xl:shadow-2xl xl:left-0 xl:top-14 transition-all duration-300 ease-in xl:group-hover/product:visible xl:group-hover/product:opacity-100 xl:group-hover/product:pointer-events-auto`}
		>
			<div className="flex flex-wrap xl:px-10 xl:py-10 2xl:px-20">
				<div className="grid grid-cols-1 xl:grid-cols-3 3xl:grid-cols-4 gap-8 xl:flex-1 xl:pe-7 xl:max-h-[330px] xl:overflow-y-auto scrollbar">
					<div>
						<div className="mb-2 xl:mb-4 p-3 xl:p-6 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition duration-100 ease-in hover:bg-zinc-200">
							<div className="h-36 xl:h-[200px]">
								<Image
									className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
									src="/images/product-1.png"
									title="Nike Mens Court Vision Lo Sneakers"
									alt="Nike Mens Court Vision Lo Sneakers"
									width="200"
									height="200"
								/>
							</div>
							<button
								title="Shop Now"
								className="btn-common btn-primary !absolute bottom-4 xl:bottom-0 left-1/2 -translate-x-1/2 text-nowrap transition-all duration-300 ease-in xl:opacity-0 xl:group-hover:bottom-4 xl:group-hover:opacity-100"
							>
								<span>Shop Now</span>{" "}
								<i className="fa-solid fa-plus ms-1 text-sm"></i>
							</button>
							<div className="absolute top-3 right-3 xl:right-0 xl:opacity-0 transition-all duration-300 ease-in xl:group-hover:right-3 xl:group-hover:opacity-100 group/wishlist">
								<button
									title="Add to wishlist"
									className="w-10 h-10 flex items-center justify-center border rounded-full bg-white transition-all duration-300 ease-in hover:border-primary group"
								>
									<i className="fa-regular fa-heart transition-all duration-300 ease-in group-hover/wishlist:text-primary"></i>
								</button>
							</div>
						</div>
						<div className="product-details text-center">
							<a
								href="/detail"
								className="title text-base lg:text-lg 4xl:text-xl lg:leading-8 font-medium mb-1 truncate block"
								title="Nike Mens Court Vision Lo Sneakers"
							>
								Nike Mens Court Vision Lo Sneakers
							</a>
							<p className="price">
								<span className="text-sm xl:text-base text-lightgray me-2 line-through">
									$ 100.00
								</span>
								<span className="text-base 4xl:text-lg font-bold">$ 80.00</span>
							</p>
						</div>
					</div>
				</div>
				<div className="w-full xl:w-[300px] 3xl:w-[360px] xl:ps-2 mt-8 my-2 xl:mt-0 xl:my-0">
					<a
						href="/home"
						title="Product Offer"
						className="flex justify-end flex-col relative h-[325px] overflow-hidden group"
					>
						<div className="rounded p-5">
							<p className="text-slate-900 xl:text-xl font-bold mb-3">
								Matte Visiting Cards
							</p>
							<button
								title="Shop Now"
								className="btn-white !px-4 !py-2 !min-h-9 xl:!min-h-11 !leading-4"
							>
								<span>Shop Now</span>
								<i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-2"></i>
							</button>
						</div>
						<Image
							className="absolute top-0 bottom-0 h-full object-cover -z-10 transition-all duration-500 ease-in-out group-hover:scale-[1.15]"
							alt="Product Offer"
							title="Product Offer"
							width="360"
							height="348"
							src="/images/megamenu-ad-3.jpg"
						/>
					</a>
				</div>
			</div>
		</div>
	) : (
		<div
			className={`w-full ${
				isOpen ? "block" : "hidden"
			} xl:block relative mb-3 xl:mt-0 xl:absolute xl:invisible xl:opacity-0 xl:pointer-events-none bg-white z-10 xl:shadow-2xl xl:left-0 xl:top-14 transition-all duration-300 ease-in xl:group-hover/menu:visible xl:group-hover/menu:opacity-100 xl:group-hover/menu:pointer-events-auto`}
		>
			<div className="flex flex-wrap xl:px-10 xl:py-10 2xl:px-20">
				<div className="scrollbar xl:max-h-[330px] overflow-y-auto xl:flex-1 xl:pe-7 ps-4 xl:ps-0">
					<div className="columns-1 xl:columns-3 3xl:columns-4 break-inside-avoid-column	*:break-inside-avoid-column *:mb-5 xl:*:mb-8">
						<div>
							<a href="/home" className=" xl:text-xl mb-2 xl:mb-5 block">
								Standard Papers
							</a>
							<div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
							</div>
						</div>
						<div>
							<a href="/home" className="xl:text-xl mb-2 xl:mb-5 block">
								Standard Papers
							</a>
							<div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
							</div>
						</div>
						<div>
							<a href="/home" className="xl:text-xl mb-2 xl:mb-5 block">
								Standard Papers
							</a>
							<div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
							</div>
						</div>
						<div>
							<a href="/home" className="xl:text-xl mb-2 xl:mb-5 block">
								Standard Papers
							</a>
							<div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
							</div>
						</div>
						<div>
							<a href="/home" className="xl:text-xl mb-2 xl:mb-5 block">
								Standard Papers
							</a>
							<div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
							</div>
						</div>
						<div>
							<a href="/home" className="xl:text-xl mb-2 xl:mb-5 block">
								Standard Papers
							</a>
							<div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
								<a href="/home" title="Glossy Visiting Cards">
									Glossy Visiting Cards
								</a>
							</div>
						</div>
					</div>
				</div>
				<div className="w-full xl:w-[300px] 3xl:w-[360px] xl:ps-2 my-2 xl:my-0">
					<a
						href="/home"
						title="Product Offer"
						className="flex justify-end flex-col relative h-[270px] xl:h-[325px] overflow-hidden group"
					>
						<div className="rounded p-5">
							<p className="text-slate-900 xl:text-xl font-bold mb-3">
								Matte Visiting Cards
							</p>
							<button
								title="Shop Now"
								className="btn-white !px-4 !py-2 !min-h-9 xl:!min-h-11 !leading-4"
							>
								<span>Shop Now</span>
								<i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-2"></i>
							</button>
						</div>
						<Image
							className="absolute top-0 bottom-0 h-full object-cover -z-10 transition-all duration-500 ease-in-out group-hover:scale-[1.15]"
							alt="Product Offer"
							title="Product Offer"
							width="360"
							height="348"
							src="/images/megamenu-ad-3.jpg"
						/>
					</a>
				</div>
			</div>
		</div>
	);
};

export default MegaMenuSubProduct;
