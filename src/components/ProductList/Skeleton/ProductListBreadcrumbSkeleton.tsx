import { generateUUID } from "@/utils/helpers";

const ProductListBreadcrumbsSkeleton = ({
  length = 3,
  className = "border-t border-b bg-lightbg mb-[40px] xl:mb-[54px] 2xl:mb-[70px]",
}: {
  length?: number;
  className?: string;
}) => {
  return (
    <div className={className}>
      <div className="container">
        <nav className="breadcrumb" aria-label="Loading breadcrumb">
          <ol className="flex items-center py-2">
            {/* Home link skeleton */}
            <li className="flex items-center">
              <div className="h-4 w-12 rounded skeleton" />
              <span className="mx-1.5 text-lightgray text-sm">/</span>
            </li>
            {/* Additional breadcrumb items */}
            {Array.from({ length: length - 1 }).map((_, index) => (
              <li
                key={`${generateUUID()}-${index}`}
                className="flex items-center"
              >
                <div className="h-4 w-24 rounded skeleton" />
                {index < length - 2 && (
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
