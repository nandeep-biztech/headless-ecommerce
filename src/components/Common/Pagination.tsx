interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  const renderPageButtons = () => {
    const buttons = [];

    // Previous button
    buttons.push(
      <li key="prev">
        <button
          title="Prev"
          onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`w-10 h-10 flex justify-center items-center border rounded-md group hover:border-slate-900 transition-all duration-300 ease-in ${
            currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          <i className="fa-solid fa-chevron-left text-lightgray text-sm transition-all duration-300 ease-in group-hover:text-slate-800"></i>
        </button>
      </li>
    );

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
      buttons.push(
        <li key={i}>
          <button
            title={i.toString()}
            onClick={() => onPageChange(i)}
            className={`w-10 h-10 flex justify-center items-center border rounded-md ${
              currentPage === i
                ? "bg-slate-900 text-white"
                : "text-lightgray group hover:border-slate-900 hover:text-slate-900"
            } transition-all duration-300 ease-in`}
          >
            {i}
          </button>
        </li>
      );
    }

    // Next button
    buttons.push(
      <li key="next">
        <button
          title="Next"
          onClick={() =>
            currentPage < totalPages && onPageChange(currentPage + 1)
          }
          disabled={currentPage === totalPages}
          className={`w-10 h-10 flex justify-center items-center border rounded-md group hover:border-slate-900 transition-all duration-300 ease-in ${
            currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          <i className="fa-solid fa-chevron-right text-lightgray text-sm"></i>
        </button>
      </li>
    );

    return buttons;
  };

  return (
    <div className="pt-[40px] xl:pt-[54px] 2xl:pt-[70px]">
      <ul className="flex justify-center gap-x-2">{renderPageButtons()}</ul>
    </div>
  );
};

export default Pagination;
