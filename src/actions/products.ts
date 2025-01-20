"use server";

import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";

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

interface FetchCategoryProductsParams {
  categoryId?: number;
  pageNumber?: number;
  searchText?: string;
  sortableAttribute?: string;
  sortOrder?: string;
  customerToken?: string;
  filterCriteria?: Record<string, unknown>;
  minData?: boolean;
}

export const fetchCategoryProducts = async ({
  categoryId,
  pageNumber = 1,
  searchText,
  sortableAttribute,
  sortOrder,
  customerToken,
  filterCriteria,
  minData = false,
}: FetchCategoryProductsParams): Promise<ProductAPI.ProductListResponse> => {
  try {
    const payload: FetchCategoryProductsParams = {
      ...(categoryId && { categoryId }),
      pageNumber,
      ...(searchText && { searchText }),
      ...(sortableAttribute && { sortableAttribute }),
      ...(sortOrder && { sortOrder }),
      ...(customerToken && { customerToken }),
      ...(filterCriteria &&
        Object.keys(filterCriteria).length > 0 && { filterCriteria }),
      ...(minData && { minData }),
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
