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

/**
 * Fetch data from Strapi with proper error handling
 * Returns empty data ({ data: null }) for 404s instead of throwing errors
 */
export async function fetchStrapi<T = any>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const url = getStrapiUrl(endpoint)
    const headers = getStrapiHeaders()

    try {
        const response = await fetch(url, {
            ...options,
            headers: {
                ...headers,
                ...options.headers,
            },
        })

        // Return empty data for 404s instead of throwing error
        if (response.status === 404) {
            console.warn(`Strapi endpoint not found (404): ${endpoint}`)
            return { data: null } as T
        }

        // Return empty data for other errors too
        if (!response.ok) {
            console.error(`Strapi fetch failed: ${response.status} ${response.statusText} for ${endpoint}`)
            return { data: null } as T
        }

        return response.json()
    } catch (error) {
        console.error(`Strapi fetch error for ${endpoint}:`, error)
        return { data: null } as T
    }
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
