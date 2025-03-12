import { revalidateTag } from "next/cache";

export async function GET(request: Request): Promise<Response> {
  const authHeader = request.headers.get("authorization");

  if (!authHeader) {
    return new Response("Authorization is required.", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Protected API"' },
    });
  }

  // Decode the Authorization header (Basic <base64 encoded string>)
  const base64Credentials = authHeader.split(" ")[1];
  const credentials = Buffer.from(base64Credentials, "base64").toString(
    "ascii"
  );
  const [username, password] = credentials.split(":");

  // Get credentials from environment variables
  const validUsername = process.env.CACHE_FLUSH_USERNAME;
  const validPassword = process.env.CACHE_FLUSH_PASSWORD;

  if (!validUsername || !validPassword) {
    return new Response("Server configuration error: Missing credentials", {
      status: 500,
    });
  }

  if (username === validUsername && password === validPassword) {
    revalidateTag("product-slider");

    const responseBody = {
      success: true,
      message: "Cache revalidated successfully!",
    };

    return new Response(JSON.stringify(responseBody), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } else {
    return new Response("Invalid credentials.", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Protected API"' },
    });
  }
}
