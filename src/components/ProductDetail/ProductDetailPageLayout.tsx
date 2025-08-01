"use client";

import ProductDetailPage from "@/components/ProductDetail/ProductDetailPage";
import RelatedProducts from "@/components/ProductDetail/RelatedProducts";
import RecentlyViewProducts from "@/components/ProductList/RecentlyViewProducts";
import { ProductProvider } from "@/contexts/ProductContext";
import ProductDetailTabs from "./ProductDetailTabs";

const ProductDetailPageLayout = ({ urlKey }: { urlKey: string }) => {
  return (
    <ProductProvider>
      <ProductDetailPage productSku={urlKey} />
      <ProductDetailTabs />
      <RelatedProducts />
      <RecentlyViewProducts />
    </ProductProvider>
  );
};

export default ProductDetailPageLayout;
