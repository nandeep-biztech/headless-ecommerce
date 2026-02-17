import { useState } from "react";

export interface RatingProps {
  value?: number;
  max?: number;
  containerClassName?: string;
  emptySymbol?: string;
  filledSymbol?: string;
  readOnly?: boolean;
  onChange?: (rating: number) => void;
}

const Rating = ({
  value = 0,
  max = 5,
  containerClassName = "relative inline-block",
  emptySymbol = "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
  filledSymbol = "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
  readOnly = true,
  onChange,
}: RatingProps) => {
  const stars = [];
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const displayRating = hoveredStar !== null ? hoveredStar : value;
  const handleClick = (index: number) => {
    if (!readOnly && onChange) {
      onChange(index);
    }
  };

  const handleMouseEnter = (index: number) => {
    if (!readOnly) setHoveredStar(index);
  };

  const handleMouseLeave = () => {
    if (!readOnly) setHoveredStar(null);
  };

  if (readOnly) {
    for (let i = 1; i <= max; i++) {
      const fillPercent = Math.max(0, Math.min(1, value - i + 1)) * 100;

      stars.push(
        <span key={i} className="relative inline-block">
          {/* Empty star */}
          <i className={emptySymbol} />

          {/* Filled star */}
          <span
            className="absolute top-0 left-0 overflow-hidden h-full"
            style={{ width: `${fillPercent}%` }} // still dynamic
          >
            <i className={filledSymbol} />
          </span>
        </span>
      );
    }
  }

  if (!readOnly) {
    for (let i = 1; i <= max; i++) {
      const isFilled = i <= displayRating;

      stars.push(
        <div
          key={i}
          className={`${containerClassName} cursor-${
            !readOnly ? "pointer" : "default"
          } relative`}
          onClick={() => handleClick(i)}
          onMouseEnter={() => handleMouseEnter(i)}
          onMouseLeave={handleMouseLeave}
        >
          <i className={isFilled ? filledSymbol : emptySymbol} />
        </div>
      );
    }
  }

  return (
    <span style={{ display: "inline-block", direction: "ltr" }}>{stars}</span>
  );
};

export default Rating;
