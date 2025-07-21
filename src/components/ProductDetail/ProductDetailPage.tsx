"use client";

import { fetchProductDetailWithDependencies } from "@/actions/productDetails";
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
import {
  addProductToCookie,
  getRecentlyViewProductData,
} from "@/utils/recentlyProducts";
import { useSetting } from "@/contexts/SettingContext";
import RecentlyViewProducts from "../ProductList/RecentlyViewProducts";
import RelatedProducts from "./RelatedProducts";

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

  const [relatedProductStates, setRelatedProductStates] = useState<{
    relatedProducts: ProductAPI.Product[] | null;
    isLoading: boolean;
  }>({ relatedProducts: [], isLoading: true });

  const [recentlyProductStates, setRecentlyProductStates] = useState<{
    recentlyProducts: ProductAPI.Product[] | null;
    isLoading: boolean;
  }>({
    recentlyProducts: null,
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
        // Get recently viewed product data for the API call
        const retrieveProductData = getRecentlyViewProductData(
          productSku,
          recentlyProductsSettings.maxProducts
        );

        // Use the consolidated API call
        const result = await fetchProductDetailWithDependencies(
          productSku,
          categoryId || undefined,
          retrieveProductData.length > 0 ? retrieveProductData : undefined
        );

        if (!result.productDetails) {
          setBaseProductStates((prev) => ({ ...prev, isLoading: false }));
          setRelatedProductStates((prev) => ({
            ...prev,
            isLoading: false,
          }));
          setRecentlyProductStates((prev) => ({ ...prev, isLoading: false }));
          return;
        }

        // Add product to cookie for recently viewed tracking
        addProductToCookie(
          result.productDetails.id,
          result.productDetails.sku,
          recentlyProductsSettings.lifetime
        );

        // Update base product states
        setBaseProductStates({
          baseProduct: result.productDetails,
          breadcrumbs: getBreadcrumbItems(
            result.breadcrumbs?.data ?? null,
            result.productDetails.name ?? productSku
          ),
          isLoading: false,
        });

        // Update related products states
        setRelatedProductStates({
          relatedProducts: result.relatedProducts ?? [],
          isLoading: false,
        });

        // Update recently viewed products states
        setRecentlyProductStates({
          recentlyProducts: result.recentlyViewedProducts ?? [],
          isLoading: false,
        });
      } catch (error) {
        console.error("Error fetching Product Details:", error);
        // Ensure all loading states are set to false on error
        setBaseProductStates((prev) => ({ ...prev, isLoading: false }));
        setRelatedProductStates((prev) => ({ ...prev, isLoading: false }));
        setRecentlyProductStates((prev) => ({ ...prev, isLoading: false }));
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
        <ProductDetailsSkeleton />
      ) : (
        <>
          <Breadcrumb
            LinkComponent={BreadcrumbLink}
            items={baseProductStates.breadcrumbs}
          />
          <ProductDetailContainer baseProduct={baseProductStates.baseProduct} />
        </>
      )}
      <RelatedProducts
        relatedProductsTitle={localization.products.relatedProducts}
        relatedProducts={relatedProductStates.relatedProducts ?? []}
        isRelatedProductsLoading={relatedProductStates.isLoading}
      />
      <RecentlyViewProducts
        recentlyViewProducts={recentlyProductStates.recentlyProducts ?? []}
        isRecentlyViewProductsLoading={recentlyProductStates.isLoading}
      />
    </>
  );
};

export default ProductDetailPage;
