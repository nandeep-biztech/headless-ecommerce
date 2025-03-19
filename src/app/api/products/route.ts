import { NextResponse } from "next/server";
import { ProductAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";
import { unstable_cache } from "next/cache";
import { getCacheConfig } from "@/utils/cache";
import { CACHE_EXPIRATION_TIME } from "@/constants";

type ProductRequestConfig = {
  endpoint: string;
  payloadType: string;
  responseKey?: string;
  errorMessage: string;
};

type ProductRequestPayload = Omit<
  | ProductAPI.PopularProductBody
  | ProductAPI.NewArrivalsProductBody
  | ProductAPI.TrendingProductBody
  | ProductAPI.BrandedProductBody
  | ProductAPI.CrossSellingProductRequest,
  "storeId"
> & { productType: string; cartId: string };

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
  crossSell: {
    endpoint: "crossSellingProducts",
    payloadType: "cross-sell",
    responseKey: "crossSell",
    errorMessage: "cross sell",
  },
  branded: {
    endpoint: "getBrandedProducts",
    payloadType: "branded_products",
    errorMessage: "branded",
  },
};

const fetchProducts = async <T>(
  type: keyof typeof PRODUCT_CONFIGS,
  cartId: string
): Promise<T> => {
  const config = PRODUCT_CONFIGS[type];
  try {
    const payload: ProductRequestPayload = {
      productType: config.payloadType,
      cartId,
    };
    const { cacheKey, tags, storeId } = getCacheConfig({
      cacheTitle: `products-${config.payloadType}`,
      tagsTitle: "product-sliders",
    });
    if (storeId) {
      const clientApi = await client();

      let response;
      if (config.payloadType !== "cross-sell") {
        response = await unstable_cache(
          async () => {
            return clientApi.request(config.endpoint).query(payload).execute();
          },
          [cacheKey],
          {
            tags: tags,
            revalidate: CACHE_EXPIRATION_TIME,
          }
        )();
      } else {
        response = await clientApi
          .request(config.endpoint)
          .query(payload)
          .execute();
      }
      if (config.responseKey) {
        const data = response.data as Record<string, T>;
        return data[config.responseKey] || ([] as T);
      }

      return response as T;
    }

    return [] as T;
  } catch (error) {
    console.error(`Failed to fetch ${config.errorMessage} products:`, error);
    return [] as T;
  }
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const cartId = searchParams.get("cartId");

  try {
    let data;
    switch (type) {
      case "popular":
      case "trending":
      case "newArrivals":
      case "crossSell":
        data = await fetchProducts<ProductAPI.Product[]>(type, cartId || "");
        break;
      case "branded":
        data = await fetchProducts<ProductAPI.BrandedProductResponse>(
          type,
          cartId || ""
        );
        break;
      default:
        return NextResponse.json(
          { error: "Invalid product type" },
          { status: 400 }
        );
    }
    return NextResponse.json(data);
  } catch (error) {
    console.error(`Failed to fetch products:`, error);
    return NextResponse.json(
      { error: `Failed to fetch ${type} products` },
      { status: 500 }
    );
  }
}
