import * as Sentry from '@sentry/nextjs'
import { filterHydrationEvent } from './lib/sentry-filters'

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1,
  replaysSessionSampleRate: 0.05,
  replaysOnErrorSampleRate: 1.0,
  integrations: [
    Sentry.captureConsoleIntegration({ levels: ['error'] }),
    Sentry.replayIntegration({
      maskAllText: true,
      blockAllMedia: false,
    }),
  ],
  ignoreErrors: [
    'Failed to fetch',
    'NetworkError when attempting to fetch resource',
    'A network error occurred',
    'Load failed',
    'The Internet connection appears to be offline',
    'cancelled',
    'AbortError',
    'Invalid Refresh Token',
  ],
  beforeSend: filterHydrationEvent,
  enabled: process.env.NODE_ENV === 'production',
})
