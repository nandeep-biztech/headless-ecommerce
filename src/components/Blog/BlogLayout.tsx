"use client";

import { getBlogDetails, getBlogLeftPanel, getBlogs } from "@/actions/blog";
import {
  BLOG_URL_PREFIX,
  DEFAULT_ROWS_PER_PAGE_FOR_BLOG,
  DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_BLOG,
} from "@/constants";
import { MIN_SEARCH_LENGTH } from "@/constants/customer";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSetting } from "@/contexts/SettingContext";
import { usePagination } from "@/hooks/usePagination";
import { BreadcrumbItem } from "@/types/productList.types";
import {
  formatDate,
  generateRoute,
  isMobile,
  parseDateToISO,
} from "@/utils/helpers";
import { sanitizeInput } from "@/utils/trimSpaces";
import { BlogAPI, ProductAPI } from "headless-api-wrapper-types";
import {
  BlogDetails,
  BlogFilterPanel,
  BlogListView,
} from "headless-ui-components/Blog";
import { FilterIcon } from "headless-ui-components/FilterPanel";
import { Breadcrumb } from "headless-ui-components/Utilities";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, notFound, usePathname } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { useEffect, useMemo, useState, useCallback } from "react";
import ProductListBreadcrumbsSkeleton from "../ProductList/Skeleton/ProductListBreadcrumbSkeleton";
import { useSEODetails } from "@/hooks/useSEODetails";
import {
  addUrlToLastBreadcrumb,
  ArticleSchema,
  BreadcrumbSchema,
} from "headless-analytics-scripts";
import ScrollPreserver from "@/components/ScrollPreserver";

