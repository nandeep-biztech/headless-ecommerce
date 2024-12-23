interface ProductListingViewSelectionProps {
  isGridView: boolean;
  onViewChange: (isGrid: boolean) => void;
}

const ProductListingViewSelection = ({
  isGridView,
  onViewChange,
}: ProductListingViewSelectionProps) => {
  return (
    <div className="flex items-center gap-x-2">
      <button title="Grid View" onClick={() => onViewChange(true)}>
        <div className="flex gap-x-[2.5px] overflow-hidden w-5">
          <i
            className={`fa-solid fa-grip-vertical text-lg ${
              isGridView ? "text-primary" : "text-slate-900"
            }`}
          ></i>
          <i
            className={`fa-solid fa-grip-vertical text-lg ${
              isGridView ? "text-primary" : "text-slate-900"
            }`}
          ></i>
        </div>
      </button>
      <button title="List View" onClick={() => onViewChange(false)}>
        <i
          className={`fa-solid fa-list-ul text-lg ${
            !isGridView ? "text-primary" : "text-slate-900"
          }`}
        ></i>
      </button>
    </div>
  );
};

export default ProductListingViewSelection;
