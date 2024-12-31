import { fetchTrendingProducts } from "@/actions/products";
import ProductSlider from "@/components/ProductSlider";

interface Props {
  localization: {
    trendingProducts: string;
    shopNow: string;
    addToWishlist: string;
    isNew: string;
    isOnSale: string;
  };
}

const TrendingProducts = async ({ localization }: Props) => {
  const trendingProductList = await fetchTrendingProducts();

  if (!trendingProductList.length) return null;

  return (
    <section className="product-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
          {localization.trendingProducts}
        </h2>
        <div className="product-slider relative">
          <ProductSlider
            products={trendingProductList}
            localization={localization}
          />
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;
