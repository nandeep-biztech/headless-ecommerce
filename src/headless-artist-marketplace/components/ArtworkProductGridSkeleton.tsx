import React from "react";

interface ArtworkProductGridSkeletonProps {
  count?: number;
  className?: string;
}

const ArtworkProductGridSkeleton = ({
  count = 4,
  className = "",
}: ArtworkProductGridSkeletonProps) => {
  return (
    <div
      className={`grid grid-cols-2 md:grid-cols-3 2xl:grid-cols-4 gap-7 ${className}`}
    >
      {[...Array(count)].map((_, i) => (
        <div key={`loading-${i}`} className="animate-pulse">
          <div className="bg-gray-200 rounded-lg aspect-square mb-3"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-3 mx-auto"></div>
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-3 mx-auto"></div>
          <div className="h-4 bg-gray-200 rounded w-2/4 mx-auto"></div>
        </div>
      ))}
    </div>
  );
};

export default ArtworkProductGridSkeleton;
