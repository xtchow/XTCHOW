import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CONSTRUCTION_PATH = "/under-construction";

/**
 * When CONSTRUCTION_MODE is on, every page request is rewritten to the
 * under-construction page. The URL the visitor typed is preserved, and the
 * real routes stay in the codebase untouched — flipping the flag restores
 * the site without a revert.
 */
export function middleware(request: NextRequest) {
  if (process.env.CONSTRUCTION_MODE !== "true") {
    return NextResponse.next();
  }

  if (request.nextUrl.pathname === CONSTRUCTION_PATH) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = CONSTRUCTION_PATH;

  const response = NextResponse.rewrite(url);
  // Keep the placeholder out of search results, and stop it from replacing
  // the real pages in the index while the site is down.
  response.headers.set("X-Robots-Tag", "noindex");
  return response;
}

export const config = {
  matcher: [
    // Everything except Next internals and public assets, so the page's own
    // styles, fonts and favicon still load while the site is gated.
    "/((?!_next/static|_next/image|images/|favicon.ico).*)",
  ],
};
