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
  let res = NextResponse.next();

  let currentStore = {} as Store;
  const store = getStoreConfigurations().filter((store: Store) => {
    return store.url === hostName;
  });

  // Check if store is found
  if (store.length === 0) {
    console.error("No store found for host:", hostName);
    return res; // Return early if no store is found
  }
  currentStore = store[0];

  // Remove locale code from pathname if it matches the store's locale
  let currentPath = request.nextUrl.pathname;
  if (currentStore.storeCode === firstPathName) {
    currentPath = "/" + currentPath.split("/").slice(2).join("/");
  }
  res.headers.set("x-current-path", currentPath);

  if (store.length === 1) {
    res = handleStoreRedirect(
      res,
      store[0],
      pathname + search,
      protocol,
      hostName,
      request,
      firstPathName,
      false
    );
  } else {
    const correctStore = store.find((store: Store) => {
      return store.storeCode === firstPathName;
    });
    if (correctStore) {
      currentStore = correctStore;
      res = handleStoreRedirect(
        res,
        correctStore,
        pathname + search,
        protocol,
        hostName,
        request,
        firstPathName
      );
    } else {
      res = handleStoreRedirect(
        res,
        store[0],
        pathname + search,
        protocol,
        hostName,
        request,
        firstPathName,
        false
      );
    }
  }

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
  request: NextRequest,
  firstPathName: string,
  appendPathName: boolean = true
) {
  const currentStoreCode = currentStore.storeCode;
  res = setCookies(res, "CURRENT_STORE_CODE", currentStoreCode);
  res = setCookies(res, "CURRENT_LOCALE", currentStore.localeCode);
  res = setCookies(res, "STORE_DETAILS", JSON.stringify(currentStore));
  if (currentStoreCode !== firstPathName) {
    if (currentStore.withCode) {
      const rewrittenUrl = new URL(
        `/${currentStoreCode}${appendPathName ? pathname : ""}`,
        `${protocol}//${hostName}`
      );
      return NextResponse.redirect(rewrittenUrl, { headers: res.headers });
    } else {
      const rewrittenUrl = new URL(
        `/${currentStoreCode}${appendPathName ? pathname : ""}`,
        request.url
      );
      return NextResponse.rewrite(rewrittenUrl, { headers: res.headers });
    }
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
    res = NextResponse.redirect(redirectUrl);
  }

  // Redirect users who are not logged in to the login page if they try to access protected pages
  if (!isLoggedIn && isProtectedRoute) {
    res = NextResponse.redirect(currentStoreURL + ROUTES.LOGIN); // Redirect to login page
  }

  return res;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|images).*)",
  ],
};
