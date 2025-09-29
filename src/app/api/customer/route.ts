import { NextResponse } from "next/server";
import { createCustomerClientInstance } from "@/lib/apiClient";
import { apiErrorResponse, apiResponse } from "@/utils/apiResponse";
import { cookies } from "next/headers";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import { deleteAuthTokenCookie } from "@/actions/helper";
import { NOT_LOGGED_IN_CUSTOMER_GROUP_ID } from "../../../constants/customer";
import { isProduction } from "@/utils/helpers";

interface AxiosError extends Error {
  response?: {
    status: number;
  };
}

export async function GET() {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client.request("getCustomerInfo").execute();

      (await cookies()).set({
        name: COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID,
        value: response.data.customerGroupId ?? NOT_LOGGED_IN_CUSTOMER_GROUP_ID,
        httpOnly: true,
        secure: isProduction(),
      });

      return NextResponse.json(response);
    }

    (await cookies()).set({
      name: COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID,
      value: String(NOT_LOGGED_IN_CUSTOMER_GROUP_ID),
      httpOnly: true,
      secure: isProduction(),
    });

    return apiResponse();
  } catch (error) {
    const err = error as AxiosError;
    if (err.response?.status === 401) {
      await deleteAuthTokenCookie();
    }
    console.error(`Failed to fetch customer info:`, error);
    return apiErrorResponse();
  }
}
