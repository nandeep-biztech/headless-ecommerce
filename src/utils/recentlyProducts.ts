"use client";
import Cookies from "js-cookie";

const getRecentlyViewProduct = () => {
  const getRecentlyViewProduct = Cookies.get("RECENTLY_VIEW_PRODUCTS");

  return getRecentlyViewProduct ? JSON.parse(getRecentlyViewProduct) : [];
}

export const addProductToCookie = (id: number, sku: string, expiry: number = 600000) => {
  const currentRecentlyViewProduct = getRecentlyViewProduct();
  console.log(Date.now() + expiry, "timeExpires GD");
  console.log(Date.now(), "Now GD");
  console.log(expiry, "expiry GD");
  const values = {
    id: id.toString(),
    sku: sku,
    timeExpires: Date.now() + expiry
  };

  if (currentRecentlyViewProduct.length === 0) {
    // If cookie is blank, set current product details
    currentRecentlyViewProduct.push(values);
  } else {
    const existingProductIndex = currentRecentlyViewProduct.findIndex((product: { id: string; sku: string; timeExpires: number }) => product.id === id.toString());
    if (existingProductIndex === -1) {
      // If product ID is not present, push new product
      currentRecentlyViewProduct.push(values);
    } else {
      // If present, update only timeExpires
      currentRecentlyViewProduct[existingProductIndex].timeExpires = values.timeExpires;
    }
  }
  Cookies.set("RECENTLY_VIEW_PRODUCTS", JSON.stringify(currentRecentlyViewProduct), { path: "/", expires: 365 });
}

export const getRecentlyViewProductData = (id: number, maxProduct: number) => {
  const currentRecentlyViewProduct = getRecentlyViewProduct();
  // Filter out products that do not match the passed id and have expired
  const nonMatchingProducts = currentRecentlyViewProduct
    .filter((product: { id: string; sku: string; timeExpires: number }) => 
      product.id !== id.toString() && product.timeExpires > Date.now()
    )
    .sort((a: { timeExpires: number }, b: { timeExpires: number }) => b.timeExpires - a.timeExpires)
    .map(({ id, sku }: { id: string; sku: string }) => ({ id, sku }))
    .slice(0, maxProduct);
  
  // Remove expired products from the cookie
  const updatedProducts = currentRecentlyViewProduct
    .filter((product: { id: string; sku: string; timeExpires: number }) => 
      product.timeExpires > Date.now()
    );
  Cookies.set("RECENTLY_VIEW_PRODUCTS", JSON.stringify(updatedProducts), { path: "/", expires: 365 });

  return nonMatchingProducts;
}
