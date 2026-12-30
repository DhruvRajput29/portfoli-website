const KV_KEY = "portfolio_data";
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function corsHeaders(env, request) {
  const origin = request.headers.get("Origin") || "*";
  const allowed = env.ALLOWED_ORIGIN || "*";
  const allowOrigin = allowed === "*" ? "*" : origin === allowed ? origin : allowed;

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, PUT, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
  };
}

function jsonResponse(data, status, env, request) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders(env, request),
    },
  });
}

function base64UrlEncode(buffer) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function timingSafeEqual(a, b) {
  const enc = new TextEncoder();
  const bufA = enc.encode(a);
  const bufB = enc.encode(b);
  if (bufA.length !== bufB.length) return false;
  let diff = 0;
  for (let i = 0; i < bufA.length; i++) {
    diff |= bufA[i] ^ bufB[i];
  }
  return diff === 0;
}

async function getSigningKey(secret) {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function signToken(secret) {
  const payload = JSON.stringify({
    iat: Date.now(),
    exp: Date.now() + TOKEN_TTL_MS,
  });
  const encodedPayload = base64UrlEncode(new TextEncoder().encode(payload));
  const key = await getSigningKey(secret);
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(encodedPayload)
  );
  return `${encodedPayload}.${base64UrlEncode(sig)}`;
}

async function verifyToken(token, secret) {
  if (!token || !token.includes(".")) return false;
  const [encodedPayload, encodedSig] = token.split(".");
  if (!encodedPayload || !encodedSig) return false;

  const key = await getSigningKey(secret);
  const sigBytes = base64UrlDecode(encodedSig);
  const valid = await crypto.subtle.verify(
    "HMAC",
    key,
    sigBytes,
    new TextEncoder().encode(encodedPayload)
  );
  if (!valid) return false;

  try {
    const payload = JSON.parse(new TextDecoder().decode(base64UrlDecode(encodedPayload)));
    return typeof payload.exp === "number" && Date.now() < payload.exp;
  } catch {
    return false;
  }
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(env, request) });
    }

    const url = new URL(request.url);
    const secret = env.TOKEN_SECRET || env.ADMIN_PIN;

    // GET /api/portfolio -> public read
    if (url.pathname === "/api/portfolio" && request.method === "GET") {
      const stored = await env.PORTFOLIO_KV.get(KV_KEY, "json");
      return jsonResponse(stored || {}, 200, env, request);
    }

    // POST /api/auth/verify -> verify admin PIN/password
    if (url.pathname === "/api/auth/verify" && request.method === "POST") {
      if (!env.ADMIN_PIN) {
        return jsonResponse(
          { error: "ADMIN_PIN secret is not configured on the Worker." },
          500,
          env,
          request
        );
      }

      const body = await request.json().catch(() => ({}));
      const pin = typeof body.pin === "string" ? body.pin : "";

      if (!timingSafeEqual(pin, env.ADMIN_PIN)) {
        return jsonResponse({ error: "Invalid admin password or PIN." }, 401, env, request);
      }

      const token = await signToken(secret);
      return jsonResponse({ token }, 200, env, request);
    }

    // PUT /api/portfolio -> authenticated write
    if (url.pathname === "/api/portfolio" && request.method === "PUT") {
      if (!secret) {
        return jsonResponse(
          { error: "Server auth secret not configured." },
          500,
          env,
          request
        );
      }

      const authHeader = request.headers.get("Authorization") || "";
      const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
      const isValid = await verifyToken(token, secret);

      if (!isValid) {
        return jsonResponse({ error: "Unauthorized. Please log in again." }, 401, env, request);
      }

      const body = await request.json().catch(() => null);
      if (!body || typeof body !== "object") {
        return jsonResponse({ error: "Invalid JSON payload." }, 400, env, request);
      }

      await env.PORTFOLIO_KV.put(KV_KEY, JSON.stringify(body));
      return jsonResponse({ ok: true }, 200, env, request);
    }

    return jsonResponse({ error: "Not found" }, 404, env, request);
  },
};
