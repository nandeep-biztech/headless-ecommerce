import React from "react";
import Image from "next/image";

interface Props {
	isOpen: boolean;
}

const MegaMenuSubMenu = ({ isOpen }: Props) => {
	return (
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

export default MegaMenuSubMenu;
