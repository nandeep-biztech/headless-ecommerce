import React from 'react'
interface Props {
  mainPrice: string;
  finalPrice: string;
}

const ProductPrice = ({mainPrice, finalPrice}: Props) => {
  console.log(finalPrice, "finalPrice GD")
  console.log(mainPrice, "mainPrice GD")
  return (
    <p className="mt-4 mb-4 md:mb-7 flex items-center">
      { finalPrice ? (
        <>
          <span className="text-base lg:text-lg xl:text-xl text-lightgray me-2 line-through">
            {mainPrice}
          </span>
          <span className="text-xl lg:text-2xl 2xl:text-3xl font-bold">
            {finalPrice}
          </span>
        </>
      ) : (
        <span className="text-xl lg:text-2xl 2xl:text-3xl font-bold">
          {mainPrice}
        </span>
      )}
    </p>
  )
}

export default ProductPrice
