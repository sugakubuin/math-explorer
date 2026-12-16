export const SITE_URL = 'https://mathematics-explorer.netlify.app';

/** プリレンダーする固定ページ。トップだけ末尾スラッシュあり。 */
export const STATIC_PUBLIC_PATHS = [
    '/',
    '/roadmap',
    '/basics',
    '/about',
    '/privacy',
    '/contact',
    '/mathematician-timeline',
] as const;

/** URL に使うトピック名。パスは小文字にそろえる（A-1 → a-1）。 */
export function topicSlug(topicId: string | undefined): string {
    return (topicId ?? '').toLowerCase();
}

/** URL のトピック名を roadmapData の id に戻す。 */
export function topicIdFromSlug(slug: string | undefined): string | undefined {
    return slug?.toUpperCase();
}

/**
 * sitemap の loc と canonical で使う絶対 URL。
 * クエリとハッシュは除く。トップ以外の末尾スラッシュは除く。
 */
export function toCanonicalUrl(path: string): string {
    const withoutHash = path.split('#')[0] ?? '';
    const withoutQuery = withoutHash.split('?')[0] ?? '';
    if (withoutQuery === '' || withoutQuery === '/') {
        return `${SITE_URL}/`;
    }
    const withLeadingSlash = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
    return `${SITE_URL}${withLeadingSlash.replace(/\/+$/, '').toLowerCase()}`;
}
