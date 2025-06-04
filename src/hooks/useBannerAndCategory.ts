import { getFeaturedCategories } from "@/actions/categories";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { CategoryAPI, WidgetAPI } from "headless-api-wrapper-types";
import { useCallback, useState } from "react";

export const useBannerAndCategory = () => {
  const [categoryList, setCategoryList] = useState<CategoryAPI.ExploreCategories[]>([]);
  const [loadingFeaturedCategories, setLoadingFeaturedCategories] = useState<boolean>(false);
  const [bannerDetails, setBannerDetails] = useState<WidgetAPI.Banner[]>([]);
  const [staticDetails, setStaticDetails] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchCategory = useCallback(async () => {
    setLoadingFeaturedCategories(true);
    try {
      const featuredCategoriesList = await getFeaturedCategories();
      setCategoryList(featuredCategoriesList);
      setLoadingFeaturedCategories(false);
    } catch (error) {
      console.error(`Failed to fetch featured categories:`, error);
      setLoadingFeaturedCategories(false);
    }
  }, []);

  const fetchBannerDetails = useCallback(async () => {
    setLoading(true);
    try{
      const bannerResponse: WidgetAPI.GetBannerInfoResult | null = await fetchClient
        .endpoint(API_ROUTES.GET_BANNER)
        .get();
      setBannerDetails(bannerResponse?.banners || []);
      setStaticDetails(bannerResponse?.staticDetails || null);
      setLoading(false);
    } catch (error) {
      console.error(`Failed to fetch bannerDetails:`, error);
      setLoading(false);
    }
  }, []);

  return {
    categoryList,
    loadingFeaturedCategories,
    fetchCategory,
    bannerDetails,
    staticDetails,
    loading,
    fetchBannerDetails,
  }
}