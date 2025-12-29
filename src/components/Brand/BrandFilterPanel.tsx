"use client";

import {
  AppliedFilterSection,
  FilterSectionHeader,
  RangeSlider,
} from "headless-ui-components/FilterPanel";
import { useState, useMemo, useCallback, useEffect } from "react";
import {
  AppliedFilterItem,
  CategoryType,
  Filters,
  SearchParams,
} from "./brandList.types";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { CategoryAPI, WidgetAPI } from "headless-api-wrapper-types";
import { NestedCategoryList } from "headless-ui-components/Category";
import { useAppConfig } from "headless-ui-components/contexts";
import { useBrandDetail } from "./useBrandDetail";
import { isDesktop } from "@/utils/helpers";
import * as Checkbox from "@radix-ui/react-checkbox";

interface BrandFilterPanelProps {
  filterPanel: ArtistMarketplaceAPI.GetBrandFilterPanelResponse;
  isFilterSidebarOpen: boolean;
  setIsFilterSidebarOpen: (isOpen: boolean) => void;
  parsedSearchParams: SearchParams;
  brandUrlKey: string;
  currencySettings: WidgetAPI.Currency;
  locale: string;
  productListInitialCategoriesShown: number;
  changeUrl: (url: string) => void;
  findCategoryById: (
    categories: CategoryType[],
    targetId: string
  ) => CategoryType | undefined;
  validateLocale: (locale: string) => string;
  defaultCurrency?: string;
}

