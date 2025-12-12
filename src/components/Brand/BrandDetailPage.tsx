"use client";

import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import {
  BrandBanner,
  BrandProfileHeader,
  BrandTabs,
  BrandBannerSkeleton,
  BrandProfileHeaderSkeleton,
  BrandTabsSkeleton,
} from "@/components/Brand";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { useProductCard } from "@/hooks/useProductCard";
import {
  getBrandFeaturedProducts,
  getBrandDetail,
} from "@/headless-artist-marketplace/actions/brand";
import { ProductCardProps } from "headless-ui-components/Product";
import { ProductAPI } from "headless-api-wrapper-types";
import { useAppConfig } from "headless-ui-components/contexts";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useSetting } from "@/contexts/SettingContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN } from "@/constants";
import { findCategoryById } from "@/utils/category";
import { validateLocale } from "@/utils/currency";
import Cookies from "js-cookie";
import ProductListBreadcrumbsSkeleton from "../ProductList/Skeleton/ProductListBreadcrumbSkeleton";
import { BreadcrumbItem } from "@/types/productList.types";
import { buildHierarchicalBreadcrumbUrls } from "@/utils/breadcrumbUtils";
import Breadcrumb from "./Breadcrumb";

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
  const router = useRouter();
  const hasFetchedDataRef = useRef<boolean>(false);

  const [brandDetail, setBrandDetail] =
    useState<ArtistMarketplaceAPI.GetBrandDetailResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Prevent duplicate fetches
    if (hasFetchedDataRef.current) {
      return;
    }

    const fetchBrandDetail = async () => {
      try {
        hasFetchedDataRef.current = true;
        setIsLoading(true);
        setError(null);

        const response = await getBrandDetail({ urlKey });
        console.log("response", response);

        if (!response?.data) {
          setError("Brand not found");
          setIsLoading(false);
          return;
        }

        setBrandDetail(response.data);
      } catch (err) {
        console.error("Failed to fetch brand detail:", err);
        setError("Failed to load brand details");
      } finally {
        setIsLoading(false);
      }
    };

    fetchBrandDetail();
  }, [urlKey]);

  // Reset fetch flag when urlKey changes
  useEffect(() => {
    hasFetchedDataRef.current = false;
  }, [urlKey]);

  // Preload banner and profile images
  useEffect(() => {
    const defaultBannerImage =
      "/images/headless-artist-marketplace/images/brand_page_banner.jpg";
    const defaultProfileImage =
      "/images/headless-artist-marketplace/images/brand_page_profile_image.jpg";

    const preloadImage = (src: string) => {
      // Preload using link tag
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = src;
      document.head.appendChild(link);

      // Also preload using Image constructor as fallback
      const img = new Image();
      img.src = src;
    };

    // Preload default images immediately
    preloadImage(defaultBannerImage);
    preloadImage(defaultProfileImage);

    // Preload actual images from API when available
    if (brandDetail) {
      if (brandDetail.bannerImage) {
        preloadImage(brandDetail.bannerImage);
      }
      if (brandDetail.artist?.profileImage) {
        preloadImage(brandDetail.artist.profileImage);
      }
    }

    return () => {
      // Cleanup: remove link tags when component unmounts
      const links = document.querySelectorAll(
        `link[rel="preload"][as="image"][href="${defaultBannerImage}"], link[rel="preload"][as="image"][href="${defaultProfileImage}"]`
      );
      links.forEach((link) => {
        if (link.parentNode) {
          link.parentNode.removeChild(link);
        }
      });
    };
  }, [brandDetail]);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${pathname}`
      : `${storeURL}${pathname}`;

  const shareTitle = brandDetail
    ? `${brandDetail.artist.name} - Artist Profile`
    : "Artist Profile";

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
      router.push(url, { scroll: false });
    },
    [router]
  );

  const handleTabChange = useCallback(
    (value: string) => {
      router.push(pathname, { scroll: false });
      setActiveTab(value);
      // Clear all query params when tab changes
    },
    [router, pathname]
  );

  // Generate breadcrumbs
  const breadcrumbItems = useMemo((): BreadcrumbItem[] => {
    const { home } = localization.general;
    const brandName = brandDetail?.artist?.name || urlKey || "";

    const brandBreadcrumb: BreadcrumbItem[] = brandName
      ? [{ label: brandName }]
      : [];

    const allBreadcrumbs = [
      { label: home, href: storeURL },
      ...brandBreadcrumb,
    ];

    return buildHierarchicalBreadcrumbUrls(allBreadcrumbs, storeURL);
  }, [brandDetail, urlKey, localization.general.home, storeURL]);

  // Handle loading state
  if (isLoading) {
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
  if (error || !brandDetail) {
    return (
      <section className="branded-product mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
        <div className="text-center py-12">
          <p className="text-gray-500">{error || "Brand not found"}</p>
        </div>
      </section>
    );
  }

  return (
    <>
      {isLoading ? (
        <ProductListBreadcrumbsSkeleton
          className="border-t border-b bg-lightbg"
          length={2}
        />
      ) : (
        <Breadcrumb items={breadcrumbItems} />
      )}
      <section className="branded-product mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
        <BrandBanner brandDetail={brandDetail} />

        <BrandProfileHeader
          brandDetail={brandDetail}
          shareUrl={shareUrl}
          shareTitle={shareTitle}
        />

        <BrandTabs
          activeTab={activeTab}
          onTabChange={handleTabChange}
          brandDetail={brandDetail}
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
