interface Env {
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  BOOK_RECOMMENDATION_FORM_ENABLED: string;
  ASSESSMENT_PRIVACY_NOTICE_URL: string;
  ASSESSMENT_ALLOWED_ORIGINS?: string;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  const requestOrigin = request.headers.get("origin");
  if (!requestOrigin) {
    return json({ ok: false, error: "This request could not be verified. Please use the website form." }, 403);
  }
  {
    try {
      const origin = new URL(requestOrigin).origin;
      const sameOrigin = new URL(request.url).origin;
      const configuredOrigins = (env.ASSESSMENT_ALLOWED_ORIGINS || "")
        .split(",").map((value) => value.trim()).filter(Boolean);
      if (!new Set([sameOrigin, ...configuredOrigins]).has(origin)) {
        return json({ ok: false, error: "This request could not be verified. Please refresh and try again." }, 403);
      }
    } catch {
      return json({ ok: false, error: "This request could not be verified." }, 403);
    }
  }

  if (env.BOOK_RECOMMENDATION_FORM_ENABLED !== "true" || !env.ASSESSMENT_PRIVACY_NOTICE_URL?.trim()) {
    return json({ ok: false, error: "The free recommendation form is not accepting requests yet. Please try again later." }, 503);
  }
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return json({ ok: false, error: "The secure submission service is not configured yet. Please try again later." }, 503);
  }

  if (!(request.headers.get("content-type") || "").includes("application/json")) {
    return json({ ok: false, error: "Please submit the form using the website." }, 415);
  }

  const raw = await request.text();
  if (raw.length > 8_000) return json({ ok: false, error: "Please shorten your response and try again." }, 413);

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
    if (!data || Array.isArray(data) || typeof data !== "object") throw new Error("Invalid body");
  } catch {
    return json({ ok: false, error: "Your form details could not be read. Please try again." }, 400);
  }

  if (typeof data.company_website === "string" && data.company_website.trim()) return json({ ok: true });

  const email = typeof data.email === "string" ? data.email.trim() : "";
  const bookReference = typeof data.book_reference === "string" ? data.book_reference.trim() : "";
  const goal = typeof data.goal === "string" ? data.goal.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      !bookReference || bookReference.length > 2048 || !goal || goal.length > 1200 || data.consent !== true) {
    return json({ ok: false, error: "Please check your email, book details and goal, then try again." }, 400);
  }

  let endpoint: URL;
  try {
    endpoint = new URL("/rest/v1/book_recommendation_requests", env.SUPABASE_URL);
    if (endpoint.protocol !== "https:") throw new Error("HTTPS required");
  } catch {
    return json({ ok: false, error: "The secure submission service is unavailable. Please try again later." }, 503);
  }

  try {
    const saved = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        "content-type": "application/json",
        prefer: "return=minimal",
      },
      body: JSON.stringify({
        email,
        book_reference: bookReference,
        reader_reach_goal: goal,
        consent: data.consent === true,
        source: "website_popup",
      }),
    });
    if (!saved.ok) {
      console.error("Book recommendation request insert failed with status", saved.status);
      return json({ ok: false, error: "We could not save your request. Please try again shortly." }, 502);
    }
    return json({ ok: true });
  } catch (error) {
    console.error("Book recommendation submission failed", error);
    return json({ ok: false, error: "We could not submit your request. Please try again shortly." }, 502);
  }
};
