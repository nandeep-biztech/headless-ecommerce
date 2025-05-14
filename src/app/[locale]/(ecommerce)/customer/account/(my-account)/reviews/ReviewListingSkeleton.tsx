import { generateUUID } from '@/utils/helpers'
import React from 'react'

const ReviewListingSkeleton = () => {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full table-auto">
        <thead>
          <tr>
            <th className="border-b-2 py-4 px-2 leading-7 first:ps-0 last:pe-0 lg:w-60">
              <div className="skeleton w-full h-7 rounded-lg"></div>
            </th>
            <th className="border-b-2 py-4 px-2 leading-7 first:ps-0 last:pe-0">
              <div className="skeleton w-full h-7 rounded-lg"></div>
            </th>
            <th className="border-b-2 py-4 px-2 leading-7 first:ps-0 last:pe-0">
              <div className="skeleton w-full h-7 rounded-lg"></div>
            </th>
          </tr>
        </thead>
        <tbody>
        {Array.from({ length: 5 }, () => generateUUID()).map((id) => (
          <tr key={id}>
            <td className="py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b w-2/4">
              <div className='flex items-center gap-x-2 w-full'>
                  <div className='w-[120px] h-[120px] rounded-lg skeleton'></div>
                  <div className='w-44 h-6 rounded-lg skeleton'></div>
              </div>
            </td>
            <td className="py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b w-[25%]">
              <div className="skeleton h-7 rounded-lg mb-2"></div>
              <div className="skeleton h-7 rounded-lg mb-2"></div>
              <div className="skeleton h-7 rounded-lg"></div>
            </td>
            <td className="py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b w-[25%]">
              <div className="skeleton h-7 rounded-lg"></div>
            </td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  )
}

export default ReviewListingSkeleton
