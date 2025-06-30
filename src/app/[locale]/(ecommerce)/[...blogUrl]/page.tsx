import BlogLayout from "@/components/Blog/BlogLayout";

interface CategoryBlogsPageProps {
  params: Promise<{
    blogUrl: string[];
  }>;
}

const CategoryBlogsPage = async (props: CategoryBlogsPageProps) => {
  const params = await props.params;

  const {
    blogUrl
  } = params;

  const [filterKey, filterValue] = blogUrl.slice(-2);

  return <BlogLayout filterKey={filterKey} filterValue={filterValue} />;
};

export default CategoryBlogsPage;
