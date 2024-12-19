import React, { useState } from "react";
import MegaMenuItem from "./MegaMenuItem";

enum MenuType {
	product = "product",
	category = "category",
	customLink = "customLink",
}

interface MegaMenuInterface {
	category_name: string;
	content_to_display: string;
	category_link: string;
	mega_menu_view: string;
	sub_product: object;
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

	return (
		<ul className="flex flex-wrap gap-x-12 border-t border-b *:xl:text-lg *:border-b relative flex-col xl:flex-row *:xl:border-b-0">
			{megaMenuData.map((menuData) => (
				<>
					<h1>{menuData.category_name}</h1>
					<MegaMenuItem
						key={menuData.category_link}
						title={menuData.category_name}
						isOpen={isMenuOpen(menuData.content_to_display)}
						isSimple={menuData.content_to_display === MenuType.customLink}
						type={menuData.content_to_display}
						toggleOpen={handleToggle(menuData.content_to_display)}
					/>
				</>
			))}
			{/* <MegaMenuItem
				title="Banners"
				isOpen={isDropdownOpen}
				isSimple={false}
				type="product"
				toggleOpen={() => setIsDropdownOpen((prev) => !prev)}
			/>
			<MegaMenuItem
				title="Stands & Displays"
				isOpen={isMegaMenuOpen}
				isSimple={false}
				type="category-3"
				toggleOpen={() => setIsMegaMenuOpen((prev) => !prev)}
			/>
			<MegaMenuItem
				title="Table Covers & Displays"
				isSimple={true}
				type="customLink"
			/>
			<MegaMenuItem title="Custom Flags" isSimple={true} type="customLink" />
			<MegaMenuItem
				title="Signs & Decals"
				isOpen={isDropdownOpen}
				isSimple={false}
				type="category-2"
				toggleOpen={() => setIsDropdownOpen((prev) => !prev)}
			/> */}
			{/* Add more MegaMenuItems as needed */}
		</ul>
	);
};

export default MegaMenu;
