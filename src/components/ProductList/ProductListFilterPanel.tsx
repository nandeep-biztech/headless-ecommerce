import { Dictionary } from "@/app/dictionaries/types";
import { PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN } from "@/constants";
import {
  AppliedFilterSection,
  CheckboxFilterSection,
  FilterSectionHeader,
  NestedCategoryList,
  RangeSlider,
  SwatchFilterSection,
} from "headless-ui-components";
import { CategoryAPI } from "headless-api-wrapper-types";
import Image from "next/image";
import { useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import {
  AppliedFilterItem,
  Filters,
  SearchParams,
  View,
} from "@/types/productList.types";
import ProductListService from "@/services/ProductListService";

const ProductListFilterPanel = ({
  filterPanel,
  isFilterSidebarOpen,
  localization,
  setIsFilterSidebarOpen,
}: {
  filterPanel: CategoryAPI.ListingFilterSectionResponse;
  isFilterSidebarOpen: boolean;
  localization: Dictionary;
  setIsFilterSidebarOpen: (isFilterSidebarOpen: boolean) => void;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const isSearchPage = pathname.includes("search");
  const { filterSection, trendingCategories } = filterPanel?.data ?? {};
  const searchParams = useSearchParams();
  const parsedSearchParams: SearchParams = {
    view: (searchParams.get("view") as View) ?? "grid",
    searchText: searchParams.get("searchText") ?? "",
    pageNumber: parseInt(searchParams.get("pageNumber") ?? "1") ?? undefined,
    sortableAttribute: searchParams.get("sortableAttribute") ?? "",
    sortOrder: searchParams.get("sortOrder") ?? "",
  };
  const filters = ProductListService.parseFilterParams(parsedSearchParams);
  const [selectedValues, setSelectedValues] = useState<Filters>(filters);

  const appliedFilters = ProductListService.getAppliedFilters(
    selectedValues,
    filterSection,
    trendingCategories
  );

  const handleFilterChange = (
    sectionCode: string,
    value: string | string[] | null
  ) => {
    setSelectedValues((prev) => {
      const newValues = ProductListService.handleFilterChange(
        prev,
        sectionCode,
        value
      );
      ProductListService.updateUrlParams(
        parsedSearchParams,
        newValues,
        isSearchPage,
        router
      );
      return newValues;
    });
  };

  const handleRemoveFilter = (item: AppliedFilterItem) => {
    setSelectedValues((prev) => {
      const newValues = ProductListService.handleRemoveFilter(prev, item);
      ProductListService.updateUrlParams(
        parsedSearchParams,
        newValues,
        isSearchPage,
        router
      );
      return newValues;
    });
  };

  const renderFilterSection = (section: CategoryAPI.FilterSection) => {
    switch (section.type) {
      case "swatch_visual":
        return (
          <SwatchFilterSection
            key={`${section.label}-swatch-visual`}
            ImageComponent={Image}
            label={section.label}
            options={section.options ?? []}
            selectedValues={selectedValues[section.code] || []}
            onFilterChange={(value) => handleFilterChange(section.code, value)}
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
            selectedValues={selectedValues[section.code] || []}
            onFilterChange={(value) => handleFilterChange(section.code, value)}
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
            selectedValues={selectedValues[section.code] || []}
            onFilterChange={(value) => handleFilterChange(section.code, value)}
          />
        );

      case "range-slider": {
        const selectedRange = selectedValues[section.code];
        const [val1, val2] = selectedRange
          ? [parseInt(selectedRange[0]), parseInt(selectedRange[1])]
          : [section.min ?? 0, section.max ?? 1000];
        const currentMin = Math.min(val1, val2);
        const currentMax = Math.max(val1, val2);

        return (
          <div key={`${section.label}-range`}>
            <FilterSectionHeader label={section.label} />
            <RangeSlider
              label={section.label}
              minPrice={section.min ?? 0}
              maxPrice={section.max ?? 1000}
              initialValue={[currentMin, currentMax]}
              onChange={(values) =>
                handleFilterChange(section.code, values.map(String))
              }
            />
          </div>
        );
      }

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

      {appliedFilters.length > 0 && (
        <div>
          <h3 className="hidden md:block md:text-lg lg:text-2xl font-medium mb-3">
            {localization.products.nowShoppingBy}
          </h3>
          <AppliedFilterSection
            items={appliedFilters}
            onRemove={handleRemoveFilter}
            clearAllLabel={localization.general.clearAll}
            removeLabel={localization.general.remove}
            onClearAll={() => {
              setSelectedValues({});
              ProductListService.updateUrlParams(
                parsedSearchParams,
                {},
                isSearchPage,
                router
              );
            }}
          />
        </div>
      )}

      {trendingCategories && trendingCategories.length > 0 && (
        <div>
          <h3 className="md:text-xl font-medium mb-4">
            {localization.products.trendingCategories}
          </h3>
          <NestedCategoryList
            categories={trendingCategories}
            initialShownCount={PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN}
            onCategorySelect={(categoryId) =>
              handleFilterChange("category_id", String(categoryId))
            }
            selectedCategories={
              filters.category_id ? filters.category_id.map(Number) : []
            }
          />
        </div>
      )}

      {filterSection && filterSection.length > 0 && (
        <div className="space-y-6">
          {filterSection.map((section) => {
            // Check if the section should render
            const shouldRender =
              section.type === "range-slider" || section.id !== null;

            return (
              shouldRender && (
                <div
                  key={`${section.id ?? "range-slider"}-${section.label}-${
                    section.type
                  }`}
                  className="pb-6 border-b border-gray-200 last:border-b-0"
                >
                  {renderFilterSection(section)}
                </div>
              )
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductListFilterPanel;
