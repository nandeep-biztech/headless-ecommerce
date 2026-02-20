"use client";

import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import { useEffect, Suspense } from "react";
import ProductListLayout from "@/components/ProductList/ProductListLayout";
import { useLocalization } from "@/contexts/LocalizationContext";
import { BreadcrumbItem } from "@/types/productList.types";
import FrequentlyAskedQuestionsSkeleton from "@/components/FrequentlyAskedQuestionsSkeleton";
import dynamic from "next/dynamic";
import { useSEODetails } from "@/hooks/useSEODetails";
import { buildHierarchicalBreadcrumbUrls } from "@/utils/breadcrumbUtils";
import ScrollPreserver from "@/components/ScrollPreserver";

const CategoryFAQ = dynamic(
  () => import("@/components/ProductList/CategoryFAQ"),
  {
    ssr: false,
    loading: () => <FrequentlyAskedQuestionsSkeleton />,
  }
);

interface CategoryProductListProps {
  urlKey: string;
  initialCategoryDetail: CategoryAPI.CategoryDetail;
  initialBreadcrumbs: CategoryAPI.Breadcrumb[];
  initialProducts: ProductAPI.Product[];
  initialPagination: ProductAPI.Pagination;
  initialFilterPanel: CategoryAPI.ListingFilterSectionResponse;
  storeURL: string;
}

const CategoryProductList = ({
  urlKey,
  initialCategoryDetail,
  initialBreadcrumbs,
  initialProducts,
  initialPagination,
  initialFilterPanel,
  storeURL,
}: CategoryProductListProps) => {
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();

  // Set SEO details from initial category data
  useEffect(() => {
    if (Object.keys(initialCategoryDetail).length) {
      setSEODetails({
        metaTitle: initialCategoryDetail?.metaTitle ?? initialCategoryDetail.name,
        metaDescription: initialCategoryDetail?.metaDescription ?? initialCategoryDetail.name,
        metaKeywords: initialCategoryDetail?.metaKeywords ?? initialCategoryDetail.name,
      });
    }
  }, [initialCategoryDetail, setSEODetails]);

  const getBreadcrumbItems = (breadcrumbs: CategoryAPI.Breadcrumb[] | null) => {
    const { home } = localization.general;

    const categoryItems: BreadcrumbItem[] = breadcrumbs?.length
      ? breadcrumbs.map(({ name }) => ({
        label: name,
      }))
      : [{ label: initialCategoryDetail.name || urlKey }];

    const allBreadcrumbs = [{ label: home }, ...categoryItems];

    // Build hierarchical URLs progressively
    return buildHierarchicalBreadcrumbUrls(allBreadcrumbs, storeURL);
  };

  return (
    <ScrollPreserver>
      <ProductListLayout
        breadcrumbItems={getBreadcrumbItems(initialBreadcrumbs ?? [])}
        categoryDetail={initialCategoryDetail}
        isCategoryPage={true}
        isCategoryDetailLoading={false}
        initialProducts={initialProducts}
        initialPagination={initialPagination}
        initialFilterPanel={initialFilterPanel}
      />
      <Suspense fallback={<FrequentlyAskedQuestionsSkeleton />}>
        <CategoryFAQ categoryId={initialCategoryDetail.id} />
      </Suspense>
    </ScrollPreserver>
  );
};

export default CategoryProductList;
