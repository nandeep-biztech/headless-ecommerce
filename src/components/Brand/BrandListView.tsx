import { ProductAPI, WishlistAPI } from "headless-api-wrapper-types";
import {
  ProductCard,
  ProductCardProps,
  ProductListCard,
} from "headless-ui-components/Product";
import { useMemo } from "react";

interface BrandListViewProps {
  view: string;
  products: ProductAPI.Product[] | WishlistAPI.WishlistItem[];
  categoryId?: number;
  productCardConfig: ProductCardProps;
  generateProductLink: (urlKey: string) => string;
  isMobile: boolean;
  localization: {
    socialMediaShare: {
      facebook: { title: string };
      twitter: { title: string };
      linkedin: { title: string };
      whatsapp: { title: string; message: string };
      email: { title: string };
    };
  };
  showSocialMediaShare?: boolean;
  isFacebookEnabled?: boolean;
  isTwitterEnabled?: boolean;
  isLinkedinEnabled?: boolean;
  isWhatsappEnabled?: boolean;
  isEmailEnabled?: boolean;
  storeURL: string;
  ImageComponent: React.ComponentType<any>;
}

const BrandListView = ({
  view,
  products,
  categoryId,
  productCardConfig,
  generateProductLink,
  isMobile,
  localization,
  showSocialMediaShare = true,
  isFacebookEnabled = true,
  isTwitterEnabled = true,
  isLinkedinEnabled = true,
  isWhatsappEnabled = true,
  isEmailEnabled = true,
  storeURL,
  ImageComponent,
}: BrandListViewProps) => {
  const getProductDetailURL = useMemo(() => {
    return (product: ProductAPI.Product | WishlistAPI.WishlistItem) => {
      const urlKey = product.customAttributes.urlKey;
      if ("wishlistItemId" in product) {
        return `${productCardConfig.productDetailURL}/${urlKey}`;
      }
      const categoryParam = categoryId ? `?category_id=${categoryId}` : "";
      return `${productCardConfig.productDetailURL}/${urlKey}${categoryParam}`;
    };
  }, [categoryId, productCardConfig.productDetailURL]);

  const generateWishlistEditLink = useMemo(() => {
    return (product: ProductAPI.Product | WishlistAPI.WishlistItem) => {
      const urlKey = product.customAttributes.urlKey;
      if ("wishlistItemId" in product) {
        return `${productCardConfig.wishlistEditURL}/${urlKey}&wishlist_item_id=${product.wishlistItemId}`;
      }
      return `${productCardConfig.productDetailURL}/${urlKey}`;
    };
  }, [productCardConfig.wishlistEditURL, productCardConfig.productDetailURL]);

  const getOptions = (product: WishlistAPI.WishlistItem) => {
    const { configurableOptions = [], customOptions = [] } = product;
    const options: WishlistAPI.CustomOptions[] = [
      ...customOptions,
      ...configurableOptions,
    ];
    return options;
  };

  const getProductKey = (
    product: ProductAPI.Product | WishlistAPI.WishlistItem
  ) =>
    "wishlistItemId" in product
      ? `wishlist-${product.wishlistItemId}`
      : `product-${product.id}`;

  return (
    <>
      {view === "grid" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={getProductKey(product)}>
              <ProductCard
                {...productCardConfig}
                productDetailURL={getProductDetailURL(product)}
                wishlistEditURL={generateWishlistEditLink(product)}
                ratingConfig={{
                  ...productCardConfig.ratingConfig,
                  value: product.rating,
                }}
                product={product}
                options={getOptions(product as WishlistAPI.WishlistItem)}
                {...("wishlistItemId" in product && {
                  imageUrl: product.baseImage,
                })}
                isArtistMarketPlaceEnabled={true}
                showArtistName={true}
                showRatings={false}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="*:border-b *:pb-7 *:mb-7">
          {products.map((product) => (
            <ProductListCard
              key={getProductKey(product)}
              productCardConfig={{
                ...productCardConfig,
                productDetailURL: getProductDetailURL(product),
                wishlistEditURL: generateWishlistEditLink(product),
                product: product,
                ratingConfig: {
                  ...productCardConfig.ratingConfig,
                  value: product.rating,
                },
                options: getOptions(product as WishlistAPI.WishlistItem),
                ...("wishlistItemId" in product && {
                  imageUrl: product.baseImage,
                }),
                showRatings: false,
              }}
              generateProductLink={generateProductLink}
              isMobile={isMobile}
              localization={localization}
              showSocialMediaShare={showSocialMediaShare}
              isFacebookEnabled={isFacebookEnabled}
              isTwitterEnabled={isTwitterEnabled}
              isLinkedinEnabled={isLinkedinEnabled}
              isWhatsappEnabled={isWhatsappEnabled}
              isEmailEnabled={isEmailEnabled}
              storeURL={storeURL}
              ImageComponent={ImageComponent}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default BrandListView;
