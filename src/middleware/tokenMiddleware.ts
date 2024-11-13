import { getCookie, setCookies } from '@/utils/cookies';
import { NextResponse, type NextRequest } from 'next/server';

export async function tokenMiddleware(request: NextRequest, response: NextResponse) {
    const token = getCookie('API_TOKEN');
    if (!token || isTokenExpired(token)) {
        const newToken = await regenerateToken();
        return setCookies(response, 'API_TOKEN', newToken);
    }
    
    return NextResponse.next();
}

function isTokenExpired(token: string): boolean {
    // Add your logic to check if the token is expired
    return false;
}

async function regenerateToken(): Promise<string> {
    // Add your logic to regenerate the token
    return generateRandomString(32);
}

// utils/generateRandomString.js
function generateRandomString(length: number): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        result += characters[randomIndex];
    }
    return result;
}