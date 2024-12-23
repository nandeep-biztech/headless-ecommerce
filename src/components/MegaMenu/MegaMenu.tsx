import React, { useState } from "react";
import MegaMenuItem from "./MegaMenuItem";

enum MenuType {
	product = "product",
	category = "category",
	customLink = "customLink",
}

export interface MegaMenuProduct {
	product_name: string;
	product_link: string;
	image_url: string;
	price: string;
	special_price: string;
	sku: string;
}

export interface MegaMenuInterface {
	category_name: string;
	content_to_display: string;
	category_link: string;
	mega_menu_view: string;
	sub_product: MegaMenuProduct[];
	sub_category: object;
	static_block: object;
}

interface Props {
	megaMenuData: MegaMenuInterface[];
}

const MegaMenu = ({ megaMenuData }: Props) => {
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);
	const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
	const isMenuOpen = (contentType: string) => {
		return contentType === MenuType.product || contentType === MenuType.category
			? isDropdownOpen
			: isMegaMenuOpen;
	};
	const handleToggle = (contentType: string) => {
		if (contentType === MenuType.product || contentType === MenuType.category) {
			return () => setIsDropdownOpen((prev) => !prev);
		} else {
			return () => setIsMegaMenuOpen((prev) => !prev);
		}
	};
	const handleType = (menuDetails: MegaMenuInterface) => {
		if (menuDetails.content_to_display === "category") {
			if (menuDetails.mega_menu_view === "horizontal") {
				return "megamenu";
			} else if (menuDetails.mega_menu_view === "vertical") {
				return "menu";
			}
		}
		return menuDetails.content_to_display;
	};

	return (
		<ul className="flex flex-wrap gap-x-12 border-t border-b *:xl:text-lg *:border-b relative flex-col xl:flex-row *:xl:border-b-0">
			{megaMenuData.map((menuData) => (
				<MegaMenuItem
					key={menuData.category_link}
					megaMenuDetails={menuData}
					isOpen={isMenuOpen(menuData.content_to_display)}
					isSimple={menuData.content_to_display === MenuType.customLink}
					type={handleType(menuData)}
					toggleOpen={handleToggle(menuData.content_to_display)}
				/>
			))}
		</ul>
	);
};

export default MegaMenu;
