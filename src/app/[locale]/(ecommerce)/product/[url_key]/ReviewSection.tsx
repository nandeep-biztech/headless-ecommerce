import React from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Tabs from "@radix-ui/react-tabs";

const ReviewSection = () => {
	return (
		<div className="mb-5">
			<DropdownMenu.Root modal={false}>
				<label className="md:text-lg mb-1.5 block" htmlFor="Materials">
					Materials
				</label>
				<DropdownMenu.Trigger
					title="Select option"
					className="select-dropdown w-full"
				>
					<div className="flex justify-between items-center">
						<p className="text-lightgray">Please Select</p>
						<i className="fa-solid fa-chevron-down text-sm"></i>
					</div>
				</DropdownMenu.Trigger>
				<DropdownMenu.Content
					className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
					align="center"
					sideOffset={2}
				>
					<DropdownMenu.Item
						className="select-dropdown-item"
						onSelect={() => alert("Profile selected")}
					>
						Material Item 1
					</DropdownMenu.Item>
					{/* Additional material items can be added here */}
				</DropdownMenu.Content>
			</DropdownMenu.Root>
			{/* Review submission form and customer reviews can be added here */}
		</div>
	);
};

export default ReviewSection;
