const ProductListBreadcrumbsSkeleton = () => {
  // Pre-define categories to avoid array creation on each render
  const CATEGORIES = ["category1", "category2"] as const;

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
            {CATEGORIES.map((item, index) => (
              <li key={item} className="flex items-center">
                <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
                {index === 0 && (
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
