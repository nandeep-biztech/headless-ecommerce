"use client";

import React, { memo } from "react";
import { ArtworkCard } from "headless-artist-marketplace/Artwork";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";

// Pre-shuffled hex colors for consistent random distribution
const SHUFFLED_HEX_COLORS = [
  "#00AECA",
  "#69B1D8",
  "#CFC594",
  "#F2B3B4",
  "#6A324D",
  "#371C3F",
  "#DEB275",
  "#344149",
  "#0E613A",
  "#000000",
  "#F3E2BF",
  "#FFFAE6",
  "#D69B97",
  "#F8C859",
];

// Random background color logic for masonry layout with custom Tailwind classes
const getRandomBackgroundColor = (globalIndex: number): string => {
  // Use global index to cycle through all shuffled colors before repeating
  const colorIndex = globalIndex % SHUFFLED_HEX_COLORS.length;
  const hexColor = SHUFFLED_HEX_COLORS[colorIndex];
  return `bg-[${hexColor}]`;
};

interface AllArtworksSectionProps {
  artworks: ArtistMarketplaceAPI.AllArtworks[][];
  onArtworkClick: (artwork: ArtistMarketplaceAPI.AllArtworks) => void;
  isBrandPage?: boolean;
  isLoading?: boolean;
}

const AllArtworksSection = memo(
  ({
    artworks,
    onArtworkClick,
    isBrandPage = false,
    isLoading = false,
  }: AllArtworksSectionProps) => {
    const hasArtworks =
      artworks && artworks.length > 0 && artworks.some((col) => col.length > 0);

    if (isLoading) {
      return (
        <section className={`${!isBrandPage ? "py-8 md:py-12 mb-16" : ""}`}>
          <div className="container container-small mx-auto px-4">
            {!isBrandPage && (
              <div className="h-8 bg-gray-200 rounded w-48 mb-8 xl:mb-12 animate-pulse"></div>
            )}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start">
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
        <section className={`${!isBrandPage ? "py-8 md:py-12 mb-16" : ""}`}>
          <div className="container container-small mx-auto px-4">
            {!isBrandPage && (
              <h1 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl font-medium mb-8 xl:mb-12 text-left">
                Designs picked for you
              </h1>
            )}
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No artworks found</p>
            </div>
          </div>
        </section>
      );
    }

    return (
      <section
        className={`${!isBrandPage ? "py-8 md:py-12 mb-16" : ""}`}
        aria-labelledby={!isBrandPage ? "artworks-heading" : undefined}
      >
        <div className="container container-small mx-auto px-4">
          {!isBrandPage && (
            <h1
              id="artworks-heading"
              className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl font-medium mb-8 xl:mb-12 text-left"
            >
              Designs picked for you
            </h1>
          )}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start">
            {artworks.map((artworkColData, columnIndex) => (
              <div
                key={`column-${columnIndex}`}
                className="flex flex-col gap-6"
              >
                {artworkColData.map((artwork, itemIndex) => {
                  // Calculate global index for random color distribution across masonry layout
                  const globalIndex =
                    columnIndex * artworks[0]?.length + itemIndex;
                  const randomBgClass = getRandomBackgroundColor(globalIndex);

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
                      imageContainerClassName={`relative rounded-lg overflow-hidden cursor-pointer transition-transform duration-300 hover:shadow-lg focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 ${randomBgClass}`}
                      imageDetailsContainerClassName="p-4"
                      imageClassName="w-full h-full object-contain transition-transform duration-500 ease-in group-hover:scale-110"
                      productDetailsContainerClassName="text-center mt-3"
                      productDetailsTitleClassName="text-lg font-medium text-gray-950 line-clamp-2 mb-1"
                      productDetailsArtistNameClassName="text-sm text-gray-600"
                      onPopUpClick={onArtworkClick}
                      displayArtistName={!isBrandPage}
                    />
                  );
                })}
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

