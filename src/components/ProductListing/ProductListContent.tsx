import { ProductCard } from "headless-ui-components";
import Image from "next/image";
import Link from "next/link";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ProductAPI } from "headless-api-wrapper-types";
import RenderDangerouslyHTML from "@/components/RenderDangerouslyHTML";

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
                product={product}
                {...productCardConfig}
                isGridView={isGridView}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="*:border-b *:pb-7 *:mb-7">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-wrap items-center last:border-b-0 last:pb-0 last:mb-0"
            >
              <div className="w-full lg:w-80">
                <ProductCard
                  product={product}
                  {...productCardConfig}
                  isGridView={isGridView}
                />
              </div>
              <div className="mt-5 lg:mt-0 lg:ps-7 w-full lg:flex-1">
                <h2>
                  <a
                    href="/home"
                    className="title lg:text-lg 4xl:text-xl lg:leading-8 font-medium mb-1 truncate block"
                    title="Rectangle"
                  >
                    {product.name}
                  </a>
                </h2>
                <p className="price leading-8 mb-4">
                  <span className="text-base text-lightgray me-2 line-through">
                    {product.price}
                  </span>
                  <span className="4xl:text-lg font-bold">
                    {product.finalPrice}
                  </span>
                </p>
                <div className="text-lightgray line-clamp-3">
                  <RenderDangerouslyHTML
                    html={product.customAttributes.shortDescription ?? ""}
                  />
                </div>
                <button
                  title="Shop Now"
                  className="btn-common btn-primary text-nowrap mt-7"
                >
                  <span>Shop Now</span>
                  <i className="fa-solid fa-plus ms-2 text-sm"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default ProductListContent;