interface BlogLayoutProps {
  filterKey: string;
  filterValue?: string;
}

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const BlogLayout = ({ filterKey, filterValue }: BlogLayoutProps) => {
  const router = useRouter();
  const { storeURL, localization } = useLocalization();
  const pathname = usePathname();
  const { blogSettings } = useSetting();
  const { setSEODetails } = useSEODetails();

  useEffect(() => {
    if (!pathname.includes(blogSettings.blogUrl)) {
      notFound();
    }

    if (
      filterKey === blogSettings.blogUrl.split("/")[0] &&
      [
        BLOG_URL_PREFIX.CATEGORY,
        BLOG_URL_PREFIX.TAG,
        BLOG_URL_PREFIX.SEARCH,
        BLOG_URL_PREFIX.POST,
        BLOG_URL_PREFIX.MONTH,
      ].includes(filterValue ?? "")
    ) {
      notFound();
    }
  }, [pathname, blogSettings.blogUrl, filterKey, filterValue]);

  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
  const searchParams = useSearchParams();

  const currentView = useMemo(
    () => (isMobile() ? "list" : searchParams.get("view") ?? "grid"),
    [searchParams]
  );

  const currentPage = useMemo(
    () => Number(searchParams.get("pageNumber")) || 1,
    [searchParams]
  );

  const [blogs, setBlogs] = useState<BlogAPI.Blog[]>([]);
  const [pagination, setPagination] = useState<ProductAPI.Pagination>(
    {} as ProductAPI.Pagination
  );
  const [blogDetailResponse, setBlogDetailResponse] = useState<
    BlogAPI.BlogDetailResponse["data"]
  >({} as BlogAPI.BlogDetailResponse["data"]);
  const [filters, setFilters] = useState<BlogAPI.BlogLeftLayerResponse["data"]>(
    {} as BlogAPI.BlogLeftLayerResponse["data"]
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isFilterLoading, setIsFilterLoading] = useState<boolean>(true);

  useEffect(() => {
    const handleScroll = (event: Event) => {
      event.preventDefault();
    };

    if (isFilterSidebarOpen) {
      document.body.classList.add("overflow-hidden");
      window.addEventListener("scroll", handleScroll, { passive: false });
    } else {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("scroll", handleScroll);
    }

    // Cleanup function to remove the class and event listener when the component unmounts
    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isFilterSidebarOpen]);

  const findCategoryLabel = useCallback(
    (categories: BlogAPI.Category[], urlKey: string): string | undefined => {
      const findInCategories = (
        cats: BlogAPI.Category[]
      ): string | undefined => {
        for (const cat of cats) {
          if (`/${cat.urlKey}` === urlKey) {
            return cat.label;
          }
          if (cat.children?.length) {
            const found = findInCategories(cat.children);
            if (found) return found;
          }
        }
        return undefined;
      };

      return findInCategories(categories);
    },
    []
  );

  const breadcrumbItems = useMemo(() => {
    const baseItems: BreadcrumbItem[] = [
      { label: localization.general.home, href: storeURL },
      {
        label: localization.general.blogs,
        href: `${storeURL}${generateRoute(ROUTES.ALL_BLOGS, {
          blogUrl: blogSettings.blogUrl,
        })}`,
      },
    ];

    if (filterValue) {
      const { blogUrl } = blogSettings;
      const generateLabel = (value: string, fallback?: string) =>
        fallback ?? decodeURIComponent(value).replace(/-/g, " ");
      const addBreadcrumb = (label: string) => baseItems.push({ label });
      const categoryUrl = generateRoute(ROUTES.CATEGORY_BLOGS, {
        blogUrl,
        urlKey: filterValue,
      });

      switch (filterKey) {
        case BLOG_URL_PREFIX.CATEGORY:
          addBreadcrumb(
            generateLabel(
              filterValue,
              filters?.categories
                ? findCategoryLabel(filters.categories, categoryUrl)
                : undefined
            )
          );
          break;
        case BLOG_URL_PREFIX.TAG:
          addBreadcrumb(
            generateLabel(
              filterValue,
              filters?.tags?.find(
                (t) =>
                  `/${t.urlKey}` ===
                  generateRoute(ROUTES.TAG_BLOGS, {
                    blogUrl,
                    urlKey: filterValue,
                  })
              )?.label
            )
          );
          break;
        case BLOG_URL_PREFIX.SEARCH:
          addBreadcrumb(decodeURIComponent(filterValue));
          break;
        case BLOG_URL_PREFIX.POST:
          addBreadcrumb(
            blogDetailResponse?.blogDetails?.name ??
              decodeURIComponent(filterValue).replace(/-/g, " ")
          );
          break;
        case BLOG_URL_PREFIX.MONTH:
          addBreadcrumb(
            formatDate(decodeURIComponent(filterValue), "MMMM YYYY")
          );
          break;
      }
    }
    return baseItems;
  }, [
    localization,
    storeURL,
    filterValue,
    filterKey,
    filters,
    blogDetailResponse,
    blogSettings,
    findCategoryLabel,
  ]);

  const blogTitle = useMemo(() => {
    if (filterKey === BLOG_URL_PREFIX.MONTH) {
      return formatDate(decodeURIComponent(filterValue ?? ""), "MMMM YYYY");
    }

    const lastBreadcrumb = breadcrumbItems[breadcrumbItems.length - 1];
    if (
      [BLOG_URL_PREFIX.CATEGORY, BLOG_URL_PREFIX.TAG].includes(filterKey) &&
      filterValue
    ) {
      return lastBreadcrumb.label;
    }

    return localization.general.blogs;
  }, [filterKey, localization, filterValue, breadcrumbItems]);

  useEffect(() => {
    // Set SEO details based on breadcrumbs
    const lastBreadcrumb = breadcrumbItems[breadcrumbItems.length - 1];
    setSEODetails({
      metaTitle: lastBreadcrumb.label,
      metaDescription: lastBreadcrumb.label,
      metaKeywords: lastBreadcrumb.label,
    });
  }, [breadcrumbItems, setSEODetails]);

  // Fetch left panel filters only once
  useEffect(() => {
    const fetchBlogLeftPanel = async () => {
      try {
        setIsFilterLoading(true);
        const response = await getBlogLeftPanel();
        setFilters({
          categories: response.data!.categories,
          recentPosts: response.data!.recentPosts.map((post) => ({
            ...post,
            date: formatDate(post.date),
          })),
          archive: response.data!.archive,
          tags: response.data!.tags,
        });
        setIsFilterLoading(false);
      } catch (error) {
        console.error("Failed to fetch blog left panel:", error);
        setIsFilterLoading(false);
      }
    };

    fetchBlogLeftPanel();
  }, []);

  const { startItem, endItem, totalPages, currentRowsPerPage } = usePagination({
    currentPage,
    defaultValue: DEFAULT_ROWS_PER_PAGE_FOR_BLOG,
    total: pagination.total,
    options: DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_BLOG,
  });

  // Fetch blogs or blog details based on filterKey
  useEffect(() => {
    const fetchBlogsOrDetails = async () => {
      setIsLoading(true);

      if (
        filterKey === BLOG_URL_PREFIX.CATEGORY ||
        filterKey === BLOG_URL_PREFIX.MONTH ||
        filterKey === BLOG_URL_PREFIX.TAG ||
        filterKey === BLOG_URL_PREFIX.SEARCH ||
        filterKey === blogSettings.blogUrl
      ) {
        try {
          const response = await getBlogs({
            pageSize: currentRowsPerPage,
            pageNumber: currentPage,
            ...(filterKey === BLOG_URL_PREFIX.CATEGORY &&
              filterValue && { category: decodeURIComponent(filterValue) }),
            ...(filterKey === BLOG_URL_PREFIX.MONTH &&
              filterValue && { month: decodeURIComponent(filterValue) }),
            ...(filterKey === BLOG_URL_PREFIX.TAG &&
              filterValue && { tag: decodeURIComponent(filterValue) }),
            ...(filterKey === BLOG_URL_PREFIX.SEARCH &&
              filterValue && { searchText: decodeURIComponent(filterValue) }),
          });
          const blogs = response.data?.blogs.map((blog) => ({
            ...blog,
            date: formatDate(blog.date),
          }));
          setBlogs(blogs ?? []);
          setPagination(
            response.data?.pagination ?? ({} as ProductAPI.Pagination)
          );
        } catch (error) {
          console.error("Failed to fetch blogs:", error);
        }
      } else if (filterKey === BLOG_URL_PREFIX.POST && filterValue) {
        try {
          const response = await getBlogDetails({ urlKey: filterValue });
          if (response.data?.blogDetails && response.status === "success") {
            setBlogDetailResponse({
              ...response.data,
              blogDetails: {
                ...response.data.blogDetails,
                date: formatDate(response.data.blogDetails.date),
              },
            });
          }
        } catch (error) {
          console.error("Failed to fetch blog details:", error);
        }
      }

      setIsLoading(false);
    };

    fetchBlogsOrDetails();
  }, [
    filterKey,
    filterValue,
    currentPage,
    blogSettings.blogUrl,
    currentRowsPerPage,
  ]);

  const handleViewChange = (view: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", view);
    window.history.pushState(null, "", `?${params.toString()}`);
  };

  const handlePageChange = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("pageNumber", page.toString());
      window.history.pushState(null, "", `?${params.toString()}`);
    },
    [searchParams]
  );

  const handleChangeRowsPerPage = useCallback(
    (limit: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("pageSize", limit.toString());
      params.set("pageNumber", "1");
      router.push(`?${decodeURI(params.toString())}`);
    },
    [router, searchParams]
  );

  const handleEnterPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const sanitizedQuery = sanitizeInput((e.target as HTMLInputElement).value);

    if (e.key === "Enter") {
      if (sanitizedQuery.length >= MIN_SEARCH_LENGTH) {
        router.push(
          `${storeURL}${generateRoute(ROUTES.SEARCH_BLOGS, {
            blogUrl: blogSettings.blogUrl,
            searchQuery: sanitizedQuery,
          })}`
        );
      } else if (
        sanitizedQuery.length === 0 &&
        filterKey === BLOG_URL_PREFIX.SEARCH &&
        filterValue
      ) {
        router.push(
          `${storeURL}${generateRoute(ROUTES.ALL_BLOGS, {
            blogUrl: blogSettings.blogUrl,
          })}`
        );
      }
    }
  };

  if (
    filterKey === BLOG_URL_PREFIX.POST &&
    !isLoading &&
    !blogDetailResponse?.blogDetails
  ) {
    notFound();
  }

  const renderContent = () => {
    if (filterKey === BLOG_URL_PREFIX.POST) {
      return (
        <BlogDetails
          blogDetailsResponse={blogDetailResponse}
          ImageComponent={Image}
          LinkComponent={Link}
          localization={{
            categories: localization.general.categories,
            by: localization.general.by,
          }}
          isLoading={isLoading}
          storeURL={storeURL}
        />
      );
    }

    if (!isLoading && blogs.length === 0) {
      return (
        <div className="flex flex-col items-center mt-6 pt-6 mb-6 xl:mb-10 2xl:mb-14 flex-1">
          <Image
            className="w-[300px] h-[300px]"
            src="/images/empty-product.svg"
            title={localization.general.noBlogsFound}
            alt={localization.general.noBlogsFound}
            width={300}
            height={300}
            priority={false}
            loading="lazy"
          />
          <p className="pt-6 mt-6 text-xl font-semibold">
            {localization.general.stayTuned}
          </p>
          <p className="text-lightgray mt-1">
            {localization.general.noBlogsAvailable}
          </p>
        </div>
      );
    }

    return (
      <BlogListView
        blogs={blogs}
        pagination={pagination}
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
          results: localization.pagination.results,
          prevLabel: localization.pagination.prevLabel,
          nextLabel: localization.pagination.nextLabel,
          readMore: localization.general.readMore,
          categories: localization.general.categories,
          for: localization.pagination.for,
          resultsPerPage: localization.pagination.resultsPerPage,
        }}
        handleViewChange={handleViewChange}
        handlePageChange={handlePageChange}
        LinkComponent={Link}
        ImageComponent={Image}
        isLoading={isLoading}
        searchQuery={
          filterKey === BLOG_URL_PREFIX.SEARCH
            ? decodeURIComponent(filterValue ?? "")
            : ""
        }
        storeURL={storeURL}
        isMobile={isMobile()}
        handleChangeRowsPerPage={handleChangeRowsPerPage}
        currentRowsPerPage={currentRowsPerPage}
        perPageOptions={DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_BLOG}
      />
    );
  };

  return (
    <ScrollPreserver>
      {filterKey !== BLOG_URL_PREFIX.SEARCH && (
        // Breadcrumb Schema
        <BreadcrumbSchema
          breadcrumbs={addUrlToLastBreadcrumb(
            breadcrumbItems,
            (() => {
              const { blogUrl } = blogSettings;

              switch (filterKey) {
                case BLOG_URL_PREFIX.CATEGORY:
                  return generateRoute(`${storeURL}${ROUTES.CATEGORY_BLOGS}`, {
                    blogUrl,
                    urlKey: filterValue ?? "",
                  });
                case BLOG_URL_PREFIX.TAG:
                  return generateRoute(`${storeURL}${ROUTES.TAG_BLOGS}`, {
                    blogUrl,
                    urlKey: filterValue ?? "",
                  });
                case BLOG_URL_PREFIX.SEARCH:
                  return generateRoute(`${storeURL}${ROUTES.SEARCH_BLOGS}`, {
                    blogUrl,
                    searchQuery: filterValue ?? "",
                  });
                case BLOG_URL_PREFIX.POST:
                  return generateRoute(`${storeURL}${ROUTES.POST_BLOGS}`, {
                    blogUrl,
                    urlKey: filterValue ?? "",
                  });
                case BLOG_URL_PREFIX.MONTH:
                  return generateRoute(`${storeURL}${ROUTES.MONTH_BLOGS}`, {
                    blogUrl,
                    urlKey: filterValue ?? "",
                  });
                default:
                  return "";
              }
            })()
          )}
        />
      )}
      {filterKey !== BLOG_URL_PREFIX.SEARCH && (
        // Blog Schema
        <ArticleSchema
          articles={blogs.map((blog) => ({
            type: "BlogPosting",
            headline: blog.name,
            description: blog.shortDescription,
            image: blog.image ? [blog.image] : [],
            datePublished: parseDateToISO(blog.date),
            author: [
              {
                name: blog.authorInfo.name,
                url: blog.authorInfo.urlKey,
              },
            ],
            url: `${storeURL}${generateRoute(ROUTES.POST_BLOGS, {
              blogUrl: blogSettings.blogUrl,
              urlKey: blog.urlKey,
            })}`,
          }))}
        />
      )}
      {isFilterLoading || isLoading ? (
        <ProductListBreadcrumbsSkeleton />
      ) : (
        <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      )}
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
            {filterKey !== BLOG_URL_PREFIX.POST &&
              filterKey !== BLOG_URL_PREFIX.SEARCH &&
              (isLoading ? (
                <div className="skeleton rounded-lg h-7 md:h-12 w-48 md:w-64 lg:w-80 2xl:w-[300px]"></div>
              ) : (
                <h1 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium">
                  {blogTitle}
                </h1>
              ))}
          </div>
          <div className="flex flex-wrap">
            <BlogFilterPanel
              isFilterLoading={isFilterLoading}
              isFilterSidebarOpen={isFilterSidebarOpen}
              filters={filters}
              localization={{
                recentPosts: localization.general.recentPosts,
                archive: localization.general.archive,
                tags: localization.general.tags,
                categories: localization.general.categories,
                enterToSearchBlogs: localization.general.enterToSearchBlogs,
                filter: localization.products.filter,
              }}
              LinkComponent={Link}
              ImageComponent={Image}
              storeURL={storeURL}
              searchQuery={
                filterKey === BLOG_URL_PREFIX.SEARCH
                  ? decodeURIComponent(filterValue ?? "")
                  : ""
              }
              handleEnterPress={handleEnterPress}
              setIsFilterSidebarOpen={setIsFilterSidebarOpen}
            />
            {renderContent()}
          </div>
          {isFilterSidebarOpen && (
            <div className="fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out opacity-60"></div>
          )}
        </div>
      </section>
    </ScrollPreserver>
  );
};

export default BlogLayout;
