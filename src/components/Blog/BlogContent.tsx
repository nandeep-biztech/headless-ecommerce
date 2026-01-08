"use client";

import { LocalizationContext } from "@/contexts/LocalizationContext";
import { formatDate, generateRoute, parseDateToISO } from "@/utils/helpers";
import { BlogAPI } from "headless-api-wrapper-types";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { BlogCard } from "headless-ui-components/Blog";
import { getBlogs } from "@/actions/blog";
import { ROUTES } from "@/constants/route";
import { useSetting } from "@/contexts/SettingContext";
import { BLOG_PAGE_SIZE_FOR_LISTING_AND_HOME_PAGE } from "@/constants";
import { ArticleSchema } from "headless-analytics-scripts";
import BlogSkeleton from "./BlogSkeleton";

interface Props {
  containerClass?: string;
}

const BlogContent = ({ containerClass }: Props) => {
  const { localization, storeURL } = useContext(LocalizationContext);
  const [blogs, setBlogs] = useState<BlogAPI.Blog[]>([]);
  const [originalBlogs, setOriginalBlogs] = useState<BlogAPI.Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { blogSettings } = useSetting();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setError(null);
        const blogs = (
          await getBlogs(
            { pageSize: BLOG_PAGE_SIZE_FOR_LISTING_AND_HOME_PAGE },
            true
          )
        ).data?.blogs;

        if (blogs && blogs.length > 0) {
          setOriginalBlogs(blogs);
          setBlogs(
            blogs.map((blog) => ({ ...blog, date: formatDate(blog.date) }))
          );
        } else {
          setOriginalBlogs([]);
          setBlogs([]);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setError("Failed to load blogs. Please try again later.");
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Loading state
  if (loading) {
    return <BlogSkeleton containerClass={containerClass} />;
  }

  if (!blogs.length || error) {
    return null;
  }

  // Success state - render blogs
  return (
    <>
      {/* Blog Schema */}
      <ArticleSchema
        articles={originalBlogs.map((blog) => ({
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
      <section>
        <div className={`container mx-auto px-4 ${containerClass || ""}`}>
          <h2 className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] leading-snug 2xl:leading-[58px] font-semibold mb-4 xl:mb-8 text-center">
            {localization.general.blogs}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {blogs.map((blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                LinkComponent={Link}
                ImageComponent={Image}
                localization={{
                  readMore: localization.general.readMore,
                  categories: localization.general.categories,
                }}
                storeURL={storeURL}
                showAllCategories={false}
              />
            ))}
          </div>
          <div className="flex justify-center mt-4 lg:mt-8">
            <Link
              href={`${storeURL}${generateRoute(ROUTES.ALL_BLOGS, {
                blogUrl: blogSettings.blogUrl,
              })}`}
              title={localization.general.viewAllBlogs}
              className="btn btn-primary uppercase bg-transparent border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900 flex items-center"
            >
              <span>{localization.general.viewAllBlogs}</span>
              <i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-3 lg:ms-4"></i>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogContent;
