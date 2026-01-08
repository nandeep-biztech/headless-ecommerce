"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback, memo } from "react";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { getArtworkDetail } from "@/headless-artist-marketplace/actions/artwork";
import { ProductAPI } from "headless-api-wrapper-types";
import { useAppConfig } from "headless-ui-components/contexts";
import { ProductCard, ProductCardProps } from "headless-ui-components/Product";
import { useProductCard } from "@/hooks/useProductCard";
import { useLazyLoadingList } from "@/hooks/useLazyLoadingList";
import { usePathname } from "next/navigation";
import { useSEODetails } from "@/hooks/useSEODetails";
import {
  Breadcrumb,
  StickyShareButtons,
} from "headless-ui-components/Utilities";
import { BreadcrumbItem } from "@/types/productList.types";
import Link from "next/link";
import ArtworkDetailSkeleton from "@/headless-artist-marketplace/components/ArtworkDetailSkeleton";
import ArtworkProductGridSkeleton from "@/headless-artist-marketplace/components/ArtworkProductGridSkeleton";
import NotFound from "@/app/[locale]/(ecommerce)/not-found";

const ProductCardItem = memo(
  ({
    product,
    productCardConfig,
  }: {
    product: ProductAPI.Product;
    productCardConfig: (product: ProductAPI.Product) => ProductCardProps;
  }) => {
    const config = useMemo(
      () => productCardConfig(product),
      [product, productCardConfig]
    );

    return (
      <div>
        <ProductCard
          {...config}
          product={product}
          cardTheme="artistMarketplace"
          isArtistMarketPlaceEnabled={true}
        />
      </div>
    );
  }
);

ProductCardItem.displayName = "ProductCardItem";

interface Props {
  isVisible: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
  urlKey: string;
  artworkUrlKey: string;
}

