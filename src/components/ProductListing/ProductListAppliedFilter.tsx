"use client";

interface FilterItem {
  type: string;
  value: string;
}

interface ProductListAppliedFilterProps {
  filters: FilterItem[];
}

const ProductListAppliedFilter = ({
  filters,
}: ProductListAppliedFilterProps) => {
  const handleClearAll = () => {
    console.log("Clear all filters");
  };

  const handleRemove = (type: string) => {
    console.log(`Remove ${type} filter`);
  };

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <div
            key={`${filter.type}-${filter.value}`}
            className="inline-flex items-center gap-2 px-2 py-1 bg-lightbg border rounded-md"
          >
            <p className="text-sm">
              <span className="font-semibold">{filter.type}:</span>{" "}
              {filter.value}
            </p>
            <button
              title="Remove"
              className="leading-5 mt-1"
              onClick={() => handleRemove(filter.type)}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        ))}
      </div>
      {filters.length > 0 && (
        <button
          title="Clear All"
          onClick={handleClearAll}
          className="text-primary font-bold uppercase mt-5 md:mt-7 underline underline-offset-4 hover:decoration-transparent transition-all duration-300 ease-in"
        >
          Clear All
        </button>
      )}
    </>
  );
};

export default ProductListAppliedFilter;
