import ProductListBreadcrumbsSkeleton from "@/components/ProductList/Skeleton/ProductListBreadcrumbSkeleton";

const CMSPageSkeleton = () => {
  return (
    <div>
      <ProductListBreadcrumbsSkeleton />
      <div className="container container-small !mx-auto">
        <div className="skeleton mx-auto w-1/2 h-11 rounded-lg mb-4"></div>
        <div className="skeleton w-4/5 h-7 rounded-lg mb-4"></div>
        <div className="skeleton w-full h-44 rounded-lg mb-10"></div>

        <div className="skeleton w-52 h-7 rounded-lg mb-4"></div>
        <div className="skeleton w-full h-20 rounded-lg mb-2"></div>
        <div className="skeleton w-full h-7 rounded-lg mb-2"></div>
        <div className="skeleton w-4/5 h-7 rounded-lg mb-10"></div>

        <div className="skeleton w-52 h-7 rounded-lg mb-4"></div>
        <div className="skeleton w-full h-20 rounded-lg mb-2"></div>
        <div className="skeleton w-full h-7 rounded-lg mb-2"></div>
        <div className="skeleton w-4/5 h-7 rounded-lg mb-10"></div>

        <div className="skeleton w-52 h-7 rounded-lg mb-4"></div>
        <div className="skeleton w-full h-20 rounded-lg mb-2"></div>
        <div className="skeleton w-full h-7 rounded-lg mb-2"></div>
        <div className="skeleton w-full h-7 rounded-lg mb-2"></div>
        <div className="skeleton w-4/5 h-7 rounded-lg mb-10"></div>

        <div className="skeleton w-52 h-7 rounded-lg mb-4"></div>
        <div className="skeleton w-full h-20 rounded-lg mb-2"></div>
        <div className="skeleton w-full h-7 rounded-lg mb-2"></div>
        <div className="skeleton w-4/5 h-7 rounded-lg mb-2"></div>
        <div className="skeleton w-full h-7 rounded-lg mb-10"></div>
      </div>
    </div>
  );
};

export default CMSPageSkeleton;
