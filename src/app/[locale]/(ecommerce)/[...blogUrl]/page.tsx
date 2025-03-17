import BlogLayout from "@/components/Blog/BlogLayout";

interface CategoryBlogsPageProps {
  params: {
    blogUrl: string[];
  };
}

const CategoryBlogsPage = async ({
  params: { blogUrl },
}: CategoryBlogsPageProps) => {
  const [filterKey, filterValue] = blogUrl.slice(-2);

  return <BlogLayout filterKey={filterKey} filterValue={filterValue} />;
};

export default CategoryBlogsPage;
