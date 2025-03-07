import React, { useContext } from "react";
import { MegaMenuItem } from "headless-ui-components/Header/MegaMenu";
import { WidgetAPI } from "headless-api-wrapper-types";
import Link from "next/link";
import Image from "next/image";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ROUTES } from "@/constants/route";
import { LocalizationContext } from "@/contexts/LocalizationContext";

interface Props {
	megaMenuData: WidgetAPI.MegaMenuResult[];
}

const MegaMenu = ({ megaMenuData }: Props) => {
  const { storeURL } = useContext(LocalizationContext);
	const hasNoSubItems = (menuDetails: WidgetAPI.MegaMenuResult) => {
		return (
			menuDetails?.subCategory.length === 0 &&
			menuDetails?.subProduct?.length === 0
		);
	};
	const handleType = (menuDetails: WidgetAPI.MegaMenuResult) => {
		if (menuDetails.contentToDisplay === "category") {
			if (menuDetails.megaMenuView === "horizontal") {
				return hasNoSubItems(menuDetails) ? "custom_link" : "megamenu";
			} else if (menuDetails.megaMenuView === "vertical") {
				return hasNoSubItems(menuDetails) ? "custom_link" : "menu";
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
					type={handleType(menuData)}
					storeCategoryURL={`${storeURL}${ROUTES.CATEGORY_PRODUCT_CMS_PAGE}`}
					storeProductURL={`${storeURL}${ROUTES.CATEGORY_PRODUCT_CMS_PAGE}`}
				/>
			))}
		</ul>
	);
};

export default MegaMenu;
