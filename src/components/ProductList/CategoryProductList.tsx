"use client";

import { fetchCategoryDetails } from "@/actions/categories";
import { CategoryAPI } from "headless-api-wrapper-types";
import { useState, useEffect, useContext, Suspense } from "react";
import ProductListLayout from "@/components/ProductList/ProductListLayout";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { BreadcrumbItem } from "@/types/productList.types";
import FrequentlyAskedQuestionsSkeleton from "@/components/FrequentlyAskedQuestionsSkeleton";
import dynamic from "next/dynamic";
import { ROUTES } from "@/constants/route";
import { generateRoute } from "@/utils/helpers";

const CategoryFAQ = dynamic(
  () => import("@/components/ProductList/CategoryFAQ"),
  {
    ssr: false,
    loading: () => <FrequentlyAskedQuestionsSkeleton />,
  }
);

const CategoryProductList = ({ urlKey }: { urlKey: string }) => {
  const { storeURL, localization } = useContext(LocalizationContext);
  const [categoryDetail, setCategoryDetail] =
    useState<CategoryAPI.CategoryDetail>({} as CategoryAPI.CategoryDetail);
  const [breadcrumbs, setBreadcrumbs] = useState<CategoryAPI.Breadcrumb[]>(
    [] as CategoryAPI.Breadcrumb[]
  );
  const [isCategoryDetailLoading, setIsCategoryDetailLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        const response = await fetchCategoryDetails({ categoryUrl: urlKey });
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

  const getBreadcrumbItems = (breadcrumbs: CategoryAPI.Breadcrumb[] | null) => {
    let categoryItems: BreadcrumbItem[] = [];

    if (breadcrumbs?.length) {
      categoryItems = breadcrumbs.map(({ name, urlKey }) => ({
        label: name,
        href: generateRoute(`${storeURL}${ROUTES.CATEGORY_PRODUCT_CMS_PAGE}`, {
          urlKey,
        }),
      }));
    } else if (categoryDetail.name) {
      categoryItems = [
        {
          label: categoryDetail.name,
          href: generateRoute(
            `${storeURL}${ROUTES.CATEGORY_PRODUCT_CMS_PAGE}`,
            {
              urlKey,
            }
          ),
        },
      ];
    }

    return [
      { label: localization.general.home, href: `${storeURL}` },
      ...categoryItems,
    ];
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
