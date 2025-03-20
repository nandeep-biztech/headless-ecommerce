import { getCustomerGroups } from "@/actions/settings";
import { fetchStoreDetailsFromCookies } from "@/utils/cookies";
import { revalidateTag } from "next/cache";

export async function GET(request: Request): Promise<Response> {
  const authHeader = request.headers.get("authorization");

  if (!authHeader) {
    return new Response("Authorization is required.", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Protected API"' },
    });
  }

  // Decode the Authorization header (Basic <base64 encoded string>)
  const base64Credentials = authHeader.split(" ")[1];
  const credentials = Buffer.from(base64Credentials, "base64").toString(
    "ascii"
  );
  const [username, password] = credentials.split(":");

  // Get credentials from environment variables
  const validUsername = process.env.API_USERNAME;
  const validPassword = process.env.API_PASSWORD;

  if (!validUsername || !validPassword) {
    return new Response("Server configuration error: Missing credentials", {
      status: 500,
    });
  }

  if (username === validUsername && password === validPassword) {
    const storeDetails = fetchStoreDetailsFromCookies();
    const customerGroups = await getCustomerGroups();
    const currencyCodes = ["EUR", "INR", "JPY", "USD"];

    if (storeDetails?.storeId) {
      customerGroups.forEach((customerGroup) => {
        currencyCodes.forEach((currencyCode) => {
          revalidateTag(
            `product-sliders-${storeDetails.storeId}-${customerGroup.id}-${currencyCode}`
          );
          revalidateTag(
            `featured-categories-${storeDetails.storeId}-${customerGroup.id}-${currencyCode}`
          );
          revalidateTag(
            `static-blocks-${storeDetails.storeId}-${customerGroup.id}-${currencyCode}`
          );
          revalidateTag(
            `mega-menu-${storeDetails.storeId}-${customerGroup.id}-${currencyCode}`
          );
          revalidateTag(
            `settings-${storeDetails.storeId}-${customerGroup.id}-${currencyCode}`
          );
          revalidateTag(
            `category-details-${storeDetails.storeId}-${customerGroup.id}-${currencyCode}`
          );
          revalidateTag(
            `category-filter-panel-${storeDetails.storeId}-${customerGroup.id}-${currencyCode}`
          );
          revalidateTag(
            `header-${storeDetails.storeId}-${customerGroup.id}-${currencyCode}`
          );
        });
      });
    }

    const responseBody = {
      success: true,
      message: "Cache revalidated successfully!",
    };

    return new Response(JSON.stringify(responseBody), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } else {
    return new Response("Invalid credentials.", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Protected API"' },
    });
  }
}
