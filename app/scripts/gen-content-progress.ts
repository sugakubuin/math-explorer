/**
 * roadmapData と src/contents の実ファイルを照合し、
 * docs/CONTENT_PROGRESS.md を再生成する。
 *
 * 実行: cd app && npx tsx scripts/gen-content-progress.ts
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { roadmapData } from '../src/data/roadmapData';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(__dirname, '..');
const contentsRoot = path.join(appRoot, 'src', 'contents');
const outFile = path.join(appRoot, 'docs', 'CONTENT_PROGRESS.md');

function sectionPath(topicId: string, chapterId: string, sectionId: string): string {
    const topic = topicId.replace('-', '_');
    return path.join(contentsRoot, `topic${topic}`, `chapter${chapterId}`, `section${topic}_${sectionId}.tsx`);
}

/** JSX 内の表示文字列。InlineMath は1字、BlockMath は0字と数える。 */
function visibleText(node: ts.Node): string {
    if (ts.isJsxText(node)) return node.text;
    if (ts.isJsxSelfClosingElement(node)) {
        return node.tagName.getText() === 'InlineMath' ? 'x' : '';
    }
    if (ts.isJsxExpression(node)) {
        const e = node.expression;
        if (!e) return '';
        return ts.isStringLiteralLike(e) ? e.text : visibleText(e);
    }
    let out = '';
    node.forEachChild((child) => {
        if (ts.isJsxOpeningElement(child) || ts.isJsxClosingElement(child)) return;
        out += visibleText(child);
    });
    return out;
}

/** 地の文（ボックスと図の外の p・ul・ol）の文字数と、図の枚数を数える。 */
function measure(file: string): { chars: number; images: number } {
    const source = ts.createSourceFile(
        file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX
    );
    let chars = 0;
    let images = 0;

    const visit = (node: ts.Node, inBox: boolean, inFigure: boolean): void => {
        const tag = ts.isJsxElement(node)
            ? node.openingElement.tagName.getText()
            : ts.isJsxSelfClosingElement(node) ? node.tagName.getText() : '';

        // <Figure> を1枚と数える。Figure の外に直接置かれた svg・img も1枚とする。
        if (!inFigure && (tag === 'Figure' || tag === 'svg' || tag === 'img')) {
            images += 1;
            inFigure = true;
        }
        if (!inBox && !inFigure && (tag === 'p' || tag === 'ul' || tag === 'ol')) {
            chars += visibleText(node).replace(/\s/g, '').length;
            inBox = true; // 入れ子の二重計上を防ぐ
        }
        if (tag === 'ContentBox') inBox = true;

        node.forEachChild((child) => visit(child, inBox, inFigure));
    };
    visit(source, false, false);
    return { chars, images };
}

const lines: string[] = [
    '# コンテンツ進捗シート',
    '',
    '`roadmapData` 上の各チャプターについて、実装済みの教材（`section*.tsx`）を集計した表です。',
    '',
    '## 列の意味',
    '',
    '- **セクション数** … 実装済みのセクション数（一部だけ実装されている章は「実装数/全体数」）',
    '- **平均文字数** … 1セクションあたりの地の文の文字数（ボックスと図の外の本文。空白は除き、数式は1つを1字と数える。ブロック数式は含まない）',
    '- **平均画像数** … 1セクションあたりの図の枚数',
    '- **-** … 未作成',
    '',
    '## メンテナンス',
    '',
    'この表は自動生成です。手で編集せず、`app` で `npx tsx scripts/gen-content-progress.ts` を実行して再生成してください。',
    '',
];

for (const stage of roadmapData) {
    lines.push(`## ${stage.title}`);
    lines.push('');
    lines.push('| Topic | Chapter | 平均文字数 | 平均画像数 | セクション数 | チャプタータイトル |');
    lines.push('| :---- | :-----: | ---------: | ---------: | -----------: | :----------------- |');

    for (const topic of stage.topics) {
        for (const chapter of topic.chapters) {
            const stats = chapter.sections
                .map((sec) => sectionPath(topic.id, chapter.id, sec.id))
                .filter((file) => fs.existsSync(file))
                .map(measure);
            const n = stats.length;
            const total = chapter.sections.length;
            const count = n === 0 ? '-' : n === total ? `${n}` : `${n}/${total}`;
            const chars = n === 0 ? '-' : `${Math.round(stats.reduce((a, s) => a + s.chars, 0) / n)}`;
            const images = n === 0 ? '-' : (stats.reduce((a, s) => a + s.images, 0) / n).toFixed(1);
            const title = chapter.title.replace(/\|/g, '\\|');
            lines.push(`| ${topic.id} | ${chapter.id} | ${chars} | ${images} | ${count} | ${title} |`);
        }
    }

    lines.push('');
}

fs.writeFileSync(outFile, lines.join('\n'), 'utf8');
console.log('Wrote', path.relative(appRoot, outFile));
