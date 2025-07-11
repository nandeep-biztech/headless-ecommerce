"use client";

import { CategoryAPI } from "headless-api-wrapper-types";
import { useState, useEffect, Suspense } from "react";
import ProductListLayout from "@/components/ProductList/ProductListLayout";
import { useLocalization } from "@/contexts/LocalizationContext";
import { BreadcrumbItem } from "@/types/productList.types";
import FrequentlyAskedQuestionsSkeleton from "@/components/FrequentlyAskedQuestionsSkeleton";
import dynamic from "next/dynamic";
import { ROUTES } from "@/constants/route";
import { generateRoute } from "@/utils/helpers";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { useSEODetails } from "@/hooks/useSEODetails";
import Cookies from "js-cookie";
import {
  COOKIE_STORAGE_KEY,
  NOT_LOGGED_IN_CUSTOMER_GROUP_ID,
} from "@/constants/customer";
import { useSetting } from "@/contexts/SettingContext";

const CategoryFAQ = dynamic(
  () => import("@/components/ProductList/CategoryFAQ"),
  {
    ssr: false,
    loading: () => <FrequentlyAskedQuestionsSkeleton />,
  }
);

const CategoryProductList = ({ urlKey }: { urlKey: string }) => {
  const { storeURL, localization, storeDetails } = useLocalization();
  const { currencySettings } = useSetting();
  const { setSEODetails } = useSEODetails();
  const [categoryDetail, setCategoryDetail] =
    useState<CategoryAPI.CategoryDetail>({} as CategoryAPI.CategoryDetail);
  const [breadcrumbs, setBreadcrumbs] = useState<CategoryAPI.Breadcrumb[]>(
    [] as CategoryAPI.Breadcrumb[]
  );
  const [isCategoryDetailLoading, setIsCategoryDetailLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        const response: CategoryAPI.BreadcrumbCategoryResponse =
          await fetchClient.endpoint(API_ROUTES.GET_CATEGORY_DETAILS).get({
            urlKey,
            storeId: storeDetails?.storeId.toString() ?? "",
            customerGroupId:
              Cookies.get(COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID) ??
              NOT_LOGGED_IN_CUSTOMER_GROUP_ID.toString(),
            currencyName:
              Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default,
          });
        console.log("response", response);
        setCategoryDetail(
          response?.data?.categoryDetail ?? ({} as CategoryAPI.CategoryDetail)
        );
        setBreadcrumbs(response?.data?.breadcrumbs ?? []);
      } catch (error) {
        console.error("Error fetching category details:", error);
      } finally {
        setIsCategoryDetailLoading(false);
      }
    };

    fetchCategoryData();
  }, [urlKey]);

  if (!isCategoryDetailLoading && Object.keys(categoryDetail).length) {
    setSEODetails({
      metaTitle: categoryDetail?.metaTitle ?? categoryDetail.name,
      metaDescription: categoryDetail?.metaDescription ?? categoryDetail.name,
      metaKeywords: categoryDetail?.metaKeywords ?? categoryDetail.name,
    });
  }

  const getBreadcrumbItems = (breadcrumbs: CategoryAPI.Breadcrumb[] | null) => {
    const { home } = localization.general;
    const lastBreadcrumbIndex = breadcrumbs?.length
      ? breadcrumbs.length - 1
      : -1;

    const categoryItems: BreadcrumbItem[] = breadcrumbs?.length
      ? breadcrumbs.map(({ name, urlKey }, index) => ({
          label: name,
          href:
            index === lastBreadcrumbIndex
              ? undefined
              : generateRoute(
                  `${storeURL}${ROUTES.CATEGORY_PRODUCT_CMS_PAGE}`,
                  {
                    urlKey,
                  }
                ),
        }))
      : [{ label: categoryDetail.name || urlKey }];

    return [{ label: home, href: storeURL }, ...categoryItems];
  };

  return (
    <>
      <ProductListLayout
        breadcrumbItems={getBreadcrumbItems(breadcrumbs ?? [])}
        categoryDetail={categoryDetail}
        isCategoryPage={true}
        isCategoryDetailLoading={isCategoryDetailLoading}
      />
      <Suspense fallback={<FrequentlyAskedQuestionsSkeleton />}>
        <CategoryFAQ categoryId={categoryDetail.id} />
      </Suspense>
    </>
  );
};

export default CategoryProductList;
