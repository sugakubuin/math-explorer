/** 検索用に、英字の大小とひらがな・カタカナの違いを吸収する。UTF-16 の位置は変えない。 */
export function normalizeSearchText(text: string): string {
    let out = '';
    for (let i = 0; i < text.length; i++) {
        out += foldSearchChar(text[i]);
    }
    return out;
}

function foldSearchChar(ch: string): string {
    const code = ch.charCodeAt(0);
    // ァ-ヶ → ぁ-ゖ
    if (code >= 0x30a1 && code <= 0x30f6) {
        return String.fromCharCode(code - 0x60);
    }
    if (ch === 'ヽ') return 'ゝ';
    if (ch === 'ヾ') return 'ゞ';
    const lower = ch.toLowerCase();
    return lower.length === ch.length ? lower : ch;
}

/** 半角・全角スペースで区切った検索語。空要素は除く。 */
export function splitSearchTokens(query: string): string[] {
    return query.trim().split(/[\s\u3000]+/).filter(Boolean);
}

export function prepareSearchTokens(query: string): string[] {
    return splitSearchTokens(query).map(normalizeSearchText).filter(Boolean);
}

export function matchesNormalizedTokens(text: string, normalizedTokens: string[]): boolean {
    if (normalizedTokens.length === 0) return false;
    const haystack = normalizeSearchText(text);
    return normalizedTokens.every((token) => haystack.includes(token));
}

export function findNormalizedIndex(text: string, token: string, fromIndex = 0): number {
    const needle = normalizeSearchText(token);
    if (!needle) return -1;
    return normalizeSearchText(text).indexOf(needle, fromIndex);
}

export type SearchMatchRange = { start: number; end: number };

/** 各検索語の出現位置。重なる範囲はまとめる。 */
export function findNormalizedMatchRanges(text: string, tokens: string[]): SearchMatchRange[] {
    const haystack = normalizeSearchText(text);
    const ranges: SearchMatchRange[] = [];

    for (const token of tokens) {
        const needle = normalizeSearchText(token);
        if (!needle) continue;
        let from = 0;
        while (from <= haystack.length - needle.length) {
            const start = haystack.indexOf(needle, from);
            if (start === -1) break;
            ranges.push({ start, end: start + needle.length });
            from = start + needle.length;
        }
    }

    ranges.sort((a, b) => a.start - b.start || a.end - b.end);

    const merged: SearchMatchRange[] = [];
    for (const range of ranges) {
        const last = merged[merged.length - 1];
        if (last && range.start <= last.end) {
            last.end = Math.max(last.end, range.end);
        } else {
            merged.push({ ...range });
        }
    }
    return merged;
}
