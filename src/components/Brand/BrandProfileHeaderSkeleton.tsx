const BrandProfileHeaderSkeleton = () => {
  return (
    <div className="text-center px-4 mt-14 md:mt-0">
      <div className="container container-small relative flex flex-col md:flex md:flex-col">
        <div className="flex justify-center md:justify-end mt-5 mb-1 order-1 md:order-none">
          <div className="bg-gray-300 skeleton rounded-md w-20 h-9"></div>
        </div>
        <div className="bg-gray-300 skeleton h-8 rounded-md w-48 mx-auto text-2xl font-semibold"></div>
        <p className="text-sm text-gray-500 mt-1 flex items-center justify-center gap-x-2 gap-y-1 flex-wrap">
          <span className="bg-gray-300 skeleton h-4 rounded-md w-32 inline-block"></span>
          <span className="w-1 h-1 bg-gray-300 skeleton rounded-full inline-block"></span>
          <span className="bg-gray-300 skeleton h-4 rounded-md w-24 inline-block"></span>
        </p>
      </div>
    </div>
  );
};

export default BrandProfileHeaderSkeleton;
