import * as Slider from "@radix-ui/react-slider";
import { useState, useEffect } from "react";

interface RangeSliderProps {
  minPrice: number;
  maxPrice: number;
  initialValue: [number, number];
  label: string;
  minLabel: string;
  maxLabel: string;
  onChange: (values: number[]) => void;
}

const RangeSlider = ({
  minPrice,
  maxPrice,
  initialValue,
  label,
  minLabel,
  maxLabel,
  onChange,
}: RangeSliderProps) => {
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
  };

  const handleValueCommit = (newValue: number[]) => {
    const typedValue: [number, number] = [newValue[0], newValue[1]];
    setValue(typedValue);
    onChange?.(typedValue);
  };

  return (
    <>
      <Slider.Root
        className="relative flex items-center touch-none select-none w-full h-0.5 bg-slate-300 rounded"
        value={value}
        min={minPrice}
        max={maxPrice}
        onValueChange={handleValueChange}
        onValueCommit={handleValueCommit}
        aria-label={label}
        defaultValue={initialValue}
        step={1}
      >
        <Slider.Track className="relative w-full h-0.5 bg-slate-300 rounded">
          <Slider.Range className="absolute h-full bg-primary rounded" />
        </Slider.Track>

        <Slider.Thumb className="block w-4 h-4 bg-white border-2 border-primary rounded-full shadow-md focus:outline-none focus:ring focus:ring-primary-light cursor-pointer" />
        <Slider.Thumb className="block w-4 h-4 bg-white border-2 border-primary rounded-full shadow-md focus:outline-none focus:ring focus:ring-primary-light cursor-pointer" />
      </Slider.Root>
      <div className="flex gap-x-1 *:!text-lightgray *:md:text-lg mt-6">
        <span>{minLabel}</span>
        <span>-</span>
        <span>{maxLabel}</span>
      </div>
    </>
  );
};

export default RangeSlider;
