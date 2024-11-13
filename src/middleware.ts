import { NextResponse, type NextRequest } from 'next/server';
import { localeMiddleware } from './middleware/localeMiddleware';
import { tokenMiddleware } from './middleware/tokenMiddleware';

export async function middleware(request: NextRequest) {
    let response = localeMiddleware(request);
    response = await tokenMiddleware(request, response);
    // If localeMiddleware returns anything other than NextResponse.next(), return immediately.
    // if (response && response !== NextResponse.next()) {
    //     return response;
    // }
    
    return response;
}