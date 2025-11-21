"use client";

import { useAppConfig } from "headless-ui-components";
import { ProductCard, ProductCardProps } from "headless-ui-components";
import { ProductAPI } from "headless-api-wrapper-types";

interface ArtistProductSectionProps {
  artistName?: string;
  artistLogo?: string;
  artistUrlKey?: string;
  products?: ProductAPI.Product[];
  productCardConfig: (product: ProductAPI.Product) => ProductCardProps;
}

const ArtistProductSection = ({
  artistName,
  artistLogo,
  artistUrlKey,
  products: providedProducts,
  productCardConfig,
}: ArtistProductSectionProps) => {
  const { ImageComponent, LinkComponent: defaultLinkComponent } = useAppConfig();
  const Link = defaultLinkComponent;

  // Use provided products or mock data for now - replace with API call later
  // Note: getBrandProductList requires parameters (client, fetchWithCache, payload)
  // This is a placeholder - in production, products should be passed as props or fetched via server action
  const artistProducts: ProductAPI.Product[] = providedProducts || [];
  const displayArtistName = artistName;
  const displayArtistLogo = artistLogo;

  if (!artistProducts || artistProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-[40px] xl:py-[54px] 2xl:py-[70px]">
      <div className="container container-small">
        {/* Artist Profile Section */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            {displayArtistLogo && (
              <div className="flex-shrink-0">
                <ImageComponent
                  src={displayArtistLogo}
                  alt={`${displayArtistName} logo`}
                  width={48}
                  height={48}
                  className="rounded-full object-cover w-12 h-12"
                />
              </div>
            )}
            <div className="flex-1">
              <p className="text-sm md:text-base text-gray-700">
                Designed and sold by{" "}
                {artistUrlKey ? (
                  <Link
                    href={artistUrlKey}
                    tabIndex={0}
                    className="underline hover:text-primary transition-colors duration-300"
                  >
                    {displayArtistName}
                  </Link>
                ) : (
                  <span>{displayArtistName}</span>
                )}
              </p>
              <p className="text-sm text-gray-600 mt-1">52 designs</p>
            </div>
            <div>
              <button className="btn btn-primary text-sm px-4 py-2">
                Follow Artist
              </button>
            </div>
          </div>
        </div>

        {/* More by this artist heading */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl lg:text-3xl 2xl:text-4xl font-semibold">
            More by this artist
          </h2>
          {artistUrlKey && (
            <Link
              href={artistUrlKey}
              className="text-primary hover:underline text-sm md:text-base"
            >
              View Shop
            </Link>
          )}
        </div>

        {/* Artworks Carousel */}
        <div className="relative">
          {artistProducts.map((product) => (
            <div key={product.id}>
              <ProductCard {...productCardConfig(product)} product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArtistProductSection;

