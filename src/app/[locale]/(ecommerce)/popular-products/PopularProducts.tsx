import { ApiResponse } from "headless-api-wrapper-types";
import PopularProductSlider from "./PopularProductSlider";
import client from "@/lib/apiClient";
import { Product } from "headless-api-wrapper-types/src/modules/common/product";

interface Props {
  localization: {
    popularProducts: string;
    shopNow: string;
    addToWishlist: string;
  };
}

type FetchPopularProductResponse = ApiResponse<{
  popular_products: Product[];
}>;

const fetchPopularProducts = async (): Promise<Product[]> => {
  try {
    const response: FetchPopularProductResponse = await client
      .request("getPopularProducts")
      .query({ product_type: "popular_products", store_id: 1 })
      .execute();

    return response.data?.popular_products || [];
  } catch (error) {
    console.error("Failed to fetch popular products:", error);
    return [];
  }
};

const PopularProducts = async ({ localization }: Props) => {
  const popularProductList = await fetchPopularProducts();

  if (!popularProductList.length) return null;

  return (
    <section className="product-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
          {localization.popularProducts}
        </h2>
        <div className="product-slider relative">
          <PopularProductSlider
            products={popularProductList}
            localization={localization}
          />
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;
