import { WidgetAPI } from "headless-api-wrapper-types";
import { Logo } from "headless-ui-components/Header";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import MegaMenuSkeleton from "../MegaMenu/MegaMenuSkeleton";
import { ROUTES } from "@/constants/route";
import { LocalizationContext } from "@/contexts/LocalizationContext";
const MegaMenu = dynamic(() => import("../MegaMenu/MegaMenu"), {
	ssr: false,
  loading: () => <MegaMenuSkeleton />,
});
const Help = dynamic(
	() => import("headless-ui-components/Header").then((mod) => mod.Help),
	{
		ssr: false,
	}
);
const CurrencySelection = dynamic(
	() => import("headless-ui-components/Header").then((mod) => mod.CurrencySelection),
	{
		ssr: false,
	}
);
const LanguageSelection = dynamic(
	() => import("headless-ui-components/Header").then((mod) => mod.LanguageSelection),
	{
		ssr: false,
	}
);

interface Props {
	isNavbarOpen: boolean;
	setIsNavbarOpen: (isNavbarOpen: boolean) => void;
	megaMenuData: WidgetAPI.MegaMenuResponse | null;
	headerData: WidgetAPI.GetHeaderInfoResponse;
	currentLocale: string;
	onLanguageSelect: (languageCode: string) => void;
	onCurrencySelect: (languageCode: string) => void;
}

const NavBar = ({
	isNavbarOpen,
	setIsNavbarOpen,
	megaMenuData,
	headerData,
	currentLocale,
	onLanguageSelect,
	onCurrencySelect,
}: Props) => {
	const [isLanguageOpen, setIsLanguageOpen] = useState(false);
	const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
	const [isMobile, setIsMobile] = useState(false);
    const { storeURL } = useContext(LocalizationContext);
	const languageData = headerData?.data?.language ?? {
		available: [],
		defaultStoreCode: "",
	};
	const currencyData = headerData?.data?.currency ?? {
		available: [],
		default: "",
	};
	useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, [isMobile, isNavbarOpen]);
	return (
		
		<div
			className={`navbar fixed transform ${
				isNavbarOpen ? "translate-x-0" : "-translate-x-full"
			} w-80 top-0 bottom-0 bg-white z-[999] xl:z-[99] transition-all duration-300 ease-in overflow-y-auto xl:overflow-y-visible xl:relative xl:top-auto xl:bottom-auto xl:transform-none xl:w-full`}
		>
			{((isMobile && isNavbarOpen) || (!isMobile)) && (
			<div className="container">
				{isMobile && <Logo
					ImageComponent={Image}
					type="mobile"
					LinkComponent={Link}
					src={headerData?.data?.logo?.image || ""}
					setNavbarOpen={() => setIsNavbarOpen(false)}
					homeLink={`${storeURL}${ROUTES.HOME}`}
					imageAlt={headerData?.data?.logo?.imageAlt || ""}
				/>}
				{/* Mega Menu STARTS */}
				<MegaMenu
					megaMenuData={megaMenuData?.data ?? []}
					setNavbarOpen={() => setIsNavbarOpen(false)}
				/>
				{/* Mega Menu ENDS */}
				{isMobile && <Help
					ImageComponent={Image}
					type="mobile"
					contactInfo={
						headerData?.data?.contactInfo ?? { number: "", email: "" }
					}
				/> }
				{isMobile && <div className="xl:hidden *:py-4 *:border-b">
					<LanguageSelection
						ImageComponent={Image}
						LinkComponent={Link}
						homeLink={`${storeURL}${ROUTES.HOME}`}
						language={languageData}
						type="mobile"
						currentLocale={currentLocale}
						onLanguageSelect={onLanguageSelect}
						isOpen={isLanguageOpen}
						toggleDropdown={() => setIsLanguageOpen((prev) => !prev)}
					/>
					<CurrencySelection
						currency={currencyData}
						LinkComponent={Link}
						type="mobile"
						onCurrencySelect={onCurrencySelect}
						isOpen={isCurrencyOpen}
						homeLink={`${storeURL}${ROUTES.HOME}`}
						toggleDropdown={() => setIsCurrencyOpen((prev) => !prev)}
					/>
				</div>}
			</div>)}
		</div>
	);
};

export default NavBar;
