import { NextResponse } from "next/server";
import { cookies } from "next/headers";

// Helper function to set cookies
export function setCookies(response: NextResponse, key: string, value: string) {
    response.cookies.set(key, value, {
        httpOnly: true,
        path: '/',
        secure: true,
    });

    return response;
}

// Helper function to get from cookies
export function getCookie(name: string) {
    const cookieStore = cookies();
    const cookie = cookieStore.get(name);
    return cookie?.value;
}
