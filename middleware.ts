import { type NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-url", request.url)
  requestHeaders.set("x-pathname", request.nextUrl.pathname)
  requestHeaders.set("x-search-params", request.nextUrl.searchParams.toString())

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

export const config = {
  matcher: "/((?!api|_next/static|_next/image|favicon.ico).*)",
}
