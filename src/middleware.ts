import { NextResponse, type NextRequest } from "next/server";
import { setCookies } from "./utils/cookies";
import { COOKIE_STORAGE_KEY } from "./constants/customer";
import { AUTH_ROUTES, PROTECTED_ROUTES, ROUTES } from "./constants/route";
import { Store } from "./types/common.types";
import { getStoreConfigurations } from "./utils/helpers";

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const firstPathName = pathname.split("/")[1];
  const hostName = request.headers.get("host") ?? request.nextUrl.hostname;
  const protocol = request.nextUrl.protocol;

  // Add performance headers early
  let res = NextResponse.next();
  res.headers.set("X-DNS-Prefetch-Control", "on");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  let currentStore = {} as Store;
  const stores = getStoreConfigurations().filter((store: Store) => {
    return store.url === hostName;
  });

  // Check if store is found
  if (stores.length === 0) {
    console.error("No store found for host:", hostName);
    // Return a 404 response to prevent the page from being rendered
    return new NextResponse(
      JSON.stringify({
        error: "Store not found",
        message: `No store configuration found for host: ${hostName}`,
        status: 404,
      }),
      {
        status: 404,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-cache, no-store, must-revalidate",
        },
      }
    );
  }

  if (firstPathName) {
    const correctStore = stores.find((store: Store) => {
      return store.storeCode === firstPathName;
    });
    if (correctStore) {
      currentStore = correctStore;
    } else {
      currentStore = stores[0];
    }
  } else {
    currentStore = stores[0];
  }

  // Remove locale code from pathname if it matches the store's locale
  let currentPath = request.nextUrl.pathname;
  if (currentStore.storeCode === firstPathName) {
    currentPath = "/" + currentPath.split("/").slice(2).join("/");
  }
  res.headers.set("x-current-path", currentPath);

  res = handleStoreRedirect(
    res,
    currentStore,
    pathname + search,
    protocol,
    hostName,
    firstPathName,
    request
  );

  res = checkAuthentication(
    res,
    currentStore,
    pathname + search,
    protocol,
    hostName,
    request
  );

  return res;
}

function handleStoreRedirect(
  res: NextResponse,
  currentStore: Store,
  pathname: string,
  protocol: string,
  hostName: string,
  firstPathName: string,
  request: NextRequest
) {
  const currentStoreCode = currentStore.storeCode;
  res = setCookies(res, "CURRENT_STORE_CODE", currentStoreCode);
  res = setCookies(res, "CURRENT_LOCALE", currentStore.localeCode);
  res = setCookies(res, "STORE_DETAILS", JSON.stringify(currentStore));

  // Optimize redirects - prefer rewrites over redirects when possible
  if (currentStoreCode !== firstPathName) {
    if (currentStore.withCode) {
      // Only redirect if absolutely necessary (when withCode is true)
      const rewrittenUrl = new URL(
        `/${currentStoreCode}${pathname}`,
        `${protocol}//${hostName}`
      );
      return NextResponse.redirect(rewrittenUrl, {
        headers: res.headers,
        status: 301, // Use 301 for permanent redirects
      });
    } else {
      // Use rewrite instead of redirect for better performance
      const rewrittenUrl = new URL(
        `/${currentStoreCode}${pathname}`,
        request.url
      );
      return NextResponse.rewrite(rewrittenUrl, { headers: res.headers });
    }
  }

  if (currentStoreCode === firstPathName && !currentStore.withCode) {
    const rewrittenUrl = new URL(
      `/${currentStoreCode}${pathname}`,
      request.url
    );
    return NextResponse.rewrite(rewrittenUrl, { headers: res.headers });
  }

  return res;
}

function checkAuthentication(
  res: NextResponse,
  currentStore: Store,
  pathname: string,
  protocol: string,
  hostName: string,
  request: NextRequest
) {
  const baseUrl = `${protocol}//${hostName}`;
  const path = currentStore.withCode ? `/${currentStore.storeCode}` : "/";
  const currentStoreURL = baseUrl + path;

  const isLoggedIn = !!request.cookies.get(COOKIE_STORAGE_KEY.AUTH_TOKEN);

  if (!isLoggedIn) {
    request.cookies.delete(COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID);
  }

  // Check if the current route is in the PROTECTED_ROUTES
  const isProtectedRoute = Object.values(PROTECTED_ROUTES).some((route) =>
    pathname.includes(route)
  );

  // Check if the current route is in the AUTH_ROUTES
  const isAuthRoute = Object.values(AUTH_ROUTES).some((route) =>
    pathname.includes(route)
  );

  // Redirect logged-in users to the home page if they try to access auth routes
  if (isLoggedIn && isAuthRoute) {
    const redirectUrl =
      request.nextUrl.searchParams.get("redirect") ||
      currentStoreURL + ROUTES.HOME;
    res = NextResponse.redirect(redirectUrl, { status: 302 }); // Use 302 for temporary redirects
  }

  // Redirect users who are not logged in to the login page if they try to access protected pages
  if (!isLoggedIn && isProtectedRoute) {
    res = NextResponse.redirect(currentStoreURL + ROUTES.LOGIN, {
      status: 302,
    }); // Use 302 for temporary redirects
  }

  return res;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|_next/webpack-hmr|favicon.ico|sitemap.xml|robots.txt|images).*)",
  ],
};
