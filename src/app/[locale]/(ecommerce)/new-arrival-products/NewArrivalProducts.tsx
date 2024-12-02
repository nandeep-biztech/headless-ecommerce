import { ProductAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";
import ProductSlider from "@/components/ProductSlider";

interface Props {
  localization: {
    newArrivalProducts: string;
    shopNow: string;
    addToWishlist: string;
  };
}

const fetchNewArrivalProducts = async (): Promise<ProductAPI.Product[]> => {
  try {
    const payload: ProductAPI.NewArrivalsProductBody = {
      store_id: "1",
      product_type: "new-arrivals",
    };
    const response: ProductAPI.NewArrivalsProductResponse = await client
      .request("getNewArrivals")
      .query(payload)
      .execute();
    console.log(response);

    return response.data?.new_arrival_products || [];
  } catch (error) {
    console.error("Failed to fetch new arrival products:", error);
    return [];
  }
};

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
