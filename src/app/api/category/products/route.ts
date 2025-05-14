import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { ProductAPI } from "headless-api-wrapper-types";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const categoryId = parseInt(searchParams.get("categoryId") ?? "");
  const searchText = searchParams.get("searchText") ?? "";
  const pageNumber = parseInt(searchParams.get("pageNumber") ?? "1");
  const sortableAttribute = searchParams.get("sortableAttribute");
  const sortOrder = searchParams.get("sortOrder");
  const pageSize = parseInt(searchParams.get("pageSize") ?? "");

  // Parse filterCriteria if it exists
  const queryParams = Object.fromEntries(
    new URL(request.nextUrl).searchParams.entries()
  );

  // Define type for filter criteria object
  const filterCriteria: Record<string, string> = {};
  const filterRegex = /^filterCriteria\[(.*?)\]$/; // Precompile regex

  Object.entries(queryParams).forEach(([key, value]) => {
    const match = filterRegex.exec(key); // Use `exec()` instead of `match()`
    if (match) {
      const filterKey = match[1];
      filterCriteria[filterKey] = value;
    }
  });

  try {
    const payload: Omit<ProductAPI.ProductListBody, "storeId"> = {
      ...(categoryId && { categoryId }),
      pageNumber,
      pageSize,
      ...(searchText && { searchText }),
      ...(sortableAttribute && { sortableAttribute }),
      ...(sortOrder && { sortOrder }),
      ...(Object.keys(filterCriteria).length > 0 && { filterCriteria }), // Avoid sending empty object
    };

    const response = await (await client())
      .request("getProductData")
      .query(payload)
      .execute();

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch category products:", error);
    return Response.json(
      { error: "Failed to fetch category products." },
      { status: 500 }
    );
  }
}
