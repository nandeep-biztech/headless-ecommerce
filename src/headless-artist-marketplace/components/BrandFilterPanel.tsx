import {
  AppliedFilterSection,
  CheckboxFilterSection,
  FilterSectionHeader,
  SwatchFilterSection,
  RangeSlider,
} from "headless-ui-components/FilterPanel";
import { useState, useMemo, useCallback, useEffect } from "react";
import {
  AppliedFilterItem,
  CategoryType,
  Filters,
  SearchParams,
} from "headless-artist-marketplace/Brand";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { CategoryAPI, WidgetAPI } from "headless-api-wrapper-types";
import { NestedCategoryList } from "headless-ui-components/Category";
import Image from "next/image";
import { useAppConfig } from "headless-ui-components/contexts";
import { useBrandDetail } from "./useBrandDetail";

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
  isDesktop: () => boolean;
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
  isDesktop,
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
            <FilterSectionHeader
              label={section.label}
              labelClassName="text-base font-bold mb-1"
            />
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

      const commonProps = {
        label: section.label,
        options: section.options ?? [],
        selectedValues: selectedValues[section.code] || [],
        onFilterChange: (value: string | string[]) =>
          handleFilterChangeCallback(section.code, value),
      };

      switch (section.type) {
        case "swatch_visual":
          return (
            <SwatchFilterSection
              key={`${section.label}-swatch-visual`}
              {...commonProps}
              ImageComponent={Image}
              type="visual"
            />
          );
        case "text_swatch":
          return (
            <SwatchFilterSection
              key={`${section.label}-text-swatch`}
              {...commonProps}
              ImageComponent={Image}
              type="text"
            />
          );
        case "select":
        case "boolean":
        case "multiselect":
        case "price":
          return (
            <CheckboxFilterSection
              key={`${section.label}-checkbox`}
              {...commonProps}
            />
          );
        case "range-slider":
          return renderRangeSlider(section);
        default:
          return null;
      }
    },
    [
      selectedValues,
      handleFilterChangeCallback,
      currencySettings.available,
      currencySettings.default,
      defaultCurrency,
      locale,
    ]
  );

  return (
    <div
      className={`w-full lg:w-[220px] xl:w-[330px] *:border-b *:mb-7 *:pb-5 lg:mr-10 max-[1023px]:mr-0 max-[1023px]:*:px-5 max-[1023px]:overflow-x-auto max-[1023px]:fixed max-[1023px]:transform max-[1023px]:right-0 max-[1023px]:left-0 max-[1023px]:bottom-0 max-[1023px]:bg-white max-[1023px]:z-[999] max-[1023px]:transition-all max-[1023px]:duration-1000 max-[1023px]:h-[calc(100vh-130px)] max-[1023px]:ease-in-out ${
        isFilterSidebarOpen
          ? "max-[991px]:bottom-[0%]"
          : "max-[991px]:bottom-[-100%]"
      }`}
    >
      <div className="flex justify-between items-center lg:hidden !py-3 mr-0 sticky top-0 left-0 bg-white z-10">
        <p className="text-lg font-semibold">{localization.products.filter}</p>
        <button onClick={() => setIsFilterSidebarOpen(false)}>
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>

      {isDesktop() && (
        <p className="text-xl font-semibold mb-3 pb-4">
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
          <h3 className="md:text-lg font-base font-bold mb-2">
            {localization.products.trendingCategories}
          </h3>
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
      )}

      {filterSection && filterSection.length > 0 && (
        <div className="space-y-4">
          {filterSection.map((section: CategoryAPI.FilterSection) => {
            const shouldRender =
              section.type === "range-slider" || section.id !== null;

            return (
              shouldRender && (
                <div
                  key={`${section.id ?? "range-slider"}-${section.label}-${
                    section.type
                  }`}
                  className="pb-4 border-b border-gray-200 last:border-b-0 last:pb-0"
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
