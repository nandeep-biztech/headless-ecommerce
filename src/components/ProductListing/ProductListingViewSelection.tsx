"use client";
import { useState } from "react";

type ViewMode = "grid" | "list";

const ProductListingViewSelection = () => {
  const [currentView, setCurrentView] = useState<ViewMode>("grid");

  return (
    <div className="flex items-center gap-x-2">
      <button title="Grid View" onClick={() => setCurrentView("grid")}>
        <div className="flex gap-x-[2.5px] overflow-hidden w-5">
          <i
            className={`fa-solid fa-grip-vertical text-lg ${
              currentView === "grid" ? "text-primary" : "text-slate-900"
            }`}
          ></i>
          <i
            className={`fa-solid fa-grip-vertical text-lg ${
              currentView === "grid" ? "text-primary" : "text-slate-900"
            }`}
          ></i>
        </div>
      </button>
      <button title="List View" onClick={() => setCurrentView("list")}>
        <i
          className={`fa-solid fa-list-ul text-lg ${
            currentView === "list" ? "text-primary" : "text-slate-900"
          }`}
        ></i>
      </button>
    </div>
  );
};

export default ProductListingViewSelection;
