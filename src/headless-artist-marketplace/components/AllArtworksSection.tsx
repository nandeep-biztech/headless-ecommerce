"use client";

import React from "react";
import { ArtworkCard } from "headless-artist-marketplace/Artwork";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";

interface AllArtworksSectionProps {
  artworks: ArtistMarketplaceAPI.AllArtworks[];
  onArtworkClick: (artwork: ArtistMarketplaceAPI.AllArtworks) => void;
  isBrandPage?: boolean;
}

const AllArtworksSection = ({
  artworks,
  onArtworkClick,
  isBrandPage = false,
}: AllArtworksSectionProps) => {
  return (
    <section className={`${!isBrandPage ? "py-8 md:py-12 mb-16" : ""}`}>
      <div className="container container-small mx-auto px-4">
        {!isBrandPage && (
          <h1 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl font-medium mb-8 xl:mb-12 text-left">
            Designs picked for you
          </h1>
        )}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start">
          {artworks.map((artworkColData: ArtistMarketplaceAPI.AllArtworks[], index: number) => (
            <div key={index} className="flex flex-col gap-6">
              {artworkColData.map((artwork: ArtistMarketplaceAPI.AllArtworks, newIndex: number) => {
                return (
                  <ArtworkCard
                    index={newIndex}
                    key={artwork.id}
                    artwork={{
                      id: artwork.id,
                      artworkImage: artwork.thumbnail,
                      artworkTitle: artwork.artworkName,
                      artistName: artwork.artistName,
                    }}
                    onClickPopup={true}
                    containerClassName="break-inside-avoid mb-6 xl:mb-10 group"
                    imageContainerClassName="relative rounded-lg overflow-hidden cursor-pointer transition-transform duration-300 hover:shadow-lg"
                    imageDetailsContainerClassName="p-4"
                    imageClassName="w-full h-full object-contain transition-transform duration-500 ease-in group-hover:scale-110"
                    productDetailsContainerClassName="text-center mt-3"
                    productDetailsTitleClassName="text-lg font-medium text-gray-950 line-clamp-2 mb-1"
                    productDetailsArtistNameClassName="text-sm text-gray-600"
                    onPopUpClick={onArtworkClick}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllArtworksSection;

