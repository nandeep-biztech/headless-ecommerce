"use client";
import { searchProducts } from "@/actions/products";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ProductAPI } from "headless-api-wrapper-types";
import {
  NoResults,
  SearchInput,
  SearchLoader,
  SearchSuggestionItem,
  SearchSuggestions,
  ViewAllButton,
} from "headless-ui-components";
import debounce from "lodash/debounce";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocalization } from "@/contexts/LocalizationContext";
import { MIN_SEARCH_LENGTH } from "@/constants/customer";

const SearchBar = () => {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState<string>("");
  const [suggestions, setSuggestions] = useState<ProductAPI.Product[] | null>(
    null
  );
  const [loading, setLoading] = useState<boolean>(false);
  const searchBarRef = useRef<HTMLDivElement>(null); // Ref for the search bar container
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
		if (query.length < MIN_SEARCH_LENGTH) {
			setSuggestions(null);
			return;
		}

		setLoading(true);
		try {
			const products = await searchProducts({
				searchText: query,
				pageNumber: 1,
			});
			setSuggestions(products);
		} catch (error) {
			console.error("Error fetching suggestions:", error);
		} finally {
			setLoading(false);
		}
	};

	const debouncedFetchSuggestions = useCallback(
		debounce((query: string) => {
			fetchSuggestions(query);
		}, 400),
		[]
	);

	const handleInputChange = (value: string) => {
		setQuery(value);
		debouncedFetchSuggestions(value);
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
			debouncedFetchSuggestions.cancel();
		};
	}, [debouncedFetchSuggestions]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const handleViewAllClick = async (searchQuery: string) => {
    const trimmedQuery = searchQuery.trim();
    setSuggestions(null);
    const searchUrl = `${storeURL}/search?searchText=${encodeURIComponent(
      trimmedQuery
    )}`;
    router.push(searchUrl);
  };

  const handleEnterPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && query.length >= MIN_SEARCH_LENGTH) {
      handleViewAllClick(query);
    }
  };

  return (
    <div
      ref={searchBarRef}
      className={`search-box-wrapper relative lg:flex-1 lg:ms-20 w-full flex-shrink-0 order-1 mt-3 lg:mt-0 lg:order-none ${
        scrolled ? "hidden lg:block" : ""
      }`}
    >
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
          <p className="text-center p-3 text-sm text-gray-500">
            {localization.general.loading}
          </p>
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
          onViewAllClick={() => handleViewAllClick(query)}
        />
        <SearchSuggestionItem
          defaultImagePath={DEFAULT_IMAGE_PATH}
          ImageComponent={Image}
          LinkComponent={Link}
        />
      </SearchSuggestions>
    </div>
  );
};

export default SearchBar;
