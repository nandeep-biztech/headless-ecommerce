"use client";

import React, { useMemo } from "react";
import artworksMockData from "./artworksMockData.json";
import { BreadcrumbItem } from "@/types/productList.types";
import { buildHierarchicalBreadcrumbUrls } from "@/utils/breadcrumbUtils";
import { useAppConfig } from "headless-ui-components/contexts";
import Breadcrumb from "../Brand/Breadcrumb";
import * as Popover from "@radix-ui/react-popover";
import { SocialMediaSharable } from "headless-ui-components/ProductDetails";
import { usePathname } from "next/navigation";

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
  const { ImageComponent, LinkComponent, storeURL, localization } =
    useAppConfig();

  // Sample product variations data
  const productVariations: ProductVariation[] = [
    {
      id: 1,
      name: "Beast Buddies Framed Art Print",
      image: "/images/headless-artist-marketplace/images/featured-product-1.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 2,
      name: "Abstract Dreams Canvas",
      image: "/images/headless-artist-marketplace/images/featured-product-2.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 3,
      name: "Vibrant Sunset Landscape",
      image: "/images/headless-artist-marketplace/images/featured-product-3.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 4,
      name: "Ocean Waves Canvas Print",
      image: "/images/headless-artist-marketplace/images/featured-product-4.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 5,
      name: "Mountain Peak Artwork",
      image: "/images/headless-artist-marketplace/images/featured-product-5.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 6,
      name: "Floral Garden Print",
      image: "/images/headless-artist-marketplace/images/featured-product-6.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 7,
      name: "City Skyline Art",
      image: "/images/headless-artist-marketplace/images/featured-product-7.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
    {
      id: 8,
      name: "Abstract Geometric Design",
      image: "/images/headless-artist-marketplace/images/featured-product-8.png",
      price: 22.5,
      originalPrice: 129.33,
      discount: 20,
    },
  ];

  // Find artwork by ID from the artwork_key
  const artwork: Artwork = useMemo(() => {
    // if (!artworkKey) return undefined;

    const key = Array.isArray(artworkKey) ? artworkKey[0] : artworkKey;

    const found = artworksMockData.artworks.find(
      (art) => art.artworkUrlKey === key
    );

    if (!found) return artworksMockData.artworks[0];

    return {
      id: found.id,
      artworkImage: found.artworkImage,
      artworkTitle: found.artworkTitle,
      artistName: found.artistName,
      artworkDescription: "48 Designs",
      brandPageUrlKey: found.brandPageUrlKey,
      artworkUrlKey: found.artworkUrlKey,
    };
  }, [artworkKey]);

  const breadcrumbItems = useMemo((): BreadcrumbItem[] => {
    const { home } = localization.general;
    const brandName = artwork.artworkTitle || artworkKey || "";

    const brandBreadcrumb: BreadcrumbItem[] = brandName
      ? [{ label: brandName }]
      : [];

    const allBreadcrumbs = [
      { label: home, href: storeURL },
      ...brandBreadcrumb,
    ];

    return buildHierarchicalBreadcrumbUrls(allBreadcrumbs, storeURL);
  }, [artwork, artworkKey, localization.general.home, storeURL]);

  const pathname = usePathname();
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${pathname}`
      : `${storeURL}${pathname}`;

  const shareTitle = artwork
    ? `${artwork.artworkTitle} - Artwork`
    : "Artwork";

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
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="min-h-screen bg-white">
        <div className="container container-small mx-auto px-4 py-8 md:py-12">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 lg:items-center mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
            {/* Left Section - Large Artwork */}
            <div className="w-full lg:w-2/5 bg-gray-100 p-6 md:p-8 lg:p-12 flex items-center justify-center rounded-lg">
              <div className="w-full max-w-md">
                <ImageComponent
                  className="w-full h-auto object-contain max-h-[500px] lg:max-h-[600px]"
                  src={artwork.artworkImage}
                  alt={artwork.artworkTitle}
                  width="100"
                  height="100"
                />
              </div>
            </div>

            {/* Right Section - Product Details */}
            <div className="w-full lg:w-3/5">
              {/* Header */}
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium text-gray-950 mb-3">
                {artwork.artworkTitle}
              </h1>
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-10 h-10 rounded-full flex-shrink-0">
                    <ImageComponent
                      src="/images/headless-artist-marketplace/images/brand_page_profile_image.jpg"
                      className="rounded-full shadow-lg object-cover"
                      title={artwork.artistName}
                      alt={artwork.artistName}
                      width="100"
                      height="100"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-600">
                      by {artwork.artistName}
                    </p>
                    <p className="text-bold">
                      {artwork.artworkDescription}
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
              <div className="flex justify-center md:justify-start mt-5 mb-1 order-1 md:order-none">
                <Popover.Root>
                  <Popover.Trigger
                    title="Share"
                    className="btn-common block w-max border border-primary text-primary py-1 px-5 min-h-max"
                  >
                    <i className="fa-regular fa-share-from-square mr-1 text-primary"></i>
                    <span className="text-primary">Share</span>
                  </Popover.Trigger>
                  <Popover.Content
                    side="bottom"
                    align="start"
                    sideOffset={8}
                    className="z-[1000] bg-white rounded-lg shadow-lg p-4 focus:outline-none min-w-[200px] border border-gray-200"
                  >
                    <SocialMediaSharable
                      LinkComponent={LinkComponent}
                      url={shareUrl}
                      title={shareTitle}
                      localization={localization.socialMediaShare}
                      isMobile={false}
                      className="py-2"
                    />
                    <Popover.Arrow className="fill-white" />
                  </Popover.Content>
                </Popover.Root>
              </div>
            </div>
          </div>
          {/* Product Grid Section */}
          <div className="mb-8">
            <h2 className="text-2xl lg:text-3xl font-medium text-gray-950 mb-6">
              Shop 8 Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
              {productVariations.map((product) => (
                <div key={product.id} className="relative group">
                  <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                    {/* Sale Badge */}
                    <span className="absolute top-2 left-2 bg-green-600 text-white text-xs font-medium px-2 py-1 rounded-full z-10">
                      Sale
                    </span>

                    {/* Product Image */}
                    <div className="aspect-square p-3">
                      <ImageComponent
                        className="w-full h-full object-contain transition-transform duration-500 ease-in group-hover:scale-110"
                        src={product.image}
                        alt={product.name}
                        width="100"
                        height="100"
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
    </>
  );
};

export default ArtworkDetailPage;
