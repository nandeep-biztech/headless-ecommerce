import client from "@/lib/apiClient";
import { FeaturedProducts } from "headless-ui-components";
import { getLocaleDictionary } from "@/utils/dictionaries";

interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  custom_attributes?: {
    attribute_code: string;
    value: string;
  }[];
  media_gallery_entries: MediaGallery[];
}

interface ProductResponse {
  items: Product[];
  total_count: number;
}

interface MediaGallery {
  id: number;
  media_type: string;
  file: string;
}

const getRandomRating = (min: number = 1, max: number = 5): number => {
  return parseFloat((Math.random() * (max - min) + min).toFixed(1));
};

const fetchProducts = async () => {
  const response = await client
    .request("getProducts")
    .query({ "searchCriteria[pageSize]": 20 })
    .execute();

  const products = response as ProductResponse;
  return transformMagentoProducts(products.items);
};

const transformMagentoProducts = (products: Product[]) => {
  return products.map((product) => {
    // Construct the image URL (modify base URL as per your Magento instance)
    const imageUrl = `https://coreproduct.brushyourideas.com/media/catalog/product${
      product.media_gallery_entries[0]?.file || ""
    }`;
    const originalPrice = product.price;

    // Check if the product is new
    const isNew =
      product.custom_attributes?.find(
        (attr) =>
          attr.attribute_code === "is_new" || attr.attribute_code === "new"
      )?.value === "1";

    return {
      id: product.id.toString(),
      name: product.name,
      image: imageUrl,
      price: product.price,
      originalPrice: originalPrice,
      rating: getRandomRating(), // Placeholder value, replace if you have actual rating data
      reviewCount: Math.floor(Math.random() * 200), // Placeholder value, replace if you have actual review data
      isNew: isNew,
    };
  });
};

const CustomizedFeaturedProduct = async () => {
  const mockProducts = await fetchProducts();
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
        showOriginalPrice={false}
        showDiscountBadge={false}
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

export default CustomizedFeaturedProduct;
