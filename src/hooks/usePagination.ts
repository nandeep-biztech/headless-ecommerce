interface PaginationProps {
  currentPage: number;
  itemsPerPage: number;
  total: number;
}

export const usePagination = ({
  currentPage,
  itemsPerPage,
  total,
}: PaginationProps) => {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(startItem + itemsPerPage - 1, total);
  const totalPages = Math.ceil(total / itemsPerPage);

  return { startItem, endItem, totalPages };
};
