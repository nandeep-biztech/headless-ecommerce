"use client";

import { fetchCategoryDetails } from "@/actions/categories";
import { Dictionary } from "@/app/dictionaries/types";
import { CategoryAPI } from "headless-api-wrapper-types";
import { useState, useEffect, useContext } from "react";
import ProductListLayout from "@/components/ProductList/ProductListLayout";
import { LocalizationContext } from "@/contexts/LocalizationContext";

const CategoryProductList = ({
  urlKey,
  localization,
}: {
  urlKey: string;
  localization: Dictionary;
}) => {
  const { storeURL } = useContext(LocalizationContext);
  const [categoryDetail, setCategoryDetail] =
    useState<CategoryAPI.CategoryDetail>({} as CategoryAPI.CategoryDetail);
  const [breadcrumbs, setBreadcrumbs] = useState<CategoryAPI.Breadcrumb[]>([]);
  const [isCategoryDetailLoading, setIsCategoryDetailLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryData = async () => {
      setIsCategoryDetailLoading(true);
      const response = await fetchCategoryDetails({ categoryUrl: urlKey });
      setCategoryDetail(
        response?.data?.categoryDetail ?? ({} as CategoryAPI.CategoryDetail)
      );
      setBreadcrumbs(response?.data?.breadcrumbs ?? []);
      setIsCategoryDetailLoading(false);
    };

    fetchCategoryData();
  }, [urlKey]);

  const getBreadcrumbItems = (breadcrumbs: CategoryAPI.Breadcrumb[]) => {
    return [
      { label: localization.general.home, href: `${storeURL}` },
      ...(breadcrumbs.length > 0
        ? breadcrumbs.map(({ name, urlKey }) => ({
            label: name,
            href: `${storeURL}/${urlKey}`,
          }))
        : [
            {
              label: categoryDetail?.name ?? urlKey,
              href: `${storeURL}/${urlKey}`,
            },
          ]),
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
