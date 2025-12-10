const HeaderSliderSkeleton = () => {
  return (
    <div className="bg-gray-200 p-1.5 animate-pulse">
      <div className="container relative flex items-center justify-center">
        {/* Skeleton text line */}
        <div className="h-5 w-2/"></div>

        {/* Skeleton close button */}
        <div className="absolute right-5 top-0 h-4"></div>
      </div>
    </div>
  );
};

export default HeaderSliderSkeleton;
