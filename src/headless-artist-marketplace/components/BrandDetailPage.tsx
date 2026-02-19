"use client";

import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import {
  BrandBanner,
  BrandProfileHeader,
  BrandBannerSkeleton,
  BrandProfileHeaderSkeleton,
  BrandTabsSkeleton,
} from "headless-artist-marketplace/Brand";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { useProductCard } from "@/hooks/useProductCard";
import { getBrandFeaturedProducts } from "@/headless-artist-marketplace/actions/brand";
import { ProductCardProps } from "headless-ui-components/Product";
import { ProductAPI } from "headless-api-wrapper-types";
import { useAppConfig } from "headless-ui-components/contexts";
import { usePathname, useSearchParams } from "next/navigation";
import { useSetting } from "@/contexts/SettingContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSEODetails } from "@/hooks/useSEODetails";
import { PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN } from "@/constants";
import { findCategoryById } from "@/utils/category";
import { validateLocale } from "@/utils/currency";
import Cookies from "js-cookie";
import ProductListBreadcrumbsSkeleton from "@/components/ProductList/Skeleton/ProductListBreadcrumbSkeleton";
import { BreadcrumbItem } from "@/types/productList.types";
import { buildHierarchicalBreadcrumbUrls } from "@/utils/breadcrumbUtils";
import BrandTabs from "./BrandTabs";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import NotFound from "@/app/[locale]/(ecommerce)/not-found";
import { useScrollTop } from "@/hooks/useScrollTop";
import { Breadcrumb } from "headless-ui-components/Utilities/Breadcrumb";
import Link from "next/link";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

interface BrandDetailPageProps {
  urlKey: string;
}

