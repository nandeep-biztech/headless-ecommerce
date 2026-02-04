"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseLazyLoadingListOptions {
  /**
   * Callback function to load more data when sentinel enters viewport
   */
  onLoadMore: () => void;
  /**
   * Whether there are more items to load
   */
  hasMore: boolean;
  /**
   * Whether data is currently being loaded
   */
  isLoading: boolean;
  /**
   * Whether more data is currently being loaded
   */
  isLoadingMore?: boolean;
  /**
   * Whether to disable the observer (e.g., when sidebar is open)
   */
  isDisabled?: boolean;
  /**
   * Root margin for Intersection Observer (default: "300px")
   * This determines how far before the sentinel is visible to start loading
   */
  rootMargin?: string;
  /**
   * Threshold for Intersection Observer (default: 0.1)
   * This determines what percentage of the sentinel must be visible
   */
  threshold?: number;
}

interface UseLazyLoadingListReturn {
  /**
   * Ref callback to attach to the sentinel element
   */
  setSentinelRef: (el: HTMLDivElement | null) => void;
  /**
   * Whether the observer is active
   */
  isObserverActive: boolean;
}

/**
 * Custom hook for implementing infinite scroll/lazy loading using Intersection Observer
 *
 * @example
 * ```tsx
 * const { setSentinelRef } = useLazyLoadingList({
 *   onLoadMore: () => fetchNextPage(),
 *   hasMore: hasNextPage,
 *   isLoading: isLoading,
 *   isLoadingMore: isLoadingMore,
 *   isDisabled: isFilterSidebarOpen,
 * });
 *
 * return (
 *   <div>
 *     {items.map(item => <Item key={item.id} {...item} />)}
 *     {hasMore && <div ref={setSentinelRef} className="h-1" />}
 *   </div>
 * );
 * ```
 */
export const useLazyLoadingList = ({
  onLoadMore,
  hasMore,
  isLoading,
  isLoadingMore = false,
  isDisabled = false,
  rootMargin = "300px",
  threshold = 0.1,
}: UseLazyLoadingListOptions): UseLazyLoadingListReturn => {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [hasSentinel, setHasSentinel] = useState(false);

  // Function to set up the Intersection Observer
  const setupObserver = useCallback(
    (el: HTMLDivElement) => {
      // Clean up previous observer if exists
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          // When the sentinel enters the viewport, load more data
          if (entry.isIntersecting) {
            // Check conditions before fetching
            if (!isLoadingMore && !isLoading && hasMore && !isDisabled) {
              onLoadMore();
            }
          }
        },
        {
          root: null, // Use viewport as root
          rootMargin, // Start loading before the sentinel is visible
          threshold, // Trigger when threshold percentage is visible
        }
      );

      observer.observe(el);
      observerRef.current = observer;
    },
    [
      onLoadMore,
      hasMore,
      isLoading,
      isLoadingMore,
      isDisabled,
      rootMargin,
      threshold,
    ]
  );

  // Callback ref to set up observer when sentinel element is mounted
  const setSentinelRef = useCallback(
    (el: HTMLDivElement | null) => {
      sentinelRef.current = el;
      setHasSentinel(!!el);

      // Don't set up observer if disabled or element doesn't exist
      if (isDisabled || !el) {
        // Clean up observer if disabled
        if (isDisabled && observerRef.current) {
          observerRef.current.disconnect();
          observerRef.current = null;
        }
        return;
      }

      // Set up observer when element is available and not disabled
      setupObserver(el);
    },
    [isDisabled, setupObserver]
  );

  // Re-setup observer when disabled state changes and sentinel exists
  useEffect(() => {
    if (!isDisabled && sentinelRef.current) {
      setupObserver(sentinelRef.current);
    } else if (isDisabled && observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }
  }, [isDisabled, setupObserver]);

  // Cleanup observer on component unmount
  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
    };
  }, []);

  // Check if observer should be active
  // Use state instead of ref.current to avoid accessing refs during render
  const isObserverActive =
    !isDisabled &&
    hasSentinel &&
    hasMore &&
    !isLoading &&
    !isLoadingMore;

  return {
    setSentinelRef,
    isObserverActive,
  };
};
