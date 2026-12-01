const corsHeaders = {
  "Access-Control-Allow-Origin": "https://castorlucjulesmichel.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

function jsonResponse(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
}

function toHex(bytes: ArrayBuffer) {
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function makeSignature(timestamp: string, requestId: string, accessCode: string, body: string, secretKey: string) {
  const message = timestamp + requestId + accessCode + body;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secretKey),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return toHex(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message)));
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return jsonResponse(405, { success: false, error: "Method not allowed" });

  // Supabase Edge Functions verifies the user's JWT before this handler runs.
  const accessCode = Deno.env.get("ESIM_ACCESS_CODE");
  const secretKey = Deno.env.get("ESIM_SECRET_KEY");
  if (!accessCode || !secretKey) {
    return jsonResponse(503, { success: false, error: "eSIM Access credentials are not configured on the server." });
  }

  let locationCode = "";
  try {
    const input = await request.json();
    locationCode = typeof input?.locationCode === "string" ? input.locationCode.trim().toUpperCase() : "";
  } catch {
    return jsonResponse(400, { success: false, error: "Invalid JSON request." });
  }

  if (locationCode && !/^[A-Z]{2}$/.test(locationCode)) {
    return jsonResponse(400, { success: false, error: "locationCode must be a two-letter ISO country code, such as HT, US or FR." });
  }

  const bodyObject = { locationCode, type: "BASE" };
  const requestBody = JSON.stringify(bodyObject);
  const timestamp = Date.now().toString();
  const requestId = crypto.randomUUID();

  try {
    const signature = await makeSignature(timestamp, requestId, accessCode, requestBody, secretKey);
    const providerResponse = await fetch("https://api.esimaccess.com/api/v1/open/package/list", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "RT-AccessCode": accessCode,
        "RT-RequestID": requestId,
        "RT-Timestamp": timestamp,
        "RT-Signature": signature,
      },
      body: requestBody,
    });

    const payload = await providerResponse.json();
    if (!providerResponse.ok || payload?.success !== true) {
      return jsonResponse(502, {
        success: false,
        error: "eSIM Access did not return a successful package catalogue response.",
        providerCode: payload?.errorCode ?? null,
        providerMessage: payload?.errorMsg ?? payload?.errorMessage ?? null,
      });
    }

    const source = Array.isArray(payload?.obj?.packageList) ? payload.obj.packageList : [];
    const packages = source.map((item: Record<string, unknown>) => ({
      packageCode: item.packageCode ?? null,
      slug: item.slug ?? null,
      name: item.name ?? null,
      locationCode: item.locationCode ?? null,
      location: item.location ?? null,
      description: item.description ?? null,
      volume: item.volume ?? null,
      duration: item.duration ?? null,
      durationUnit: item.durationUnit ?? null,
      price: item.price ?? null,
      currencyCode: item.currencyCode ?? null,
      retailPrice: item.retailPrice ?? null,
      speed: item.speed ?? null,
      operatorList: item.operatorList ?? [],
      locationNetworkList: item.locationNetworkList ?? [],
      supportTopUpType: item.supportTopUpType ?? null,
      fupPolicy: item.fupPolicy ?? null,
    }));

    return jsonResponse(200, {
      success: true,
      count: packages.length,
      locationCode: locationCode || "ALL",
      packages,
    });
  } catch {
    return jsonResponse(502, { success: false, error: "Could not connect to eSIM Access. Check the provider account and try again." });
  }
});