const BrandFilterPanel = ({
  filterPanel,
  isFilterSidebarOpen,
  setIsFilterSidebarOpen,
  parsedSearchParams,
  brandUrlKey,
  currencySettings,
  locale,
  productListInitialCategoriesShown,
  changeUrl,
  findCategoryById,
  validateLocale,
  defaultCurrency,
}: BrandFilterPanelProps) => {
  const {
    getAppliedFilters,
    handleFilterChange,
    handleRemoveFilter,
    updateUrlParams,
    formatPricesForCurrencies,
  } = useBrandDetail(changeUrl, findCategoryById, validateLocale);
  const { localization } = useAppConfig();
  const { filterSection, artworkCategories, trendingCategories } =
    filterPanel.data ?? {};
  const [selectedValues, setSelectedValues] = useState<Filters>({});

  useEffect(() => {
    setSelectedValues(parsedSearchParams.filters ?? {});
  }, [parsedSearchParams]);

  const appliedFilters = useMemo(
    () =>
      getAppliedFilters(
        currencySettings.available,
        locale,
        defaultCurrency ?? currencySettings.default,
        parsedSearchParams.filters ?? {},
        filterSection,
        trendingCategories,
        artworkCategories
      ),
    [
      parsedSearchParams.filters,
      filterSection,
      currencySettings.available,
      currencySettings.default,
      defaultCurrency,
      locale,
      trendingCategories,
      artworkCategories,
    ]
  );

  const handleFilterChangeCallback = useCallback(
    (sectionCode: string, value: string | string[] | null) => {
      const newValues = handleFilterChange(selectedValues, sectionCode, value);
      setSelectedValues(newValues);
      updateUrlParams(parsedSearchParams, newValues, false);
    },
    [parsedSearchParams, selectedValues]
  );

  const handleRemoveFilterCallback = (item: AppliedFilterItem) => {
    // If removing artwork category filter, clear all query params
    if (item.key === "artwork_category_id") {
      setSelectedValues({});
      changeUrl(brandUrlKey);
      return;
    }

    const newValues = handleRemoveFilter(selectedValues, item);
    setSelectedValues(newValues);
    updateUrlParams(parsedSearchParams, newValues, false);
  };

  const handleClearAll = () => {
    // If artwork_category_id was applied, clear all query params
    if (parsedSearchParams.filters?.artwork_category_id) {
      setSelectedValues({});
      changeUrl(brandUrlKey);
      return;
    }

    setSelectedValues({});
    updateUrlParams(parsedSearchParams, {}, false);
  };

  const renderFilterSection = useCallback(
    (section: CategoryAPI.FilterSection) => {
      const renderRangeSlider = (section: CategoryAPI.FilterSection) => {
        const selectedRange = selectedValues[section.code];
        const [val1, val2] = selectedRange
          ? [parseInt(selectedRange[0]), parseInt(selectedRange[1])]
          : [section.min ?? 0, section.max ?? 1000];
        const currentMin = Math.min(val1, val2);
        const currentMax = Math.max(val1, val2);
        const formattedPrices = formatPricesForCurrencies(
          currencySettings.available,
          [currentMin, currentMax],
          locale,
          defaultCurrency ?? currencySettings.default
        );

        return (
          <div key={`${section.label}-range`}>
            <FilterSectionHeader label={section.label} />
            <RangeSlider
              label={section.label}
              minValue={section.min ?? 0}
              maxValue={section.max ?? 1000}
              initialValue={[currentMin, currentMax]}
              onChange={(values) =>
                handleFilterChangeCallback(section.code, values.map(String))
              }
              minLabel={formattedPrices[0] ?? section.minLabel}
              maxLabel={formattedPrices[1] ?? section.maxLabel}
            />
          </div>
        );
      };

      switch (section.type) {
        case "range-slider":
          return renderRangeSlider(section);
        default:
          return null;
      }
    },
    [
      selectedValues,
      handleFilterChange,
      currencySettings.available,
      currencySettings.default,
      defaultCurrency,
      locale,
    ]
  );

  return (
    <div
      className={`w-[300px] xl:w-[380px] 2xl:w-[415px] *:border-b *:mb-7 xl:*:mr-10 2xl:*:mr-20 *:pb-5 md:mr-8 max-[767px]:*:px-5 max-[767px]:overflow-x-auto max-[767px]:fixed max-[767px]:transform max-[767px]:top-0 max-[767px]:left-0 max-[767px]:bottom-0 max-[767px]:bg-white max-[767px]:z-[999] max-[767px]:transition-all max-[767px]:duration-300 max-[767px]:ease-in ${
        isFilterSidebarOpen
          ? "max-[767px]:translate-x-0"
          : "max-[767px]:-translate-x-full"
      }`}
    >
      <div className="flex justify-between items-center md:hidden !py-3">
        <p className="text-lg font-semibold">{localization.products.filter}</p>
        <button onClick={() => setIsFilterSidebarOpen(false)}>
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>

      {isDesktop() && (
        <p className="text-xl font-semibold mb-4">
          {localization.products.filter}
        </p>
      )}

      {appliedFilters.length > 0 && (
        <div>
          <AppliedFilterSection
            items={appliedFilters}
            onRemove={handleRemoveFilterCallback}
            onClearAll={handleClearAll}
            clearAllClassName="text-primary font-bold uppercase mt-5 md:mt-4 underline underline-offset-4 hover:decoration-transparent transition-all duration-300 ease-in"
          />
        </div>
      )}

      {trendingCategories && trendingCategories.length > 0 && (
        <div>
          <h3 className="md:text-lg font-medium mb-4">
            {localization.products.trendingCategories}
          </h3>
          <div className="pl-4">
            <NestedCategoryList
              categories={trendingCategories}
              initialShownCount={productListInitialCategoriesShown}
              onCategorySelect={(categoryId) =>
                handleFilterChangeCallback("category_id", String(categoryId))
              }
              selectedCategories={
                parsedSearchParams.filters?.category_id
                  ? parsedSearchParams.filters.category_id.map(Number)
                  : []
              }
            />
          </div>
        </div>
      )}

      {artworkCategories &&
        artworkCategories.length > 0 &&
        !parsedSearchParams.filters?.artwork_category_id && (
          <div>
            <h3 className="md:text-lg font-medium mb-4">Artwork Categories</h3>
            <div className="pl-4 space-y-2">
              {artworkCategories.map(
                (category: ArtistMarketplaceAPI.ArtworkCategory) => {
                  const handleCategoryClick = () => {
                    handleFilterChangeCallback(
                      "artwork_category_id",
                      String(category.id)
                    );
                  };

                  const handleKeyDown = (
                    event: React.KeyboardEvent<HTMLParagraphElement>
                  ) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleCategoryClick();
                    }
                  };

                  return (
                    <div
                      className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors"
                      onClick={handleCategoryClick}
                      onKeyDown={handleKeyDown}
                      tabIndex={0}
                      role="button"
                      aria-label={`Filter by ${category.name}`}
                      title={category.name}
                      key={category.id}
                    >
                      <Checkbox.Root
                        className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3 transition-colors"
                        checked={false}
                        onCheckedChange={() => {}}
                        id={`category-${category.id}`}
                        aria-label={category.name}
                      />
                      <span className="md:text-lg">
                        {category.name}
                        {category.productCount !== undefined &&
                          ` (${category.productCount})`}
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        )}

      {filterSection && filterSection.length > 0 && (
        <div className="space-y-6">
          {filterSection.map((section: CategoryAPI.FilterSection) => {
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

export default BrandFilterPanel;
