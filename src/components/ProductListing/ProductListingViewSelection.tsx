import { Button } from "headless-ui-components";

interface ProductListingViewSelectionProps {
  isGridView: boolean;
  onViewChange: (isGrid: boolean) => void;
  localization: {
    gridView: string;
    listView: string;
  };
}

const ProductListingViewSelection = ({
  isGridView,
  onViewChange,
  localization = {
    gridView: "Grid View",
    listView: "List View",
  },
}: ProductListingViewSelectionProps) => {
  return (
    <div className="flex items-center gap-x-2">
      <Button
        title={localization.gridView}
        onClick={() => onViewChange(true)}
        className={`flex gap-x-[2.5px] overflow-hidden w-5 ${
          isGridView ? "text-slate-900" : "text-lightgray"
        }`}
      >
        <div className="flex gap-x-[2.5px] overflow-hidden w-5">
          <i
            className={`fa-solid fa-grip-vertical text-lg ${
              isGridView ? "text-slate-900" : "text-lightgray"
            }`}
          ></i>
          <i
            className={`fa-solid fa-grip-vertical text-lg ${
              isGridView ? "text-slate-900" : "text-lightgray"
            }`}
          ></i>
        </div>
      </Button>
      <Button
        title={localization.listView}
        onClick={() => onViewChange(false)}
        className={`flex gap-x-[2.5px] overflow-hidden w-5 ${
          !isGridView ? "text-slate-900" : "text-lightgray"
        }`}
      >
        <i
          className={`fa-solid fa-list-ul text-lg ${
            !isGridView ? "text-slate-900" : "text-lightgray"
          }`}
        ></i>
      </Button>
    </div>
  );
};

export default ProductListingViewSelection;
