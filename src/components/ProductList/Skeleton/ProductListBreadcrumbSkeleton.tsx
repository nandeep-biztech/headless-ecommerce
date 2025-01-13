const ProductListBreadcrumbsSkeleton = () => {
  return (
    <div className="border-t border-b bg-lightbg mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
      <div className="container">
        <nav className="breadcrumb" aria-label="Loading breadcrumb">
          <ol className="flex items-center py-2">
            {/* Home link skeleton */}
            <li className="flex items-center">
              <div className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
              <span className="mx-1.5 text-lightgray text-sm">/</span>
            </li>
            {/* Additional breadcrumb items */}
            {["category1", "category2"].map((item) => (
              <li key={item} className="flex items-center">
                <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
                {item === "category1" && (
                  <span className="mx-1.5 text-lightgray text-sm">/</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default ProductListBreadcrumbsSkeleton;
