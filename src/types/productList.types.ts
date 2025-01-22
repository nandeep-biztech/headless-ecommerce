export type View = "grid" | "list";

export type Filters = {
  [key: string]: string[];
};

export interface SearchParams {
  view?: View;
  searchText?: string;
  pageNumber?: number;
  sortableAttribute?: string;
  sortOrder?: string;
  filters?: Filters;
  minData?: boolean;
}

export type AppliedFilterItem = {
  label: string;
  value: string;
  id: string | number;
  key: string;
  type: string;
};

export type BreadcrumbItem = {
  label: string;
  href: string;
};
