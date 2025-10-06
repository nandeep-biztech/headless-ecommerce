"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import GenericComponentSkeleton from "./GenericComponentSkeleton";

interface Props {
  name: string;
}

// Lazy load the actual generic component content
const LazyGenericComponentContent = dynamic(
  () => import("./GenericComponentContent")
);

// Use intersection observer to load when in viewport
const GenericComponentContainer = ({ name }: Props) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {isVisible ? (
        <LazyGenericComponentContent name={name} />
      ) : (
        <GenericComponentSkeleton />
      )}
    </div>
  );
};

export default GenericComponentContainer;
