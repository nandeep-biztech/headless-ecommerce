import { clientWithoutToken } from "../lib/apiClient";

export const generateToken = async () => {
    const API_USERNAME = process.env.API_USERNAME ?? '';
    const API_PASSWORD = process.env.API_PASSWORD ?? '';
    console.log("API_USERNAME", API_USERNAME);
    console.log("API_PASSWORD", API_PASSWORD);
    const response = await clientWithoutToken
      .request("getAuthToken")
      .body({ username: API_USERNAME, password: API_PASSWORD })
      .execute();
    console.log("response", response);
    const token = response?.data?.token;
    console.log("token", token);

    return token;
}