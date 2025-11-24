"use client";

import React, { useState, useMemo } from "react";
import artworksMockData from "./artworksMockData.json";

interface Artwork {
  id: number;
  artworkImage: string;
  artworkTitle: string;
  artistName: string;
  artworkDescription?: string;
  brandPageUrlKey: string;
  artworkUrlKey: string;
}

interface ProductVariation {
  id: number;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  discount: number;
}

const ArtworkDetailPage = ({ artworkKey }: { artworkKey: string }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  // Sample product variations data
  const productVariations: ProductVariation[] = [
    {
      id: 1,
      name: "Beast Buddies Framed Art Print",
      image: "/images/branded-product-1.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 2,
      name: "Beast Buddies Framed Art Print",
      image: "/images/branded-product-1.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 3,
      name: "Beast Buddies Framed Art Print",
      image: "/images/branded-product-1.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 4,
      name: "Beast Buddies Framed Art Print",
      image: "/images/branded-product-1.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 5,
      name: "Beast Buddies Framed Art Print",
      image: "/images/branded-product-1.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 6,
      name: "Beast Buddies Framed Art Print",
      image: "/images/branded-product-1.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 7,
      name: "Beast Buddies Framed Art Print",
      image: "/images/branded-product-1.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 8,
      name: "Beast Buddies Framed Art Print",
      image: "/images/branded-product-1.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
  ];

  // Find artwork by ID from the artwork_key
  const artwork: Artwork | undefined = useMemo(() => {
    if (!artworkKey) return undefined;

    const key = Array.isArray(artworkKey) ? artworkKey[0] : artworkKey;

    const found = artworksMockData.artworks.find(
      (art) => art.artworkUrlKey === key
    );

    if (!found) return undefined;

    return {
      id: found.id,
      artworkImage: found.artworkImage,
      artworkTitle: found.artworkTitle,
      artistName: found.artistName,
      artworkDescription: "Connecting the Cute and the Nerdy - 48 Designs",
      brandPageUrlKey: found.brandPageUrlKey,
      artworkUrlKey: found.artworkUrlKey,
    };
  }, [artworkKey]);

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const handleShare = () => {
    // Share functionality
    if (navigator.share) {
      navigator
        .share({
          title: artwork?.artworkTitle,
          text: `Check out ${artwork?.artworkTitle} by ${artwork?.artistName}`,
          url: window.location.href,
        })
        .catch((err) => console.log("Error sharing", err));
    }
  };

  if (!artwork) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-medium text-gray-950 mb-4">
          Artwork not found
        </h1>
        <p className="text-gray-600">
          The artwork you are looking for does not exist.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 lg:items-center">
          {/* Left Section - Large Artwork */}
          <div className="w-full lg:w-2/5 bg-gray-50 p-6 md:p-8 lg:p-12 flex items-center justify-center rounded-lg">
            <div className="w-full max-w-md">
              <img
                className="w-full h-auto object-contain max-h-[500px] lg:max-h-[600px]"
                src={artwork.artworkImage}
                alt={artwork.artworkTitle}
              />
            </div>
          </div>

          {/* Right Section - Product Details */}
          <div className="w-full lg:w-3/5">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-full bg-orange-500 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium text-gray-950 mb-1">
                    {artwork.artworkTitle}
                  </h1>
                  <p className="text-sm text-gray-600">
                    by {artwork.artistName} - {artwork.artworkDescription}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6 max-w-[700px]">
              <p className="text-base text-gray-700 leading-relaxed">
                Amet minim mollit non deserunt ullamco est sit aliqua amet sint.
                Velit officia consequat duis enim velit mollit. Exercitation
                veniam consequat sunt nostrud amet.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={handleToggleFavorite}
                className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Add to wishlist"
              >
                <i
                  className={`fa ${
                    isFavorite ? "fa-heart text-red-500" : "fa-heart-o"
                  } text-gray-700 text-lg`}
                ></i>
                <span className="text-sm font-medium text-gray-700">
                  Add To Wishlist
                </span>
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Share artwork"
              >
                <i className="fa fa-share-alt text-gray-700 text-lg"></i>
                <span className="text-sm font-medium text-gray-700">Share</span>
              </button>
            </div>
          </div>
        </div>
        {/* Product Grid Section */}
        <div className="mb-8">
          <h2 className="text-2xl lg:text-3xl font-medium text-gray-950 mb-6">
            Shop 8 Products
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {productVariations.map((product) => (
              <div key={product.id} className="relative group">
                <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                  {/* Sale Badge */}
                  <span className="absolute top-2 left-2 bg-green-600 text-white text-xs font-medium px-2 py-1 rounded-full z-10">
                    Sale
                  </span>

                  {/* Product Image */}
                  <div className="aspect-square p-3">
                    <img
                      className="w-full h-full object-contain transition-transform duration-500 ease-in group-hover:scale-110"
                      src={product.image}
                      alt={product.name}
                    />
                  </div>
                </div>

                {/* Product Info */}
                <div className="mt-2 text-center">
                  <h3 className="text-sm font-medium text-gray-950 line-clamp-2 mb-1">
                    {product.name}
                  </h3>
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-base font-medium text-gray-950">
                      ${product.price.toFixed(2)}
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                      <span className="text-xs text-gray-500">
                        ({product.discount}% off)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkDetailPage;
