import { useCallback } from "react";
import {
  AppliedFilterItem,
  CategoryType,
  Filters,
  SearchParams,
} from "headless-artist-marketplace/Brand";
import { CategoryAPI, WidgetAPI } from "headless-api-wrapper-types";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";

// Enhanced default sort with readonly type
const DEFAULT_SORT: Readonly<CategoryAPI.SortingMethod> = {
  key: "",
  name: "Default Sorting",
  value: "",
} as const;

const DEFAULT_PAGE_NUMBER = 1;

// Pure utility functions (no React hooks needed)
const updateFilterValues = (
  prevValues: string[] | undefined,
  value: string
): string[] => {
  if (!prevValues) return [value];
  return prevValues.includes(value)
    ? prevValues.filter((v) => v !== value)
    : [...prevValues, value];
};

const getCategoryFilters = (
  ids: string[],
  findCategoryById: (
    categories: CategoryType[],
    targetId: string
  ) => CategoryType | undefined,
  trendingCategories?: CategoryAPI.TrendingCategory[]
) => {
  return ids.map((id) => ({
    label: "Category",
    value: trendingCategories
      ? findCategoryById(trendingCategories, id)?.name ?? ""
      : "",
    id,
    key: "category_id",
    type: "category",
  }));
};

const getArtworkCategoryFilters = (
  ids: string[],
  artworkCategories?: ArtistMarketplaceAPI.ArtworkCategory[]
) => {
  return ids.map((id) => ({
    label: "Artwork Category",
    value:
      artworkCategories?.find((category) => category.id === id)?.name ?? "",
    id: String(id),
    key: "artwork_category_id",
    type: "artwork_category",
  }));
};

const getStandardFilters = (
  section: CategoryAPI.FilterSection,
  ids: string[]
) => {
  // Create a Map for faster option lookups
  const optionsMap = new Map(
    section.options?.map((option) => [String(option.id), option]) ?? []
  );

  return ids
    .map((id) => optionsMap.get(id))
    .filter(Boolean)
    .map((option) => ({
      label: section.label ?? "",
      value: option!.label,
      id: String(option!.id),
      key: section.code,
      type: section.type ?? "",
    }));
};

const getRangeSliderFilter = (
  section: CategoryAPI.FilterSection,
  prices: number[],
  currencyData: WidgetAPI.Currency["available"],
  locale: string,
  defaultCurrency: string,
  formatPricesForCurrencies: (
    currencyData: WidgetAPI.Currency["available"],
    prices: number[],
    locale: string,
    defaultCurrency: string
  ) => string[]
) => {
  const formattedPrices = formatPricesForCurrencies(
    currencyData,
    prices,
    locale,
    defaultCurrency
  );

  return [
    {
      label: section.label ?? "",
      value: `${formattedPrices[0]} - ${formattedPrices[1]}`,
      id: section.code,
      key: section.code,
      type: "range-slider",
    },
  ];
};

