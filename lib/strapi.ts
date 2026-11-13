/**
 * Centralized Strapi configuration and utilities
 */

export const STRAPI_CONFIG = {
    baseUrl: process.env.NEXT_PUBLIC_STRAPI_BASE_URL || 'https://strapi.schoolforschools.ai',
    apiToken: process.env.NEW_STRAPI_API_TOKEN || '',
}

/**
 * Get Strapi API URL with proper formatting
 */
export function getStrapiUrl(endpoint: string): string {
    const baseUrl = STRAPI_CONFIG.baseUrl.replace(/\/+$/, '')
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
    return `${baseUrl}${cleanEndpoint}`
}

/**
 * Get Strapi fetch headers with authentication
 */
export function getStrapiHeaders(): HeadersInit {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    }

    if (STRAPI_CONFIG.apiToken) {
        headers['Authorization'] = `Bearer ${STRAPI_CONFIG.apiToken}`
    }

    return headers
}

// In-memory cache for graceful fallback when Strapi restarts or has transient 502/503 errors
const strapiMemoryCache = new Map<string, any>()

/**
 * Fetch data from Strapi with proper error handling, auto-retries on 502/503, and memory fallback
 * Returns empty data ({ data: null }) for 404s instead of throwing errors
 */
export async function fetchStrapi<T = any>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const url = getStrapiUrl(endpoint)
    const headers = getStrapiHeaders()
    const maxRetries = 2
    let lastError: any = null

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            if (attempt > 0) {
                // Wait briefly before retrying (600ms, 1200ms)
                await new Promise((resolve) => setTimeout(resolve, attempt * 600))
            }

            const response = await fetch(url, {
                ...options,
                headers: {
                    ...headers,
                    ...options.headers,
                },
            })

            // Return empty data for 404s instead of retrying
            if (response.status === 404) {
                console.warn(`Strapi endpoint not found (404): ${endpoint}`)
                return { data: null } as T
            }

            // If 502 / 503 / 504 (transient upstream restart/gateway error), retry
            if (response.status >= 500 && attempt < maxRetries) {
                console.warn(
                    `Strapi server responded with ${response.status} ${response.statusText} for ${endpoint}. Retrying (attempt ${attempt + 1}/${maxRetries})...`
                )
                continue
            }

            // Return empty data or cached data for other non-ok responses
            if (!response.ok) {
                console.error(`Strapi fetch failed: ${response.status} ${response.statusText} for ${endpoint}`)
                if (strapiMemoryCache.has(endpoint)) {
                    console.log(`Serving previously cached Strapi data for ${endpoint}`)
                    return strapiMemoryCache.get(endpoint) as T
                }
                return { data: null } as T
            }

            const json = await response.json()
            if (json && json.data) {
                strapiMemoryCache.set(endpoint, json)
            }
            return json as T
        } catch (error: any) {
            // Next.js internal control-flow errors (like DYNAMIC_SERVER_USAGE) must be re-thrown
            if (
                error?.digest === 'DYNAMIC_SERVER_USAGE' ||
                error?.message?.includes('Dynamic server usage')
            ) {
                throw error
            }

            // If request was aborted by AbortSignal, don't retry with same aborted signal
            if (error?.name === 'AbortError' || options.signal?.aborted) {
                lastError = error
                break
            }

            lastError = error
            if (attempt < maxRetries) {
                console.warn(
                    `Strapi fetch network error for ${endpoint}. Retrying (attempt ${attempt + 1}/${maxRetries})...`
                )
                continue
            }
        }
    }

    if (strapiMemoryCache.has(endpoint)) {
        console.warn(`Strapi temporarily unavailable, serving cached data for ${endpoint}`)
        return strapiMemoryCache.get(endpoint) as T
    }

    console.error(`Strapi fetch error for ${endpoint} after ${maxRetries} retries:`, lastError)
    return { data: null } as T
}

/**
 * Get full URL for Strapi media files
 */
export function getStrapiMediaUrl(path: string | undefined): string {
    if (!path) return ''

    // If it's already a full URL, return it
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path
    }

    // Otherwise, prepend the Strapi base URL
    const baseUrl = STRAPI_CONFIG.baseUrl.replace(/\/+$/, '')
    const cleanPath = path.startsWith('/') ? path : `/${path}`
    return `${baseUrl}${cleanPath}`
}

export interface StrapiMediaItem {
    id: string | number
    url: string
    alt: string
}

/**
 * Extract an array of media objects from Strapi media fields.
 * Supports:
 * - Strapi Multiple Media (array of media objects)
 * - Strapi Single Media (single object with url)
 * - Strapi v4 wrapper with .data (array or object with attributes)
 */
export function extractStrapiMediaList(mediaField: any): StrapiMediaItem[] {
    if (!mediaField) return []

    // 1. Direct Array of media items (Strapi Multiple Media)
    if (Array.isArray(mediaField)) {
        return mediaField
            .map((item, idx) => {
                if (!item) return null
                const url = item.url || item.attributes?.url
                if (!url) return null
                return {
                    id: item.id ?? idx,
                    url,
                    alt: item.alternativeText || item.name || item.attributes?.alternativeText || item.attributes?.name || '',
                }
            })
            .filter((item): item is StrapiMediaItem => Boolean(item))
    }

    // 2. Strapi v4 wrapper with data
    if (mediaField.data) {
        if (Array.isArray(mediaField.data)) {
            return mediaField.data
                .map((item: any, idx: number) => {
                    if (!item) return null
                    const url = item.attributes?.url || item.url
                    if (!url) return null
                    return {
                        id: item.id ?? idx,
                        url,
                        alt: item.attributes?.alternativeText || item.attributes?.name || item.name || '',
                    }
                })
                .filter((item: any): item is StrapiMediaItem => Boolean(item))
        }
        if (typeof mediaField.data === 'object') {
            const url = mediaField.data.attributes?.url || mediaField.data.url
            if (url) {
                return [{
                    id: mediaField.data.id ?? 0,
                    url,
                    alt: mediaField.data.attributes?.alternativeText || mediaField.data.attributes?.name || '',
                }]
            }
        }
    }

    // 3. Single object with .url
    if (typeof mediaField === 'object' && mediaField.url) {
        return [{
            id: mediaField.id ?? 0,
            url: mediaField.url,
            alt: mediaField.alternativeText || mediaField.name || '',
        }]
    }

    return []
}
