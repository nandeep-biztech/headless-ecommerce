import React, { useState } from "react";
import { MegaMenuItem } from "headless-ui-components";
import { WidgetAPI } from "headless-api-wrapper-types";
import Link from "next/link";
import Image from "next/image";
import { DEFAULT_IMAGE_PATH } from "@/constants";

enum MenuType {
	product = "product",
	category = "category",
	customLink = "customLink",
}

interface Props {
	megaMenuData: WidgetAPI.MegaMenuResult[];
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
	const handleType = (menuDetails: WidgetAPI.MegaMenuResult) => {
		if (menuDetails.contentToDisplay === "category") {
			if (menuDetails.megaMenuView === "horizontal") {
				return "megamenu";
			} else if (menuDetails.megaMenuView === "vertical") {
				return "menu";
			}
		}
		return menuDetails.contentToDisplay;
	};

	return (
		<ul className="flex flex-wrap gap-x-12 border-t border-b *:xl:text-lg *:border-b relative flex-col xl:flex-row *:xl:border-b-0">
			{megaMenuData.map((menuData: WidgetAPI.MegaMenuResult) => (
				<MegaMenuItem
					key={menuData.categoryLink}
					LinkComponent={Link}
					ImageComponent={Image}
					defaultImagePath={DEFAULT_IMAGE_PATH}
					megaMenuDetails={menuData}
					isOpen={isMenuOpen(menuData.contentToDisplay)}
					isSimple={menuData.contentToDisplay === MenuType.customLink}
					type={handleType(menuData)}
					toggleOpen={handleToggle(menuData.contentToDisplay)}
				/>
			))}
		</ul>
	);
};

export default MegaMenu;
