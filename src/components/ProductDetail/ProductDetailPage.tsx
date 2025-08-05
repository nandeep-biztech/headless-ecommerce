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
import { addProductToCookie } from "@/utils/recentlyProducts";
import { useSetting } from "@/contexts/SettingContext";
import { useProductContext } from "@/contexts/ProductContext";

interface ProductDetailPageProps {
  productSku: string;
}

const ProductDetailPage = ({ productSku }: ProductDetailPageProps) => {
  // hooks initialization
  const { localization, storeURL } = useLocalization();
  const searchParams = useSearchParams();
  const { recentlyProductsSettings } = useSetting();
  const { setProductDetails } = useProductContext();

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
        // Use the consolidated API call
        const result = await fetchProductDetailWithDependencies(
          productSku,
          categoryId || undefined
        );

        if (!result.productDetails) {
          setBaseProductStates((prev) => ({ ...prev, isLoading: false }));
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

        setProductDetails({
          sku: result.productDetails.sku,
          name: result.productDetails.name,
          description: result.productDetails.customAttributes?.shortDescription,
          reviewCount: result.productDetails.reviewCount,
          additionalInformation: result.productDetails.additionalInformation,
        });
      } catch (error) {
        console.error("Error fetching Product Details:", error);
        setBaseProductStates((prev) => ({ ...prev, isLoading: false }));
      }
    };

    fetchProductData();
  }, [categoryId, recentlyProductsSettings.lifetime]);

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
    </>
  );
};

export default ProductDetailPage;
