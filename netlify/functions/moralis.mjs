// Netlify serverless function — acts as a secure proxy to Moralis.
// Your API key lives in Netlify environment variables, never in the frontend.

export default async (req, context) => {
  // Only allow GET requests
  if (req.method !== "GET") {
    return new Response("Method not allowed", { status: 405 });
  }

  const apiKey = process.env.MORALIS_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "API key not configured on server" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  // Extract the Moralis path from query params
  // e.g. /api/moralis?path=/0xABC.../erc20&chain=eth
  const url = new URL(req.url);
  const moralisPath = url.searchParams.get("path");
  const chain = url.searchParams.get("chain");

  if (!moralisPath) {
    return new Response(
      JSON.stringify({ error: "Missing path parameter" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  // Build the Moralis URL
  let moralisUrl = `https://deep-index.moralis.io/api/v2.2${moralisPath}`;
  if (chain) moralisUrl += `${moralisPath.includes("?") ? "&" : "?"}chain=${chain}`;

  try {
    const moralisRes = await fetch(moralisUrl, {
      headers: {
        "X-API-Key": apiKey,
        "accept": "application/json",
      },
    });

    const data = await moralisRes.json();

    return new Response(JSON.stringify(data), {
      status: moralisRes.status,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Failed to fetch from Moralis", detail: err.message }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }
};

export const config = { path: "/api/moralis" };
