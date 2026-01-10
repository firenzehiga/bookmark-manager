// ============================================
// URL UTILITIES
// ============================================

/**
 * Validate if a string is a valid URL
 */
export function isValidUrl(url: string): boolean {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

/**
 * Extract domain from URL
 */
export function getDomainFromUrl(url: string): string {
    try {
        const urlObj = new URL(url);
        return urlObj.hostname.replace('www.', '');
    } catch {
        return url;
    }
}

/**
 * Extract title from URL (fallback when no meta title available)
 */
export function getTitleFromUrl(url: string): string {
    try {
        const urlObj = new URL(url);
        const path = urlObj.pathname;
        const segments = path.split('/').filter(Boolean);

        if (segments.length > 0) {
            // Get last segment and format it
            return segments[segments.length - 1]
                .replace(/[-_]/g, ' ')
                .replace(/\.(html|php|aspx)$/i, '')
                .split(' ')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
        }

        return urlObj.hostname.replace('www.', '');
    } catch {
        return url;
    }
}

/**
 * Add protocol to URL if missing
 */
export function ensureProtocol(url: string): string {
    if (!url.match(/^https?:\/\//i)) {
        return `https://${url}`;
    }
    return url;
}

/**
 * Check if URL is from a specific domain
 */
export function isFromDomain(url: string, domain: string): boolean {
    try {
        const urlDomain = getDomainFromUrl(url);
        return urlDomain.includes(domain);
    } catch {
        return false;
    }
}
