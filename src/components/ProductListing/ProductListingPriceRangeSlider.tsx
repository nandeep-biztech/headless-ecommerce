"use client";

import * as Slider from "@radix-ui/react-slider";
import { useState, useEffect } from "react";

interface ProductListingPriceRangeSliderProps {
  minPrice: number;
  maxPrice: number;
  initialValue: [number, number];
  onChange: (values: number[]) => void;
}

const ProductListingPriceRangeSlider = ({
  minPrice,
  maxPrice,
  initialValue,
  onChange,
}: ProductListingPriceRangeSliderProps) => {
  const [value, setValue] = useState<[number, number]>(() => {
    return initialValue || [minPrice, maxPrice];
  });

  useEffect(() => {
    if (initialValue) {
      setValue(initialValue);
    }
  }, [initialValue]);

  const handleValueChange = (newValue: number[]) => {
    const typedValue: [number, number] = [newValue[0], newValue[1]];
    setValue(typedValue);
    onChange?.(typedValue);
  };

  return (
    <>
      <Slider.Root
        className="relative flex items-center w-full h-0.5 bg-slate-300 rounded"
        value={value}
        min={minPrice}
        max={maxPrice}
        step={1}
        onValueChange={handleValueChange}
        aria-label="Price Range"
      >
        <Slider.Track className="relative w-full h-0.5 bg-slate-300 rounded">
          <Slider.Range className="absolute h-full bg-primary rounded" />
        </Slider.Track>

        <Slider.Thumb
          className="block w-4 h-4 bg-white border-2 border-primary rounded-full shadow-md focus:outline-none focus:ring focus:ring-primary-light"
          aria-label="Minimum price"
        />
        <Slider.Thumb
          className="block w-4 h-4 bg-white border-2 border-primary rounded-full shadow-md focus:outline-none focus:ring focus:ring-primary-light"
          aria-label="Maximum price"
        />
      </Slider.Root>
      <div className="flex gap-x-1 *:!text-lightgray *:md:text-lg mt-6">
        <span>${value[0]}</span>
        <span>-</span>
        <span>${value[1]}</span>
      </div>
    </>
  );
};

export default ProductListingPriceRangeSlider;
