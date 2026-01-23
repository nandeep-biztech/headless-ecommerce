"use client";

import React from "react";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { ProductAPI } from "headless-api-wrapper-types";
import { useAppConfig } from "headless-ui-components/contexts";
import { ProductCard, ProductCardProps } from "headless-ui-components/Product";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
import { artworkDetailModalSwiperConfig } from "headless-artist-marketplace/config";
import { useRouter } from "nextjs-toploader/app";

interface ArtworkDetailModalProps {
  artwork: ArtistMarketplaceAPI.ArtworkDetail;
  products: ProductAPI.Product[];
  selectedProductPagination: {
    total: number;
    currentPage: number;
    hasMore: boolean;
  };
  productCardConfig: (product: ProductAPI.Product) => ProductCardProps;
  isLoading?: boolean;
  onClose: () => void;
}

const ArtworkDetailModal = ({
  artwork,
  products,
  selectedProductPagination,
  productCardConfig,
  isLoading = false,
  onClose,
}: ArtworkDetailModalProps) => {
  const { ImageComponent, LinkComponent, localization, storeURL } =
    useAppConfig();
  const router = useRouter();

  // Create slides array for swiper
  const productSlides = isLoading
    ? // Loading skeleton slides
    [...Array(3)].map((_, index) => ({
      id: index + 1000, // Use numbers for loading slides
      Component: () => (
        <div className="animate-pulse">
          <div className="bg-gray-200 rounded-lg aspect-square mb-2"></div>
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-7 bg-gray-200 rounded w-3/4 mb-2 mt-3"></div>
          <div className="h-6 bg-gray-200 rounded w-1/2"></div>
        </div>
      ),
      props: {},
    }))
    : // Product slides
    products.map((product) => ({
      id: product.id,
      Component: ProductCard,
      props: {
        ...productCardConfig(product),
        product,
        cardTheme: "artworkPopup",
        showArtistName: false,
      },
    }));

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 artwork-detail-modal"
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
      <div className="relative bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto z-10">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute w-8 h-8 flex items-center justify-center top-4 right-4 z-20 p-0 text-lightgray"
          aria-label="Close"
        >
          <i className="fa fa-times text-lightgray text-xl"></i>
        </button>

        <div className="flex flex-col lg:flex-row">
          {/* Left Section - Large Artwork */}
          <div className="w-full lg:w-2/5 flex items-center justify-center">
            <div className="w-full h-full">
              <ImageComponent
                className="w-full h-full max-h-[260px] md:max-h-[330px] lg:max-h-[600px] object-cover"
                src={artwork.thumbnail}
                alt={artwork.artworkName}
                width={500}
                height={350}
              />
            </div>
          </div>

          {/* Right Section - Product Variations */}
          <div className="w-full lg:w-3/5 px-4 lg:px-8 py-4 lg:py-12 xl:py-16">
            {/* Header */}
            <div className="flex items-start justify-between mb-5 lg:mb-7">
              <div className="flex items-center gap-2 flex-1">
                <div className="w-14 h-14 rounded-full flex-shrink-0">
                  {isLoading ? (
                    <div className="w-full h-full bg-gray-200 rounded-full animate-pulse"></div>
                  ) : (
                    <ImageComponent
                      src={
                        artwork.profileImage ||
                        "/images/profile-placeholder.jpg"
                      }
                        className={`rounded-full shadow-lg object-cover ${artwork.profileImage ? "" : "border"
                          }`}
                      title={artwork.artistName}
                      alt={artwork.artistName}
                      width="100"
                      height="100"
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-base lg:text-xl font-bold leading-5 lg:leading-8 mb-1 text-black">
                    {artwork.artworkTitle || artwork.artworkName}
                  </h2>
                  <p className="text-sm text-[#3D3D3D]">
                    {isLoading ? (
                      <div className="animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-24"></div>
                      </div>
                    ) : (
                      <>
                        {localization.general.by}{" "}
                        <LinkComponent
                            href={`${storeURL}/${artwork.brandPageUrlKey}`}
                          className="hover:text-[#DD1D26]/80 transition-colors duration-300 underline"
                        >
                          {artwork.artistName}
                        </LinkComponent>
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Product Swiper */}
            {!isLoading && products.length === 0 && (
              <div className="flex flex-col items-center flex-1">
                <ImageComponent
                  className="w-[250px] h-[250px]"
                  src="/images/empty-product.svg"
                  title={localization.messages.search.searchNoResults}
                  alt={localization.messages.search.searchNoResults}
                  width={250}
                  height={250}
                  priority={false}
                  loading="lazy"
                />
                <p className="pt-3 mt-3 text-xl font-semibold">
                  {localization.general.comingSoon}
                </p>
                <p className="text-lightgray mt-1">
                  {localization.messages.search.searchNoResults}
                </p>
              </div>
            )}

            <div className="mb-5 lg:mb-7 relative">
              <SwiperContentSlider
                slides={productSlides}
                config={artworkDetailModalSwiperConfig}
                className="mySwiper static slider-arrow-top-50"
              />
            </div>

            {/* Footer */}
            {(isLoading ||
              (artwork.viewDetailUrl &&
                selectedProductPagination.total > 0)) && (
              <div className="border-t pt-3">
                {isLoading ? (
                  <div className="animate-pulse">
                    <div className="h-6 bg-gray-200 rounded w-48"></div>
                  </div>
                ) : (
                  <>
                    {artwork.viewDetailUrl && (
                      <div className="flex items-center gap-2 justify-between">
                        <LinkComponent
                            href={`${storeURL}/${artwork.viewDetailUrl}`}
                            className="inline-flex items-end gap-2 hover:text-[#DD1D26]/80 transition-colors justify-between text-[#DD1D26] font-bold text-base leading-8"
                          >
                            {selectedProductPagination.total > 1
                              ? localization.general.shopAvailableProducts.replace(
                                "{total}",
                                selectedProductPagination.total.toString()
                              )
                              : localization.general.shopAvailableProduct.replace(
                                "{total}",
                                selectedProductPagination.total.toString(),
                              )}
                          </LinkComponent>
                          <i
                            className="fa fa-chevron-right text-[#DD1D26] font-bold text-base leading-8  hover:text-[#DD1D26]/80 cursor-pointer"
                            onClick={() =>
                              router.push(`${storeURL}/${artwork.viewDetailUrl}`)
                            }
                          ></i>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkDetailModal;
