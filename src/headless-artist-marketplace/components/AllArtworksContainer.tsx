"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { getAllArtworks, getArtworkDetail } from "@/headless-artist-marketplace/actions/artwork";
import { ProductAPI } from "headless-api-wrapper-types";
import { useAppConfig } from "headless-ui-components/contexts";
import { ProductCardProps } from "headless-ui-components/Product";
import { useProductCard } from "@/hooks/useProductCard";
import { useLazyLoadingList } from "@/hooks/useLazyLoadingList";
import AllArtworksSection from "./AllArtworksSection";
import ArtworkDetailModal from "./ArtworkDetailModal";

interface Props {
  isVisible: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
  hasFetchedRef: React.RefObject<boolean>;
  isBrandPage?: boolean;
  urlKey?: string;
}

// Function to dynamically distribute artwork data into N arrays based on columns
// Distributes items based on index % columns
const distributeArtworkData = (data: ArtistMarketplaceAPI.AllArtworks[], columns: number): ArtistMarketplaceAPI.AllArtworks[][] => {
  const arrays: ArtistMarketplaceAPI.AllArtworks[][] = Array.from({ length: columns }, () => []);
  
  data.forEach((item, index) => {
      const arrayIndex = index % columns;
      arrays[arrayIndex].push(item);
  });
  
  return arrays;
};

// Custom hook to get number of columns based on screen size
// Default: 2, md (768px): 3, lg (1024px): 4
const useColumns = (): number => {
  const [columns, setColumns] = useState<number>(2);

  useEffect(() => {
      const updateColumns = () => {
          const width = window.innerWidth;
          if (width >= 1024) {
              setColumns(4); // lg breakpoint
          } else if (width >= 768) {
              setColumns(3); // md breakpoint
          } else {
              setColumns(2); // default
          }
      };

      // Set initial value
      updateColumns();

      // Add event listener
      window.addEventListener('resize', updateColumns);

      // Cleanup
      return () => window.removeEventListener('resize', updateColumns);
  }, []);

  return columns;
};

