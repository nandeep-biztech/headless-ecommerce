"use client";

import React, { memo } from "react";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { useLocalization } from "@/contexts/LocalizationContext";
import Image from "next/image";
import { ArtworkCard } from "headless-artist-marketplace/Artwork";

interface AllArtworksSectionProps {
  artworks: ArtistMarketplaceAPI.AllArtworks[][];
  onArtworkClick: (artwork: ArtistMarketplaceAPI.AllArtworks) => void;
  isBrandPage?: boolean;
  isLoading?: boolean;
  isLoadingMore?: boolean;
}

const AllArtworksSection = memo(
  ({
    artworks,
    onArtworkClick,
    isBrandPage = false,
    isLoading = false,
    isLoadingMore = false,
  }: AllArtworksSectionProps) => {
    const { localization } = useLocalization();
    const hasArtworks =
      artworks && artworks.length > 0 && artworks.some((col) => col.length > 0);

    if (isLoading) {
      return (
        <section className={`${!isBrandPage ? "py-8 md:py-12 mb-16" : ""}`}>
          <div className="container container-small mx-auto px-4">
            {!isBrandPage && (
              <div className="h-8 bg-gray-200 rounded w-48 mb-8 xl:mb-12 animate-pulse"></div>
            )}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-3 animate-pulse">
                  <div className="bg-gray-200 rounded-lg aspect-square"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (!hasArtworks) {
      return (
        <div className="flex flex-col items-center mt-6 pt-6 mb-6 xl:mb-10 2xl:mb-14 flex-1">
          <Image
            className="w-[300px] h-[300px]"
            src="/images/empty-product.svg"
            title={localization.general.noArtworksFound}
            alt={localization.general.noArtworksFound}
            width={300}
            height={300}
            priority={false}
            loading="lazy"
          />
          <p className="pt-6 mt-6 text-xl font-semibold">
            {localization.general.comingSoon}
          </p>
          <p className="text-lightgray mt-1">
            {localization.general.noArtworksFound}
          </p>
        </div>
      );
    }

    return (
      <section
        className={`${!isBrandPage ? "py-7 md:py-10 !pb-0" : ""}`}
        aria-labelledby={!isBrandPage ? "artworks-heading" : undefined}
      >
        <div className="container container-small mx-auto px-4">
          {!isBrandPage && (
            <h1
              id="artworks-heading"
              className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] font-bold mb-4 xl:mb-8 text-left leading-[1.2]"
            >
              {localization.general.designsPickedForYou}
            </h1>
          )}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
            {artworks.map((artworkColData, columnIndex) => (
              <div
                key={`column-${columnIndex}`}
                className="flex flex-col gap-6 lg:gap-8"
              >
                {artworkColData.map((artwork) => {
                  return (
                    <ArtworkCard
                      key={artwork.id}
                      artwork={{
                        id: artwork.id,
                        artworkImage: artwork.thumbnail,
                        artworkTitle: artwork.artworkName,
                        artistName: artwork.artistName,
                      }}
                      onClickPopup={true}
                      containerClassName="break-inside-avoid group"
                      imageContainerClassName="relative rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300"
                      imageDetailsContainerClassName="p-0"
                      imageClassName="w-full h-auto object-cover transition-transform duration-500 ease-in group-hover:scale-110 cursor-pointer"
                      artworkDetailsContainerClassName="text-center mt-3 md:mt-4"
                      artworkDetailsTitleClassName="text-base lg:text-lg font-semibold text-gray-950 line-clamp-2 mb-0 leading-[1.2] cursor-pointer"
                      artworkDetailsArtistNameClassName="text-sm mt-0.5 lg:mt-0 lg:text-base text-[#3D3D3D]"
                      onPopUpClick={(artwork) => onArtworkClick(artwork)}
                      displayArtistName={!isBrandPage}
                    />
                  );
                })}
                {/* Show skeleton items in each column when loading more */}
                {isLoadingMore && (
                  <>
                    {/* Add 2 skeleton items per column when loading more */}
                    {[...Array(2)].map((_, skeletonIndex) => (
                      <div
                        key={`skeleton-${columnIndex}-${skeletonIndex}`}
                        className="space-y-3 animate-pulse"
                      >
                        <div className="relative rounded-lg overflow-hidden bg-gray-200">
                          <div className="aspect-square"></div>
                        </div>
                        <div className="text-center mt-4">
                          <div className="h-5 bg-gray-200 rounded w-3/4 mb-2 mx-auto"></div>
                          <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
);

AllArtworksSection.displayName = "AllArtworksSection";

export default AllArtworksSection;

