"use server";

import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";
import { unstable_cache } from "next/cache";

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
    const clientApi = await await client();
    const cacheKey = `products-${type}-${JSON.stringify(payload)}`;
    const response = await unstable_cache(
      () => clientApi.request(config.endpoint).query(payload).execute(),
      [cacheKey],
      {
        revalidate: 300,
      }
    )();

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

export const fetchPopularProducts = () =>
  fetchProducts<ProductAPI.Product[]>("popular");
export const fetchTrendingProducts = () =>
  fetchProducts<ProductAPI.Product[]>("trending");
export const fetchNewArrivalProducts = () =>
  fetchProducts<ProductAPI.Product[]>("newArrivals");
export const fetchBrandedProducts = () =>
  fetchProducts<ProductAPI.BrandedProductResponse>("branded");

export const searchProducts = async (
  payload: Omit<ProductAPI.ProductListBody, "storeId" | "categoryId">
): Promise<ProductAPI.Product[] | null> => {
  try {
    const response = await (await client())
      .request("getProductData")
      .body(payload)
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
  searchText,
  sortableAttribute,
  sortOrder,
  customerToken,
  filterCriteria,
}: Partial<
  Omit<ProductAPI.ProductListBody, "storeId">
> = {}): Promise<ProductAPI.ProductListResponse> => {
  try {
    const payload: Omit<ProductAPI.ProductListBody, "storeId"> = {
      ...(categoryId && { categoryId }),
      pageNumber,
      ...(searchText && { searchText }),
      ...(sortableAttribute && { sortableAttribute }),
      ...(sortOrder && { sortOrder }),
      ...(customerToken && { customerToken }),
      ...(filterCriteria && { filterCriteria }),
    };

    const response = await (await client())
      .request("getProductData")
      .query(payload)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return {
      data: {
        products: [],
        pagination: {
          ...({} as ProductAPI.Pagination),
        },
      },
      status: "error",
    } as ProductAPI.ProductListResponse;
  }
};

export async function fetchProductFilterPanel({
  categoryId,
  searchText,
  customerToken,
}: Partial<
  Omit<CategoryAPI.ListingFilterSectionBody, "storeId">
> = {}): Promise<CategoryAPI.ListingFilterSectionResponse> {
  try {
    const payload: Omit<CategoryAPI.ListingFilterSectionBody, "storeId"> = {
      ...(categoryId && { categoryId }),
      ...(searchText && { searchText }),
      ...(customerToken && { customerToken }),
    };
    const response: CategoryAPI.ListingFilterSectionResponse = await (
      await client()
    )
      .request("listingFilterSection")
      .query(payload)
      .execute();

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
