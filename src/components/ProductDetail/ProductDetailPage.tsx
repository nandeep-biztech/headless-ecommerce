"use client";

import {
  fetchProductBreadcrumbDetail,
  fetchProductDetail,
} from "@/actions/productDetails";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import BreadCrumbSchema from "@/Schema/BreadCrumbSchema";
import ProductSchema from "@/Schema/ProductSchema";
import { BreadcrumbItem } from "@/types/productList.types";
import { generateRoute } from "@/utils/helpers";
import { ProductAPI } from "headless-api-wrapper-types";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import ProductDetailsSkeleton from "../ProductDetail/ProductDetailsSkeleton";
import { Breadcrumb } from "headless-ui-components/Utilities";
import Link from "next/link";
import ProductDetailContainer from "./ProductDetailContainer";
import NotFound from "@/app/[locale]/(ecommerce)/not-found";
import { addProductToCookie } from "@/utils/recentlyProducts";
import { useSetting } from "@/contexts/SettingContext";
import ProductDetailTabsSkeleton from "./ProductDetailTabsSkeleton";
import ProductSliderSkeleton from "../ProductSliderSkeleton";

interface ProductDetailPageProps {
  productSku: string;
}

const ProductDetailPage = ({ productSku }: ProductDetailPageProps) => {
  // hooks initialization
  const { localization, storeURL } = useLocalization();
  const searchParams = useSearchParams();
  const { recentlyProductsSettings } = useSetting();

  // state initialization
  const [baseProductStates, setBaseProductStates] = useState<{
    baseProduct: ProductAPI.ProductDetailsResult;
    breadcrumbs: BreadcrumbItem[];
    isLoading: boolean;
  }>({
    baseProduct: {} as ProductAPI.ProductDetailsResult,
    breadcrumbs: [],
    isLoading: true,
  });

  // Getters
  const categoryId = useMemo(
    () => searchParams.get("category_id") ?? "",
    [searchParams]
  );

  const getBreadcrumbItems = useCallback(
    (breadcrumbs: ProductAPI.BreadcrumbItem[] | null, productName: string) => {
      const lastBreadcrumbIndex = breadcrumbs?.length
        ? breadcrumbs.length - 1
        : -1;
      const productBreadcrumbItems: BreadcrumbItem[] = breadcrumbs?.length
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
        : [{ label: productName }];

      return [
        { label: localization.general.home, href: `${storeURL}` },
        ...productBreadcrumbItems,
      ];
    },
    [storeURL, localization.general.home]
  );

  const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
    <Link {...props} />
  );

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const productDetails = await fetchProductDetail({ urlKey: productSku });

        if (!productDetails) {
          setBaseProductStates((prev) => ({ ...prev, isLoading: false }));
          return;
        }

        const breadcrumbs = await fetchProductBreadcrumbDetail({
          categoryId: Number(categoryId),
          sku: productSku,
        });

        // Add product to cookie for recently viewed tracking
        addProductToCookie(
          productDetails.id,
          productDetails.sku,
          recentlyProductsSettings.lifetime
        );

        // Update base product states
        setBaseProductStates({
          baseProduct: productDetails,
          breadcrumbs: getBreadcrumbItems(
            breadcrumbs?.data ?? null,
            productDetails.name ?? productSku
          ),
          isLoading: false,
        });
      } catch (error) {
        console.error("Error fetching Product Details:", error);
      }
    };

    fetchProductData();
  }, [
    categoryId,
    productSku,
    getBreadcrumbItems,
    recentlyProductsSettings.lifetime,
    recentlyProductsSettings.maxProducts,
  ]);

  if (
    !baseProductStates.isLoading &&
    !Object.keys(baseProductStates.baseProduct).length
  ) {
    return <NotFound />;
  }

  return (
    <>
      <BreadCrumbSchema breadcrumbs={baseProductStates.breadcrumbs} />
      <ProductSchema productDetails={baseProductStates.baseProduct} />
      {baseProductStates.isLoading ? (
        <>
          <ProductDetailsSkeleton />
          <ProductDetailTabsSkeleton />
          <ProductSliderSkeleton length={6} />
          <ProductSliderSkeleton length={6} />
        </>
      ) : (
        <>
          <Breadcrumb
            LinkComponent={BreadcrumbLink}
            items={baseProductStates.breadcrumbs}
          />
          <ProductDetailContainer baseProduct={baseProductStates.baseProduct} />
        </>
      )}
    </>
  );
};

export default ProductDetailPage;
