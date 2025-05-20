"use client";

import {
  fetchProductBreadcrumbDetail,
  fetchProductDetail,
  fetchRecentlyViewProducts,
  fetchRelatedProducts,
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
import {
  addProductToCookie,
  getRecentlyViewProductData,
} from "@/utils/recentlyProducts";
import { useSetting } from "@/contexts/SettingContext";
import RecentlyViewProducts from "../ProductList/RecentlyViewProducts";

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

  const [baseProductRelatedProductStates, setBaseProductRelatedProductStates] =
    useState<{
      baseProductRelatedProducts: ProductAPI.Product[] | null;
      isLoading: boolean;
    }>({ baseProductRelatedProducts: [], isLoading: true });

  const [recentlyProductStates, setRecentlyProductStates] = useState<{
    recentlyProducts: ProductAPI.Product[] | null;
    isLoading: boolean;
  }>({ recentlyProducts: null, isLoading: true });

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
        : [{ label: baseProductStates.baseProduct?.name ?? productName }];

      return [
        { label: localization.general.home, href: `${storeURL}` },
        ...productBreadcrumbItems,
      ];
    },
    [storeURL, baseProductStates.baseProduct?.name, localization.general.home]
  );

  const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
    <Link {...props} />
  );

  const retrieveProductData = useMemo(
    () =>
      getRecentlyViewProductData(
        productSku,
        recentlyProductsSettings.maxProducts
      ),
    [productSku, recentlyProductsSettings.maxProducts]
  );

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const productData = await fetchProductDetail({ urlKey: productSku });
        if (!productData) {
          setBaseProductStates((prev) => ({ ...prev, isLoading: false }));
          setBaseProductRelatedProductStates((prev) => ({
            ...prev,
            isLoading: false,
          }));
          setRecentlyProductStates((prev) => ({ ...prev, isLoading: false }));
          return;
        }
        addProductToCookie(
          productData.id,
          productData.sku,
          recentlyProductsSettings.lifetime
        );
        await fetchProductBreadcrumbDetail({
          categoryId: Number(categoryId),
          sku: productData.sku,
        }).then((breadcrumbResponse) => {
          setBaseProductStates({
            baseProduct: productData,
            breadcrumbs: getBreadcrumbItems(
              breadcrumbResponse?.data ?? null,
              productData.name ?? productSku
            ),
            isLoading: false,
          });
        });

        await fetchRelatedProducts({
          sku: productSku,
        }).then((relatedProductsResponse) => {
          setBaseProductRelatedProductStates({
            baseProductRelatedProducts: relatedProductsResponse,
            isLoading: false,
          });
        });

        if (retrieveProductData.length > 0) {
          await fetchRecentlyViewProducts({
            productData: retrieveProductData,
          }).then((recentlyProductResponse) => {
            setRecentlyProductStates({
              isLoading: false,
              recentlyProducts: recentlyProductResponse,
            });
          });
        }
      } catch (error) {
        console.error("Error fetching Product Details:", error);
      } finally {
        setBaseProductStates((prev) => ({ ...prev, isLoading: false }));
        setBaseProductRelatedProductStates((prev) => ({
          ...prev,
          isLoading: false,
        }));
        setRecentlyProductStates((prev) => ({ ...prev, isLoading: false }));
      }
    };

    fetchProductData();
  }, [
    categoryId,
    getBreadcrumbItems,
    productSku,
    recentlyProductsSettings.lifetime,
    recentlyProductsSettings.maxProducts,
    retrieveProductData,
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
          <ProductDetailContainer
            baseProduct={baseProductStates.baseProduct}
            baseProductRelatedProducts={
              baseProductRelatedProductStates.baseProductRelatedProducts ?? []
            }
            isBaseProductRelatedProductsLoading={
              baseProductRelatedProductStates.isLoading
            }
          />
        </>
      )}
      <RecentlyViewProducts
        recentlyViewProducts={recentlyProductStates.recentlyProducts ?? []}
        isRecentlyViewProductsLoading={recentlyProductStates.isLoading}
      />
    </>
  );
};

export default ProductDetailPage;
