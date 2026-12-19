import { NextResponse, userAgent } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  SCENE_TRACKER_LOCALE_COOKIE,
  isSceneTrackerLocale,
  negotiateSceneTrackerLocale,
  sceneTrackerPageForBasePath,
  sceneTrackerPath,
} from './lib/scene-tracker-locale';
import type { SceneTrackerPage } from './lib/scene-tracker-locale';

/**
 * Sends a visitor of a Korean Scene Tracker base page to their language's page.
 * An explicit cookie choice wins over Accept-Language. Korean, bots and requests
 * without a language in Accept-Language are served the base page so crawlers can index it.
 * @param request Incoming request for a Scene Tracker base path
 * @param page Page family matched by the base path
 */
function redirectToSceneTrackerLocale(
  request: NextRequest,
  page: SceneTrackerPage,
) {
  const savedLocale = request.cookies.get(SCENE_TRACKER_LOCALE_COOKIE.name)?.value;
  const acceptLanguage = request.headers.get('accept-language') ?? '';

  let locale = isSceneTrackerLocale(savedLocale) ? savedLocale : null;
  if (!locale && !userAgent(request).isBot) {
    locale = negotiateSceneTrackerLocale(acceptLanguage);
  }

  if (!locale || locale === 'ko') {
    return NextResponse.next();
  }

  const destination = request.nextUrl.clone();
  destination.pathname = sceneTrackerPath(page, locale);
  const response = NextResponse.redirect(destination, 307);
  response.headers.set('Vary', 'Accept-Language, Cookie');
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export function middleware(request: NextRequest) {
  // Get paths
  const pathname = request.nextUrl.pathname;

  const sceneTrackerPage = sceneTrackerPageForBasePath(pathname);
  if (sceneTrackerPage) {
    return redirectToSceneTrackerLocale(request, sceneTrackerPage);
  }

  // We only protect /management and mutating /api/projects routes
  const isManagementRoute = pathname.startsWith('/management');
  const isApiRoute = pathname.startsWith('/api/projects');
  
  // For API, we only want to protect POST, PUT, DELETE.
  // GET is allowed for public viewing (if ever accessed directly via client).
  const isMutatingApi = isApiRoute && ['POST', 'PUT', 'DELETE'].includes(request.method);

  if (isManagementRoute || isMutatingApi) {
    const basicAuth = request.headers.get('authorization');
    const expectedUser = process.env.ADMIN_USERNAME;
    const expectedPwd = process.env.ADMIN_PASSWORD;

    if (basicAuth && expectedUser && expectedPwd) {
      try {
        const [scheme, authValue] = basicAuth.split(' ');

        if (scheme === 'Basic' && authValue) {
          const [user, pwd] = atob(authValue).split(':');

          if (user === expectedUser && pwd === expectedPwd) {
            return NextResponse.next();
          }
        }
      } catch {
        // Fall through to the 401 response below.
      }
    }

    return new NextResponse('Auth required', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Secure Area"',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/management/:path*',
    '/api/projects/:path*',
    // Korean base paths of the Scene Tracker page families only; locale subpaths never redirect.
    '/about/scene-tracker',
    '/about/scene-tracker/privacy-policy',
    '/about/scene-tracker/account-deletion',
    '/about/scene-tracker/updates',
  ],
};
