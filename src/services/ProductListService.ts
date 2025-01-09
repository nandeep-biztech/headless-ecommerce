import {
  fetchCategoryProducts,
  fetchProductFilterPanel,
} from "@/actions/products";
import {
  AppliedFilterItem,
  Filters,
  SearchParams,
} from "@/types/productList.types";
import { findCategoryById } from "@/utils/categoryUtils";
import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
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

  public static parseFilterParams(
    searchParams: SearchParams
  ): Record<string, string[]> {
    const filterRegex = /filters\[(.*?)\]/;

    return Object.entries(searchParams)
      .filter(([key]) => filterRegex.test(key))
      .reduce<Record<string, string[]>>((acc, [key, value]) => {
        const match = filterRegex.exec(key);
        if (match?.[1]) {
          acc[match[1]] = Array.isArray(value) ? value : [value];
        }
        return acc;
      }, {});
  }

  public static generateFilterCriteria(
    filters: { [key: string]: string[] },
    categoryDetail?: CategoryAPI.CategoryDetail
  ) {
    return {
      ...Object.fromEntries(
        Object.entries(filters).map(([key, values]) => {
          if (key === "price") {
            const [val1, val2] = values.map(Number);
            const min = Math.min(val1, val2);
            const max = Math.max(val1, val2);
            return [
              key,
              [
                { value: min.toString(), conditionType: "gteq" },
                { value: max.toString(), conditionType: "lteq" },
              ],
            ];
          }
          return [key, values.map((value) => ({ value, conditionType: "eq" }))];
        })
      ),
      ...(categoryDetail?.id && {
        category_id: [
          ...(filters.category_id?.map((value) => ({
            value,
            conditionType: "eq",
          })) ?? []),
          {
            value: categoryDetail?.id?.toString() ?? "",
            conditionType: "eq",
          },
        ],
      }),
    };
  }

  public static getAppliedFilters(
    filters: Filters = {},
    filterSection?: CategoryAPI.FilterSection[],
    trendingCategories?: CategoryAPI.TrendingCategory[]
  ) {
    return Object.entries(filters).flatMap(([key, ids]) => {
      // Special handling for category_id
      if (key === "category_id") {
        return ids.map((id) => {
          const category = trendingCategories
            ? findCategoryById(trendingCategories, id)
            : undefined;
          return {
            label: "Category",
            value: category?.name ?? "",
            id: id,
            key: key,
            type: "category",
          };
        });
      }

      const section = filterSection?.find((section) => section.code === key);

      // Handle range-slider type differently
      if (section?.type === "range-slider") {
        const [min, max] = ids;
        return [
          {
            label: section.label ?? "",
            value: `$${min} - $${max}`,
            id: key,
            key: key,
            type: "range-slider",
          },
        ];
      }

      // Handle other filter types
      return (section?.options || [])
        .filter((option) => ids.includes(String(option.id)))
        .map((option) => ({
          label: section?.label ?? "",
          value: option.label,
          id: option.id,
          key: key,
          type: section?.type ?? "",
        }));
    });
  }

  static async fetchFilteredData(
    searchParams: SearchParams,
    filterCriteria: ProductAPI.FilterCriteria,
    categoryDetail?: CategoryAPI.CategoryDetail
  ) {
    const categoryId = categoryDetail?.id;

    return await Promise.all([
      fetchProductFilterPanel({
        categoryId,
        searchText: searchParams.searchText,
      }),
      fetchCategoryProducts({
        categoryId,
        pageNumber: this.DEFAULT_PAGE_NUMBER,
        searchText: searchParams.searchText,
        sortableAttribute: searchParams.sortableAttribute,
        sortOrder: searchParams.sortOrder,
        filterCriteria,
      }),
    ]);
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

  public static handleFilterChange(
    prevValues: Filters,
    sectionCode: string,
    value: string | string[] | null
  ): Filters {
    const newValues = { ...prevValues };
    if (value === null) {
      delete newValues[sectionCode];
    } else if (Array.isArray(value)) {
      newValues[sectionCode] = value;
    } else {
      const currentValues = prevValues[sectionCode] || [];
      newValues[sectionCode] = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value];
    }
    return newValues;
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

    if (option.key !== "" && option.value !== "") {
      params.set("sortableAttribute", option.key);
      params.set("sortOrder", option.value);
    }

    // if (isSearchPage && searchParams.get("searchText")) {
    //   params.set("searchText", searchParams.get("searchText") ?? "");
    // }

    params.set("pageNumber", "1");
    // window.history.pushState(null, "", `?${decodeURI(params.toString())}`);
    router.push(`?${decodeURI(params.toString())}`);
  }
}

export default ProductListService;
