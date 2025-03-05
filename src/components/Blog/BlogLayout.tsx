"use client";

import { getBlogLeftPanel, getBlogs } from "@/actions/blog";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { usePagination } from "@/hooks/usePagination";
import { formatDate, generateRoute } from "@/utils/helpers";
import { BlogAPI, ProductAPI } from "headless-api-wrapper-types";
import { BlogFilterPanel, BlogListView } from "headless-ui-components/Blog";
import { FilterIcon } from "headless-ui-components/FilterPanel";
import { Breadcrumb } from "headless-ui-components/Utilities";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, useCallback } from "react";

interface BlogLayoutProps {
  filterKey: string;
  filterValue: string;
}

interface BlogState {
  blogs: BlogAPI.Blog[];
  pagination: ProductAPI.Pagination;
  isLoading: boolean;
}

interface FilterState {
  isLoading: boolean;
  filters: BlogAPI.BlogLeftLayerResponse["data"];
}

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const BlogLayout = ({ filterKey, filterValue }: BlogLayoutProps) => {
  const { storeURL, localization } = useLocalization();
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
  const searchParams = useSearchParams();

  const currentView = useMemo(
    () => searchParams.get("view") ?? "grid",
    [searchParams]
  );

  const currentPage = useMemo(
    () => Number(searchParams.get("pageNumber")) || 1,
    [searchParams]
  );

  const [blogState, setBlogState] = useState<BlogState>({
    blogs: [],
    pagination: {} as ProductAPI.Pagination,
    isLoading: true,
  });

  const [filterState, setFilterState] = useState<FilterState>({
    isLoading: true,
    filters: {} as BlogAPI.BlogLeftLayerResponse["data"],
  });

  const breadcrumbItems = useMemo(
    () => [
      { label: localization.general.home, href: `${storeURL}` },
      {
        label: localization.general.blogs,
        href: `${storeURL}${generateRoute(ROUTES.CATEGORY_BLOGS, {
          filterValue,
        })}`,
      },
    ],
    [localization, storeURL, filterValue]
  );

  const fetchBlogLeftPanel = async () => {
    console.log(filterKey);
    
    try {
      setFilterState((prevState) => ({ ...prevState, isLoading: true }));
      const response = await getBlogLeftPanel();
      setFilterState({
        filters: {
          categories: response.data!.categories,
          recentPosts: response.data!.recentPosts.map((post) => ({
            ...post,
            date: formatDate(post.date),
          })),
          archive: response.data!.archive,
          tags: response.data!.tags,
        },
        isLoading: false,
      });
    } catch (error) {
      console.error("Failed to fetch blog left panel:", error);
      setFilterState((prevState) => ({ ...prevState, isLoading: false }));
    }
  };

  const fetchBlogs = async () => {
    try {
      setBlogState((prevState) => ({ ...prevState, isLoading: true }));
      const response = await getBlogs({ pageSize: 6, pageNumber: currentPage });
      const blogs = response.data?.blogs.map((blog) => ({
        ...blog,
        date: formatDate(blog.date),
      }));
      setBlogState({
        isLoading: false,
        blogs: blogs ?? [],
        pagination: response.data?.pagination ?? ({} as ProductAPI.Pagination),
      });
    } catch (error) {
      console.error("Failed to fetch blogs:", error);
      setBlogState((prevState) => ({ ...prevState, isLoading: false }));
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([fetchBlogLeftPanel(), fetchBlogs()]);
    };
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const handleViewChange = (view: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", view);
    window.history.pushState(null, "", `?${params.toString()}`);
  };

  const { startItem, endItem, totalPages } = usePagination({
    currentPage,
    itemsPerPage: blogState.pagination.limit,
    total: blogState.pagination.total,
  });

  const handlePageChange = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("pageNumber", page.toString());
      window.history.pushState(null, "", `?${params.toString()}`);
    },
    [searchParams]
  );

  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section>
        <div className="container container-small">
          <div className="mb-6 xl:mb-10 flex gap-x-3 max-[767px]:border max-[767px]:border-slate-900 max-[767px]:rounded-full max-[767px]:p-3 justify-center">
            <FilterIcon
              label={localization.products.filter}
              isOpen={isFilterSidebarOpen}
              onClick={() => setIsFilterSidebarOpen(true)}
              ImageComponent={Image}
              iconSrc="/images/icons/filter.svg"
              title={localization.products.filter}
            />
            <h1 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium">
              {localization.general.blogs}
            </h1>
          </div>
          <div className="flex flex-wrap">
            <BlogFilterPanel
              isFilterSidebarOpen={isFilterSidebarOpen}
              filters={filterState.filters}
              localization={{
                recentPosts: localization.general.recentPosts,
                archive: localization.general.archive,
                tags: localization.general.tags,
                categories: localization.general.categories,
              }}
              LinkComponent={Link}
              ImageComponent={Image}
              storeURL={storeURL}
            />
            <BlogListView
              blogs={blogState.blogs}
              pagination={blogState.pagination}
              currentPage={currentPage}
              totalPages={totalPages}
              currentView={currentView}
              startItem={startItem}
              endItem={endItem}
              localization={{
                gridView: localization.general.gridView,
                listView: localization.general.listView,
                showing: localization.pagination.showing,
                of: localization.pagination.of,
                results: localization.general.results,
                prevLabel: localization.pagination.prevLabel,
                nextLabel: localization.pagination.nextLabel,
                readMore: localization.general.readMore,
                categories: localization.general.categories,
              }}
              handleViewChange={handleViewChange}
              handlePageChange={handlePageChange}
              LinkComponent={Link}
              ImageComponent={Image}
            />
          </div>
          {isFilterSidebarOpen && (
            <div className="fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out opacity-60"></div>
          )}
        </div>
      </section>
    </>
  );
};

export default BlogLayout;
