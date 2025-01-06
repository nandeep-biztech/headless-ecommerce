import { Dictionary } from "@/app/dictionaries/types";
import { PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN } from "@/constants";
import {
  CheckboxFilterSection,
  FilterSectionHeader,
  NestedCategoryList,
  RangeSlider,
  SwatchFilterSection,
} from "headless-ui-components";
import { CategoryAPI } from "headless-api-wrapper-types";
import Image from "next/image";
import { useCallback, useState } from "react";

const ProductListFilterPanel = ({
  filterPanel,
  isFilterSidebarOpen,
  localization,
  setIsFilterSidebarOpen,
  selectedCategory,
  searchParams,
  onFilterChange,
}: {
  filterPanel: CategoryAPI.ListingFilterSectionResponse;
  isFilterSidebarOpen: boolean;
  localization: Dictionary;
  setIsFilterSidebarOpen: (isFilterSidebarOpen: boolean) => void;
  selectedCategory: CategoryAPI.CategoryDetail | null;
  searchParams: {
    view?: string;
    searchText?: string;
    pageNumber?: number;
    sortableAttribute?: string;
    sortOrder?: string;
    filters?: Record<string, (string | number[])[]>;
  };
  onFilterChange?: (values: Record<string, (string | number[])[]>) => void;
}) => {
  const { filterSection, trendingCategories } = filterPanel?.data ?? {};

  const [selectedValues, setSelectedValues] = useState<
    Record<string, (string | number[])[]>
  >({});

  console.log(searchParams);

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
    <div
      className={`w-[300px] xl:w-[380px] 2xl:w-[415px] *:border-b *:mb-7 xl:*:mr-10 2xl:*:mr-20 *:pb-5 md:mr-8 max-[767px]:*:px-5 max-[767px]:overflow-x-auto max-[767px]:fixed max-[767px]:transform max-[767px]:top-0 max-[767px]:left-0 max-[767px]:bottom-0 max-[767px]:bg-white max-[767px]:z-[999] max-[767px]:transition-all max-[767px]:duration-300 max-[767px]:ease-in ${
        isFilterSidebarOpen
          ? "max-[767px]:translate-x-0"
          : "max-[767px]:-translate-x-full"
      }`}
    >
      <div className="flex justify-between items-center md:hidden !py-3">
        <p className="text-lg font-semibold">{localization.general.filter}</p>
        <button onClick={() => setIsFilterSidebarOpen(false)}>
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>

      {trendingCategories && trendingCategories.length > 0 && (
        <div>
          <h3 className="md:text-xl font-medium mb-4">
            {localization.products.trendingCategories}
          </h3>
          <NestedCategoryList
            categories={trendingCategories}
            selectedId={selectedCategory?.id}
            initialShownCount={PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN}
          />
        </div>
      )}

      {filterSection && filterSection.length > 0 && (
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
      )}
    </div>
  );
};

export default ProductListFilterPanel;
