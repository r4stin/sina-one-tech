import { NextResponse, type NextRequest } from "next/server"

// Serve the prerendered page in the visitor's language at the same URL: the language they picked
// (cookie set by the IT/EN toggle), else their browser's first language. No flash, no layout jump.
export function proxy(request: NextRequest) {
  const picked = request.cookies.get("locale")?.value
  const locale =
    picked === "it" || picked === "en" ? picked : /^\s*it\b/i.test(request.headers.get("accept-language") ?? "") ? "it" : "en"

  const url = request.nextUrl.clone()
  url.pathname = url.pathname === "/" ? `/${locale}` : `/${locale}${url.pathname}`
  const response = NextResponse.rewrite(url)
  // Same URL, two languages: a shared cache must not hand one visitor's language to another. Next 16 overwrites
  // Vary on pages, so opt out of shared caching instead (the ETag keeps browser revalidation cheap).
  // ponytail: behind a CDN, put the locale cookie + Accept-Language in the cache key and drop this line.
  response.headers.set("Cache-Control", "private, no-cache")
  return response
}

export const config = {
  // Pages only: not the API, Next's own files, or files with an extension (icon.svg, mock-analytics.js).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
}