const AllArtworksContainer = ({
  isVisible,
  ref,
  hasFetchedRef,
  isBrandPage = false,
  urlKey = "",
}: Props) => {
  // Pagination constants
  const ITEMS_PER_PAGE = 10;

  const initialPagination = { total: 0, currentPage: 1, hasMore: false };

  const [artworks, setArtworks] = useState<ArtistMarketplaceAPI.AllArtworks[]>([]);
  const [pagination, setPagination] = useState<{ total: number; currentPage: number; hasMore: boolean }>(
    initialPagination
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [selectedArtwork, setSelectedArtwork] =
    useState<ArtistMarketplaceAPI.ArtworkDetail | null>(null);
  const [products, setProducts] = useState<
    ProductAPI.Product[]
  >([]);
  const [selectedProductPagination, setSelectedProductPagination] = useState<{ total: number; currentPage: number; hasMore: boolean }>(
    initialPagination
  );

  const isFetchingRef = useRef(false);
  const { ImageComponent, LinkComponent } = useAppConfig();
  const { getDefaultConfig } = useProductCard("product-list");

  // Get columns based on screen size
  const columns = useColumns();

  // Distribute artwork data into columns when artworks or columns change
  const newArtworkData = useMemo(() => {
    if (!artworks.length) {
      return [];
    }
    return distributeArtworkData(artworks, columns);
  }, [artworks, columns]);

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

  // Fetch artworks when component becomes visible
  const fetchArtworks = useCallback(
    async (page: number = 1, append: boolean = false) => {
      if (isFetchingRef.current) {
        return;
      }

      isFetchingRef.current = true;

      try {
        if (append) {
          setIsLoadingMore(true);
        } else {
          setIsLoading(true);
        }

        const response = await getAllArtworks({
          urlKey: urlKey,
          page,
          limit: ITEMS_PER_PAGE,
        });

        const fetchedArtworks = response.data?.artworks || [];
        const paginationData = response.data?.pagination;

        setArtworks((prev) => {
          if (!append) {
            setIsDataLoaded(true);
            return fetchedArtworks;
          }

          const existingIds = new Set(prev.map((item:ArtistMarketplaceAPI.AllArtworks) => item.id));
          const uniqueNewArtworks = fetchedArtworks.filter((item:ArtistMarketplaceAPI.AllArtworks) => !existingIds.has(item.id));

          return [...prev, ...uniqueNewArtworks];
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
      } catch (err) {
        console.error("Failed to fetch all artworks:", err);
        if (!append) {
          setArtworks([]);
        }
      } finally {
        isFetchingRef.current = false;
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    [urlKey]
  );

  useEffect(() => {
    setArtworks([]);
    setPagination(initialPagination);
    setIsDataLoaded(false);

    if (hasFetchedRef.current) {
      hasFetchedRef.current = false;
    }

    if (isVisible) {
      hasFetchedRef.current = true;
      fetchArtworks(1, false);
    }
  }, [urlKey, isVisible, fetchArtworks, hasFetchedRef]);

  useEffect(() => {
    if (isVisible && !hasFetchedRef.current) {
      hasFetchedRef.current = true;
      fetchArtworks(1, false);
    }
  }, [isVisible, hasFetchedRef, fetchArtworks]);

  const closeModal = useCallback(() => {
    setProducts([]);
    setSelectedArtwork(null);
    setSelectedProductPagination(initialPagination);
  }, []);

  useEffect(() => {
    if (selectedArtwork) {
      document.body.style.overflow = "hidden";

      // Handle ESC key to close modal
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          closeModal();
        }
      };

      document.addEventListener("keydown", handleEscape);
      return () => {
        document.removeEventListener("keydown", handleEscape);
        document.body.style.overflow = "unset";
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [selectedArtwork, closeModal]);

  // Load more artworks when scrolling
  const handleLoadMore = useCallback(() => {
    if (isFetchingRef.current || isLoadingMore || isLoading || !pagination.hasMore) {
      return;
    }

    const nextPage = pagination.currentPage + 1;
    fetchArtworks(nextPage, true);
  }, [pagination, isLoadingMore, isLoading, fetchArtworks]);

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

  const openModal = useCallback(async (artwork: ArtistMarketplaceAPI.AllArtworks) => {
    const selectedOriginalArtwork = artworks.find((a:ArtistMarketplaceAPI.AllArtworks) => a.id === artwork.id);
    if (selectedOriginalArtwork) {
      const response = await getArtworkDetail({
        urlKey: selectedOriginalArtwork.urlKey || "",
        artworkUrlKey: selectedOriginalArtwork.artworkUrlKey || "",
        popUp: true,
      });
      setSelectedArtwork(response.data?.artworkDetail[0] || null);
      setProducts(response.data?.products || []);
      setSelectedProductPagination({
        total: response.data?.pagination?.total || 0,
        currentPage: response.data?.pagination?.currentPage || 1,
        hasMore: false,
      });
    }
  }, [artworks]);

  if (isLoading) {
    return (
      <div ref={ref} className="relative min-h-[400px]">
        <div className="container container-small mx-auto px-4 py-8 md:py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="break-inside-avoid mb-6">
                  <div className="bg-gray-200 rounded-lg aspect-square mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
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
        <AllArtworksSection
          artworks={newArtworkData}
          onArtworkClick={openModal}
          isBrandPage={isBrandPage}
        />
        
        {/* Sentinel element for infinite scroll */}
        {pagination.hasMore && !isLoadingMore && (
          <div className="container container-small mx-auto px-4">
            <div ref={setSentinelRef} className="h-1 w-full" aria-hidden="true" />
          </div>
        )}
        
        {/* Loading skeleton for "load more" state */}
        {isLoadingMore && (
          <div className="container container-small mx-auto px-4">
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 mt-6">
              {[...Array(4)].map((_, i) => (
                <div key={`loading-${i}`} className="break-inside-avoid mb-6">
                  <div className="animate-pulse">
                    <div className="bg-gray-200 rounded-lg aspect-square mb-3"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Artwork Detail Modal */}
      {selectedArtwork && (
        <ArtworkDetailModal
          artwork={selectedArtwork}
          products={products}
          selectedProductPagination={selectedProductPagination}
          productCardConfig={productCardConfig}
          onClose={closeModal}
        />
      )}

      {/* Initial loading overlay */}
      {!isDataLoaded && (
        <div className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-100">
          <div className="container container-small mx-auto px-4 py-8 md:py-12">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
              <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="break-inside-avoid mb-6">
                    <div className="bg-gray-200 rounded-lg aspect-square mb-3"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllArtworksContainer;
