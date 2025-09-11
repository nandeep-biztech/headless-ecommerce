import { NextResponse } from "next/server";
import { ProductAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import { getCartIdFromCookie } from "@/actions/helper";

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
> & { productType: string; cartId?: string };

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
      ...(config.payloadType === "cross-sell" ? { cartId } : {}),
    };

    let response;
    const clientApi = await client();
    if (config.payloadType !== "cross-sell") {
      response = await fetchWithCache(
        async () => {
          return clientApi.request(config.endpoint).query(payload).execute();
        },
        {
          cacheTitle: `products-${config.payloadType}`,
          tagsTitle: "product-sliders",
          additionalParamsList: ["storeId", "customerGroupId", "currencyCode"],
        }
      );
    } else {
      response = await clientApi
        .request(config.endpoint)
        .query(payload)
        .execute();
    }

    if (config.responseKey && response.data) {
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
  const cartId = await getCartIdFromCookie();

  try {
    let response;
    switch (type) {
      case "popular":
      case "trending":
      case "newArrivals":
      case "crossSell":
        response = await fetchProducts<ProductAPI.Product[]>(
          type,
          cartId ?? ""
        );
        break;
      case "branded":
        response = await fetchProducts<ProductAPI.BrandedProductResponse>(
          type,
          cartId ?? ""
        );
        break;
      default:
        return NextResponse.json(
          { error: "Invalid product type" },
          { status: 400 }
        );
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch products:`, error);
    return NextResponse.json(
      { error: `Failed to fetch ${type} products` },
      { status: 500 }
    );
  }
}
