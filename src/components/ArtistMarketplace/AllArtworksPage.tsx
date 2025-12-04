"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ArtworkCard } from "headless-artist-marketplace/Artwork";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import artworksMockData from "./artworksMockData.json";
import { useSetting } from "@/contexts/SettingContext";
import { ProductAPI } from "headless-api-wrapper-types";
import { useAppConfig } from "headless-ui-components/contexts";
import { ProductCard, ProductCardProps } from "headless-ui-components/Product";
import { useProductCard } from "@/hooks/useProductCard";
import { getBrandFeaturedProducts } from "@/headless-artist-marketplace/actions/brand";

const AllArtworksPage = ({ isBrandPage }: { isBrandPage?: boolean }) => {
  const { artistMarketPlaceSettings } = useSetting();
  const brandPrefix = artistMarketPlaceSettings?.brandPrefix || "";
  const artworks: ArtistMarketplaceAPI.Artwork[] =
    artworksMockData.artworks.map((artwork) => ({
      id: artwork.id,
      artworkImage: artwork.artworkImage,
      artworkTitle: artwork.artworkTitle,
      artistName: artwork.artistName,
      brandPageUrlKey: artwork.brandPageUrlKey,
      artworkUrlKey: artwork.artworkUrlKey,
    }));
  const [selectedArtwork, setSelectedArtwork] =
    useState<ArtistMarketplaceAPI.Artwork | null>(null);
  const [featuredProducts, setFeaturedProducts] = useState<
    ProductAPI.Product[]
  >([]);

  const { ImageComponent, LinkComponent } =
    useAppConfig();
  const { getDefaultConfig } = useProductCard("product-list");

  const productCardConfig = useCallback(
    (product: ProductAPI.Product): ProductCardProps => ({
      ImageComponent: ImageComponent,
      LinkComponent: LinkComponent,
      ...getDefaultConfig(product),
      showRatings: false,
      showShopNowButton: false,
      showWishlistButton: false
    }),
    [getDefaultConfig]
  );

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await getBrandFeaturedProducts({
          urlKey: "",
        });
        setFeaturedProducts(response.data?.featuredProducts || []);
      } catch (error) {
        console.error("Failed to fetch featured products:", error);
        setFeaturedProducts([]);
      }
    };

    if (selectedArtwork) {
      fetchFeaturedProducts();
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
    setFeaturedProducts([]);
    setSelectedArtwork(artwork);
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

  return (
    <>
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
            {artworks.map((artwork, index) => (
              <ArtworkCard
                index={index}
                key={artwork.id}
                artwork={artwork}
                onClickPopup={true}
                containerClassName="break-inside-avoid mb-6 xl:mb-10 group"
                imageContainerClassName="relative rounded-lg overflow-hidden cursor-pointer transition-transform duration-300 hover:shadow-lg"
                imageDetailsContainerClassName="p-4"
                imageClassName="w-full h-full object-contain transition-transform duration-500 ease-in group-hover:scale-110"
                productDetailsContainerClassName="text-center mt-3"
                productDetailsTitleClassName="text-lg font-medium text-gray-950 line-clamp-2 mb-1"
                productDetailsArtistNameClassName="text-sm text-gray-600"
                onPopUpClick={openModal}
                brandPrefix={brandPrefix}
              />
            ))}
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
            >
              <i className="fa fa-times text-gray-700 text-xl"></i>
            </button>

            <div className="flex flex-col lg:flex-row">
              {/* Left Section - Large Artwork */}
              <div className="w-full lg:w-2/5 bg-gray-50 p-6 md:p-8 lg:p-12 flex items-center justify-center">
                <div className="w-full max-w-md">
                  <ImageComponent
                    className="w-full h-auto object-contain max-h-[350px]"
                    src={selectedArtwork.artworkImage}
                    alt={selectedArtwork.artworkTitle}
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
                        {selectedArtwork.artworkTitle}
                      </h2>
                      <p className="text-sm text-gray-600">
                        by {selectedArtwork.artistName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  {featuredProducts.slice(0,3).map((product) => (
                    <div key={product.id}>
                      <ProductCard
                        {...productCardConfig(product)}
                        product={product}
                        cardTheme="artistMarketplace"
                        isArtistMarketPlaceEnabled={true}
                        showRatings={false}
                      />
                    </div>
                    // <div key={product.id} className="relative group">
                    //   <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                    //     {/* Sale Badge */}
                    //     <span className="absolute top-2 left-2 bg-green-600 text-white text-xs font-medium px-2 py-1 rounded-full z-10">
                    //       Sale
                    //     </span>

                    //     {/* Product Image */}
                    //     <div className="aspect-square p-3">
                    //       <Image
                    //         className="w-full h-full object-contain transition-transform duration-500 ease-in group-hover:scale-110"
                    //         src={product.image}
                    //         alt={product.name}
                    //         width={200}
                    //         height={200}
                    //       />
                    //     </div>
                    //   </div>

                    //   {/* Product Info */}
                    //   <div className="mt-2 text-center">
                    //     <h3 className="text-sm font-medium text-gray-950 line-clamp-2 mb-1">
                    //       {product.name}
                    //     </h3>
                    //     <div className="flex flex-col items-center gap-1">
                    //       <span className="text-base font-medium text-gray-950">
                    //         {/* ${product.price.toFixed(2)} */}
                    //       </span>
                    //       <div className="flex items-center gap-1">
                    //         <span className="text-xs text-gray-500 line-through">
                    //           {/* ${product.originalPrice.toFixed(2)} */}
                    //         </span>
                    //         <span className="text-xs text-gray-500">
                    //           {/* ({product.discount}% off) */}
                    //         </span>
                    //       </div>
                    //     </div>
                    //   </div>
                    // </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t pt-6">
                  <LinkComponent
                    href={`/${brandPrefix}/${selectedArtwork.brandPageUrlKey}/artwork/${selectedArtwork.artworkUrlKey}`}
                    className="inline-flex items-center gap-2 text-error hover:text-primary/80 font-medium transition-colors"
                  >
                    Shop 8 available products{" "}
                    <i className="fa fa-chevron-right text-sm"></i>
                  </LinkComponent>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AllArtworksPage;
