"use client";

import { useState } from "react";
import ProductListingPriceRangeSlider from "./ProductListingPriceRangeSlider";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";

interface FilterOption {
  id?: number;
  label: string;
  value?: string;
  product_count?: number;
}

interface FilterSection {
  id?: number;
  label: string;
  type: "swatch_visual" | "text_swatch" | "select" | "range-slider";
  options?: FilterOption[];
  min?: number;
  max?: number;
}

interface Props {
  filterSections: FilterSection[];
}

const ProductListingFilterAttributeList = ({ filterSections }: Props) => {
  const [selectedValues, setSelectedValues] = useState<
    Record<string, (string | number[])[]>
  >({});

  const handleFilterChange = (
    sectionLabel: string,
    value: string | number[] | null
  ) => {
    if (value === null) {
      const newSelectedValues = { ...selectedValues };
      delete newSelectedValues[sectionLabel];
      setSelectedValues(newSelectedValues);
    } else {
      setSelectedValues((prev) => {
        const currentValues = prev[sectionLabel] || [];

        if (Array.isArray(value)) {
          return { ...prev, [sectionLabel]: [value] };
        }

        const valueIndex = currentValues.indexOf(value);
        if (valueIndex === -1) {
          return { ...prev, [sectionLabel]: [...currentValues, value] };
        } else {
          return {
            ...prev,
            [sectionLabel]: currentValues.filter((v) => v !== value),
          };
        }
      });
    }
    console.log("Filter changed:", sectionLabel, value);
  };

  const renderFilterSection = (section: FilterSection) => {
    switch (section.type) {
      case "swatch_visual":
        return (
          <>
            <h3 className="md:text-xl font-medium mb-4">{section.label}</h3>
            <div className="flex gap-x-1.5">
              {section.options?.map((option) => (
                <label
                  key={option.id}
                  aria-label={option.label}
                  className="inline-block relative"
                >
                  <input
                    type="checkbox"
                    name={section.label}
                    className="hidden peer"
                    onChange={() =>
                      handleFilterChange(section.label, option.value ?? null)
                    }
                    checked={
                      option.value
                        ? selectedValues[section.label]?.includes(option.value)
                        : false
                    }
                  />
                  <div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
                    <span
                      className="rounded-full w-9 h-9 min-w-9 block"
                      style={{ backgroundColor: option.value }}
                    />
                  </div>
                  <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
                </label>
              ))}
            </div>
          </>
        );

      case "text_swatch":
        return (
          <>
            <h3 className="md:text-xl font-medium mb-4">{section.label}</h3>
            <div className="flex flex-wrap gap-2">
              {section.options?.map((option) => (
                <label key={option.id} className="inline-block">
                  <input
                    type="checkbox"
                    name={section.label}
                    className="hidden peer"
                    onChange={() =>
                      handleFilterChange(section.label, option.value ?? null)
                    }
                    checked={
                      option.value
                        ? selectedValues[section.label]?.includes(option.value)
                        : false
                    }
                  />
                  <span className="inline-block px-4 py-2 border rounded-full cursor-pointer peer-checked:bg-slate-900 peer-checked:text-white">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </>
        );

      case "select":
        return (
          <>
            <h3 className="md:text-xl font-medium mb-4">{section.label}</h3>
            <div className="flex flex-col gap-2 ">
              {section.options?.map((option) => (
                <label
                  key={option.id}
                  className="inline-flex items-center gap-2 cursor-pointer"
                >
                  <Checkbox.Root
                    className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                    checked={selectedValues[section.label]?.includes(
                      option.label
                    )}
                    onCheckedChange={() =>
                      handleFilterChange(section.label, option.label)
                    }
                  >
                    <Checkbox.Indicator>
                      <CheckIcon />
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                  <span className="md:text-lg ml-2">{option.label}</span>
                  {option.product_count !== undefined && (
                    <span className="text-gray-500 text-sm">
                      ({option.product_count})
                    </span>
                  )}
                </label>
              ))}
            </div>
          </>
        );

      case "range-slider":
        return (
          <>
            <h3 className="md:text-xl font-medium mb-4">{section.label}</h3>
            <ProductListingPriceRangeSlider
              minPrice={section.min ?? 0}
              maxPrice={section.max ?? 1000}
              initialValue={[section.min ?? 0, section.max ?? 1000]}
              onChange={(values) => handleFilterChange(section.label, values)}
            />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {filterSections.map((section) => (
        <div
          key={section.id ?? section.label}
          className="pb-6 border-b border-gray-200 last:border-b-0"
        >
          {renderFilterSection(section)}
        </div>
      ))}
    </div>
  );
};

export default ProductListingFilterAttributeList;
