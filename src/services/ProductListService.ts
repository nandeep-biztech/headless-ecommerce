import {
  AppliedFilterItem,
  Filters,
  SearchParams,
} from "@/types/productList.types";
import { findCategoryById } from "@/utils/categoryUtils";
import { CategoryAPI } from "headless-api-wrapper-types";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { ReadonlyURLSearchParams } from "next/navigation";

class ProductListService {
  private static readonly DEFAULT_PAGE_NUMBER = 1;

  // Enhanced default sort with readonly type
  public static readonly defaultSort: Readonly<CategoryAPI.SortingMethod> = {
    key: "",
    name: "Default Sorting",
    value: "",
  } as const;

  public static generateFilterCriteria(filters: Filters) {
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
  }

  public static getAppliedFilters(
    filters: Filters = {},
    filterSection?: CategoryAPI.FilterSection[],
    trendingCategories?: CategoryAPI.TrendingCategory[]
  ) {
    // Create a Map for faster lookups
    const filterSectionMap = new Map(
      filterSection?.map((section) => [section.code, section]) ?? []
    );

    return Object.entries(filters)
      .filter(([, ids]) => ids?.length > 0)
      .flatMap(([key, ids]) => {
        if (key === "category_id") {
          return this.getCategoryFilters(ids, trendingCategories);
        }

        const section = filterSectionMap.get(key);
        if (!section) return [];

        return section.type === "range-slider"
          ? this.getRangeSliderFilter(section, ids)
          : this.getStandardFilters(section, ids);
      });
  }

  private static getCategoryFilters(
    ids: string[],
    trendingCategories?: CategoryAPI.TrendingCategory[]
  ) {
    return ids.map((id) => ({
      label: "Category",
      value: trendingCategories
        ? findCategoryById(trendingCategories, id)?.name ?? ""
        : "",
      id,
      key: "category_id",
      type: "category",
    }));
  }

  private static getRangeSliderFilter(
    section: CategoryAPI.FilterSection,
    [min, max]: string[]
  ) {
    return [
      {
        label: section.label ?? "",
        value: `$${min} - $${max}`,
        id: section.code,
        key: section.code,
        type: "range-slider",
      },
    ];
  }

  private static getStandardFilters(
    section: CategoryAPI.FilterSection,
    ids: string[]
  ) {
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
        id: option!.id,
        key: section.code,
        type: section.type ?? "",
      }));
  }

  public static updateUrlParams(
    searchParams: SearchParams,
    newValues: Filters,
    isSearchPage: boolean,
    router: AppRouterInstance
  ): void {
    const params = new URLSearchParams();

    // Helper function to set non-empty params
    const setParamIfExists = (key: string, value?: string) => {
      if (value) params.set(key, value);
    };

    if (isSearchPage) {
      setParamIfExists("searchText", searchParams.searchText);
    }

    params.set("pageNumber", String(this.DEFAULT_PAGE_NUMBER));
    setParamIfExists("sortableAttribute", searchParams.sortableAttribute);
    setParamIfExists("sortOrder", searchParams.sortOrder);
    setParamIfExists("view", searchParams.view);

    // Add filters with type safety
    Object.entries(newValues).forEach(([key, values]) => {
      values.forEach((value) =>
        params.append(`filters[${key}]`, String(value))
      );
    });

    router.push(`?${decodeURI(params.toString())}`);
  }

  private static updateFilterValues(
    prevValues: string[] | undefined,
    value: string
  ): string[] {
    if (!prevValues) return [value];
    return prevValues.includes(value)
      ? prevValues.filter((v) => v !== value)
      : [...prevValues, value];
  }

  public static handleFilterChange(
    prevValues: Filters,
    sectionCode: string,
    value: string | string[] | null
  ): Filters {
    if (value === null) {
      const { [sectionCode]: _, ...rest } = prevValues; // eslint-disable-line @typescript-eslint/no-unused-vars
      return rest;
    }

    return {
      ...prevValues,
      [sectionCode]: Array.isArray(value)
        ? value
        : this.updateFilterValues(prevValues[sectionCode], value),
    };
  }

  public static handleRemoveFilter(
    prevValues: Filters,
    item: AppliedFilterItem
  ): Filters {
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
  }

  public static handleProductViewSelection(
    searchParams: ReadonlyURLSearchParams,
    view: string
  ) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", view);
    window.history.pushState(null, "", `?${decodeURI(params.toString())}`);
  }

  public static getSelectedSortingOption(
    sortingMethods: CategoryAPI.SortingMethod[],
    sortableAttribute?: string,
    sortOrder?: string
  ) {
    if (!sortableAttribute || !sortOrder) return this.defaultSort;

    return (
      sortingMethods.find(
        (method) =>
          method.key.toLowerCase() === sortableAttribute.toLowerCase() &&
          method.value.toLowerCase() === sortOrder.toLowerCase()
      ) || this.defaultSort
    );
  }

  public static handleSortingChange(
    searchParams: ReadonlyURLSearchParams,
    option: CategoryAPI.SortingMethod,
    router: AppRouterInstance
  ) {
    const params = new URLSearchParams(searchParams.toString());

    const hasValidSort = option.key && option.value;
    if (hasValidSort) {
      params.set("sortableAttribute", option.key);
      params.set("sortOrder", option.value);
    } else {
      params.delete("sortableAttribute");
      params.delete("sortOrder");
    }

    params.set("pageNumber", "1");
    router.push(`?${decodeURI(params.toString())}`);
  }
}

export default ProductListService;
