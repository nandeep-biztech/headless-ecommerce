import { FeaturedProducts } from "headless-ui-components";
import { getLocaleDictionary } from "@/utils/dictionaries";
import mockProducts from "@/mockData";

const FeaturedProduct = async () => {
  const lDic = await getLocaleDictionary();
  
  return (
    <>
      <h1 className="text-2xl font-bold mb-4">
        {lDic.products.featuredProducts}
      </h1>
      <FeaturedProducts
        products={mockProducts}
        showRatings={true}
        showAddToCart={true}
        showQuickView={true}
        showOriginalPrice={true}
        showDiscountBadge={true}
        showWishlistButton={true}
        layout="grid"
        localization={{
          addToCart: lDic.products.cart,
          quickView: lDic.products.quickView,
        }}
      />
    </>
  );
};

export default FeaturedProduct;
