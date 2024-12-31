import { ReadonlyURLSearchParams } from "next/navigation";

interface URLParams {
  sortableAttribute?: string;
  sortOrder?: string;
  view?: string;
  currentPage?: number;
}

export const useURLParams = (
  searchParams: ReadonlyURLSearchParams
): URLParams => {
  return {
    sortableAttribute: searchParams.get("sortableAttribute") ?? "",
    sortOrder: searchParams.get("sortOrder") ?? "",
    view: searchParams.get("view") ?? "grid",
    currentPage: Number(searchParams.get("pageNumber") ?? 1),
  };
};
