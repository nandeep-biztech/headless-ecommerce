import { NextResponse, type NextRequest } from "next/server";
import { setCookies } from "./utils/cookies";
import { COOKIE_STORAGE_KEY } from "./constants/customer";
import { AUTH_ROUTES, PROTECTED_ROUTES, ROUTES } from "./constants/route";

type Store = {
  localeCode: string;
  url: string;
  storeId: number;
  withCode: boolean;
};

export interface ContactInfo {
  number: string;
  email: string;
}

export interface LogoData {
  image: string;
  image_alt: string;
}

export interface ApiResponse {
  status: string;
  message: string;
  data: {
    logo: LogoData;
    contact_info: ContactInfo;
  };
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const firstPathName = pathname.split("/")[1];
  const hostName = request.headers.get("host") ?? request.nextUrl.hostname;
  const protocol = request.nextUrl.protocol;
  let res = NextResponse.next();

  const storeDetails = (() => {
    try {
      return process.env.STORE_DETAILS
        ? JSON.parse(process.env.STORE_DETAILS)
        : [];
    } catch (error) {
      console.error("Invalid JSON in STORE_DETAILS:", error);
      return [];
    }
  })();
  let currentStore = {} as Store;
  const store = storeDetails.filter((store: Store) => {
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
  if (currentStore.localeCode === firstPathName) {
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
      firstPathName
    );
  } else {
    const correctStore = store.find((store: Store) => {
      return store.localeCode === firstPathName;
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
        firstPathName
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

function handleStoreRedirect(res: NextResponse, currentStore: Store, pathname: string, protocol: string, hostName: string, request: NextRequest, firstPathName: string) {
  const currentLocale = currentStore.localeCode;
  res = setCookies(res, 'CURRENT_LOCALE', currentLocale);
  res = setCookies(res, 'STORE_DETAILS', JSON.stringify(currentStore));
  if (currentLocale !== firstPathName) {
    if (currentStore.withCode) {
      const rewrittenUrl = new URL(`/${currentLocale}${pathname}`, `${protocol}//${hostName}`);
      return NextResponse.redirect(rewrittenUrl, { headers: res.headers });
    } else {
      const rewrittenUrl = new URL(`/${currentLocale}${pathname}`, request.url);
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
  const path = currentStore.withCode ? `/${currentStore.localeCode}` : "/";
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
    const redirectUrl = request.nextUrl.searchParams.get("redirect") || (currentStoreURL + ROUTES.HOME);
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
