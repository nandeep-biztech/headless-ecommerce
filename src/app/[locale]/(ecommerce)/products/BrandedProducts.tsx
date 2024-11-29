import client from "@/lib/apiClient";
import { ProductAPI } from "headless-api-wrapper-types";
import BrandedProductSlider from "./BrandedProductSlider";
interface Props {
  localization: {
    brandedProducts: string;
  };
}

const fetchBrandedProducts = async () => {
  const response: ProductAPI.BrandedProductResponse = await client
    .request("getBrandedProducts")
    .query({ product_type: "branded_products" })
    .execute();
  console.log(response);

  return response.data?.branded_products || [];
};

const BrandedProducts = async ({ localization: { brandedProducts } }: Props) => {
  const productList = await fetchBrandedProducts();

  if (productList.length === 0) return null;
  return (
    <>
      <section
        className="branded-product py-[40px] xl:py-[54px] 2xl:py-[70px] mb-[40px] xl:mb-[54px] 2xl:mb-[70px] bg-cover bg-no-repeat"
        style={{ backgroundImage: "url(/images/branded-product-bg.png)" }}
      >
        <div className="container container-small">
          <div className="flex flex-wrap justify-between gap-y-10 md:gap-y-0">
            <div className="w-full md:w-[calc(50%-15px)] lg:w-[445px] rounded-lg">
              <div className="relative h-full"></div>
            </div>
            <div className="w-full md:w-[calc(50%-15px)] lg:w-[calc(100%-445px)] lg:ps-10 xl:ps-16 2xl:ps-24">
              <h4 className="text-center text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 xl:mb-8 2xl:mb-12">
                {brandedProducts}
              </h4>
              <div className="product-slider relative">
                <BrandedProductSlider products={productList} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BrandedProducts;
