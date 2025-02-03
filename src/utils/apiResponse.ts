import { NextResponse } from "next/server";

export interface ApiResponse<T> {
  status: "success" | "failure";
  data: T | null;
  message?: string;
}

export function apiErrorResponse(
  message: string = "An unexpected error occurred",
  statusCode: number = 500
) {
  return NextResponse.json<ApiResponse<null>>(
    {
      status: "failure",
      data: null,
      message,
    },
    { status: statusCode }
  );
}

export function apiResponse(message: string = "", statusCode: number = 200) {
  return NextResponse.json<ApiResponse<null>>(
    {
      status: "success",
      data: null,
      message,
    },
    { status: statusCode }
  );
}
