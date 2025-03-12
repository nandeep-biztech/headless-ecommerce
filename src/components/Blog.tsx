"use client";

import { LocalizationContext } from "@/contexts/LocalizationContext";
import { formatDate, generateRoute } from "@/utils/helpers";
import { BlogAPI, SettingsAPI } from "headless-api-wrapper-types";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { BlogCard } from "headless-ui-components/Blog";
import { getBlogs } from "@/actions/blog";
import { ROUTES } from "@/constants/route";
import { getBlogSettings } from "../actions/settings";
import { blogConfig } from "@/utils/validation";

interface Props {
  containerClass?: string;
}

const Blog = ({ containerClass }: Props) => {
  const { localization, storeURL } = useContext(LocalizationContext);
  const [blogs, setBlogs] = useState<BlogAPI.Blog[]>([]);
  const [blogSettings, setBlogSettings] =
    useState<SettingsAPI.BlogSettings>(blogConfig);

  useEffect(() => {
    const fetchBlogs = async () => {
      const blogs = (await getBlogs({ pageSize: 4 })).data?.blogs;
      if (blogs) {
        setBlogs(
          blogs.map((blog) => ({ ...blog, date: formatDate(blog.date) }))
        );
      }
    };

    const fetchBlogSettings = async () => {
      const blogSettings = await getBlogSettings();
      if (blogSettings) {
        setBlogSettings(blogSettings);
      }
    };

    fetchBlogs();
    fetchBlogSettings();
  }, []);

  return (
    blogs.length != 0 && (
      <section>
        <div className={`container mx-auto px-4 ${containerClass}`}>
          <h5 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
            {localization.general.blogs}
          </h5>
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-8">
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
              />
            ))}
          </div>
          <div className="flex justify-center mt-4 lg:mt-8">
            <Link
              href={`${storeURL}${generateRoute(ROUTES.ALL_BLOGS, {
                blogUrl: blogSettings.blogUrl,
              })}`}
              title={localization.general.viewAllBlogs}
              className="btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
            >
              <span>{localization.general.viewAllBlogs}</span>
              <i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-3 lg:ms-4"></i>
            </Link>
          </div>
        </div>
      </section>
    )
  );
};

export default Blog;
