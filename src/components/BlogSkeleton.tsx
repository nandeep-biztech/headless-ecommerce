const BlogSkeleton = () => {
    return (
      <section>
        <div className="container mx-auto px-4 animate-pulse">
          {/* Section Title Placeholder */}
          <div className="h-8 lg:h-10 2xl:h-14 bg-gray-300 rounded w-1/2 lg:w-1/3 mx-auto mb-8"></div>
  
          {/* Blog Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(4)].map((_, index) => (
              <div key={index}>
                <div className="block group">
                  {/* Image Placeholder */}
                  <div className="h-[300px] 3xl:h-[330px] bg-gray-300 rounded-2xl mb-3"></div>
  
                  {/* Categories and Date Placeholder */}
                  <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
  
                  {/* Blog Title Placeholder */}
                  <div className="h-6 bg-gray-300 rounded w-2/3 mb-3"></div>
  
                  {/* Read More Button Placeholder */}
                  <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
  
          {/* View All Blogs Button Placeholder */}
          <div className="flex justify-center mt-8">
            <div className="h-10 bg-gray-300 rounded w-1/4"></div>
          </div>
        </div>
      </section>
    );
  };
  
  export default BlogSkeleton;
  