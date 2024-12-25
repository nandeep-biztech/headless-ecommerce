"use client";

import { useState, useCallback, memo } from "react";
import ProductListingPriceRangeSlider from "./ProductListingPriceRangeSlider";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { CategoryAPI } from "headless-api-wrapper-types";
import Image from "next/image";

interface Props {
  filterSections: CategoryAPI.FilterSection[];
  onFilterChange?: (filters: Record<string, (string | number[])[]>) => void;
}

const FilterSectionHeader = memo(({ label }: { label: string }) => (
  <h3 className="md:text-xl font-medium mb-4">{label}</h3>
));
FilterSectionHeader.displayName = "FilterSectionHeader";

const ProductListingFilterAttributeList = ({
  filterSections,
  onFilterChange,
}: Props) => {
  const [selectedValues, setSelectedValues] = useState<
    Record<string, (string | number[])[]>
  >({});

  const handleFilterChange = useCallback(
    (sectionLabel: string, value: string | number[] | null) => {
      setSelectedValues((prev) => {
        const newValues = { ...prev };

        if (value === null) {
          delete newValues[sectionLabel];
        } else {
          const currentValues = prev[sectionLabel] || [];

          if (Array.isArray(value)) {
            newValues[sectionLabel] = [value];
          } else {
            const valueIndex = currentValues.indexOf(value);
            newValues[sectionLabel] =
              valueIndex === -1
                ? [...currentValues, value]
                : currentValues.filter((v) => v !== value);
          }
        }

        onFilterChange?.(newValues);
        return newValues;
      });
    },
    [onFilterChange]
  );

  const renderFilterSection = (section: CategoryAPI.FilterSection) => {
    switch (section.type) {
      case "swatch_visual":
        return (
          <>
            <FilterSectionHeader label={section.label} />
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
                    {option.type === "image_swatch" ? (
                      <Image
                        className="object-cover rounded-full w-9 h-9 min-w-9"
                        src={option.value ?? ""}
                        alt={option.label}
                        width={36}
                        height={36}
                      />
                    ) : (
                      <span
                        className="rounded-full w-9 h-9 min-w-9 block"
                        style={{ backgroundColor: option.value }}
                      />
                    )}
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
            <FilterSectionHeader label={section.label} />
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
      case "boolean":
      case "multiselect":
        return (
          <>
            <FilterSectionHeader label={section.label} />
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
                  {option.productCount !== undefined && (
                    <span className="text-gray-500 text-sm">
                      ({option.productCount})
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
            <FilterSectionHeader label={section.label} />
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
