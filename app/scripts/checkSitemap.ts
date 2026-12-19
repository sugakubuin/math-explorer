/**
 * ビルド後に、dist/sitemap.xml の全 URL が正常なページかを機械的に確かめる（ソフト 404 の予防）。
 *  - 対応する HTML があること
 *  - title に「not found」「見つかりません」を含まないこと
 *  - canonical がちょうど1つで、loc と完全に一致すること
 *  - 本文（body 全体のテキスト）が極端に短くないこと（短いものは一覧に出すだけで、失敗にはしない）
 * 問題があれば一覧を出して終了コード 1 で終わる。
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const MIN_TEXT_LENGTH = Number(process.env.MIN_TEXT_LENGTH ?? 1000);

function locToFile(loc: string): string {
    const pathname = new URL(loc).pathname;
    if (pathname === '/') return path.join(distDir, 'index.html');
    return path.join(distDir, `${pathname.slice(1)}.html`);
}

/**
 * 本文の文字数。節ページの本文は Suspense で後から差し込まれる形で <main> の外（末尾の hidden な div）に
 * 出力されるので、<main> ではなく <body> 全体からスクリプトなどを除いて数える。
 * ヘッダー、フッターなど共通部分の文字も含む。
 */
function bodyText(html: string): string {
    const match = html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i);
    return (match ? match[1] : html)
        .replace(/<script\b[\s\S]*?<\/script>/gi, '')
        .replace(/<style\b[\s\S]*?<\/style>/gi, '')
        .replace(/<template\b[\s\S]*?<\/template>/gi, '')
        .replace(/<[^>]+>/g, '')
        .replace(/&[a-z#0-9]+;/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length === 0) {
    console.error('sitemap に loc がありません');
    process.exit(1);
}

const problems: string[] = [];
const thin: string[] = [];
for (const loc of locs) {
    const file = locToFile(loc);
    if (!fs.existsSync(file)) {
        problems.push(`${loc}: HTML がありません`);
        continue;
    }
    const html = fs.readFileSync(file, 'utf8');

    const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
    if (/not found|見つかりません/i.test(title)) {
        problems.push(`${loc}: title が「見つかりません」系です (${title.trim()})`);
    }

    const canonicals = [...html.matchAll(/<link\b[^>]*>/gi)]
        .map((m) => m[0])
        .filter((tag) => /rel\s*=\s*["']canonical["']/i.test(tag));
    const hrefs = canonicals.map((tag) => tag.match(/href\s*=\s*["']([^"']*)["']/i)?.[1]);
    if (canonicals.length !== 1) {
        problems.push(`${loc}: canonical が ${canonicals.length} 個です`);
    } else if (hrefs[0] !== loc) {
        problems.push(`${loc}: canonical が ${hrefs[0]} です`);
    }

    const length = bodyText(html).length;
    if (length < MIN_TEXT_LENGTH) thin.push(`${loc} (${length}字)`);
}

if (thin.length > 0) {
    console.warn(`本文が ${MIN_TEXT_LENGTH} 字未満のページ: ${thin.length} 件`);
    const SHOWN = 15;
    for (const line of thin.slice(0, SHOWN)) console.warn(`  ${line}`);
    if (thin.length > SHOWN) console.warn(`  …ほか ${thin.length - SHOWN} 件（ヘッダー、フッターを含む字数。章の目次ページは短い）`);
}
if (problems.length > 0) {
    console.error(`サイトマップの問題: ${problems.length} 件`);
    for (const line of problems) console.error(`  ${line}`);
    process.exit(1);
}
console.log(`Sitemap check passed (${locs.length} urls, thin ${thin.length})`);
