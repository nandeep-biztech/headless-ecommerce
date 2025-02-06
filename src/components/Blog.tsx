"use client";

import { getBlogs } from "@/actions/widget";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { formatDate } from "@/utils/helpers";
import { BlogAPI } from "headless-api-wrapper-types";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";

interface Props {
  containerClass?: string;
}

const Blog = ({ containerClass }: Props) => {
  const { localization } = useContext(LocalizationContext);
  const [blogs, setBlogs] = useState<BlogAPI.Blog[]>([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      const blogs = (await getBlogs()).slice(0, 4);
      setBlogs(blogs);
    };

    fetchBlogs();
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
              <div key={blog.id}>
                <Link
                  href={`/${blog.urlKey}`}
                  className="block group"
                  title={blog.name}
                >
                  <div className="h-[300px] 3xl:h-[330px] group overflow-hidden rounded-2xl mb-3">
                    <Image
                      className="object-cover rounded-xl w-full h-full transition duration-500 ease-in group-hover:scale-110"
                      src={blog.image}
                      title={blog.name}
                      alt={blog.name}
                      width={416}
                      height={330}
                    />
                  </div>
                  <p className="text-lightgray text-sm leading-6 truncate">
                    {localization.general.categories}:{" "}
                    {blog.categories.length > 0
                      ? blog.categories[0].name
                      : "N/A"}{" "}
                    / {formatDate(blog.date)}
                  </p>
                  <p
                    title={blog.name}
                    className="line-clamp-1 lg:text-lg lg:leading-7 font-medium mb-2 mt-1 text-slate-900 decoration-transparent hover:underline hover:decoration-slate-900 transition duration-300 ease-in"
                  >
                    {blog.name}
                  </p>
                  <button
                    title={localization.general.readMore}
                    className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
                  >
                    {localization.general.readMore}
                  </button>
                </Link>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4 lg:mt-8">
            <button
              title={localization.general.viewAllBlogs}
              className="btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
            >
              <span>{localization.general.viewAllBlogs}</span>
              <i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-3 lg:ms-4"></i>
            </button>
          </div>
        </div>
      </section>
    )
  );
};

export default Blog;
