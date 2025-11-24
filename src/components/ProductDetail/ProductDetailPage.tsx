"use client";

import { API_ROUTES } from "@/constants/apiRoutes";
import { useLocalization } from "@/contexts/LocalizationContext";
import {
  BreadcrumbSchema,
  addUrlToLastBreadcrumb,
} from "headless-analytics-scripts";
import { BreadcrumbItem } from "@/types/productList.types";
import { ProductAPI } from "headless-api-wrapper-types";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState, useRef } from "react";
import ProductDetailsSkeleton from "../ProductDetail/ProductDetailsSkeleton";
import { Breadcrumb } from "headless-ui-components/Utilities";
import Link from "next/link";
import ProductDetailContainer from "./ProductDetailContainer";
import NotFound from "@/app/[locale]/(ecommerce)/not-found";
import { addProductToCookie } from "@/utils/recentlyProducts";
import { useSetting } from "@/contexts/SettingContext";
import ProductDetailTabsSkeleton from "./ProductDetailTabsSkeleton";
import { fetchClient } from "@/lib/fetchClient";
import { buildHierarchicalBreadcrumbUrls } from "@/utils/breadcrumbUtils";
import { ProductBlockSkeleton } from "@/components/ProductBlock";

interface ProductDetailPageProps {
  urlKey: string;
}

interface ProductDetailState {
  baseProduct: ProductAPI.ProductDetailsResult;
  breadcrumbs: BreadcrumbItem[];
  isLoading: boolean;
  error: string | null;
}

const ProductDetailPage = ({ urlKey }: ProductDetailPageProps) => {
  // hooks initialization
  const { localization, storeURL } = useLocalization();
  const searchParams = useSearchParams();
  const { recentlyProductsSettings } = useSetting();

  // Ref to track if data has been fetched to prevent duplicate calls
  const hasFetchedDataRef = useRef(false);

  // state initialization
  const [productDetailState, setProductDetailState] =
    useState<ProductDetailState>({
      baseProduct: {} as ProductAPI.ProductDetailsResult,
      breadcrumbs: [],
      isLoading: true,
      error: null,
    });

  // Getters
  const categoryId = useMemo(
    () => searchParams.get("category_id") ?? "",
    [searchParams]
  );

  // Memoize breadcrumb generation to prevent infinite loops
  const getBreadcrumbItems = useCallback(
    (breadcrumbs: ProductAPI.BreadcrumbItem[] | null, productName: string) => {
      const { home } = localization.general;

      const productBreadcrumbItems: BreadcrumbItem[] = breadcrumbs?.length
        ? breadcrumbs.map(({ name }) => ({
            label: name,
          }))
        : [{ label: productName || urlKey }];

      const allBreadcrumbs = [{ label: home }, ...productBreadcrumbItems];

      // Build hierarchical URLs progressively
      return buildHierarchicalBreadcrumbUrls(allBreadcrumbs, storeURL);
    },
    [storeURL, localization.general.home]
  );

  const BreadcrumbLink = useCallback(
    (props: React.ComponentProps<typeof Link>) => <Link {...props} />,
    []
  );

  // Optimized data fetching with sequential loading using Next.js API routes
  useEffect(() => {
    // Prevent duplicate fetches
    if (hasFetchedDataRef.current) {
      return;
    }

    const fetchProductData = async () => {
      try {
        hasFetchedDataRef.current = true;

        // First fetch product details using Next.js API route
        const productDetails: ProductAPI.ProductDetailsResult =
          await fetchClient.endpoint(API_ROUTES.GET_PRODUCT_DETAILS).get({
            urlKey,
          });

        if (!productDetails) {
          setProductDetailState((prev) => ({
            ...prev,
            isLoading: false,
            error: "Product not found",
          }));
          return;
        }

        // Then fetch breadcrumbs using Next.js API route
        const breadcrumbsData: ProductAPI.ProductBreadcrumbsResult =
          await fetchClient.endpoint(API_ROUTES.GET_PRODUCT_BREADCRUMBS).get({
            categoryId,
            sku: productDetails.sku,
          });

        // Add product to cookie for recently viewed tracking
        addProductToCookie(
          productDetails.id,
          productDetails.sku,
          recentlyProductsSettings.lifetime
        );

        // Update state once with all data
        // TODO: Added MockData for Artist and Artwork Details
        setProductDetailState({
          baseProduct: {
            ...productDetails,
            artistDetails: {
              artistLogo:
                "/images/headless-artist-marketplace/images/Artwork_1.png",
              artistName: "Lisa Werkant",
              artistUrlKey: "lisa-werkant",
            } as ProductAPI.ArtistDetails,
            artworkDetails: {
              artworkImage:
                "/images/headless-artist-marketplace/images/Artwork_1.png",
              artworkTitle: "Artwork 1",
              artworkDescription: "This is a description of the artwork",
            } as ProductAPI.ArtworkDetails,
          },
          breadcrumbs: getBreadcrumbItems(
            breadcrumbsData?.data ?? null,
            productDetails.name ?? urlKey
          ),
          isLoading: false,
          error: null,
        });
      } catch (error) {
        setProductDetailState((prev) => ({
          ...prev,
          isLoading: false,
          error: `Failed to load product details: ${error}`,
        }));
      }
    };

    fetchProductData();
  }, [
    urlKey,
    categoryId,
    getBreadcrumbItems,
    recentlyProductsSettings.lifetime,
  ]);

  // Reset fetch flag when urlKey changes
  useEffect(() => {
    hasFetchedDataRef.current = false;
  }, [urlKey]);

  // Handle loading state
  if (productDetailState.isLoading) {
    return (
      <>
        <ProductDetailsSkeleton />
        <ProductDetailTabsSkeleton />
        <ProductBlockSkeleton length={6} />
        <ProductBlockSkeleton length={6} />
      </>
    );
  }

  // Handle error state
  if (
    productDetailState.error ||
    !Object.keys(productDetailState.baseProduct).length
  ) {
    return <NotFound />;
  }

  return (
    <>
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        breadcrumbs={addUrlToLastBreadcrumb(
          productDetailState.breadcrumbs,
          `${
            productDetailState.breadcrumbs[
              productDetailState.breadcrumbs.length - 2
            ]?.href
          }/${urlKey}`
        )}
      />
      <Breadcrumb
        LinkComponent={BreadcrumbLink}
        items={productDetailState.breadcrumbs}
      />
      <ProductDetailContainer
        baseProduct={productDetailState.baseProduct}
        breadcrumbs={productDetailState.breadcrumbs}
      />
    </>
  );
};

export default ProductDetailPage;
