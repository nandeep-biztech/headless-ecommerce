"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import {
  getAllArtworks,
  getArtworkDetail,
} from "@/headless-artist-marketplace/actions/artwork";
import { getBrandAllArtworks } from "@/headless-artist-marketplace/actions/brand";
import { ProductAPI } from "headless-api-wrapper-types";
import { ProductCardProps } from "headless-ui-components/Product";
import { useProductCard } from "@/hooks/useProductCard";
import { useLazyLoadingList } from "@/hooks/useLazyLoadingList";
import { useSEODetails } from "@/hooks/useSEODetails";
import { Breadcrumb } from "headless-ui-components/Utilities";
import { BreadcrumbItem } from "@/types/productList.types";
import ProductListBreadcrumbsSkeleton from "@/components/ProductList/Skeleton/ProductListBreadcrumbSkeleton";
import AllArtworksSection from "./AllArtworksSection";
import ArtworkDetailModal from "./ArtworkDetailModal";
import { useLocalization } from "@/contexts/LocalizationContext";
import Image from "next/image";
import Link from "next/link";

const useColumns = (): number => {
  const [columns, setColumns] = useState<number>(2);

  useEffect(() => {
    const updateColumns = () => {
      const width = window.innerWidth;
      if (width >= 1024) {
        setColumns(4);
      } else if (width >= 768) {
        setColumns(3);
      } else {
        setColumns(2);
      }
    };

    updateColumns();
    window.addEventListener("resize", updateColumns);

    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  return columns;
};

const ArtworkSkeleton = ({ count = 8 }: { count?: number }) => {
  const columns = useColumns();

  // Distribute skeleton items into columns like masonry layout
  const skeletonColumns = Array.from({ length: columns }, () => [] as number[]);

  [...Array(count)].forEach((_, index) => {
    const columnIndex = index % columns;
    skeletonColumns[columnIndex].push(index);
  });

  return (
    <div
      className="grid gap-6 lg:gap-8 items-start"
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {skeletonColumns.map((columnItems, columnIndex) => (
        <div key={columnIndex} className="flex flex-col gap-6 lg:gap-8">
          {columnItems.map((itemIndex) => (
            <div key={itemIndex} className="space-y-3 animate-pulse">
              <div className="bg-gray-200 rounded-lg aspect-square"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

// Custom hook for artwork data management
const useArtworkData = (
  isBrandPage: boolean,
  urlKey: string,
  isVisible: boolean,
  hasFetchedRef: React.RefObject<boolean>
) => {
  const ITEMS_PER_PAGE = 10;
  const initialPagination = { total: 0, currentPage: 1, hasMore: false };
  const isFetchingRef = useRef(false);

  const [artworks, setArtworks] = useState<ArtistMarketplaceAPI.AllArtworks[]>(
    []
  );
  const [pagination, setPagination] = useState(initialPagination);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  const fetchArtworks = useCallback(
    async (page: number = 1, append: boolean = false) => {
      if (isFetchingRef.current) return;

      isFetchingRef.current = true;

      try {
        if (append) {
          setIsLoadingMore(true);
        } else {
          setIsLoading(true);
        }

        const response = await (isBrandPage
          ? getBrandAllArtworks({
              urlKey,
              page,
              limit: ITEMS_PER_PAGE,
            })
          : getAllArtworks({
              urlKey,
              page,
              limit: ITEMS_PER_PAGE,
            }));

        const fetchedArtworks = response.data?.artworks || [];
        const paginationData = response.data?.pagination;

        setArtworks((prev) => {
          if (!append) {
            setIsDataLoaded(true);
            return fetchedArtworks;
          }

          const existingIds = new Set(
            prev.map((item: ArtistMarketplaceAPI.AllArtworks) => item.id)
          );
          const uniqueNewArtworks = fetchedArtworks.filter(
            (item: ArtistMarketplaceAPI.AllArtworks) =>
              !existingIds.has(item.id)
          );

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
    [isBrandPage, urlKey]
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

  return {
    artworks,
    pagination,
    isLoading,
    isLoadingMore,
    isDataLoaded,
    fetchArtworks,
    ITEMS_PER_PAGE,
  };
};

// Custom hook for modal management
const useArtworkModal = (artworks: ArtistMarketplaceAPI.AllArtworks[]) => {
  const initialPagination = { total: 0, currentPage: 1, hasMore: false };

  const [selectedArtwork, setSelectedArtwork] =
    useState<ArtistMarketplaceAPI.ArtworkDetail | null>(null);
  const [products, setProducts] = useState<ProductAPI.Product[]>([]);
  const [selectedProductPagination, setSelectedProductPagination] =
    useState(initialPagination);
  const [selectedArtworkBackgroundColor, setSelectedArtworkBackgroundColor] =
    useState<string>("");
  const [isModalContentLoading, setIsModalContentLoading] = useState(false);

  const closeModal = useCallback(() => {
    setProducts([]);
    setSelectedArtwork(null);
    setSelectedProductPagination(initialPagination);
    setSelectedArtworkBackgroundColor("");
    setIsModalContentLoading(false);
  }, []);

  useEffect(() => {
    if (selectedArtwork) {
      document.body.style.overflow = "hidden";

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

  const openModal = useCallback(
    async (
      artwork: ArtistMarketplaceAPI.AllArtworks,
      backgroundColor: string
    ) => {
      const selectedOriginalArtwork = artworks.find((a) => a.id === artwork.id);
      if (selectedOriginalArtwork) {
        // Immediately open modal with basic artwork data
        const immediateArtworkData: ArtistMarketplaceAPI.ArtworkDetail = {
          id: selectedOriginalArtwork.id,
          artworkTitle: selectedOriginalArtwork.artworkName,
          artworkName: selectedOriginalArtwork.artworkName,
          artistName: selectedOriginalArtwork.artistName,
          thumbnail: selectedOriginalArtwork.thumbnail,
          profileImage: selectedOriginalArtwork.artistImage || "",
          viewDetailUrl: selectedOriginalArtwork.viewDetailUrl || "",
        };

        setSelectedArtwork(immediateArtworkData);
        setSelectedArtworkBackgroundColor(backgroundColor);
        setIsModalContentLoading(true);

        // Load detailed data asynchronously
        try {
          const response = await getArtworkDetail({
            urlKey: selectedOriginalArtwork.urlKey || "",
            artworkUrlKey: selectedOriginalArtwork.artworkUrlKey || "",
            popUp: true,
          });

          // Update with complete data
          setSelectedArtwork(
            response.data?.artworkDetail[0] || immediateArtworkData
          );
          setProducts(response.data?.products || []);
          setSelectedProductPagination({
            total: response.data?.pagination?.total || 0,
            currentPage: response.data?.pagination?.currentPage || 1,
            hasMore: false,
          });
        } catch (error) {
          console.error("Failed to fetch artwork detail:", error);
          // Keep the basic data if detailed fetch fails
        } finally {
          setIsModalContentLoading(false);
        }
      }
    },
    [artworks]
  );

  return {
    selectedArtwork,
    products,
    selectedProductPagination,
    selectedArtworkBackgroundColor,
    isModalContentLoading,
    closeModal,
    openModal,
  };
};

interface Props {
  isVisible: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
  hasFetchedRef: React.RefObject<boolean>;
  isBrandPage?: boolean;
  urlKey?: string;
}

const distributeArtworkData = (
  data: ArtistMarketplaceAPI.AllArtworks[],
  columns: number
): ArtistMarketplaceAPI.AllArtworks[][] => {
  const arrays: ArtistMarketplaceAPI.AllArtworks[][] = Array.from(
    { length: columns },
    () => []
  );

  data.forEach((item, index) => {
    const arrayIndex = index % columns;
    arrays[arrayIndex].push(item);
  });

  return arrays;
};

const AllArtworksContainer = ({
  isVisible,
  ref,
  hasFetchedRef,
  isBrandPage = false,
  urlKey = "",
}: Props) => {
  const { localization, storeURL } = useLocalization();
  const { getDefaultConfig } = useProductCard("product-slider");
  const { setSEODetails } = useSEODetails();

  const {
    artworks,
    pagination,
    isLoading,
    isLoadingMore,
    isDataLoaded,
    fetchArtworks,
  } = useArtworkData(isBrandPage, urlKey, isVisible, hasFetchedRef);

  const {
    selectedArtwork,
    products,
    selectedProductPagination,
    selectedArtworkBackgroundColor,
    isModalContentLoading,
    closeModal,
    openModal,
  } = useArtworkModal(artworks);

  const columns = useColumns();

  const newArtworkData = useMemo(() => {
    if (!artworks.length) return [];
    return distributeArtworkData(artworks, columns);
  }, [artworks, columns]);

  const productCardConfig = useMemo(
    () =>
      (product: ProductAPI.Product): ProductCardProps => ({
        ImageComponent: Image,
        LinkComponent: Link,
        ...getDefaultConfig(product),
      }),
    [getDefaultConfig]
  );

  const handleLoadMore = useCallback(() => {
    if (isLoadingMore || isLoading || !pagination.hasMore) return;
    const nextPage = pagination.currentPage + 1;
    fetchArtworks(nextPage, true);
  }, [pagination, isLoadingMore, isLoading, fetchArtworks]);

  const { setSentinelRef } = useLazyLoadingList({
    onLoadMore: handleLoadMore,
    hasMore: pagination.hasMore,
    isLoading,
    isLoadingMore,
    isDisabled: false,
    rootMargin: "300px",
    threshold: 0.1,
  });

  // Create BreadcrumbLink component
  const BreadcrumbLink = useCallback(
    (props: React.ComponentProps<typeof Link>) => <Link {...props} />,
    []
  );

  // Generate breadcrumb items for all artworks page
  const breadcrumbItems = useMemo((): BreadcrumbItem[] => {
    const { home } = localization.general;
    const items: BreadcrumbItem[] = [{ label: home, href: storeURL }];

    // Add current page breadcrumb (no href for current page)
    if (!isBrandPage) {
      items.push({
        label: localization.general.allArtworks,
      });
    }

    return items;
  }, [localization.general.home, storeURL, isBrandPage]);

  // Set SEO details when component is visible and not a brand page
  useEffect(() => {
    if (isVisible && !isBrandPage && isDataLoaded) {
      setSEODetails({
        metaTitle: localization.general.allArtworks,
        metaDescription: localization.general.allArtworks,
        metaKeywords: localization.general.allArtworks,
      });
    }
  }, [isVisible, isBrandPage, isDataLoaded, setSEODetails]);

  if (isLoading) {
    return (
      <div ref={ref} className="relative min-h-[400px]">
        {!isBrandPage && (
          <ProductListBreadcrumbsSkeleton
            length={breadcrumbItems.length}
            className="border-t border-b bg-lightbg"
          />
        )}
        <div
          className={
            isBrandPage
              ? "container container-small"
              : "container container-small mx-auto px-4 py-8 md:py-12"
          }
        >
          <div className="animate-pulse">
            {/* Section title skeleton */}
            {!isBrandPage && (
              <div className="h-8 bg-gray-200 rounded w-48 mb-8"></div>
            )}
            <ArtworkSkeleton count={8} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative min-h-[400px]">
      <div className="transition-opacity duration-300 ease-in-out opacity-100">
        {!isBrandPage && (
          <Breadcrumb
            LinkComponent={BreadcrumbLink}
            items={breadcrumbItems}
            breadcrumbWrapperClassName="border-t border-b bg-lightbg"
          />
        )}
        <AllArtworksSection
          artworks={newArtworkData}
          onArtworkClick={openModal}
          isBrandPage={isBrandPage}
          isLoading={isLoading}
          isLoadingMore={isLoadingMore}
        />

        {pagination.hasMore && !isLoadingMore && (
          <div className="container container-small mx-auto px-4 pb-6">
            <div
              ref={setSentinelRef}
              className="h-4 w-full"
              aria-hidden="true"
            />
          </div>
        )}
      </div>

      {selectedArtwork && (
        <ArtworkDetailModal
          artwork={selectedArtwork}
          products={products}
          selectedProductPagination={selectedProductPagination}
          productCardConfig={productCardConfig}
          backgroundColor={selectedArtworkBackgroundColor}
          isLoading={isModalContentLoading}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default AllArtworksContainer;
