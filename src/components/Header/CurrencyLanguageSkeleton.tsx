import React from 'react'

const CurrencyLanguageSkeleton = () => {
  return (
    <div className="flex items-center">
      <div className="hidden xl:flex items-center gap-x-4">
        <div className="skeleton w-11 h-8 rounded-lg"></div>
        <div className="skeleton w-11 h-8 rounded-lg"></div>
      </div>
    </div>
  )
}

export default CurrencyLanguageSkeleton
