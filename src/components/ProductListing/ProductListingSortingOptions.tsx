"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { CategoryAPI } from "headless-api-wrapper-types";
import { useState } from "react";

type Props = {
  options: CategoryAPI.SortingMethod[];
};

const ProductListingSortingOptions = ({ options }: Props) => {
  const [selectedSort, setSelectedSort] = useState<CategoryAPI.SortingMethod>(
    options[0]
  );

  const handleSortChange = (option: CategoryAPI.SortingMethod) => {
    setSelectedSort(option);
    console.log("Sort changed to:", option.key);
  };

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        className="select-dropdown w-52 min-h-9"
        title="Select value"
      >
        <div className="flex justify-between items-center">
          <p className="text-lightgray text-sm">{selectedSort.name}</p>
          <i className="text-lightgray fa-solid fa-chevron-down text-[12px]"></i>
        </div>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content
        className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
        align="center"
        sideOffset={2}
        style={{ minWidth: "var(--radix-popper-anchor-width)" }}
      >
        {options.map((option) => (
          <DropdownMenu.Item
            key={option.key}
            className="select-dropdown-item cursor-pointer"
            onClick={() => handleSortChange(option)}
          >
            {option.name}
          </DropdownMenu.Item>
        ))}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
};

export default ProductListingSortingOptions;
