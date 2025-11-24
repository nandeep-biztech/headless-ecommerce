import { clientWithoutToken } from "../lib/apiClient";

export const generateToken = async () => {
    const API_USERNAME = process.env.API_USERNAME ?? '';
    const API_PASSWORD = process.env.API_PASSWORD ?? "";
    const response = await clientWithoutToken
      .request("getAuthToken")
      .body({ username: API_USERNAME, password: API_PASSWORD })
      .execute();
    const token = response?.data?.token;

    return token;
}