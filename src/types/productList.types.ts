export type Filters = {
  [key: string]: string[];
};

export interface SearchParams {
  view?: "grid" | "list";
  searchText?: string;
  pageNumber?: number;
  sortableAttribute?: string;
  sortOrder?: string;
  filters?: Filters;
}

export type AppliedFilterItem = {
  label: string;
  value: string;
  id: string | number;
  key: string;
  type: string;
};
