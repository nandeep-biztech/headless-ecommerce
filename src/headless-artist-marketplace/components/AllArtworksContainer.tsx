"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ArtworkCard } from "headless-artist-marketplace/Artwork";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { getAllArtworks } from "@/headless-artist-marketplace/actions/artwork";
import { ProductAPI } from "headless-api-wrapper-types";
import { useAppConfig } from "headless-ui-components/contexts";
import { ProductCard, ProductCardProps } from "headless-ui-components/Product";
import { useProductCard } from "@/hooks/useProductCard";

interface Props {
  isVisible: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
  hasFetchedRef: React.RefObject<boolean>;
  isBrandPage?: boolean;
  brandPrefix?: string;
}

const AllArtworksContainer = ({
  isVisible,
  ref,
  hasFetchedRef,
  isBrandPage = false,
  brandPrefix = "",
}: Props) => {
  const [artworks, setArtworks] = useState<ArtistMarketplaceAPI.AllArtworks[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [selectedArtwork, setSelectedArtwork] =
    useState<ArtistMarketplaceAPI.AllArtworks | null>(null);
  const [featuredProducts, setFeaturedProducts] = useState<
    ProductAPI.Product[]
  >([]);

  const { ImageComponent, LinkComponent } = useAppConfig();
  const { getDefaultConfig } = useProductCard("product-list");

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
  useEffect(() => {
    if (isVisible && !hasFetchedRef.current) {
      hasFetchedRef.current = true;
      setIsLoading(true);

      getAllArtworks()
        .then((response) => {
          setArtworks(response.data?.artworks || []);
          setIsDataLoaded(true);
        })
        .catch((err) => {
          console.error("Failed to fetch all artworks:", err);
          setArtworks([]);
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [isVisible, hasFetchedRef]);

  useEffect(() => {
    if (selectedArtwork) {
      // Note: AllArtworks doesn't have brandPageUrlKey, so we skip fetching featured products
      // If needed, this can be updated when the API provides this information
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
  }, [selectedArtwork]);

  const openModal = (artwork: ArtistMarketplaceAPI.Artwork) => {
    // Find the original AllArtworks by matching id
    const originalArtwork = artworks.find((a) => a.id === artwork.id);
    if (originalArtwork) {
      setFeaturedProducts([]);
      setSelectedArtwork(originalArtwork);
    }
  };

  const closeModal = () => {
    setFeaturedProducts([]);
    setSelectedArtwork(null);
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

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
        <section className={`${!isBrandPage ? "py-8 md:py-12 mb-16" : ""}`}>
          <div className="container container-small mx-auto px-4">
            {!isBrandPage && (
              <h1 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl font-medium mb-8 xl:mb-12 text-left">
                Designs picked for you
              </h1>
            )}
            <div
              className="columns-1 sm:columns-2 md:columns-3 lg:columns-4"
              style={{ columnGap: "1.5rem" }}
            >
              {artworks.map((artwork, index) => {
                // Map AllArtworks to Artwork format for ArtworkCard
                const artworkForCard: ArtistMarketplaceAPI.Artwork = {
                  id: artwork.id,
                  artworkImage: artwork.thumbnail,
                  artworkTitle: artwork.artworkName,
                  artistName: artwork.artistName,
                };
                return (
                  <ArtworkCard
                    index={index}
                    key={artwork.id}
                    artwork={artworkForCard}
                    onClickPopup={true}
                    containerClassName="break-inside-avoid mb-6 xl:mb-10 group"
                    imageContainerClassName="relative rounded-lg overflow-hidden cursor-pointer transition-transform duration-300 hover:shadow-lg"
                    imageDetailsContainerClassName="p-4"
                    imageClassName="w-full h-full object-contain transition-transform duration-500 ease-in group-hover:scale-110"
                    productDetailsContainerClassName="text-center mt-3"
                    productDetailsTitleClassName="text-lg font-medium text-gray-950 line-clamp-2 mb-1"
                    productDetailsArtistNameClassName="text-sm text-gray-600"
                    onPopUpClick={openModal}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {selectedArtwork && (
          <div
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
            onClick={handleOverlayClick}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                closeModal();
              }
            }}
            tabIndex={0}
            role="dialog"
            aria-modal="true"
            aria-label="Artwork details"
          >
            {/* Black Overlay */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

            {/* Modal Content */}
            <div className="relative bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto z-10">
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute w-10 h-10 flex items-center justify-center top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white transition-colors shadow-lg"
                aria-label="Close modal"
                tabIndex={0}
              >
                <i className="fa fa-times text-gray-700 text-xl"></i>
              </button>

              <div className="flex flex-col lg:flex-row">
                {/* Left Section - Large Artwork */}
                <div className="w-full lg:w-2/5 bg-gray-50 p-6 md:p-8 lg:p-12 flex items-center justify-center">
                  <div className="w-full max-w-md">
                    <ImageComponent
                      className="w-full h-auto object-contain max-h-[350px]"
                      src={selectedArtwork.artworkImage || selectedArtwork.thumbnail}
                      alt={selectedArtwork.artworkTitle || selectedArtwork.artworkName}
                      width={500}
                      height={350}
                      style={{ maxHeight: "350px", height: "auto" }}
                    />
                  </div>
                </div>

                {/* Right Section - Product Variations */}
                <div className="w-full lg:w-3/5 p-6 md:p-8 lg:p-12">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-full flex-shrink-0">
                        <ImageComponent
                          src="/images/headless-artist-marketplace/images/brand_page_profile_image.jpg"
                          className="rounded-full shadow-lg object-cover"
                          title={selectedArtwork.artistName}
                          alt={selectedArtwork.artistName}
                          width="100"
                          height="100"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h2 className="text-2xl md:text-3xl font-medium text-gray-950">
                          {selectedArtwork.artworkTitle || selectedArtwork.artworkName}
                        </h2>
                        <p className="text-sm text-gray-600">
                          by {selectedArtwork.artistName}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Product Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    {featuredProducts.slice(0, 3).map((product) => (
                      <div key={product.id}>
                        <ProductCard
                          {...productCardConfig(product)}
                          product={product}
                          cardTheme="artistMarketplace"
                          isArtistMarketPlaceEnabled={true}
                          showRatings={false}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  {selectedArtwork.brandPageUrlKey &&
                    selectedArtwork.artworkUrlKey && (
                      <div className="border-t pt-6">
                        <LinkComponent
                          href={`/${brandPrefix}/${selectedArtwork.brandPageUrlKey}/artwork/${selectedArtwork.artworkUrlKey}`}
                          className="inline-flex items-center gap-2 text-error hover:text-primary/80 font-medium transition-colors"
                        >
                          Shop 8 available products{" "}
                          <i className="fa fa-chevron-right text-sm"></i>
                        </LinkComponent>
                      </div>
                    )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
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