const ArtworkDetailContainer = ({
  isVisible,
  ref,
  urlKey,
  artworkUrlKey,
}: Props) => {
  // Pagination constants
  const ITEMS_PER_PAGE = 8;

  const { ImageComponent, LinkComponent, storeURL, localization } =
    useAppConfig();
  const { getDefaultConfig } = useProductCard("product-list");
  const pathname = usePathname();
  const { setSEODetails } = useSEODetails();

  const [artworkDetail, setArtworkDetail] =
    useState<ArtistMarketplaceAPI.ArtworkDetail | null>(null);
  const [products, setProducts] = useState<ProductAPI.Product[]>([]);
  const [pagination, setPagination] = useState<{
    total: number;
    currentPage: number;
    hasMore: boolean;
  }>({
    total: 0,
    currentPage: 1,
    hasMore: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  const isFetchingRef = useRef(false);

  const productCardConfig = useCallback(
    (product: ProductAPI.Product): ProductCardProps => ({
      ImageComponent: ImageComponent,
      LinkComponent: LinkComponent,
      ...getDefaultConfig(product),
    }),
    [getDefaultConfig, ImageComponent, LinkComponent]
  );

  const fetchArtworkDetail = useCallback(
    async (page: number = 1, append: boolean = false) => {
      if (isFetchingRef.current || !urlKey || !artworkUrlKey) {
        return;
      }

      isFetchingRef.current = true;

      try {
        if (append) {
          setIsLoadingMore(true);
        } else {
          setIsLoading(true);
        }

        const response = await getArtworkDetail({
          urlKey: urlKey,
          artworkUrlKey: artworkUrlKey,
          popUp: false,
          page,
          limit: ITEMS_PER_PAGE,
        });

        if (response?.data) {
          // Set artwork detail only on first load
          if (!append && response.data.artworkDetail?.[0]) {
            setArtworkDetail(response.data.artworkDetail[0]);
          }

          const fetchedProducts = response.data.products || [];
          const paginationData = response.data.pagination;

          // Update products - append or replace
          setProducts((prev) => {
            if (!append) {
              setIsDataLoaded(true);
              return fetchedProducts;
            }

            // Filter out duplicates when appending
            const existingIds = new Set(
              prev.map((p: ProductAPI.Product) => p.id)
            );
            const uniqueNewProducts = fetchedProducts.filter(
              (p: ProductAPI.Product) => !existingIds.has(p.id)
            );

            return [...prev, ...uniqueNewProducts];
          });

          // Calculate hasMore based on pagination
          const total = paginationData?.total || 0;
          const currentPage = paginationData?.currentPage || page;
          const limit = paginationData?.limit || ITEMS_PER_PAGE;
          const hasMore = currentPage * limit < total;

          setPagination({
            total,
            currentPage,
            hasMore,
          });
        }
      } catch (err) {
        console.error("Failed to fetch artwork detail:", err);
      } finally {
        isFetchingRef.current = false;
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    [urlKey, artworkUrlKey]
  );

  useEffect(() => {
    setArtworkDetail(null);
    setProducts([]);
    setPagination({ total: 0, currentPage: 1, hasMore: false });
    setIsDataLoaded(false);

    if (isVisible && urlKey && artworkUrlKey) {
      fetchArtworkDetail(1, false);
    }
  }, [urlKey, artworkUrlKey, isVisible, fetchArtworkDetail]);

  // Load more products when scrolling
  const handleLoadMore = useCallback(() => {
    if (
      isFetchingRef.current ||
      isLoadingMore ||
      isLoading ||
      !pagination.hasMore
    ) {
      return;
    }

    const nextPage = pagination.currentPage + 1;
    fetchArtworkDetail(nextPage, true);
  }, [pagination, isLoadingMore, isLoading, fetchArtworkDetail]);

  // Setup lazy loading hook
  const { setSentinelRef } = useLazyLoadingList({
    onLoadMore: handleLoadMore,
    hasMore: pagination.hasMore,
    isLoading: isLoading,
    isLoadingMore: isLoadingMore,
    isDisabled: false,
    rootMargin: "300px",
    threshold: 0.1,
  });

  const shareUrl = useMemo(() => {
    return typeof window !== "undefined"
      ? `${window.location.origin}${pathname}`
      : `${storeURL}${pathname}`;
  }, [pathname, storeURL]);

  const shareTitle = useMemo(() => {
    return artworkDetail ? `${artworkDetail.artworkName} - Artwork` : "Artwork";
  }, [artworkDetail]);

  // Create BreadcrumbLink component
  const BreadcrumbLink = useCallback(
    (props: React.ComponentProps<typeof Link>) => <Link {...props} />,
    []
  );

  // Generate breadcrumb items
  const breadcrumbItems = useMemo(() => {
    const { home } = localization.general;
    const items: BreadcrumbItem[] = [{ label: home, href: storeURL }];

    if (artworkDetail) {
      // Construct artist URL from pathname by removing the artwork segment
      const artistUrl = pathname.replace(/\/artwork\/[^/]+$/, "");

      // Add artist breadcrumb
      items.push({
        label: artworkDetail.artistName,
        href: artistUrl,
      });

      // Add artwork breadcrumb (current page, no href)
      items.push({
        label: artworkDetail.artworkName,
      });
    }

    return items;
  }, [artworkDetail, localization.general.home, storeURL, pathname]);

  // Set SEO details when artwork detail is loaded
  useEffect(() => {
    if (artworkDetail && isDataLoaded) {
      const title = `${artworkDetail.artworkName} by ${artworkDetail.artistName} | Artist Marketplace`;
      const description = artworkDetail.artistDescription
        ? artworkDetail.artistDescription.substring(0, 160)
        : `Discover ${artworkDetail.artworkName} by ${artworkDetail.artistName}. Browse ${artworkDetail.numberOfArtworks} designs and shop related products.`;

      setSEODetails({
        metaTitle: title,
        metaDescription: description,
        metaKeywords: `${artworkDetail.artworkName}, ${artworkDetail.artistName}, artwork, artist marketplace, design`,
      });
    }
  }, [artworkDetail, isDataLoaded, setSEODetails]);

  if (isLoading) {
    return <ArtworkDetailSkeleton ref={ref} />;
  }

  if (!artworkDetail) {
    return <NotFound />;
  }

  return (
    <div ref={ref} className="relative min-h-[400px]">
      <div
        className={`transition-opacity duration-700 ease-in-out ${
          isDataLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Breadcrumb */}
        {artworkDetail && (
          <Breadcrumb
            LinkComponent={BreadcrumbLink}
            items={breadcrumbItems}
            breadcrumbWrapperClassName="border-t border-b bg-lightbg"
          />
        )}
        <div className="min-h-screen bg-white relative">
          <div className="design-icon-graphic hidden lg:block absolute top-[-20px] right-0 w-[170px] h-[170px]">
            <ImageComponent
              src="/images/headless-artist-marketplace/images/design-icon-graphic.png"
              alt="Design Icon Graphic"
              width={170}
              height={170}
              className="w-[170px] h-auto"
            />
          </div>
          <div className="container container-small mx-auto px-4 py-7 md:py-10 !pb-0 mb-0">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 lg:items-center mb-[20px] lg:mb-[54px] 2xl:mb-[70px]">
              {/* Left Section - Large Artwork */}
              <div className="w-full lg:w-[48%] bg-gray-100 flex items-center justify-center rounded-2xl">
                <div className="w-full h-full">
                  <ImageComponent
                    className="w-full h-[350px] md:h-[600px] object-cover rounded-2xl"
                    src={artworkDetail.thumbnail}
                    alt={artworkDetail.artworkName}
                    width={500}
                    height={600}
                  />
                </div>
              </div>

              {/* Right Section - Product Details */}
              <div className="w-full lg:w-[52%] ps-0 lg:ps-4 xl:ps-14">
                {/* Header */}
                <h1 className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] font-bold mb-2 text-left leading-[1.2]">
                  {artworkDetail.artworkName}
                </h1>
                <div className="flex items-start justify-between mb-3 lg:mb-7">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-12 h-12 rounded-full flex-shrink-0">
                      <ImageComponent
                        src={artworkDetail.profileImage}
                        className="rounded-full shadow-lg object-cover "
                        title={artworkDetail.artistName}
                        alt={artworkDetail.artistName}
                        width={100}
                        height={100}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-600">
                        {localization.general.by}{" "}
                        <LinkComponent
                          href={`/${artworkDetail.brandPageUrlKey}`}
                          className="text-primary font-semibold underline"
                        >
                          {artworkDetail.artistName}
                        </LinkComponent>
                      </p>
                      <p className="text-sm font-semibold">
                        {artworkDetail.numberOfArtworks}{" "}
                        {localization.general.designs}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                {artworkDetail.artistDescription && (
                  <div className="mb-6 max-w-[700px]">
                    <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                      {artworkDetail.artistDescription}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Product Grid Section */}
            {products.length > 0 && (
              <div className="mb-8">
                <h2 className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] font-bold mb-5 text-left leading-[1.2] ">
                  {localization.general.shopProducts.replace(
                    "{total}",
                    pagination.total.toString()
                  )}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 2xl:grid-cols-4 gap-7">
                  {products.map((product: ProductAPI.Product) => (
                    <ProductCardItem
                      key={product.id}
                      product={product}
                      productCardConfig={productCardConfig}
                    />
                  ))}
                </div>

                {/* Sentinel element for infinite scroll */}
                {pagination.hasMore && !isLoadingMore && (
                  <div
                    ref={setSentinelRef}
                    className="h-1 w-full"
                    aria-hidden="true"
                  />
                )}

                {/* Loading skeleton for "load more" state */}
                {isLoadingMore && (
                  <ArtworkProductGridSkeleton count={4} className="mt-7" />
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <StickyShareButtons
        url={shareUrl}
        title={shareTitle}
        description={artworkDetail.artistDescription}
        image={artworkDetail.thumbnail}
      />

      {/* Initial loading overlay */}
      {!isDataLoaded && (
        <ArtworkDetailSkeleton className="absolute inset-0 z-10" />
      )}
    </div>
  );
};

export default ArtworkDetailContainer;

