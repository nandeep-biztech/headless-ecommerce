import React from 'react'

const MegaMenuSkeleton = () => {
  return (
    <div className="container">
      <ul className="flex flex-wrap gap-x-12 border-t border-b py-3 xl:py-0">
        <li className="py-3 xl:py-5">
          <div className="skeleton w-52 xl:w-32 h-5 rounded-md"></div>
        </li>
        <li className="py-3 xl:py-5">
          <div className="skeleton w-52 xl:w-28 h-5 rounded-md"></div>
        </li>
        <li className="py-3 xl:py-5">
          <div className="skeleton w-52 xl:w-48 h-5 rounded-md"></div>
        </li>
        <li className="py-3 xl:py-5">
          <div className="skeleton w-52 xl:w-32 h-5 rounded-md"></div>
        </li>
        <li className="py-3 xl:py-5">
          <div className="skeleton w-52 xl:w-36 h-5 rounded-md"></div>
        </li>
        <li className="py-3 xl:py-5 xl:hidden">
          <div className="skeleton w-52 xl:w-36 h-5 rounded-md"></div>
        </li>
        <li className="py-3 xl:py-5 xl:hidden">
          <div className="skeleton w-52 xl:w-36 h-5 rounded-md"></div>
        </li>
        <li className="py-3 xl:py-5 xl:hidden">
          <div className="skeleton w-52 xl:w-36 h-5 rounded-md"></div>
        </li>
        <li className="py-3 xl:py-5 xl:hidden">
          <div className="skeleton w-52 xl:w-36 h-5 rounded-md"></div>
        </li>
      </ul>
    </div>
  );
};

export default MegaMenuSkeleton;
