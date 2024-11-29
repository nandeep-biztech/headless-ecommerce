import { ProductAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";
import ProductSlider from "@/components/ProductSlider";

interface Props {
  localization: {
    popularProducts: string;
    shopNow: string;
    addToWishlist: string;
  };
}

const fetchPopularProducts = async (): Promise<ProductAPI.Product[]> => {
  try {
    const payload: ProductAPI.PopularProductBody = {
      store_id: "1",
      product_type: "popular_products",
    };
    const response: ProductAPI.PopularProductResponse = await client
      .request("getPopularProducts")
      .query(payload)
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
          <ProductSlider
            products={popularProductList}
            localization={localization}
          />
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;
