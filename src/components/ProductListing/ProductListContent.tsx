import { ProductCard, ProductListCard } from "headless-ui-components";
import Image from "next/image";
import Link from "next/link";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ProductAPI } from "headless-api-wrapper-types";

interface ProductListContentProps {
  isGridView: boolean;
  products: ProductAPI.Product[];
  localization: {
    shopNow: string;
    addToWishlist: string;
  };
}

const ProductListContent = ({
  isGridView,
  products,
  localization,
}: ProductListContentProps) => {
  const productCardConfig = {
    ImageComponent: Image,
    LinkComponent: Link,
    localization: localization,
    productDetailURL: "/en",
    defaultImagePath: DEFAULT_IMAGE_PATH,
    ratingConfig: {
      emptySymbol: "fa-solid fa-star text-[#CCCCCC]",
      fullSymbol: "fa-solid fa-star text-[#F5BF0F]",
      readonly: true,
      fractions: 0.1,
    },
    imageWidth: 200,
    imageHeight: 200,
  };

  return (
    <>
      {isGridView ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id}>
              <ProductCard
                {...productCardConfig}
                ratingConfig={{
                  ...productCardConfig.ratingConfig,
                  initialRating: product.rating,
                }}
                product={product}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="*:border-b *:pb-7 *:mb-7">
          {products.map((product) => (
            <ProductListCard
              key={product.id}
              productCardConfig={{
                ...productCardConfig,
                product: product,
                ratingConfig: {
                  ...productCardConfig.ratingConfig,
                  initialRating: product.rating,
                },
              }}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default ProductListContent;
