import ProductListSkeleton from "@/components/ProductListing/ProductListSkeleton";

const loading = () => {
  return <ProductListSkeleton view={"grid"} />;
};

export default loading;
