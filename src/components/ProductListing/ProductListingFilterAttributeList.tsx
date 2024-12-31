"use client";

import { useState, useCallback } from "react";
import { CategoryAPI } from "headless-api-wrapper-types";
import {
  CheckboxFilterSection,
  FilterSectionHeader,
  RangeSlider,
  SwatchFilterSection,
} from "headless-ui-components";
import Image from "next/image";

interface Props {
  filterSection: CategoryAPI.FilterSection[];
  onFilterChange?: (filters: Record<string, (string | number[])[]>) => void;
}

const ProductListingFilterAttributeList = ({
  filterSection,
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
          <SwatchFilterSection
            key={`${section.label}-swatch-visual`}
            ImageComponent={Image}
            label={section.label}
            options={section.options ?? []}
            selectedValues={selectedValues[section.label] || []}
            onFilterChange={(value) => handleFilterChange(section.label, value)}
            type="visual"
          />
        );

      case "text_swatch":
        return (
          <SwatchFilterSection
            key={`${section.label}-text-swatch`}
            ImageComponent={Image}
            label={section.label}
            options={section.options ?? []}
            selectedValues={selectedValues[section.label] || []}
            onFilterChange={(value) => handleFilterChange(section.label, value)}
            type="text"
          />
        );

      case "select":
      case "boolean":
      case "multiselect":
        return (
          <CheckboxFilterSection
            key={`${section.label}-checkbox`}
            label={section.label}
            options={section.options ?? []}
            selectedValues={selectedValues[section.label] || []}
            onFilterChange={(value) => handleFilterChange(section.label, value)}
          />
        );

      case "range-slider":
        return (
          <div key={`${section.label}-range`}>
            <FilterSectionHeader label={section.label} />
            <RangeSlider
              label={section.label}
              minPrice={section.min ?? 0}
              maxPrice={section.max ?? 1000}
              initialValue={[section.min ?? 0, section.max ?? 1000]}
              onChange={(values) => handleFilterChange(section.label, values)}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {filterSection.map((section) => (
        <div
          key={`${section.id}-${section.label}-${section.type}`}
          className="pb-6 border-b border-gray-200 last:border-b-0"
        >
          {renderFilterSection(section)}
        </div>
      ))}
    </div>
  );
};

export default ProductListingFilterAttributeList;
