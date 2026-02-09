"use server";

import client, { createCustomerClientInstance } from "@/lib/apiClient";
import { ProductAPI, ReviewAPI } from "headless-api-wrapper-types";

export const fetchProductDetail = async (
  payload: Omit<ProductAPI.ProductDetailsBody, "storeId" | "currencyCode">
): Promise<ProductAPI.ProductDetailsResult | null> => {
  try {
    // Static response for testing with comprehensive dummy data
    const staticResponse = {
      standardPrintingMethods: {
        printingMethods: [
          {
            printingMethodName: "Digital Printing",
            price: 50,
            printingMethodId: "1",
            allowExt: ["png", "jpg", "pdf", "svg"],
            size: {
              maxSize: 50,
              minSize: 5,
            },
            options: [
              // 1 Color options
              {
                type: 0,
                colorText: "1",
                colorValue: "1",
                sizeText: "100 CM",
                sizeValue: "100",
                basePrice: 15,
                setupPrice: 10,
                repeatPrice: 5,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 15,
                    setupPrice: 10,
                    repeatPrice: 5,
                  },
                  {
                    qtyFrom: 26,
                    qtyTo: 50,
                    printingPrice: 12,
                    setupPrice: 8,
                    repeatPrice: 4,
                  },
                  {
                    qtyFrom: 51,
                    qtyTo: 100,
                    printingPrice: 10,
                    setupPrice: 5,
                    repeatPrice: 3,
                  },
                ],
              },
              {
                type: 0,
                colorText: "1",
                colorValue: "1",
                sizeText: "150 CM",
                sizeValue: "150",
                basePrice: 20,
                setupPrice: 12,
                repeatPrice: 6,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 20,
                    setupPrice: 12,
                    repeatPrice: 6,
                  },
                  {
                    qtyFrom: 26,
                    qtyTo: 50,
                    printingPrice: 18,
                    setupPrice: 10,
                    repeatPrice: 5,
                  },
                ],
              },
              // 2 Color options
              {
                type: 0,
                colorText: "2",
                colorValue: "2",
                sizeText: "100 CM",
                sizeValue: "100",
                basePrice: 25,
                setupPrice: 15,
                repeatPrice: 8,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 25,
                    setupPrice: 15,
                    repeatPrice: 8,
                  },
                  {
                    qtyFrom: 26,
                    qtyTo: 50,
                    printingPrice: 22,
                    setupPrice: 12,
                    repeatPrice: 7,
                  },
                ],
              },
              {
                type: 0,
                colorText: "2",
                colorValue: "2",
                sizeText: "150 CM",
                sizeValue: "150",
                basePrice: 30,
                setupPrice: 18,
                repeatPrice: 10,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 30,
                    setupPrice: 18,
                    repeatPrice: 10,
                  },
                ],
              },
              // 3 Color options
              {
                type: 0,
                colorText: "3",
                colorValue: "3",
                sizeText: "100 CM",
                sizeValue: "100",
                basePrice: 35,
                setupPrice: 20,
                repeatPrice: 12,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 35,
                    setupPrice: 20,
                    repeatPrice: 12,
                  },
                  {
                    qtyFrom: 26,
                    qtyTo: 50,
                    printingPrice: 32,
                    setupPrice: 18,
                    repeatPrice: 10,
                  },
                ],
              },
              {
                type: 0,
                colorText: "3",
                colorValue: "3",
                sizeText: "150 CM",
                sizeValue: "150",
                basePrice: 40,
                setupPrice: 22,
                repeatPrice: 14,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 40,
                    setupPrice: 22,
                    repeatPrice: 14,
                  },
                ],
              },
              // 4 Color options
              {
                type: 0,
                colorText: "4",
                colorValue: "4",
                sizeText: "100 CM",
                sizeValue: "100",
                basePrice: 45,
                setupPrice: 25,
                repeatPrice: 15,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 45,
                    setupPrice: 25,
                    repeatPrice: 15,
                  },
                ],
              },
              {
                type: 0,
                colorText: "4",
                colorValue: "4",
                sizeText: "150 CM",
                sizeValue: "150",
                basePrice: 50,
                setupPrice: 28,
                repeatPrice: 18,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 50,
                    setupPrice: 28,
                    repeatPrice: 18,
                  },
                ],
              },
              // 5 Color options
              {
                type: 0,
                colorText: "5",
                colorValue: "5",
                sizeText: "100 CM",
                sizeValue: "100",
                basePrice: 55,
                setupPrice: 30,
                repeatPrice: 20,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 55,
                    setupPrice: 30,
                    repeatPrice: 20,
                  },
                ],
              },
              {
                type: 0,
                colorText: "5",
                colorValue: "5",
                sizeText: "150 CM",
                sizeValue: "150",
                basePrice: 60,
                setupPrice: 35,
                repeatPrice: 22,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 60,
                    setupPrice: 35,
                    repeatPrice: 22,
                  },
                ],
              },
            ],
          },
          {
            printingMethodName: "Screen Printing",
            price: 80,
            printingMethodId: "2",
            allowExt: ["png", "jpg", "ai", "eps"],
            size: {
              maxSize: 60,
              minSize: 10,
            },
            options: [
              {
                type: 1,
                colorText: "Single Color",
                colorValue: "1",
                sizeText: "Medium",
                sizeValue: "30x40",
                basePrice: 40,
                setupPrice: 20,
                repeatPrice: 12,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 50,
                    printingPrice: 40,
                    setupPrice: 20,
                    repeatPrice: 12,
                  },
                  {
                    qtyFrom: 51,
                    qtyTo: 100,
                    printingPrice: 35,
                    setupPrice: 18,
                    repeatPrice: 10,
                  },
                ],
              },
            ],
          },
          {
            printingMethodName: "Embroidery",
            price: 120,
            printingMethodId: "3",
            allowExt: ["png", "jpg", "ai", "eps", "emb"],
            size: {
              maxSize: 30,
              minSize: 5,
            },
            options: [
              {
                type: 0,
                colorText: "1",
                colorValue: "1",
                sizeText: "Small",
                sizeValue: "50",
                basePrice: 25,
                setupPrice: 15,
                repeatPrice: 8,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 25,
                    setupPrice: 15,
                    repeatPrice: 8,
                  },
                ],
              },
              {
                type: 0,
                colorText: "2",
                colorValue: "2",
                sizeText: "Small",
                sizeValue: "50",
                basePrice: 35,
                setupPrice: 20,
                repeatPrice: 12,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 35,
                    setupPrice: 20,
                    repeatPrice: 12,
                  },
                ],
              },
              {
                type: 0,
                colorText: "3",
                colorValue: "3",
                sizeText: "Small",
                sizeValue: "50",
                basePrice: 45,
                setupPrice: 25,
                repeatPrice: 15,
                tierPrices: [
                  {
                    qtyFrom: 1,
                    qtyTo: 25,
                    printingPrice: 45,
                    setupPrice: 25,
                    repeatPrice: 15,
                  },
                ],
              },
            ],
          },
        ],
        locations: [
          {
            designAreaId: "2096&0",
            locationName: "Front",
            thumbImage: "https://dev-headless-backend.printxpand.net/media/logo/stores/14/Printxpand_logo.png",
            sortOrder: 1,
          },
          {
            designAreaId: "2096&1",
            locationName: "Back",
            thumbImage: "https://dev-headless-backend.printxpand.net/media/logo/stores/14/Printxpand_logo.png",
            sortOrder: 2,
          },
          {
            designAreaId: "2096&2",
            locationName: "Left Sleeve",
            thumbImage: "https://dev-headless-backend.printxpand.net/media/logo/stores/14/Printxpand_logo.png",
            sortOrder: 3,
          },
          {
            designAreaId: "2096&3",
            locationName: "Right Sleeve",
            thumbImage: "https://dev-headless-backend.printxpand.net/media/logo/stores/14/Printxpand_logo.png",
            sortOrder: 4,
          },
        ],
      },
    } as Partial<ProductAPI.ProductDetailsResult>;

    const response = await (await client())
      .request("getProductDetails")
      .query(payload)
      .execute();

    // Merge static standardPrintingMethods into response
    return {
      ...response.data,
      standardPrintingMethods: staticResponse.standardPrintingMethods,
    };
  } catch (error) {
    console.error("Failed to fetch product details:", error);
    return null;
  }
};

