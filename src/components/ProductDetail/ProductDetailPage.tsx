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
  const [displayBreadcrumbs, setDisplayBreadcrumbs] = useState<
    BreadcrumbItem[]
  >([]);
  const [isProductDetailLoading, setIsProductDetailLoading] = useState(true);
  const [baseProduct, setBaseProduct] =
    useState<ProductAPI.ProductDetailsResult>(
      {} as ProductAPI.ProductDetailsResult
    );
  const [recentlyViewProducts, setRecentlyViewProducts] = useState<
    ProductAPI.Product[] | null
  >([]);
  const [baseProductRelatedProducts, setBaseProductRelatedProducts] = useState<
    ProductAPI.Product[] | null
  >([]);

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
        : [{ label: baseProduct?.name ?? productName }];

      setDisplayBreadcrumbs([
        { label: localization.general.home, href: `${storeURL}` },
        ...productBreadcrumbItems,
      ]);
    },
    [storeURL, baseProduct?.name, localization.general.home]
  );

  const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
    <Link {...props} />
  );

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const productData = await fetchProductDetail({ urlKey: productSku });

        if (productData) {
          setBaseProduct(productData);
          addProductToCookie(
            productData.id,
            productData.sku,
            recentlyProductsSettings.lifetime
          );
        }
      } catch (error) {
        console.error("Error fetching Product Details:", error);
      } finally {
        setIsProductDetailLoading(false);
      }
    };

    fetchProductData();
  }, [productSku, recentlyProductsSettings.lifetime]);

  useEffect(() => {
    const fetchRelatedProductsData = async () => {
      if (!baseProduct.sku) return; // Ensure we have the product data first
      try {
        const relatedProductsData = await fetchRelatedProducts({
          sku: baseProduct.sku,
        });
        setBaseProductRelatedProducts(relatedProductsData);
      } catch (error) {
        console.error("Error fetching Related Products:", error);
      }
    };

    fetchRelatedProductsData();
  }, [baseProduct]);

  useEffect(() => {
    const fetchBreadcrumbData = async () => {
      if (!baseProduct.sku || !categoryId) return;
      try {
        const productBreadcrumbData = await fetchProductBreadcrumbDetail({
          categoryId: Number(categoryId),
          sku: baseProduct.sku,
        });
        getBreadcrumbItems(
          productBreadcrumbData?.data ?? null,
          baseProduct.name ?? productSku
        );
      } catch (error) {
        console.error("Error fetching Breadcrumb Data:", error);
      }
    };

    fetchBreadcrumbData();
  }, [baseProduct, categoryId, getBreadcrumbItems, productSku]);

  useEffect(() => {
    const fetchRecentlyViewedProducts = async () => {
      if (!baseProduct.id || !recentlyProductsSettings.maxProducts) return;
      try {
        const retrieveProductData = getRecentlyViewProductData(
          baseProduct.id,
          recentlyProductsSettings.maxProducts
        );
        if (retrieveProductData.length > 0) {
          const recentlyProducts = await fetchRecentlyViewProducts({
            productData: retrieveProductData,
          });
          setRecentlyViewProducts(recentlyProducts);
        }
      } catch (error) {
        console.error("Error fetching Recently Viewed Products:", error);
      }
    };

    fetchRecentlyViewedProducts();
  }, [baseProduct, recentlyProductsSettings.maxProducts]);

  if (!isProductDetailLoading && !Object.keys(baseProduct).length) {
    return <NotFound />;
  }

  return (
    <>
      <BreadCrumbSchema breadcrumbs={displayBreadcrumbs} />
      <ProductSchema productDetails={baseProduct} />
      {isProductDetailLoading ? (
        <ProductDetailsSkeleton />
      ) : (
        <>
          <Breadcrumb
            LinkComponent={BreadcrumbLink}
            items={displayBreadcrumbs}
          />
          <ProductDetailContainer
            baseProduct={baseProduct}
            baseProductRelatedProducts={baseProductRelatedProducts ?? []}
          />
        </>
      )}
      <RecentlyViewProducts
        recentlyViewProducts={recentlyViewProducts ?? []}
        isRecentlyViewProductsLoading={isProductDetailLoading}
      />
    </>
  );
};

export default ProductDetailPage;