export const useBrandDetail = (
  changeUrl: (url: string) => void,
  findCategoryById: (
    categories: CategoryType[],
    targetId: string
  ) => CategoryType | undefined,
  validateLocale: (locale: string) => string
) => {
  // Format prices dynamically for each currency with the provided locale
  const formatPricesForCurrencies = useCallback(
    (
      currencyData: WidgetAPI.Currency["available"],
      prices: number[],
      locale: string,
      defaultCurrency: string
    ): string[] => {
      const defaultCurrencyData = currencyData.find(
        (currency) => currency.currencyName === defaultCurrency
      );

      if (!defaultCurrencyData) return [];

      const validLocale = validateLocale(locale);

      return prices.map((price) => {
        return new Intl.NumberFormat(validLocale, {
          style: "currency",
          currency: defaultCurrencyData.currencyName,
          minimumFractionDigits: 2,
        }).format(price);
      });
    },
    []
  );

  const generateFilterCriteria = useCallback((filters: Filters) => {
    // Early return for empty filters
    if (!Object.keys(filters).length) return {};

    return Object.fromEntries(
      Object.entries(filters)
        .filter(([, values]) => values?.length > 0)
        .map(([key, values]) =>
          key === "price"
            ? [
                key,
                values
                  .map(Number)
                  .sort((a, b) => a - b)
                  .join(","),
              ]
            : [key, values.join(",")]
        )
    );
  }, []);

  const getAppliedFilters = useCallback(
    (
      currencyData: WidgetAPI.Currency["available"],
      locale: string,
      defaultCurrency: string,
      filters: Filters = {},
      filterSection?: CategoryAPI.FilterSection[],
      trendingCategories?: CategoryAPI.TrendingCategory[],
      artworkCategories?: ArtistMarketplaceAPI.ArtworkCategory[]
    ) => {
      // Create a Map for faster lookups
      const filterSectionMap = new Map(
        filterSection?.map((section) => [section.code, section]) ?? []
      );

      return Object.entries(filters)
        .filter(([, ids]) => ids?.length > 0)
        .flatMap(([key, ids]) => {
          if (key === "category_id") {
            return getCategoryFilters(
              ids,
              findCategoryById,
              trendingCategories
            );
          }

          if (key === "artwork_category_id") {
            return getArtworkCategoryFilters(ids, artworkCategories);
          }

          const section = filterSectionMap.get(key);
          if (!section) return [];

          return section.type === "range-slider"
            ? getRangeSliderFilter(
                section,
                ids.map(Number),
                currencyData,
                locale,
                defaultCurrency,
                formatPricesForCurrencies
              )
            : getStandardFilters(section, ids);
        });
    },
    [formatPricesForCurrencies]
  );

  const updateUrlParams = useCallback(
    (
      searchParams: SearchParams,
      newValues: Filters,
      isSearchPage: boolean
    ): void => {
      const params = new URLSearchParams();

      // Helper function to set non-empty params
      const setParamIfExists = (key: string, value?: string) => {
        if (value) params.set(key, value);
      };

      if (isSearchPage) {
        setParamIfExists("searchText", searchParams.searchText);
      }

      params.set("pageNumber", String(DEFAULT_PAGE_NUMBER));
      setParamIfExists("sortableAttribute", searchParams.sortableAttribute);
      setParamIfExists("sortOrder", searchParams.sortOrder);
      setParamIfExists("view", searchParams.view);

      // Add filters with type safety
      Object.entries(newValues).forEach(([key, values]) => {
        values.forEach((value) =>
          params.append(`filters[${key}]`, String(value))
        );
      });
      changeUrl(`?${decodeURI(params.toString())}`);
    },
    [changeUrl]
  );

  const handleFilterChange = useCallback(
    (
      prevValues: Filters,
      sectionCode: string,
      value: string | string[] | null
    ): Filters => {
      if (value === null) {
        const { [sectionCode]: _, ...rest } = prevValues; // eslint-disable-line @typescript-eslint/no-unused-vars
        return rest;
      }

      return {
        ...prevValues,
        [sectionCode]: Array.isArray(value)
          ? value
          : updateFilterValues(prevValues[sectionCode], value),
      };
    },
    []
  );

  const handleRemoveFilter = useCallback(
    (prevValues: Filters, item: AppliedFilterItem): Filters => {
      const newValues = { ...prevValues };

      if (item.type === "range-slider") {
        delete newValues[item.key];
      } else {
        newValues[item.key] = (prevValues[item.key] || []).filter(
          (value) => value !== String(item.id)
        );

        if (newValues[item.key].length === 0) {
          delete newValues[item.key];
        }
      }

      return newValues;
    },
    []
  );

  const handleProductViewSelection = useCallback(
    (searchParamsParam: URLSearchParams, view: string): void => {
      const params = new URLSearchParams(searchParamsParam.toString());
      params.set("view", view);
      changeUrl(`?${decodeURI(params.toString())}`);
    },
    [changeUrl]
  );

  const getSelectedSortingOption = useCallback(
    (
      sortingMethods: CategoryAPI.SortingMethod[],
      sortableAttribute?: string,
      sortOrder?: string
    ): CategoryAPI.SortingMethod => {
      if (!sortableAttribute || !sortOrder) return DEFAULT_SORT;

      return (
        sortingMethods.find(
          (method) =>
            method.key.toLowerCase() === sortableAttribute.toLowerCase() &&
            method.value.toLowerCase() === sortOrder.toLowerCase()
        ) || DEFAULT_SORT
      );
    },
    []
  );

  const handleSortingChange = useCallback(
    (
      searchParamsParam: URLSearchParams,
      option: CategoryAPI.SortingMethod
    ): void => {
      const params = new URLSearchParams(searchParamsParam.toString());

      const hasValidSort = option.key && option.value;
      if (hasValidSort) {
        params.set("sortableAttribute", option.key);
        params.set("sortOrder", option.value);
      } else {
        params.delete("sortableAttribute");
        params.delete("sortOrder");
      }

      params.set("pageNumber", "1");

      changeUrl(`?${decodeURI(params.toString())}`);
    },
    [changeUrl]
  );

  return {
    defaultSort: DEFAULT_SORT,
    generateFilterCriteria,
    getAppliedFilters,
    formatPricesForCurrencies,
    updateUrlParams,
    handleFilterChange,
    handleRemoveFilter,
    handleProductViewSelection,
    getSelectedSortingOption,
    handleSortingChange,
  };
};
