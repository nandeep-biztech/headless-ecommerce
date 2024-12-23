import React, { useState } from "react";
import Image from "next/image";

interface Props {
	isOpen: boolean;
}
const MegaMenuSubMegaMenu = ({ isOpen }: Props) => {
	const [isMegaMenuSubCategory, setMegaMenuSubCategory] = useState(false);
	return (
		<div
			className={`w-full ${
				isOpen ? "block" : "hidden"
			} relative xl:block xl:w-auto xl:absolute xl:invisible xl:opacity-0 xl:pointer-events-none 
			bg-white z-10 xl:px-10 3xl:px-20 xl:shadow-2xl 
			xl:left-0 xl:right-0 xl:top-14 transition-all duration-300 ease-in 
			xl:group-hover/megamenu:visible xl:group-hover/megamenu:opacity-100 
			xl:group-hover/megamenu:pointer-events-auto`}
		>
			<ul className="xl:h-[500px] xl:w-[250px] 3xl:w-[300px] 4xl:w-[400px] xl:bg-lightbg relative">
				{/* Sub Categories Item Loop */}
				<li className="group/item ps-4 mb-1 xl:mb-0 xl:ps-0 sub-categories">
					<div className="relative -mt-2 xl:mt-0">
						<a
							href="/home"
							title="Banners"
							className={`flex justify-between items-center peer py-2 xl:p-3 xl:border-b transition-all duration-300 ease-in xl:group-hover/item:text-primary ${
								isMegaMenuSubCategory ? "text-primary" : ""
							}`}
						>
							Banners{" "}
						</a>
						<i
							className={`fa fa-chevron-down text-[12px] ${
								isMegaMenuSubCategory ? "rotate-0 text-primary" : "-rotate-90"
							} absolute p-2 xl:p-0 -right-1.5 xl:right-3 top-1.5 xl:top-5 transition-all duration-300 ease-in xl:group-hover/item:text-primary`}
							onClick={() => setMegaMenuSubCategory((prev) => !prev)}
						></i>
					</div>
					<ul
						className={`w-full ${
							isMegaMenuSubCategory ? "block" : "hidden"
						} hidden mb-4 xl:mb-0 xl:absolute xl:left-full xl:w-full xl:top-0 xl:py-10  `}
					>
						<li className="bg-white mt-2 ps-4 xl:mt-0 gap-y-2 xl:gap-y-0  flex-shrink-0 xl:ps-7 3xl:ps-14 xl:w-[calc(1200px-(250px+40px+300px+80px))] 1400:w-[calc(1320px-(250px+40px+300px+80px))] 3xl:w-[calc(1500px-(300px+40px+350px+160px))] 4xl:w-[calc(1800px-(440px+40px+400px+160px))]">
							<div className="scrollbar xl:max-h-[430px] overflow-y-auto">
								<div className="columns-1 xl:columns-2 break-inside-avoid-column	*:break-inside-avoid-column *:mb-5 xl:*:mb-8">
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
						</li>
						<div className="*:xl:w-[300px] *:3xl:w-[350px] *:4xl:w-[440px] xl:ps-2  flex flex-col gap-y-4">
							<div>
								<a
									href="/home"
									title="Product Offer"
									className="flex justify-center flex-col relative h-52 overflow-hidden group"
								>
									<div className="flex xl:justify-end rounded p-5">
										<div className="xl:max-w-40">
											<p className="text-[12px] uppercase">special offer ON</p>
											<p className="text-white xl:text-xl font-bold mb-5">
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
									</div>
									<Image
										className="absolute top-0 bottom-0 h-full object-cover -z-10 transition-all duration-500 ease-in-out group-hover:scale-[1.15]"
										alt="Product Offer"
										title="Product Offer"
										width="440"
										height="213"
										src="/images/megamenu-ad-1.jpg"
									/>
								</a>
							</div>
							<div>
								<a
									href="/home"
									title="Product Offer"
									className="flex justify-center flex-col relative h-52 overflow-hidden group"
								>
									<div className="flex rounded p-5">
										<div className="xl:max-w-40">
											<p className="text-primary text-[12px] mb-1 uppercase">
												special offer ON
											</p>
											<p className="text-slate-900 xl:text-xl font-bold mb-5">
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
									</div>
									<Image
										className="absolute top-0 bottom-0 h-full object-cover -z-10 transition-all duration-500 ease-in-out group-hover:scale-[1.15]"
										alt="Product Offer"
										title="Product Offer"
										width="440"
										height="213"
										src="/images/megamenu-ad-2.jpg"
									/>
								</a>
							</div>
						</div>
					</ul>
				</li>
			</ul>
		</div>
	);
};

export default MegaMenuSubMegaMenu;
