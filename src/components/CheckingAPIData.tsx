import client from "@/lib/apiClient";

interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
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

const fetchProducts = async () => {
  const response = await client
    .request("getProducts")
    .query({ "searchCriteria[pageSize]": 2 })
    .execute();

  return response as ProductResponse;
};

const CheckingAPIData = async () => {
  const productsResponse = await fetchProducts(); // Define type here
  const products: Product[] = productsResponse.items; // Access items from the response

  return (
    <>
      <div>
        <h1>Products</h1>
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <h2>{product.name}</h2>
              <p>Price: ${product.price}</p>
              <div>
                {product.media_gallery_entries
                  .filter((media) => media.media_type === "image") // Filter by media type
                  .map((media) => (
                    <img
                      key={media.id}
                      src={`https://coreproduct.brushyourideas.com/media/catalog/product${media.file}`} // Generate image URL
                      alt={product.name}
                      className="w-32 h-32 object-cover" // Optional: add Tailwind CSS classes for styling
                    />
                  ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default CheckingAPIData;
