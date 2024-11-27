import { NextResponse } from "next/server";
import { cookies } from "next/headers";

interface CookieOptions {
    path?: string;
    httpOnly?: boolean;
    [key: string]: any;
}
// Helper function to set cookies
export function setCookies(response: NextResponse, key: string, value: string) {
    response.cookies.set(key, value, {
        httpOnly: true,
        path: '/',
        secure: true,
    });
    setClientCookies(response, key, value);

    return response;
}

// Helper function to get from cookies
export function getCookie(name: string) {
    const cookieStore = cookies();
    const cookie = cookieStore.get(name);
    return cookie?.value;
}

export function setClientCookies(
    response: NextResponse,
    name: string,
    value: number|string,
    days: number = 365,
    options: CookieOptions = {}
) {
    const { path = '/', httpOnly = true, ...rest } = options;
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    const cookie = `${name}=${value}; Path=${path}; HttpOnly=${httpOnly}; Expires=${expires}; ${Object.entries(rest).map(([k, v]) => `${k}=${v}`).join('; ')}`;
    response.headers.set('Set-Cookie', cookie);

    return response;
}
