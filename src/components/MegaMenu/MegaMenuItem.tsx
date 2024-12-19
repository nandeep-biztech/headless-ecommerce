import React from "react";
import MegaMenuSubProduct from "./MegaMenuSubProduct";
import MegaMenuSubCategory from "./MegaMenuSubCategory";

interface Props {
	key: string;
	title: string;
	isOpen?: boolean;
	isSimple: boolean;
	type: string;
	toggleOpen?: () => void;
}

const MegaMenuItem: React.FC<Props> = ({
	key,
	title,
	isOpen,
	isSimple,
	type,
	toggleOpen,
}) => {
	switch (type) {
		case "product":
			return (
				<li
					key={key}
					className={`group/product flex items-center flex-wrap justify-between`}
				>
					<a
						href="/home"
						title={title}
						className={`block peer py-4 xl:group-hover/product:text-primary text-nowrap ${
							isOpen ? "text-primary" : ""
						}`}
					>
						{title}
					</a>
					{!isSimple ? (
						<i
							className={`fa fa-chevron-down ml-2 cursor-pointer text-[12px] xl:group-hover/product:text-primary ${
								isOpen ? "rotate-0 text-primary" : "-rotate-90"
							} xl:rotate-0 peer-hover:text-primary transition-all duration-300 ease-in`}
							onClick={toggleOpen}
						/>
					) : null}
					<MegaMenuSubProduct isOpen type={type} />
				</li>
			);
		case "category-3":
			return (
				<li
					className={`group/megamenu flex items-center flex-wrap justify-between`}
				>
					<a
						href="/home"
						title={title}
						className={`block peer py-4 xl:group-hover/megamenu:text-primary text-nowrap ${
							isOpen ? "text-primary" : ""
						}`}
					>
						{title}
					</a>
					{!isSimple ? (
						<i
							className={`fa fa-chevron-down ml-2 cursor-pointer text-[12px] xl:group-hover/megamenu:text-primary ${
								isOpen ? "rotate-0 text-primary" : "-rotate-90"
							} xl:rotate-0 peer-hover:text-primary transition-all duration-300 ease-in`}
							onClick={toggleOpen}
						/>
					) : null}
					<MegaMenuSubCategory isOpen />
				</li>
			);
		case "customLink":
			return (
				<li className={`flex items-center flex-wrap`}>
					<a
						href="/home"
						title={title}
						className={`peer block py-4 text-nowrap`}
					>
						{title}
					</a>
				</li>
			);
		case "category-2":
			return (
				<li className="group/menu flex items-center flex-wrap justify-between">
					<a
						href="/home"
						title={title}
						className={`block peer py-4 xl:group-hover/menu:text-primary text-nowrap ${
							isOpen ? "text-primary" : ""
						}`}
					>
						{title}
					</a>
					{!isSimple ? (
						<i
							className={`fa fa-chevron-down ml-2 cursor-pointer text-[12px] xl:group-hover/menu:text-primary ${
								isOpen ? "rotate-0 text-primary" : "-rotate-90"
							} xl:rotate-0 peer-hover:text-primary transition-all duration-300 ease-in`}
							onClick={toggleOpen}
						/>
					) : null}
					<MegaMenuSubProduct isOpen type={type} />
				</li>
			);
		default:
			return <></>;
	}
};

export default MegaMenuItem;
