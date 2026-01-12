"use client";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ProductAPI } from "headless-api-wrapper-types";
import {
  NoResults,
  SearchInput,
  SearchLoader,
  SearchSuggestionItem,
  SearchSuggestions,
  ViewAllButton,
} from "headless-ui-components/SearchBar";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { useLocalization } from "@/contexts/LocalizationContext";
import { MIN_SEARCH_LENGTH } from "@/constants/customer";
import { sanitizeInput } from "@/utils/trimSpaces";
import { fetchClient } from "@/lib/fetchClient";
import { API_ROUTES } from "@/constants/apiRoutes";

const SearchBar = ({
  isArtistMarketplaceEnable = false,
}: {
  isArtistMarketplaceEnable?: boolean;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState<string>("");
  const [suggestions, setSuggestions] = useState<ProductAPI.Product[] | null>(
    null
  );
  const [loading, setLoading] = useState<boolean>(false);
  const searchBarRef = useRef<HTMLDivElement>(null); // Ref for the search bar container
  const debouncedFetchRef = useRef<{
    (query: string): void;
    cancel(): void;
  } | null>(null); // Ref for the debounced function
  const [mounted, setMounted] = useState(false);
  const { localization, storeURL } = useLocalization();

  const handleScroll = () => {
    if (window.innerWidth > 1280) {
      setScrolled(window.scrollY > 180);
    } else {
      setScrolled(window.scrollY > 100);
    }
  };

  const fetchSuggestions = async (query: string) => {
    const sanitizedQuery = sanitizeInput(query);
    if (sanitizedQuery.length < MIN_SEARCH_LENGTH) {
      setSuggestions(null);
      return;
    }
    setLoading(true);
    try {
      const products: ProductAPI.ProductListResponse = await fetchClient
        .endpoint(API_ROUTES.GET_CATEGORY_PRODUCTS)
        .get({
          searchText: sanitizedQuery,
          pageNumber: 1,
          pageSize: 12,
        });
      setSuggestions(products?.data?.products ?? []);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = async (value: string) => {
    if (value.startsWith(" ")) {
      return;
    }
    setQuery(value);

    // Initialize debounced function if not already created
    if (!debouncedFetchRef.current) {
      const _ = (await import("lodash")).default;
      debouncedFetchRef.current = _.debounce((query: string) => {
        fetchSuggestions(query);
      }, 400);
    }

    debouncedFetchRef.current(value);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      searchBarRef.current &&
      !searchBarRef.current.contains(event.target as Node)
    ) {
      setSuggestions(null);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
      // Cancel any pending debounced calls
      if (debouncedFetchRef.current) {
        debouncedFetchRef.current.cancel();
      }
    };
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const urlQuery = sanitizeInput(searchParams.get("searchText") ?? "");
    if (urlQuery) {
      setQuery(urlQuery);
    }
  }, [searchParams]);

  const SearchBarItemLink = (props: React.ComponentProps<typeof Link>) => (
    <Link
      {...props}
      onClick={() => {
        setSuggestions(null);
        setQuery("");
      }}
    />
  );

  if (!mounted) {
    return null;
  }

  const handleViewAllClick = async () => {
    const sanitizedQuery = sanitizeInput(query);
    setSuggestions(null);
    setQuery(sanitizedQuery);
    const searchUrl = `${storeURL}/search?searchText=${encodeURIComponent(
      sanitizedQuery
    )}`;
    router.push(searchUrl);
  };

  const handleEnterPress = (e: React.KeyboardEvent) => {
    const sanitizedQuery = sanitizeInput(query);
    if (e.key === "Enter" && sanitizedQuery.length >= MIN_SEARCH_LENGTH) {
      setSuggestions(null);
      setQuery(sanitizedQuery);
      handleViewAllClick();
    }
  };

  return (
    <div
      ref={searchBarRef}
      className={`search-box-wrapper relative mr-auto lg:ms-5 2xl:ms-20 w-full ${
        isArtistMarketplaceEnable
          ? "lg:w-[calc(100%-650px)] xl:w-[calc(100%-830px)] 3xl:w-[calc(100%-1000px)]"
          : "lg:w-[calc(100%-510px)] xl:w-[calc(100%-660px)] 2xl:w-[calc(100%-720px)] 3xl:w-[calc(100%-1000px)]"
      } flex-shrink-0 order-1 mt-3 lg:mt-0 lg:order-none lg:pe-4 ${
        scrolled ? "hidden lg:block" : ""
      }`}
    >
      {/* lg:w-[calc(100%-510px)] xl:w-[calc(100%-660px)] 2xl:w-[calc(100%-720px)] 3xl:w-[calc(100%-1000px)] */}
      <SearchInput
        query={query}
        onInputChange={handleInputChange}
        onKeyDown={handleEnterPress}
        localization={{
          productSearchPlaceHolder:
            localization.placeholders.productSearchPlaceHolder,
        }}
      />
      <SearchSuggestions
        suggestions={suggestions}
        query={query}
        loading={loading}
        displayLoader={true}
      >
        <SearchLoader>
          <div className="bg-white shadow-lg absolute right-0 left-0  z-[999]">
            <ul className="*:border-b *:pb-3 *:mb-3 max-h-96 scrollbar p-3 overflow-y-auto">
              <li className="flex items-start last:pb-0 last:mb-0 last:border-b-0">
                <div className="w-16 h-16 min-w-16 min-h-16">
                  <div className="skeleton rounded-lg w-full h-full"></div>
                </div>
                <div className="ps-4 flex-1">
                  <div className="skeleton h-5 rounded-md w-1/2"></div>
                  <div className="skeleton h-5 rounded-md w-11/12 my-1"></div>
                  <div className="skeleton h-5 rounded-md w-1/4"></div>
                </div>
              </li>
              <li className="flex items-start last:pb-0 last:mb-0 last:border-b-0">
                <div className="w-16 h-16 min-w-16 min-h-16">
                  <div className="skeleton rounded-lg w-full h-full"></div>
                </div>
                <div className="ps-4 flex-1">
                  <div className="skeleton h-5 rounded-md w-1/2"></div>
                  <div className="skeleton h-5 rounded-md w-11/12 my-1"></div>
                  <div className="skeleton h-5 rounded-md w-1/4"></div>
                </div>
              </li>
            </ul>
          </div>
        </SearchLoader>
        <NoResults
          localization={{
            noResultsFound: localization.general.noResultsFound,
          }}
        />
        <ViewAllButton
          localization={{
            viewAll: localization.general.viewAll,
          }}
          onViewAllClick={() => handleViewAllClick()}
        />
        <SearchSuggestionItem
          defaultImagePath={DEFAULT_IMAGE_PATH}
          ImageComponent={Image}
          LinkComponent={SearchBarItemLink}
          storeURL={storeURL}
        />
      </SearchSuggestions>
    </div>
  );
};

export default SearchBar;
