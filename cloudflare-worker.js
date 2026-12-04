const ALLOWED_ORIGIN = "https://peeratsss.github.io";

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin);

    if (origin !== ALLOWED_ORIGIN) {
      return new Response("Origin not allowed", { status: 403 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    if (request.method !== "POST") {
      return new Response("Method not allowed", {
        status: 405,
        headers: { ...cors, "Content-Type": "text/plain; charset=utf-8" }
      });
    }

    if (!env.ACCOUNT_ID || !env.CLOUDFLARE_API_TOKEN) {
      return new Response("Worker is missing ACCOUNT_ID or CLOUDFLARE_API_TOKEN configuration.", {
        status: 500,
        headers: { ...cors, "Content-Type": "text/plain; charset=utf-8" }
      });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response("Invalid JSON request body.", {
        status: 400,
        headers: { ...cors, "Content-Type": "text/plain; charset=utf-8" }
      });
    }

    if (!body || typeof body.model !== "string" || !Array.isArray(body.messages)) {
      return new Response("Request must include a model and messages array.", {
        status: 400,
        headers: { ...cors, "Content-Type": "text/plain; charset=utf-8" }
      });
    }

    const url = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(env.ACCOUNT_ID)}/ai/v1/chat/completions`;
    try {
      const upstream = await fetch(url, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.CLOUDFLARE_API_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });
      const headers = new Headers(cors);
      headers.set("Content-Type", upstream.headers.get("Content-Type") || "application/json");
      return new Response(upstream.body, { status: upstream.status, headers });
    } catch (error) {
      return new Response("Workers AI request failed: " + (error?.message || "unknown error"), {
        status: 502,
        headers: { ...cors, "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  }
};
