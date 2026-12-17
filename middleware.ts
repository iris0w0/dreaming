import { NextRequest, NextResponse } from "next/server";

/* ------------------------------------------------------------------ */
/* Language: "/" and "/commissions" are English, "/sv" and             */
/* "/sv/commissions" are Swedish.                                       */
/* ------------------------------------------------------------------ */

const LANG_COOKIE = "site_lang";
const ONE_YEAR = 60 * 60 * 24 * 365;

const pairs: Record<string, { en: string; sv: string }> = {
  "/": { en: "/", sv: "/sv" },
  "/sv": { en: "/", sv: "/sv" },
  "/commissions": { en: "/commissions", sv: "/sv/commissions" },
  "/sv/commissions": { en: "/commissions", sv: "/sv/commissions" },
};

// Search engines and link previews always get the page they asked for.
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse/i;

function prefersSwedish(acceptLanguage: string | null) {
  if (!acceptLanguage) return false;
  const first = acceptLanguage.split(",")[0]?.trim().toLowerCase() ?? "";
  return first.startsWith("sv");
}

function handleLanguage(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const pair = pairs[pathname];
  if (!pair) return NextResponse.next();

  const pageLang = pathname === pair.sv ? "sv" : "en";

  // The EN / SV switch links here with ?lang=…: remember the choice and show that version.
  const chosen = searchParams.get("lang");
  if (chosen === "en" || chosen === "sv") {
    const url = request.nextUrl.clone();
    url.pathname = pair[chosen];
    url.searchParams.delete("lang");
    const response = NextResponse.redirect(url, 307);
    response.cookies.set(LANG_COOKIE, chosen, { maxAge: ONE_YEAR, path: "/", sameSite: "lax" });
    return response;
  }

  if (BOT.test(request.headers.get("user-agent") ?? "")) return NextResponse.next();

  const saved = request.cookies.get(LANG_COOKIE)?.value;
  const wanted = saved === "en" || saved === "sv"
    ? saved
    : prefersSwedish(request.headers.get("accept-language")) ? "sv" : null;

  // No saved choice and no Swedish browser: show the page as asked.
  if (!wanted || wanted === pageLang) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = pair[wanted];
  return NextResponse.redirect(url, 307);
}

/* ------------------------------------------------------------------ */
/* Private catalog manager at /studio/admin                            */
/* ------------------------------------------------------------------ */

function handleAdmin(request: NextRequest) {
  const username = process.env.ADMIN_USER;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    return new NextResponse("Catalog manager is disabled until ADMIN_USER and ADMIN_PASSWORD are configured.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const authorization = request.headers.get("authorization");
  if (authorization?.startsWith("Basic ")) {
    try {
      const [providedUser, providedPassword] = atob(authorization.slice(6)).split(":");
      if (providedUser === username && providedPassword === password) {
        const response = NextResponse.next();
        response.headers.set("Cache-Control", "private, no-store");
        return response;
      }
    } catch {
      // Fall through to the authentication challenge.
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "Cache-Control": "no-store",
      "WWW-Authenticate": 'Basic realm="Snugspell catalog", charset="UTF-8"',
    },
  });
}

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/studio/admin")) return handleAdmin(request);
  return handleLanguage(request);
}

export const config = { matcher: ["/", "/sv", "/commissions", "/sv/commissions", "/studio/admin/:path*"] };