const BrandDetailPage = ({ urlKey }: BrandDetailPageProps) => {
  const { ImageComponent, LinkComponent, storeURL, localization } =
    useAppConfig();
  const [activeTab, setActiveTab] = useState("shop-products");
  const { getDefaultConfig } = useProductCard("product-list");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { currencySettings } = useSetting();
  const { locale } = useLocalization();
  const { setSEODetails } = useSEODetails();
  const hasFetchedDataRef = useRef<boolean>(false);
  const { handleScrollToTop } = useScrollTop();

  const [brandDetailState, setBrandDetailState] = useState<{
    brandDetail: ArtistMarketplaceAPI.GetBrandDetailResult | null;
    isLoading: boolean;
    isNotFound: boolean;
  }>({
    brandDetail: null,
    isLoading: true,
    isNotFound: false,
  });

  useEffect(() => {
    // Prevent duplicate fetches
    if (hasFetchedDataRef.current) {
      return;
    }
    const fetchBrandDetail = async () => {
      try {
        hasFetchedDataRef.current = true;
        setBrandDetailState((prev) => ({
          ...prev,
          isLoading: true,
        }));

        const response: ArtistMarketplaceAPI.GetBrandDetailResponse =
          await fetchClient
            .endpoint(API_ROUTES.GET_BRAND_DETAIL)
            .get({ urlKey });

        if (response?.message === "NOT_FOUND") {
          setBrandDetailState((prev) => ({
            ...prev,
            isNotFound: true,
          }));
          return;
        }

        setBrandDetailState((prev) => ({
          ...prev,
          brandDetail: response?.data ?? null,
          isLoading: false,
        }));
      } catch (err) {
        console.error("Failed to fetch brand detail:", err);
      } finally {
        setBrandDetailState((prev) => ({
          ...prev,
          isLoading: false,
        }));
      }
    };

    fetchBrandDetail();
  }, [urlKey]);

  // Reset fetch flag when urlKey changes
  useEffect(() => {
    hasFetchedDataRef.current = false;
  }, [urlKey]);

  // Set SEO details when brand detail is available
  useEffect(() => {
    if (brandDetailState.brandDetail) {
      setSEODetails({
        metaTitle:
          brandDetailState.brandDetail.metaTitle ||
          brandDetailState.brandDetail.artist.name ||
          "",
        metaDescription:
          brandDetailState.brandDetail.metaDescription ||
          brandDetailState.brandDetail.artist.name ||
          "",
        metaKeywords:
          brandDetailState.brandDetail.metaKeywords ||
          brandDetailState.brandDetail.artist.name ||
          "",
        robots: brandDetailState.brandDetail.defaultRobots.toLowerCase(),
      });
    }
  }, [brandDetailState.brandDetail, setSEODetails]);

  const productCardConfig = useCallback(
    (product: ProductAPI.Product): ProductCardProps => ({
      ImageComponent: ImageComponent,
      LinkComponent: LinkComponent,
      ...getDefaultConfig(product),
    }),
    [getDefaultConfig]
  );

  const changeUrl = useCallback(
    (url: string) => {
      window.history.pushState(null, "", `${decodeURI(url)}`);
      handleScrollToTop("brand-list-layout");
    },
    [handleScrollToTop]
  );

  const handleTabChange = useCallback(
    (value: string) => {
      window.history.pushState(null, "", `${decodeURI(pathname)}`);
      setActiveTab(value);
    },
    [pathname]
  );

  // Generate breadcrumbs - must be called before any conditional returns
  const breadcrumbItems = useMemo((): BreadcrumbItem[] => {
    const { home } = localization.general;
    const brandName =
      brandDetailState.brandDetail?.artist?.name || urlKey || "";

    const brandBreadcrumb: BreadcrumbItem[] = brandName
      ? [{ label: brandName }]
      : [];

    const allBreadcrumbs = [
      { label: home, href: storeURL },
      ...brandBreadcrumb,
    ];

    return buildHierarchicalBreadcrumbUrls(allBreadcrumbs, storeURL);
  }, [
    brandDetailState.brandDetail,
    urlKey,
    localization.general.home,
    storeURL,
  ]);

  // Handle loading state
  if (brandDetailState.isLoading) {
    return (
      <>
        <ProductListBreadcrumbsSkeleton
          className="border-t border-b bg-lightbg"
          length={2}
        />
        <section className="branded-product mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
          <BrandBannerSkeleton />
          <BrandProfileHeaderSkeleton />
          <BrandTabsSkeleton />
        </section>
      </>
    );
  }

  // Handle error state
  if (
    brandDetailState.isNotFound ||
    !brandDetailState.brandDetail ||
    Object.keys(brandDetailState.brandDetail ?? {}).length === 0
  ) {
    return <NotFound />;
  }

  return (
    <>
      {brandDetailState.isLoading ? (
        <ProductListBreadcrumbsSkeleton
          className="border-t border-b bg-lightbg"
          length={2}
        />
      ) : (
        <Breadcrumb
          items={breadcrumbItems}
          LinkComponent={BreadcrumbLink}
          breadcrumbWrapperClassName="border-t border-b bg-lightbg"
        />
      )}
      <section className="branded-product mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
        <BrandBanner brandDetail={brandDetailState.brandDetail} />

        <BrandProfileHeader
          brandDetail={brandDetailState.brandDetail}
          shareUrl={
            typeof window !== "undefined"
              ? `${window.location.origin}${pathname}`
              : `${storeURL}${pathname}`
          }
          shareTitle={brandDetailState.brandDetail?.artist?.name ?? ""}
        />

        <BrandTabs
          activeTab={activeTab}
          onTabChange={handleTabChange}
          brandDetail={brandDetailState.brandDetail}
          productCardConfig={productCardConfig}
          getBrandFeaturedProducts={getBrandFeaturedProducts}
          searchParams={searchParams}
          currencySettings={currencySettings}
          locale={locale}
          productListInitialCategoriesShown={
            PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN
          }
          changeUrl={changeUrl}
          findCategoryById={findCategoryById}
          validateLocale={validateLocale}
          defaultCurrency={Cookies.get("CURRENT_CURRENCY")}
        />
      </section>
    </>
  );
};

export default BrandDetailPage;
