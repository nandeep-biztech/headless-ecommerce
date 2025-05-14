import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

interface PaginationProps {
  currentPage: number;
  total: number;
  options?: number[];
  defaultValue: number;
}

export const usePagination = ({
  currentPage,
  total,
  options,
  defaultValue,
}: PaginationProps) => {
  const searchParams = useSearchParams();

  const currentRowsPerPage = useMemo(() => {
    const pageSize = Number(searchParams.get("pageSize")) || defaultValue;

    // Return defaultValue if pageSize is not in allowed options
    return options?.includes(pageSize) ? pageSize : defaultValue;
  }, [options, defaultValue, searchParams]);

  const startItem = (currentPage - 1) * currentRowsPerPage + 1;
  const endItem = Math.min(startItem + currentRowsPerPage - 1, total);
  const totalPages = Math.ceil(total / currentRowsPerPage);

  return { startItem, endItem, totalPages, currentRowsPerPage };
};
