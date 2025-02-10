import React from 'react'

const ReviewSectionSkeleton = () => {
  return (
    <div>
      <div className="skeleton rounded-sm h-9 w-80 mb-6"></div>
      <ul>
        {Array.from({ length: 3 }).map((_, index) => (
          <li key={index} className="border-b pb-5 mb-5">
            <div className="flex flex-wrap">
              <div className="w-full lg:w-[440px]">
                <div className="skeleton rounded-sm h-7 w-20 mb-4"></div>
                <div className="flex gap-x-2">
                  <div className="skeleton rounded-lg h-7 w-7"></div>
                  <div className="skeleton rounded-lg h-7 w-7"></div>
                  <div className="skeleton rounded-lg h-7 w-7"></div>
                  <div className="skeleton rounded-lg h-7 w-7"></div>
                  <div className="skeleton rounded-lg h-7 w-7"></div>
                </div>
              </div>
              <div className="w-full lg:flex-1 lg:ps-7 mt-5 lg:mt-0">
                <div className="skeleton rounded-sm h-7 w-40 mb-4"></div>
                <div className="flex flex-wrap justify-between items-center">
                  <div className="skeleton rounded-sm h-7 w-80 mb-4"></div>
                  <div className="skeleton rounded-sm h-7 w-80 mb-4"></div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ReviewSectionSkeleton
