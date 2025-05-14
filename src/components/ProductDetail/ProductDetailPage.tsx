"use client";

import ProductDetails from "./ProductDetails";

const ProductDetailPage = ({ params }: { params: { url_key: string } }) => {
  return <ProductDetails productSku={params.url_key} />;
};

export default ProductDetailPage;
