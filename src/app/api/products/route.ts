import { NextResponse } from "next/server";
import { ProductAPI } from "headless-api-wrapper-types";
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

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");

  try {
    let data;
    switch (type) {
      case "popular":
      case "trending":
      case "newArrivals":
        data = await fetchProducts<ProductAPI.Product[]>(type);
        break;
      case "branded_products":
        data =
          fetchProducts<ProductAPI.BrandedProductResponse>("branded_products");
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
