"use client";

import Image from "next/image";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { useSetting } from "@/contexts/SettingContext";
import { ArtworkCard } from "headless-artist-marketplace/Artwork";

interface ArtworkDetails {
  artworkImage?: string;
  artworkTitle?: string;
  artworkDescription?: string;
}

interface ArtistArtworkSectionProps {
  artworkDetails: ArtworkDetails | undefined;
  artworkProducts: ArtistMarketplaceAPI.Artwork[] | [];
  showDescription?: boolean;
  onCardClick: (artwork: ArtistMarketplaceAPI.Artwork) => void;
}

const ArtistArtworkSection = ({
  artworkDetails,
  artworkProducts,
  showDescription = false,
  onCardClick,
}: ArtistArtworkSectionProps) => {
  const { artistMarketPlaceSettings } = useSetting();
  const brandPrefix = artistMarketPlaceSettings?.brandPrefix || "";

  return (
    <section className="py-[40px] xl:py-[54px] 2xl:py-[70px]">
      <div className="container">
        {artworkDetails && (
          <div className="mb-8 xl:mb-12">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-6">
              {artworkDetails.artworkImage && (
                <div className="flex-shrink-0">
                  <Image
                    src={artworkDetails.artworkImage}
                    alt={`${artworkDetails.artworkTitle} image`}
                    width={120}
                    height={120}
                    className="rounded-full object-cover w-[120px] h-[120px]"
                  />
                </div>
              )}
              <div className="flex-1">
                <h1 className="text-3xl lg:text-4xl 2xl:text-5xl font-bold mb-4">
                  {artworkDetails.artworkTitle}
                </h1>
              </div>
            </div>
            {/* Artist Description */}
            {showDescription && artworkDetails.artworkDescription && (
              <div className="max-w-4xl">
                <p className="text-base lg:text-lg text-gray-700 leading-relaxed mb-4">
                  {artworkDetails.artworkDescription}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Also Available On Section */}
        {artworkProducts && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl lg:text-3xl 2xl:text-4xl font-semibold">
                Also available on
              </h2>
            </div>
            <div className="relative">
              <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4" style={{ columnGap: "1.5rem" }}>
                {artworkProducts.map((artwork) => (
                  <ArtworkCard
                    key={artwork.id}
                    artwork={artwork}
                    brandPrefix={brandPrefix}
                    onCardClick={onCardClick}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ArtistArtworkSection;
