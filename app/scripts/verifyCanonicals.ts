import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

function fail(message: string): never {
    console.error(message);
    process.exit(1);
}

function attr(tag: string, name: string): string | undefined {
    const match = tag.match(new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
    return match?.[2] ?? match?.[3];
}

function openTags(html: string, tagName: string): string[] {
    return html.match(new RegExp(`<${tagName}\\b[^>]*>`, 'gi')) ?? [];
}

function locToFile(loc: string): string {
    const pathname = new URL(loc).pathname;
    if (pathname === '/') return path.join(distDir, 'index.html');
    return path.join(distDir, `${pathname.slice(1)}.html`);
}

function readSitemapLocs(): string[] {
    const sitemapPath = path.join(distDir, 'sitemap.xml');
    if (!fs.existsSync(sitemapPath)) fail(`sitemap がありません: ${sitemapPath}`);
    const xml = fs.readFileSync(sitemapPath, 'utf8');
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    if (locs.length === 0) fail('sitemap に loc がありません');
    return locs;
}

function checkHtml(loc: string, filePath: string) {
    if (!fs.existsSync(filePath)) fail(`HTML がありません: ${loc} → ${filePath}`);
    const html = fs.readFileSync(filePath, 'utf8');

    const canonicals = openTags(html, 'link').filter((tag) => attr(tag, 'rel') === 'canonical');
    if (canonicals.length !== 1) {
        fail(`${loc} の canonical が ${canonicals.length} 個です（1個である必要があります）`);
    }
    const href = attr(canonicals[0], 'href');
    if (href !== loc) fail(`${loc} の canonical が ${href} です`);

    const ogUrls = openTags(html, 'meta').filter((tag) => attr(tag, 'property') === 'og:url');
    if (ogUrls.length !== 1) {
        fail(`${loc} の og:url が ${ogUrls.length} 個です（1個である必要があります）`);
    }
    const content = attr(ogUrls[0], 'content');
    if (content !== loc) fail(`${loc} の og:url が ${content} です`);

    const titles = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
    if (titles.length !== 1 || !titles[0][1].trim()) {
        fail(`${loc} の title が ${titles.length} 個です`);
    }
}

function checkRedirects(locs: string[]) {
    const redirectsPath = path.join(distDir, '_redirects');
    if (!fs.existsSync(redirectsPath)) fail(`_redirects がありません: ${redirectsPath}`);
    const rules = fs.readFileSync(redirectsPath, 'utf8')
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith('#'))
        .map((line) => line.split(/\s+/));

    const byFrom = new Map(rules.map((parts) => [parts[0], parts]));
    for (const loc of locs) {
        const pathname = new URL(loc).pathname;
        if (pathname === '/') continue;
        const rule = byFrom.get(pathname);
        if (!rule || rule[1] !== `${pathname}.html` || rule[2] !== '200') {
            fail(`${pathname} の rewrite が _redirects にありません`);
        }
    }

    const splat = byFrom.get('/*');
    if (!splat || splat[1] !== '/spa-shell.html' || splat[2] !== '404') {
        fail('未生成ルートの rewrite が /* → /spa-shell.html 404 ではありません');
    }
    // 実在するのにプリレンダーしない画面が、catch-all で 404 にならないこと
    for (const required of ['/roadmap/1-1/flow', '/roadmap/1-1/definitions', '/roadmap/1-1/propositions/quiz']) {
        const rule = byFrom.get(required);
        if (!rule || rule[1] !== '/spa-shell.html' || rule[2] !== '200') {
            fail(`${required} の rewrite（/spa-shell.html 200）が _redirects にありません`);
        }
    }
}

function checkSpaShell() {
    const shellPath = path.join(distDir, 'spa-shell.html');
    if (!fs.existsSync(shellPath)) fail('spa-shell.html がありません');
    const html = fs.readFileSync(shellPath, 'utf8');
    const canonicals = openTags(html, 'link').filter((tag) => attr(tag, 'rel') === 'canonical');
    if (canonicals.length !== 0) {
        fail(`spa-shell.html に canonical が ${canonicals.length} 個あります`);
    }
}

const locs = readSitemapLocs();
for (const loc of locs) {
    checkHtml(loc, locToFile(loc));
}
checkRedirects(locs);
checkSpaShell();
console.log(`Canonical check passed (${locs.length} urls)`);
