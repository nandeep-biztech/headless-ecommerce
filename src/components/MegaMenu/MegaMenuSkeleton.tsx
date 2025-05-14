import React from 'react'

const MegaMenuSkeleton = () => {
  return (
    <div className='container hidden xl:block'>
      <ul className="flex flex-wrap gap-x-12 border-t border-b">
        <li className="py-5">
          <div className="skeleton w-32 h-5 rounded-md"></div>
        </li>
        <li className="py-5">
          <div className="skeleton w-28 h-5 rounded-md"></div>
        </li>
        <li className="py-5">
          <div className="skeleton w-48 h-5 rounded-md"></div>
        </li>
        <li className="py-5">
          <div className="skeleton w-32 h-5 rounded-md"></div>
        </li>
        <li className="py-5">
          <div className="skeleton w-36 h-5 rounded-md"></div>
        </li>
      </ul>
    </div>
  )
}

export default MegaMenuSkeleton
