'use client';
import dynamic from "next/dynamic";

const BlogLayout = dynamic(() => import("@/components/Blog/BlogLayout"), {
  ssr: false,
});

interface BlogLayoutWrapperProps {
  filterKey: string;
  filterValue?: string;
}

export default function BlogLayoutWrapper({
  filterKey,
  filterValue,
}: BlogLayoutWrapperProps) {
  if (filterValue) {
    return <BlogLayout filterKey={filterKey} filterValue={filterValue} />;
  }
  return <BlogLayout filterKey={filterKey} />;
}

