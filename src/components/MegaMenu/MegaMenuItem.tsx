import React from "react";
import MegaMenuSubMenu from "./MegaMenuSubMenu";
import MegaMenuSubMegaMenu from "./MegaMenuSubMegaMenu";
import MegaMenuSubProduct from "./MegaMenuSubProduct";
import Link from "next/link";
import { MegaMenuInterface } from "./MegaMenu";

interface Props {
	key: string;
	megaMenuDetails: MegaMenuInterface;
	isOpen?: boolean;
	isSimple: boolean;
	type: string;
	toggleOpen?: () => void;
}

const renderMenuItem = (
	key: string,
	menuDetails: MegaMenuInterface,
	isOpen: boolean | undefined,
	isSimple: boolean,
	type: string,
	toggleOpen?: () => void
) => {
	return (
		<li
			key={key}
			className={`group/${type} flex items-center flex-wrap justify-between`}
		>
			<Link
				href="/home"
				title={menuDetails?.category_name}
				className={`block peer py-4 xl:group-hover/${type}:text-primary text-nowrap ${
					isOpen ? "text-primary" : ""
				}`}
			>
				{menuDetails?.category_name}
			</Link>
			{!isSimple ? (
				<i
					className={`fa fa-chevron-down ml-2 cursor-pointer text-[12px] xl:group-hover/${type}:text-primary ${
						isOpen ? "rotate-0 text-primary" : "-rotate-90"
					} xl:rotate-0 peer-hover:text-primary transition-all duration-300 ease-in`}
					onClick={toggleOpen}
				/>
			) : null}
			{renderSubMenu(menuDetails, type, isOpen)}
		</li>
	);
};

const renderSubMenu = (
	menuDetails: MegaMenuInterface,
	type: string,
	isOpen: boolean | undefined
) => {
	switch (type) {
		case "menu":
			return <MegaMenuSubMenu singleMenuDetails={menuDetails} isOpen />;
		case "megamenu":
			return <MegaMenuSubMegaMenu singleMenuDetails={menuDetails} isOpen />;
		case "product":
		default:
			return <MegaMenuSubProduct singleMenuDetails={menuDetails} isOpen />;
	}
};

const MegaMenuItem = ({
	key,
	megaMenuDetails,
	isOpen,
	isSimple,
	type,
	toggleOpen,
}: Props) => {
	switch (type) {
		case "product":
		case "megamenu":
			return renderMenuItem(
				key,
				megaMenuDetails,
				isOpen,
				isSimple,
				type,
				toggleOpen
			);
		case "menu":
			return renderMenuItem(key, megaMenuDetails, isOpen, isSimple, type);
		case "custom_link":
			return (
				<li key={key} className={`flex items-center flex-wrap`}>
					<Link
						href="/home"
						title={megaMenuDetails?.category_name}
						className={`peer block py-4 text-nowrap`}
					>
						{megaMenuDetails?.category_name}
					</Link>
				</li>
			);
		default:
			return <></>;
	}
};

export default MegaMenuItem;
