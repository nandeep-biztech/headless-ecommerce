"use server";

import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";
import { connectRedis, getDataFromRedis, setDataInRedis } from "@/cache";
import { generateCacheKey } from "@/cache/product";
import {
  fetchCurrentCurrencyFromCookies,
  fetchCurrentCustomerGroupIdFromCookies,
  fetchStoreDetailsFromCookies,
} from "@/utils/cookies";

type ProductRequestConfig = {
  endpoint: string;
  payloadType: string;
  responseKey?: string;
  errorMessage: string;
};

const PRODUCT_CONFIGS: Record<string, ProductRequestConfig> = {
  popular: {
    endpoint: "getPopularProducts",
    payloadType: "popular_products",
    responseKey: "popularProducts",
    errorMessage: "popular",
  },
  trending: {
    endpoint: "getTrendingProducts",
    payloadType: "trending_products",
    responseKey: "trendingProducts",
    errorMessage: "trending",
  },
  newArrivals: {
    endpoint: "getNewArrivals",
    payloadType: "new-arrivals",
    responseKey: "newArrivalProducts",
    errorMessage: "new arrival",
  },
  branded: {
    endpoint: "getBrandedProducts",
    payloadType: "branded_products",
    errorMessage: "branded",
  },
};

const fetchProducts = async <T>(
  type: keyof typeof PRODUCT_CONFIGS
): Promise<T> => {
  const config = PRODUCT_CONFIGS[type];
  try {
    const payload: Omit<
      | ProductAPI.PopularProductBody
      | ProductAPI.NewArrivalsProductBody
      | ProductAPI.TrendingProductBody
      | ProductAPI.BrandedProductBody,
      "storeId"
    > = {
      productType: config.payloadType,
    };
    const response = await (await client())
      .request(config.endpoint)
      .query(payload)
      .execute();

    if (config.responseKey) {
      const data = response.data as Record<string, T>;
      return data[config.responseKey] || ([] as T);
    }

    return response as T;
  } catch (error) {
    console.error(`Failed to fetch ${config.errorMessage} products:`, error);
    return [] as T;
  }
};

export const fetchPopularProducts = async () =>
  fetchProducts<ProductAPI.Product[]>("popular");
export const fetchTrendingProducts = async () =>
  fetchProducts<ProductAPI.Product[]>("trending");
export const fetchNewArrivalProducts = async () =>
  fetchProducts<ProductAPI.Product[]>("newArrivals");
export const fetchBrandedProducts = async () =>
  fetchProducts<ProductAPI.BrandedProductResponse>("branded");

export const searchProducts = async (
  payload: Omit<ProductAPI.ProductListBody, "storeId" | "categoryId">
): Promise<ProductAPI.Product[] | null> => {
  try {
    const response = await (await client())
      .request("getProductData")
      .query(payload)
      .execute();

    return response.data?.products;
  } catch (error) {
    console.error("Failed to fetch suggestions:", error);
    return null;
  }
};

export const fetchCategoryProducts = async ({
  categoryId,
  pageNumber = 1,
  pageSize,
  searchText,
  sortableAttribute,
  sortOrder,
  filterCriteria,
  urlKey,
}: Omit<
  ProductAPI.ProductListBody,
  "storeId"
> & {
  urlKey?: string;
}): Promise<ProductAPI.ProductListResponse> => {
  try {
    await connectRedis();

    const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
    const currencyName = await fetchCurrentCurrencyFromCookies();
    const storeDetails = await fetchStoreDetailsFromCookies();

    const cacheKey = generateCacheKey("product-listing", {
      ...(urlKey && { urlKey }),
      storeId: storeDetails?.storeId.toString() ?? "",
      customerGroupId: customerGroupId.toString(),
      currencyName: currencyName ?? "",
      pageNumber,
      ...(searchText && { searchText }),
      ...(sortableAttribute && { sortableAttribute }),
      ...(sortOrder && { sortOrder }),
      pageSize,
      filters: filterCriteria
        ? Object.fromEntries(
            Object.entries(filterCriteria).map(([key, value]) => [key, [value]])
          )
        : {},
    });

    // Check cache first
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      return cachedResponse as ProductAPI.ProductListResponse;
    }

    const payload: Omit<ProductAPI.ProductListBody, "storeId"> = {
      ...(categoryId && { categoryId }),
      pageNumber,
      pageSize,
      ...(searchText && { searchText }),
      ...(sortableAttribute && { sortableAttribute }),
      ...(sortOrder && { sortOrder }),
      ...(filterCriteria &&
        Object.keys(filterCriteria).length > 0 && { filterCriteria }),
    };

    const response = await (await client())
      .request("getProductData")
      .query(payload)
      .execute();

    // Cache the response
    if (response.status === "success") {
      await setDataInRedis(cacheKey, response);
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return {} as ProductAPI.ProductListResponse;
  }
};

export async function fetchProductFilterPanel({
  categoryId,
  searchText,
}: Partial<
  Omit<CategoryAPI.ListingFilterSectionBody, "storeId">
> = {}): Promise<CategoryAPI.ListingFilterSectionResponse> {
  try {
    await connectRedis();

    const storeDetails = await fetchStoreDetailsFromCookies();
    const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
    const currencyName = await fetchCurrentCurrencyFromCookies();

    const cacheKey = (() => {
      const key = `category-filter-panel:storeId=${storeDetails?.storeId.toString()}&customerGroupId=${customerGroupId}&currencyName=${currencyName}`;
      if (categoryId) return key + `&categoryId=${categoryId}`;
      if (searchText) return key + `&searchText=${searchText}`;
      return key;
    })();

    // Check cache first
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      return cachedResponse as CategoryAPI.ListingFilterSectionResponse;
    }

    const payload: Omit<CategoryAPI.ListingFilterSectionBody, "storeId"> = {
      ...(categoryId && { categoryId }),
      ...(searchText && { searchText }),
    };
    const response: CategoryAPI.ListingFilterSectionResponse = await (
      await client()
    )
      .request("listingFilterSection")
      .query(payload)
      .execute();

    // Cache the response
    if (response.status === "success") {
      await setDataInRedis(cacheKey, response);
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch filter panel:", error);
    return {
      data: {
        filterSection: [],
        trendingCategories: [],
        sortingMethods: [],
      },
      status: "error",
    } as CategoryAPI.ListingFilterSectionResponse;
  }
}
