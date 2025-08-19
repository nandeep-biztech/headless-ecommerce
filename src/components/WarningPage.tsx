import Image from 'next/image'
import React from 'react'

interface Props {
  message: string;
}

const WarningPage = ({ message }: Props) => {
  return (
    <div className="h-dvh w-dvw text-center flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 px-4 py-4">
      <div className="inline-flex items-center justify-center w-24 h-24 bg-amber-100 rounded-full mb-8 shadow-lg">
        <Image
          src="/images/icons/warning.svg"
          width="48"
          height="48"
          alt="Warning"
          // title={localization.cart.cart}
          // className="min-w-6"
        />
      </div>
      <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">{message}</p>
    </div>
  )
}

export default WarningPage
