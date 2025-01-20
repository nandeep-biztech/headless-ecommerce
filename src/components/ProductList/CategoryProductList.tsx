"use client";

import { fetchCategoryDetails } from "@/actions/categories";
import { Dictionary } from "@/app/dictionaries/types";
import { CategoryAPI } from "headless-api-wrapper-types";
import { useState, useEffect, useContext } from "react";
import ProductListLayout from "@/components/ProductList/ProductListLayout";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { BreadcrumbItem } from "@/types/productList.types";

const CategoryProductList = ({
  urlKey,
  localization,
}: {
  urlKey: string;
  localization: Dictionary;
}) => {
  const { storeURL } = useContext(LocalizationContext);
  const [categoryDetail, setCategoryDetail] = useState<
    CategoryAPI.CategoryDetail | undefined
  >(undefined);
  const [breadcrumbs, setBreadcrumbs] = useState<
    CategoryAPI.Breadcrumb[] | null
  >(null);
  const [isCategoryDetailLoading, setIsCategoryDetailLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        const response = await fetchCategoryDetails({ categoryUrl: urlKey });
        setCategoryDetail(response?.data?.categoryDetail ?? undefined);
        setBreadcrumbs(response?.data?.breadcrumbs ?? null);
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
        href: `${storeURL}/${urlKey}`,
      }));
    } else if (categoryDetail?.name) {
      categoryItems = [
        {
          label: categoryDetail.name,
          href: `${storeURL}/${urlKey}`,
        },
      ];
    }

    return [
      { label: localization.general.home, href: `${storeURL}` },
      ...categoryItems,
    ];
  };

  return (
    <ProductListLayout
      breadcrumbItems={getBreadcrumbItems(breadcrumbs ?? [])}
      categoryDetail={categoryDetail}
      localization={localization}
      isCategoryPage={true}
      isCategoryDetailLoading={isCategoryDetailLoading}
    />
  );
};

export default CategoryProductList;
