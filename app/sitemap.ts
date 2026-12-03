import { readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

const APP_DIRECTORY = path.join(process.cwd(), 'app')
const PAGE_FILE_PATTERN = /^page\.(js|jsx|ts|tsx|md|mdx)$/
const PRIVATE_ROUTE_SEGMENTS = new Set([
  'account',
  'admin',
  'api',
  'auth',
  'dashboard',
  'login',
  'private',
  'register',
  'sign-in',
  'sign-up',
  'signup',
])

function isPublicRoute(segments: string[]) {
  const routeSegments = segments.map((segment) => {
    const routeGroup = /^\((.+)\)$/.exec(segment)
    return routeGroup ? routeGroup[1] : segment
  })

  return routeSegments.every((segment) => (
    !segment.startsWith('_')
    && !segment.startsWith('.')
    && !segment.startsWith('[')
    && !PRIVATE_ROUTE_SEGMENTS.has(segment.toLowerCase())
  ))
}

function discoverPublicRoutes(directory = APP_DIRECTORY, segments: string[] = []): string[] {
  const entries = readdirSync(directory)
  const routes: string[] = []

  for (const entry of entries) {
    const entryPath = path.join(directory, entry)
    const stats = statSync(entryPath)

    if (stats.isDirectory()) {
      if (entry.startsWith('.') || entry.startsWith('_') || entry.startsWith('@')) continue
      routes.push(...discoverPublicRoutes(entryPath, [...segments, entry]))
      continue
    }

    if (PAGE_FILE_PATTERN.test(entry) && isPublicRoute(segments)) {
      const routeSegments = segments.filter((segment) => !/^\(.+\)$/.test(segment))
      routes.push(routeSegments.length === 0 ? '/' : `/${routeSegments.join('/')}`)
    }
  }

  return routes
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = new Set(discoverPublicRoutes())

  return [...routes].map((route) => ({
    url: new URL(route, SITE_URL).toString(),
  }))
}