export const fetchProductReviews = async (
  payload: Omit<ReviewAPI.ReviewDataBody, "storeId">
): Promise<ReviewAPI.ReviewData | null> => {
  try {
    const response = await (await client())
      .request("getReviewData")
      .query(payload)
      .execute();

    return response.data;
  } catch (error) {
    console.error("Failed to fetch product review listing:", error);
    return null;
  }
};

export const saveProductReview = async (
  formData: Omit<ReviewAPI.ReviewSubmitBody, "storeId">,
  isLoggedIn: boolean,
  reCaptchaToken: string
): Promise<ReviewAPI.ReviewSubmitResponse | null> => {
  try {
    let clientInstance;
    if (isLoggedIn) {
      clientInstance = await createCustomerClientInstance();
    } else {
      clientInstance = await client();
    }
    if (clientInstance) {
      const response = await clientInstance
        .request("saveReviewData")
        .body({ ...formData, reCaptchaToken })
        .execute();

      return response;
    }
    return {} as ReviewAPI.ReviewSubmitResponse;
  } catch (error) {
    console.error("Failed to save product review:", error);
    return null;
  }
};

export const fetchProductBreadcrumbDetail = async (
  payload: Omit<ProductAPI.ProductBreadcrumbsBody, "storeId">
): Promise<ProductAPI.ProductBreadcrumbsResult | null> => {
  try {
    const response = await (await client())
      .request("getProductBreadcrumbs")
      .query(payload)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch product details:", error);
    return null;
  }
};

export const fetchRelatedProducts = async (
  payload: Omit<ProductAPI.RelatedProductQuery, "storeId">
): Promise<ProductAPI.Product[] | null> => {
  try {
    const response = await (await client())
      .request("getRelatedProducts")
      .query(payload)
      .execute();

    return response.data?.relatedProducts;
  } catch (error) {
    console.error("Failed to fetch product details:", error);
    return null;
  }
};

export const fetchRecentlyViewProducts = async (
  payload: Omit<
    ProductAPI.AddRecentlyViewProductsRequest,
    "storeId" | "currencyCode"
  >
): Promise<ProductAPI.Product[] | null> => {
  try {
    const response = await(await client())
      .request("addRecentlyViewedProducts")
      .body(payload)
      .execute();

    return response.data?.recentlyProducts;
  } catch (error) {
    console.error("Failed to fetch recently view products:", error);
    return null;
  }
};
