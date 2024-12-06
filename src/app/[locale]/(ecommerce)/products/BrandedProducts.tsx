import client from "@/lib/apiClient";
import { ProductAPI } from "headless-api-wrapper-types";
import BrandedProductSlider from "./BrandedProductSlider";
import BrandedBannerSlider from "./BrandedBannerSlider";
import { BRANDED_PRODUCT_BG_IMAGE } from "@/constants";
interface Props {
  localization: {
    brandedProducts: string;
  };
}

interface BannerDetails {
  title: string;
  description: string;
  image_url: string;
  button_text: string;
  button_url: string;
  sort_order: string;
}

const fetchBrandedProducts = async () => {
  try {
    const payload: ProductAPI.BrandedProductBody = {
      store_id: "1",
      product_type: "branded_products",
    };

    const response: ProductAPI.BrandedProductResponse = await client
      .request("getBrandedProducts")
      .query(payload)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch new branded products:", error);
    return null;
  }
};

const BrandedProducts = async ({
  localization: { brandedProducts },
}: Props) => {
  const brandedProductResponse = await fetchBrandedProducts();
  if (!brandedProductResponse) return null;

  const productList = brandedProductResponse.data?.branded_products ?? [];
  const backgroundImage = brandedProductResponse.data?.background_image ?? "";
  const bannerDetails = (brandedProductResponse.data?.banner_details ??
    []) as BannerDetails[];

  return (
    <section
      className="branded-product py-[40px] xl:py-[54px] 2xl:py-[70px] mb-[40px] xl:mb-[54px] 2xl:mb-[70px] bg-cover bg-no-repeat"
      style={{
        backgroundImage: backgroundImage
          ? `url(${backgroundImage})`
          : `url(${BRANDED_PRODUCT_BG_IMAGE})`,
        backgroundColor: backgroundImage ? undefined : "#f0f0f0",
      }}
    >
      <div className="container container-small">
        <div className="flex flex-wrap justify-between gap-y-10 md:gap-y-0">
          {bannerDetails.length > 0 && (
            <div
              className={`w-full ${
                productList.length > 0
                  ? "md:w-[calc(50%-15px)] lg:w-[445px]"
                  : ""
              } rounded-lg`}
            >
              <div className="relative h-full">
                <BrandedBannerSlider bannerDetails={bannerDetails} />
              </div>
            </div>
          )}
          {productList.length > 0 && (
            <div
              className={`w-full ${
                bannerDetails.length > 0
                  ? "md:w-[calc(50%-15px)] lg:w-[calc(100%-445px)] lg:ps-10 xl:ps-16 2xl:ps-24"
                  : ""
              }`}
            >
              <h4 className="text-center text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 xl:mb-8 2xl:mb-12">
                {brandedProducts}
              </h4>
              <div className="product-slider relative">
                <BrandedProductSlider products={productList} />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BrandedProducts;
