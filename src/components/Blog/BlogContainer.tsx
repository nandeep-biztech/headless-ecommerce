"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import BlogSkeleton from "./BlogSkeleton";

interface Props {
  containerClass?: string;
}

// Lazy load the actual blog content
const LazyBlogContent = dynamic(() => import("./BlogContent"));

// Use intersection observer to load when in viewport
const BlogContainer = ({ containerClass }: Props) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {isVisible ? (
        <LazyBlogContent containerClass={containerClass} />
      ) : (
        <BlogSkeleton containerClass={containerClass} />
      )}
    </div>
  );
};

export default BlogContainer;
