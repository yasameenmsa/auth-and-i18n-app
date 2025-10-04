import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Define the supported locales
const locales = ['en', 'ar', 'fr']

// Get the preferred locale from the request
function getLocale(request: NextRequest) {
  // Check if there's a locale in the URL
  const urlLocale = locales.find(locale => 
    request.nextUrl.pathname.startsWith(`/${locale}/`) || 
    request.nextUrl.pathname === `/${locale}`
  )
  
  if (urlLocale) {
    return urlLocale
  }

  // Check the Accept-Language header
  const acceptLanguage = request.headers.get('Accept-Language')
  if (acceptLanguage) {
    const preferredLocales = acceptLanguage.split(',').map(lang => lang.split(';')[0].trim())
    for (const locale of preferredLocales) {
      if (locales.includes(locale)) {
        return locale
      }
      // Check for language-only match (e.g., 'en' for 'en-US')
      const langOnly = locale.split('-')[0]
      if (locales.includes(langOnly)) {
        return langOnly
      }
    }
  }

  // Default to English
  return 'en'
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Check if the pathname is for static files or API routes
  if (
    pathname.includes('.') || // static files
    pathname.includes('_next') || // Next.js internals
    pathname.includes('api') // API routes
  ) {
    return
  }
  
  // Check if the pathname already has a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameHasLocale) return

  // Get the preferred locale
  const locale = getLocale(request)
  
  // Redirect to the localized path
  request.nextUrl.pathname = `/${locale}${pathname}`
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    '/((?!_next|api|favicon.ico).*)',
  ],
}