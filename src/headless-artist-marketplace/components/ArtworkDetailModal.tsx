"use client";

import React from "react";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { ProductAPI } from "headless-api-wrapper-types";
import { useAppConfig } from "headless-ui-components/contexts";
import { ProductCard, ProductCardProps } from "headless-ui-components/Product";

interface ArtworkDetailModalProps {
  artwork: ArtistMarketplaceAPI.ArtworkDetail;
  products: ProductAPI.Product[];
  selectedProductPagination: { total: number; currentPage: number; hasMore: boolean };
  productCardConfig: (product: ProductAPI.Product) => ProductCardProps;
  onClose: () => void;
}

const ArtworkDetailModal = ({
  artwork,
  products,
  selectedProductPagination,
  productCardConfig,
  onClose,
}: ArtworkDetailModalProps) => {
  const { ImageComponent, LinkComponent } = useAppConfig();

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
      onClick={handleOverlayClick}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          onClose();
        }
      }}
    >
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto z-10">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute w-10 h-10 flex items-center justify-center top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white transition-colors shadow-lg"
          aria-label="Close"
        >
          <i className="fa fa-times text-gray-700 text-xl"></i>
        </button>

        <div className="flex flex-col lg:flex-row">
          {/* Left Section - Large Artwork */}
          <div className="w-full lg:w-2/5 bg-gray-50 p-6 md:p-8 lg:p-12 flex items-center justify-center">
            <div className="w-full max-w-md">
              <ImageComponent
                className="w-full h-auto object-contain max-h-[350px]"
                src={artwork.thumbnail}
                alt={artwork.artworkName}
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
                    src={artwork.profileImage}
                    className="rounded-full shadow-lg object-cover"
                    title={artwork.artistName}
                    alt={artwork.artistName}
                    width="100"
                    height="100"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl md:text-3xl font-medium text-gray-950 mb-1">
                    {artwork.artworkTitle || artwork.artworkName}
                  </h2>
                  <p className="text-sm text-gray-600">
                    by {artwork.artistName}
                  </p>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {products.map((product) => (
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
            {artwork.viewDetailUrl && (
              <div className="border-t pt-6">
                <LinkComponent
                  href={`/${artwork.viewDetailUrl}`}
                  className="inline-flex items-end gap-2 text-error hover:text-primary/80 font-medium transition-colors justify-between"
                >
                  Shop{" "}
                  {selectedProductPagination.total > 0 &&
                    `${selectedProductPagination.total}`}{" "}
                  available products{" "}
                  <i className="fa fa-chevron-right text-sm text-error hover:text-primary/80"></i>
                </LinkComponent>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkDetailModal;

