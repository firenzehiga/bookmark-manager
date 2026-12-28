// ============================================
// STRING UTILITIES
// ============================================

/**
 * Truncate string to specified length
 */
export function truncate(str: string, length: number, suffix: string = '...'): string {
    if (str.length <= length) return str;
    return str.substring(0, length - suffix.length) + suffix;
}

/**
 * Capitalize first letter
 */
export function capitalize(str: string): string {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Convert to title case
 */
export function toTitleCase(str: string): string {
    return str
        .toLowerCase()
        .split(' ')
        .map(word => capitalize(word))
        .join(' ');
}

/**
 * Generate slug from string
 */
export function slugify(str: string): string {
    return str
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Extract initials from name
 */
export function getInitials(name: string, maxLength: number = 2): string {
    const words = name.trim().split(' ');
    const initials = words
        .map(word => word.charAt(0).toUpperCase())
        .join('');

    return initials.slice(0, maxLength);
}

/**
 * Count words in string
 */
export function wordCount(str: string): number {
    return str.trim().split(/\s+/).length;
}

/**
 * Remove HTML tags from string
 */
export function stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '');
}
