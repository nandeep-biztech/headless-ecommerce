import client from "@/lib/apiClient";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import { processBannerImages } from "@/utils/bannerImageProcessor";

/**
 * Fetches banner data and processes images if needed
 */
export async function getBannerData() {
  try {
    const clientApi = await client();

    // First try to get cached processed banner data
    const processedBannerData = await fetchWithCache(
      async () => {
        // If not cached, fetch from API and process
        const bannerResponse = await clientApi
          .request("getBannerInfo")
          .execute();

        if (
          bannerResponse?.data?.banners &&
          bannerResponse.data.banners.length > 0
        ) {
          // Process banner images
          const imageProcessingResult = await processBannerImages(
            bannerResponse.data.banners
          );

          if (imageProcessingResult.success) {
            return {
              banners: imageProcessingResult.processedBanners,
              staticDetails: bannerResponse.data.staticDetails,
            };
          }
        }

        // Return original data if processing failed
        return {
          banners: bannerResponse.data.banners || [],
          staticDetails: bannerResponse.data.staticDetails || "",
        };
      },
      {
        cacheTitle: "banner-data",
        tagsTitle: "banner-data",
        additionalParamsList: ["storeId"],
      }
    );

    return processedBannerData;
  } catch (error) {
    console.error("Failed to fetch banner data:", error);
    throw error;
  }
}
