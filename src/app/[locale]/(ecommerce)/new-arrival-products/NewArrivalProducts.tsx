import ProductSlider from "@/components/ProductSlider";
import { fetchNewArrivalProducts } from "@/actions/products";

interface Props {
  localization: {
    newArrivalProducts: string;
    shopNow: string;
    addToWishlist: string;
    isNew: string;
    isOnSale: string;
  };
}

const NewArrivalProducts = async ({ localization }: Props) => {
  const newArrivalProductList = await fetchNewArrivalProducts();

  if (!newArrivalProductList.length) return null;

  return (
    <section className="product-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
          {localization.newArrivalProducts}
        </h2>
        <div className="product-slider relative">
          <ProductSlider
            products={newArrivalProductList}
            localization={localization}
          />
        </div>
      </div>
    </section>
  );
};

export default NewArrivalProducts;
