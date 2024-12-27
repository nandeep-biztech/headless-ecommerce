"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
	HeaderBanner,
	SwiperContentSlider,
	Logo,
	Help,
	LanguageSelection,
	CurrencySelection,
} from "headless-ui-components";
import { WidgetAPI } from "headless-api-wrapper-types";
import { Autoplay } from "swiper/modules";
import { SwiperOptions } from "swiper/types";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import MegaMenu from "./MegaMenu/MegaMenu";

import MiniCart from "@/app/[locale]/(ecommerce)/cart/Minicart";
import SearchBar from "./SearchBar";

interface Props {
	headerData: WidgetAPI.GetHeaderInfoResponse;
	megaMenuData: WidgetAPI.MegaMenuResponse;
	currentLocale: string;
	localization: Record<string, string>;
}

const Header = ({
	headerData,
	megaMenuData,
	currentLocale,
	localization,
}: Props) => {
	const router = useRouter();
	const [isNavbarOpen, setIsNavbarOpen] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [isDrawerOpen, setIsDrawerOpen] = useState(false);

	const handleScroll = () => {
		if (window.innerWidth > 1280) {
			setScrolled(window.scrollY > 180);
		} else {
			setScrolled(window.scrollY > 100);
		}
	};

	useEffect(() => {
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const handleLanguageSelection = (languageCode: string) => {
		const currentPath = window.location.pathname;
		const newPath = updatePathWithLanguage(currentPath, languageCode);
		router.push(newPath);
		window.location.href = newPath;
	};

	const updatePathWithLanguage = (
		currentPath: string,
		languageCode: string
	) => {
		const regex = /^\/[a-z]{2}(\/|$)/;
		const match = regex.exec(currentPath);
		return match?.[0]
			? currentPath.replace(/^\/[a-z]{2}/, `/${languageCode}`)
			: `/${languageCode}${currentPath}`;
	};

	const handleCurrencySelection = (currencyCode: string) => {
		Cookies.set("CURRENT_CURRENCY", currencyCode, { path: "/" });
		window.location.reload();
	};

	const toggleDropdown = () => setIsOpen(!isOpen);

	const getHeaderSlides = (data: WidgetAPI.GetHeaderInfoResponse) => {
		if (!data?.data?.sell) return [];

		return data.data.sell.map(createSlide);
	};
	const createSlide = (slide: WidgetAPI.SellItem) => ({
		id: slide.ruleId,
		Component: HeaderBanner,
		props: {
			sell: slide,
		},
	});
	const headerSlides = getHeaderSlides(headerData);
	const swiperConfig: SwiperOptions = {
		autoplay: { delay: 3000, disableOnInteraction: false },
		speed: 2800,
		modules: [Autoplay],
		slidesPerView: 1,
		loop: true,
	};

	const languageData = headerData?.data?.language ?? {
		available: [],
		defaultStoreCode: "",
	};
	const currencyData = headerData?.data?.currency ?? {
		available: [],
		default: "",
	};

	useEffect(() => {
		if (isDrawerOpen) {
			document.body.classList.add("overflow-hidden");
		} else {
			document.body.classList.remove("overflow-hidden");
		}

		return () => {
			document.body.classList.remove("overflow-hidden");
		};
	}, [isDrawerOpen]);

	return (
		<>
			<header>
				<SwiperContentSlider
					slides={headerSlides}
					config={swiperConfig}
					className="mySwiper static"
				/>
				<div
					className={`top-header bg-white ${
						scrolled
							? "z-[999] fixed top-0 left-0 right-0 animate-[fadeInDown_0.48s_both] shadow-[0_0_17px_-1px_rgba(133,_133,_133,_0.30)]"
							: ""
					}`}
				>
					<div className="container mx-auto">
						<div className="top-header-content flex flex-wrap justify-between py-4 md:py-[22px]">
							<div className="w-full flex flex-wrap justify-between items-center">
								<Logo
									ImageComponent={Image}
									LinkComponent={Link}
									src={headerData?.data?.logo?.image || ""}
									setNavbarOpen={() => setIsNavbarOpen((prev) => !prev)}
								/>
								<SearchBar localization={localization} />
								<Help
									ImageComponent={Image}
									contactInfo={
										headerData?.data?.contactInfo ?? { number: "", email: "" }
									}
								/>
								<div className="flex items-center">
									<div className="hidden xl:flex items-center gap-x-4 *:pe-4 *:border-r">
										<LanguageSelection
											ImageComponent={Image}
											LinkComponent={Link}
											language={languageData}
											currentLocale={currentLocale}
											onLanguageSelect={handleLanguageSelection}
										/>
										<CurrencySelection
											currency={currencyData}
											LinkComponent={Link}
											onCurrencySelect={handleCurrencySelection}
										/>
									</div>
									<div className="flex items-center ps-8 gap-x-4 md:gap-x-6">
										<div className="relative group">
											<a
												href="/home"
												className="flex items-center justify-end duration-300 ease-in hover:text-primary"
												title="My Account"
											>
												<p className="flex items-center justify-center">
													<Image
														src="/images/icons/user.svg"
														width="19"
														height="19"
														alt="Savan"
														title="Savan"
														className="min-w-[18px] sm:min-w-4"
													/>
												</p>
												<span className="hidden">Hi, Savan</span>
											</a>
											<ul className="dropdown-submenu ">
												<li>
													<a href="/home" title="Account Information">
														Account Information
													</a>
												</li>
												<li>
													<a href="/home" title="Address">
														Address
													</a>
												</li>
												<li>
													<a href="/home" title="My Order">
														My Order
													</a>
												</li>
												<li>
													<a href="/home" title="My Wishlist">
														My Wishlist
													</a>
												</li>
												<li>
													<a href="/home" title="Review">
														Review
													</a>
												</li>
												<li>
													<a href="/home" title="Sign Out">
														Sign Out
													</a>
												</li>
											</ul>
										</div>
										<div className="relative">
											<a href="/home" title="Wishlist">
												<Image
													src="/images/icons/wishlist.svg"
													width="24"
													height="24"
													alt="Wishlist items"
													title="Wishlist items"
													className="min-w-6"
												/>
												<span className="absolute -top-2 -right-2 inline-flex justify-center items-center rounded-xl text-[11px] text-white h-4 min-w-4 text-nowrap text-center bg-error">
													1
												</span>
											</a>
										</div>
										<div className="relative flex">
											<button
												title="Cart"
												onClick={() => setIsDrawerOpen(true)}
											>
												<Image
													src="/images/icons/cart.svg"
													width="24"
													height="24"
													alt="Cart items"
													title="Cart Items"
													className="min-w-6"
												/>
												<span className="absolute -top-1.5 -right-2 inline-flex justify-center items-center rounded-xl text-[11px] text-white h-4 min-w-4 text-nowrap text-center bg-error">
													1
												</span>
											</button>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div
					className={`navbar fixed transform ${
						isNavbarOpen ? "translate-x-0" : "-translate-x-full"
					} w-80 top-0 bottom-0 bg-white z-[999] xl:z-[99] transition-all duration-300 ease-in overflow-y-auto xl:overflow-y-visible xl:relative xl:top-auto xl:bottom-auto xl:transform-none xl:w-full`}
				>
					<div className="container">
						<div className="xl:hidden flex justify-between items-center py-3">
							<a title="Ecommerce BYI" href="/home">
								<Image
									src="/images/logo/logo.svg"
									width="176"
									height="48"
									alt="BYI Ecommerce"
									title="BYI Ecommerce"
									className="max-w-32 md:max-w-44"
									priority
									fetchPriority="high"
								/>
							</a>
							<button
								title="Close Navbar"
								onClick={() => setIsNavbarOpen(false)}
							>
								<i className="fa fa-close text-xl"></i>
							</button>
						</div>
						{/* Mega Menu STARTS */}
						<MegaMenu megaMenuData={megaMenuData?.data ?? []} />
						{/* Mega Menu ENDS */}
						<div className="xl:hidden py-4 border-b">
							<p className="text-lightgray mb-1">Help is here</p>
							<div className="flex gap-x-2">
								<Image
									src="/images/icons/help.svg"
									title="24/7 Support"
									alt="24/7 Support"
									width="16"
									height="16"
								/>
								<a
									href="tel:+1600 123 456 789"
									title="+1600 123 456 789"
									className="text-sm font-semibold leading-7 block"
								>
									+1600 123 456 789
								</a>
							</div>
						</div>
						<div className="xl:hidden *:py-4 *:border-b">
							<div className="relative">
								<button
									className={`w-full flex justify-between items-center duration-300 ease-in ${
										isOpen ? "text-primary" : ""
									}`}
									title="Quick Links"
									onClick={toggleDropdown}
								>
									English{" "}
									<i
										className={`fa fa-chevron-down ml-2 text-[12px] -rotate-90 ${
											isOpen ? "text-primary rotate-0" : ""
										}`}
									></i>
								</button>
								<ul
									className={`dropdown-submenu ${
										isOpen ? "block" : "hidden"
									} !relative !opacity-100 !top-0 !bg-none !shadow-none !visible`}
								>
									<li>
										<a
											href="/home"
											title="English"
											className="!flex items-center gap-x-3"
										>
											<Image
												src="/images/english-flag.svg"
												alt="English"
												title="English"
												width="20"
												height="20"
												className="rounded-sm"
											/>
											<span>English</span>
										</a>
									</li>
									<li>
										<a
											href="/home"
											title="French"
											className="!flex items-center gap-x-3"
										>
											<Image
												src="/images/french-flag.svg"
												alt="French"
												title="French"
												width="20"
												height="20"
												className="rounded-sm"
											/>
											<span>French</span>
										</a>
									</li>
									<li>
										<a
											href="/home"
											title="Chinese"
											className="!flex items-center gap-x-3"
										>
											<Image
												src="/images/chinese-flag.svg"
												alt="Chinese"
												title="Chinese"
												width="20"
												height="20"
												className="rounded-sm"
											/>
											<span>Chinese</span>
										</a>
									</li>
									<li>
										<a
											href="/home"
											title="Vietnamese"
											className="!flex items-center gap-x-3"
										>
											<Image
												src="/images/vietnamese-flag.svg"
												alt="Vietnamese"
												title="Vietnamese"
												width="20"
												height="20"
												className="rounded-sm"
											/>
											<span>Vietnamese</span>
										</a>
									</li>
									<li>
										<a
											href="/home"
											title="Arabic"
											className="!flex items-center gap-x-3"
										>
											<Image
												src="/images/arabic-flag.svg"
												title="Arabic"
												alt="Arabic"
												width="20"
												height="20"
												className="rounded-sm"
											/>
											<span>Arabic</span>
										</a>
									</li>
								</ul>
							</div>
							<div className="relative">
								<button
									className={`w-full flex justify-between items-center duration-300 ease-in ${
										isOpen ? "text-primary" : ""
									}`}
									title="Quick Links"
									onClick={toggleDropdown}
								>
									USD{" "}
									<i
										className={`fa fa-chevron-down ml-2 text-[12px] -rotate-90 ${
											isOpen ? "text-primary rotate-0" : ""
										}`}
									></i>
								</button>
								<ul
									className={`dropdown-submenu ${
										isOpen ? "block" : "hidden"
									} !relative !opacity-100 !top-0 !bg-none !shadow-none !visible`}
								>
									<li>
										<a href="/home" title="Item Name">
											Item 1
										</a>
									</li>
									<li>
										<a href="/home" title="Item Name">
											Item 2
										</a>
									</li>
									<li>
										<a href="/home" title="Item Name">
											Item 3
										</a>
									</li>
									<li>
										<a href="/home" title="Item Name">
											Item 4
										</a>
									</li>
								</ul>
							</div>
							<div className="relative">
								<button
									className={`w-full flex justify-between items-center duration-300 ease-in ${
										isOpen ? "text-primary" : ""
									}`}
									title="Quick Links"
									onClick={toggleDropdown}
								>
									Store{" "}
									<i
										className={`fa fa-chevron-down ml-2 text-[12px] -rotate-90 ${
											isOpen ? "text-primary rotate-0" : ""
										}`}
									></i>
								</button>
								<ul
									className={`dropdown-submenu ${
										isOpen ? "block" : "hidden"
									} !relative !opacity-100 !top-0 !bg-none !shadow-none !visible`}
								>
									<li>
										<a href="/home" title="Theme 1">
											Theme 1
										</a>
									</li>
									<li>
										<a href="/home" title="Theme 1">
											Theme 2
										</a>
									</li>
									<li>
										<a href="/home" title="Theme 1">
											Theme 3
										</a>
									</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
				{isNavbarOpen && (
					<div className="fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out opacity-60"></div>
				)}
			</header>
			<MiniCart isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
		</>
	);
};

export default Header;
