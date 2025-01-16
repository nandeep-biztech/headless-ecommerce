const BlogSkeleton = ({ containerClass = "" }: { containerClass?: string }) => {
  return (
    <section>
      <div className={`container mx-auto px-4 animate-pulse ${containerClass}`}>
        <div className="h-8 lg:h-10 2xl:h-14 skeleton relative rounded w-1/2 lg:w-1/3 mx-auto mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-8">
          {[...Array(4)].map((_, index) => (
            <div key={index}>
              <div className="block group">
                <div className="h-[300px] 3xl:h-[330px] skeleton relative rounded-2xl mb-3"></div>
                <div className="h-4 skeleton relative rounded w-3/4 mb-2"></div>
                <div className="h-6 skeleton relative rounded w-full mb-3"></div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Blogs Button Placeholder */}
        <div className="flex justify-center mt-8">
          <div className="h-11 md:h-12 rounded-full w-1/4 skeleton relative"></div>
        </div>
      </div>
    </section>
  );
};

export default BlogSkeleton;
