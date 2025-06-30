import React from 'react'

const ProfileSkeleton = () => {
  return (
    <div className="flex flex-wrap items-center">
      <div className="skeleton h-[74px] md:h-[100px] w-[74px] md:w-[100px] rounded-full">
      </div>
      <div className="w-full mt-3 md:mt-0 md:flex-1 md:ps-3">
        <div className="skeleton w-48 h-6 rounded-lg">
        </div>
        <div className="skeleton mt-2 w-72 h-6 rounded-lg">
        </div>
      </div>
    </div>
  )
}

export default ProfileSkeleton
