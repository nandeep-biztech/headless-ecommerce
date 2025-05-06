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

interface ProductDetailPageProps {
  productSku: string;
}

const ProductDetailPage = ({ productSku }: ProductDetailPageProps) => {
  const { localization, storeURL } = useLocalization();
  const searchParams = useSearchParams();
  const categoryId = useMemo(
    () => searchParams.get("category_id") ?? "",
    [searchParams]
  );
  const [displayBreadcrumbs, setDisplayBreadcrumbs] = useState<
    BreadcrumbItem[]
  >([]);
  const [isProductDetailLoading, setIsProductDetailLoading] = useState(true);
  const [baseProduct, setBaseProduct] =
    useState<ProductAPI.ProductDetailsResult>(
      {} as ProductAPI.ProductDetailsResult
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
          const productBreadcrumbData = await fetchProductBreadcrumbDetail({
            categoryId: Number(categoryId),
            sku: productData.sku,
          });
          getBreadcrumbItems(
            productBreadcrumbData?.data ?? null,
            productData.name ?? productSku
          );
        }
      } catch (error) {
        console.error("Error fetching Product Details:", error);
      } finally {
        setIsProductDetailLoading(false);
      }
    };
    fetchProductData();
  }, [productSku]);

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
          <ProductDetailContainer baseProduct={baseProduct} />
        </>
      )}
    </>
  );
};

export default ProductDetailPage;
