"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback, memo } from "react";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { getArtworkDetail } from "@/headless-artist-marketplace/actions/artwork";
import { ProductAPI } from "headless-api-wrapper-types";
import { useAppConfig } from "headless-ui-components/contexts";
import { ProductCard, ProductCardProps } from "headless-ui-components/Product";
import { useProductCard } from "@/hooks/useProductCard";
import { useLazyLoadingList } from "@/hooks/useLazyLoadingList";
import * as Popover from "@radix-ui/react-popover";
import { SocialMediaSharable } from "headless-ui-components/ProductDetails";
import { usePathname } from "next/navigation";
import { Breadcrumb } from "headless-ui-components/Utilities";
import { BreadcrumbItem } from "@/types/productList.types";
import Link from "next/link";

// Memoized ProductCardItem to prevent unnecessary re-renders of existing cards
// When new products are loaded, only new ProductCardItems will render
// Existing ones will skip re-render if product reference is unchanged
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
          showRatings={false}
        />
      </div>
    );
  }
);

ProductCardItem.displayName = "ProductCardItem";

interface Props {
  isVisible: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
  hasFetchedRef: React.RefObject<boolean>;
  urlKey: string;
  artworkUrlKey: string;
}

const ArtworkDetailContainer = ({
  isVisible,
  ref,
  hasFetchedRef,
  urlKey,
  artworkUrlKey,
}: Props) => {
  // Pagination constants
  const ITEMS_PER_PAGE = 8;

  const { ImageComponent, LinkComponent, storeURL, localization } = useAppConfig();
  const { getDefaultConfig } = useProductCard("product-list");
  const pathname = usePathname();

  const [artworkDetail, setArtworkDetail] = useState<ArtistMarketplaceAPI.ArtworkDetail | null>(null);
  const [products, setProducts] = useState<ProductAPI.Product[]>([]);
  const [pagination, setPagination] = useState<{ total: number; currentPage: number; hasMore: boolean }>({
    total: 0,
    currentPage: 1,
    hasMore: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isFetchingRef = useRef(false);

  const productCardConfig = useCallback(
    (product: ProductAPI.Product): ProductCardProps => ({
      ImageComponent: ImageComponent,
      LinkComponent: LinkComponent,
      ...getDefaultConfig(product),
      showRatings: false,
      showShopNowButton: false,
      showWishlistButton: false,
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
        setError(null);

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
            const existingIds = new Set(prev.map((p: ProductAPI.Product) => p.id));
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
        } else {
          if (!append) {
            setError("Artwork not found");
          }
        }
      } catch (err) {
        console.error("Failed to fetch artwork detail:", err);
        if (!append) {
          setError("Failed to load artwork details");
        }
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
    setError(null);

    if (hasFetchedRef.current) {
      hasFetchedRef.current = false;
    }

    if (isVisible && urlKey && artworkUrlKey) {
      hasFetchedRef.current = true;
      fetchArtworkDetail(1, false);
    }
  }, [urlKey, artworkUrlKey, isVisible, fetchArtworkDetail, hasFetchedRef]);

  useEffect(() => {
    if (isVisible && !hasFetchedRef.current && urlKey && artworkUrlKey) {
      hasFetchedRef.current = true;
      fetchArtworkDetail(1, false);
    }
  }, [isVisible, hasFetchedRef, fetchArtworkDetail, urlKey, artworkUrlKey]);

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
    return artworkDetail
      ? `${artworkDetail.artworkName} - Artwork`
      : "Artwork";
  }, [artworkDetail]);

  // Create BreadcrumbLink component
  const BreadcrumbLink = useCallback(
    (props: React.ComponentProps<typeof Link>) => <Link {...props} />,
    []
  );

  // Generate breadcrumb items
  const breadcrumbItems = useMemo(() => {
    const { home } = localization.general;
    const items:BreadcrumbItem[] = [{ label: home, href: storeURL }];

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

  if (isLoading) {
    return (
      <div ref={ref} className="relative min-h-[400px]">
        <div className="container container-small mx-auto px-4 py-8 md:py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              <div className="w-full lg:w-2/5 bg-gray-200 rounded-lg h-[500px]"></div>
              <div className="w-full lg:w-3/5">
                <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
                <div className="h-20 bg-gray-200 rounded mb-6"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !artworkDetail) {
    return (
      <div ref={ref} className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-medium text-gray-950 mb-4">
          {error || "Artwork not found"}
        </h1>
        <p className="text-gray-600">
          The artwork you are looking for does not exist.
        </p>
      </div>
    );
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
          <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
        )}
        <div className="min-h-screen bg-white">
          <div className="container container-small mx-auto px-4 py-8 md:py-12">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 lg:items-center mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
              {/* Left Section - Large Artwork */}
              <div className="w-full lg:w-2/5 bg-gray-100 p-6 md:p-8 lg:p-12 flex items-center justify-center rounded-lg">
                <div className="w-full max-w-md">
                  <ImageComponent
                    className="w-full h-auto object-contain max-h-[500px] lg:max-h-[600px]"
                    src={artworkDetail.thumbnail}
                    alt={artworkDetail.artworkName}
                    width={500}
                    height={600}
                  />
                </div>
              </div>

              {/* Right Section - Product Details */}
              <div className="w-full lg:w-3/5">
                {/* Header */}
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium text-gray-950 mb-3">
                  {artworkDetail.artworkName}
                </h1>
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 rounded-full flex-shrink-0">
                      <ImageComponent
                        src={artworkDetail.profileImage}
                        className="rounded-full shadow-lg object-cover"
                        title={artworkDetail.artistName}
                        alt={artworkDetail.artistName}
                        width={100}
                        height={100}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-600">
                        by {artworkDetail.artistName}
                      </p>
                      <p className="text-bold">
                        {artworkDetail.numberOfArtworks} Designs
                      </p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                {artworkDetail.artistDescription && (
                  <div className="mb-6 max-w-[700px]">
                    <p className="text-base text-gray-700 leading-relaxed">
                      {artworkDetail.artistDescription}
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex justify-center md:justify-start mt-5 mb-1 order-1 md:order-none">
                  <Popover.Root>
                    <Popover.Trigger
                      title="Share"
                      className="btn-common block w-max border border-primary text-primary py-1 px-5 min-h-max"
                      aria-label="Share artwork"
                    >
                      <i className="fa-regular fa-share-from-square mr-1 text-primary"></i>
                      <span className="text-primary">Share</span>
                    </Popover.Trigger>
                    <Popover.Content
                      side="bottom"
                      align="start"
                      sideOffset={8}
                      className="z-[1000] bg-white rounded-lg shadow-lg p-4 focus:outline-none min-w-[200px] border border-gray-200"
                    >
                      <SocialMediaSharable
                        LinkComponent={LinkComponent}
                        url={shareUrl}
                        title={shareTitle}
                        localization={localization.socialMediaShare}
                        isMobile={false}
                        className="py-2"
                      />
                      <Popover.Arrow className="fill-white" />
                    </Popover.Content>
                  </Popover.Root>
                </div>
              </div>
            </div>

            {/* Product Grid Section */}
            {products.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl lg:text-3xl font-medium text-gray-950 mb-6">
                  Shop {pagination.total} Products
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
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
                  <div ref={setSentinelRef} className="h-1 w-full" aria-hidden="true" />
                )}

                {/* Loading skeleton for "load more" state */}
                {isLoadingMore && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 mt-5">
                    {[...Array(4)].map((_, i) => (
                      <div key={`loading-${i}`} className="animate-pulse">
                        <div className="bg-gray-200 rounded-lg aspect-square mb-3"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* View More Link */}
            {artworkDetail.viewDetailUrl && (
              <div className="border-t pt-6">
                <LinkComponent
                  href={`/${artworkDetail.viewDetailUrl}`}
                  className="inline-flex items-center gap-2 text-error hover:text-primary/80 font-medium transition-colors"
                >
                  Shop {pagination.total > 0 && `${pagination.total}`} available products{" "}
                  <i className="fa fa-chevron-right text-sm"></i>
                </LinkComponent>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Initial loading overlay */}
      {!isDataLoaded && (
        <div className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-100">
          <div className="container container-small mx-auto px-4 py-8 md:py-12">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                <div className="w-full lg:w-2/5 bg-gray-200 rounded-lg h-[500px]"></div>
                <div className="w-full lg:w-3/5">
                  <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
                  <div className="h-20 bg-gray-200 rounded mb-6"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArtworkDetailContainer;

