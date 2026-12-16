/**
 * 教材・演習ファイルの機械的な点検（AGENT_CONTENT_GUIDE §6 / AGENT_EXERCISE_GUIDE §6 の自動化できる部分）。
 *
 * 使い方（app/ で実行）:
 *   npx tsx scripts/audit-content.ts            全トピック
 *   npx tsx scripts/audit-content.ts 3-12 4-1   指定したトピックだけ
 *   npx tsx scripts/audit-content.ts --summary  件数だけ表示
 *
 * error の項目が 1 件でもあれば終了コード 1 を返す。warn は目視で判断する項目（許される用法がある）。
 * 証明の正しさ、数値例、図、文章の質は、このスクリプトでは確認できない。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../src/contents');

type Level = 'error' | 'warn';
interface Hit { level: Level; kind: string; file: string; line: number; text: string }

const CHECKS: Record<string, [Level, string]> = {
  katex: ['error', 'KaTeX で解釈できない数式'],
  dollar: ['error', '生の $ が残っている'],
  md: ['error', 'Markdown の ** や変換用マーカー @@ が残っている'],
  unicode: ['error', '地の文・見出し・タイトルに Unicode 数学記号がある（矢印は可）'],
  times: ['warn', '地の文の × や ±（言葉どうしの積などは可。数式なら InlineMath に）'],
  greek: ['warn', '地の文にギリシャ文字がある（数式なら InlineMath に）'],
  displaystyle: ['error', '添字つきの lim・sum・int・max・sup などの InlineMath に \\displaystyle がない'],
  longBlock: ['error', 'BlockMath の1行が40字を超え、改行の余地がある'],
  longBlockTight: ['warn', 'BlockMath の1行が40字を超えるが、改行の余地がない（大きな分数・行列など）'],
  alignedBreak: ['error', 'aligned の改行が \\\\ ではなく "\\ "（バックスラッシュと空白）になっている'],
  citeNoSubject: ['error', '他トピックの引用に科目名がない（例: "2-8 Theorem 7.1-2"）'],
  citeNoNo: ['error', '他トピックのラベルの引用で科目名の後に「の」がない（例: "3-9 環論 Theorem 8.4-1"。§ の引用は「2-1 線形代数学II §3.3」の形で可）'],
  subjectId: ['error', '科目を番号つきで呼んでいる（例: 「多重線形代数学I（3-11）の」）'],
  learned: ['error', '「〜で学んだ」に番号・略称がついている（番号なしの正式な科目名なら可）'],
  sectRef: ['error', '「§X.X の Theorem …」のような冗長な引用'],
  labelType: ['error', 'ボックスの type とタイトルのラベル種別が一致しない（Corollary は type="corollary"）'],
  labelNumber: ['error', 'ラベル番号が節番号と合わない、または種別ごとの出現順の連番でない'],
  noProof: ['error', '定理・命題・補題・系に Proof がない（次の結果や定義までに Proof がない）'],
  noExample: ['error', '定義の後、次の定義までに Example がない'],
  consecutive: ['error', 'ボックスが地の文なしで連続している（定義→例、例→例、結果→Proof、公理→例は可）'],
  noSquare: ['error', 'Proof の末尾に \\square がない'],
  noRemark: ['error', '節に Remark がない'],
  noSummary: ['error', '節に「§N.M のまとめ」がない'],
  keigoInBox: ['error', '常体のボックス（定義・定理・証明・例・まとめ等）に敬体の文末がある'],
  exerciseRef: ['error', '演習の問題文が定理番号に頼っている（「Theorem X により」など。末尾の括弧の引用は可）'],
  reading: ['warn', '難読語の初出に読みがない'],
};

// 難読語（初出で読みを添える）。読みの確認は、初出の直後の括弧にひらがなが入っているかで見る。
const HARD_TERMS = [
  '尤度', '臍点', '範疇', '陪', '楔和', '冠頭', '配景', '湧点', '沈点', '馬蹄', '篩', '首座小行列式', '歪度',
  '歪対称', '散逸', '輪体', '懸垂', '演繹', '劣調和', '劣加法', '閾値', '捩れ', '捩率', '摂動', '亜群', '擬似',
  '擬逆行列',
];

const SYM = '∈∉∋⊂⊆⊃⊇⊊∪∩≤≥≦≧≠≅≃≡≈∼⊗⊕⊔∧∨¬∑∏∫∮√∞ℝℂℤℚℕℙℍ∓÷∀∃∄∂∇∘⊥∅′″⋅≪≫⊢⊨²³¹⁰⁴⁵⁶⁷⁸⁹ⁿ⁻⁺₀₁₂₃₄₅₆₇₈₉ₙ';
const GREEK = 'αβγδεζηθικλμνξπρστυφχψωΓΔΘΛΞΠΣΦΨΩ';
const RESULT = new Set(['theorem', 'proposition', 'lemma', 'corollary']);
const PLAIN_BOX = new Set(['definition', 'theorem', 'proposition', 'lemma', 'corollary', 'proof', 'example', 'axiom']);
const KIND_OF: Record<string, string> = {
  Definition: 'definition', Theorem: 'theorem', Proposition: 'proposition', Lemma: 'lemma',
  Corollary: 'corollary', Axiom: 'axiom', Example: 'example',
};

const hits: Hit[] = [];
const lineOf = (t: string, pos: number) => t.slice(0, pos).split('\n').length;
const squash = (s: string) => s.replace(/\s+/g, ' ').trim().slice(0, 140);
function add(kind: string, file: string, t: string, pos: number, text: string) {
  hits.push({ level: CHECKS[kind][0], kind, file, line: lineOf(t, pos), text: squash(text) });
}
const blank = (s: string) => s.replace(/[^\n]/g, ' ');

// ---- 数式の表示幅（1行40字の目安） ----
function width(row: string): number {
  let r = row.replace(/\\(text|mathrm|operatorname|textbf|mathbf)\{([^{}]*)\}/g, '$2');
  r = r.replace(/\\(begin|end)\{[a-z*]+\}/g, '');
  for (;;) {
    const r2 = r.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, (_m, a: string, b: string) => (a.length >= b.length ? a : b));
    if (r2 === r) break;
    r = r2;
  }
  r = r.replace(/\\(left|right|bigl|bigr|Bigl|Bigr|big|Big|displaystyle|mathbb|mathfrak|mathcal|mathscr|bar|overline|hat|tilde|quad|qquad|,|;|!)(?![a-zA-Z])/g, '');
  r = r.replace(/\\[a-zA-Z]+/g, 'x');
  r = r.replace(/[{}&^_\\ ]/g, '');
  return [...r].length;
}

const REL = /^(=|<|>|\\le(q)?(?![a-zA-Z])|\\ge(q)?(?![a-zA-Z])|\\neq?(?![a-zA-Z])|\\to(?![a-zA-Z])|\\mapsto|\\iff|\\implies|\\Rightarrow|\\Leftrightarrow|\\Longrightarrow|\\subset(eq)?|\\supset(eq)?|\\in(?![a-zA-Z])|\\cong|\\simeq|\\equiv|\\approx|\\sim(?![a-zA-Z])|\\quad|\\qquad|,|\+|-|\\cdot(?![a-zA-Z])|\\times|\\otimes|\\oplus|\\cup|\\cap|\\wedge|\\vee|\\text\{[^{}]*\}|\\;)/;

/** 括弧や行列の外に、両側が6字以上になる切れ目があるか。 */
function breakable(row: string): boolean {
  let depth = 0;
  const cuts: [number, number][] = [];
  for (let i = 0; i < row.length;) {
    const s = row.slice(i);
    let m = s.match(/^\\(begin|end)\{(aligned|align\*?|gathered|split)\}/);
    if (m) { i += m[0].length; continue; }
    m = s.match(/^(\\begin\{[a-z*]+\}|\\left(?![a-zA-Z]))/);
    if (m) { depth++; i += m[0].length; continue; }
    m = s.match(/^(\\end\{[a-z*]+\}|\\right(?![a-zA-Z]))/);
    if (m) { depth--; i += m[0].length; continue; }
    const c = row[i];
    if (c === '\\' && /[{},!: ]/.test(row[i + 1] ?? '')) { i += 2; continue; }
    if (c === '{' || c === '(' || c === '[') { depth++; i++; continue; }
    if (c === '}' || c === ')' || c === ']') { depth--; i++; continue; }
    if (depth === 0) {
      m = s.match(REL);
      if (m) { cuts.push([i, i + m[0].length]); i += m[0].length; continue; }
    }
    i++;
  }
  return cuts.some(([a, b]) => width(row.slice(0, a)) >= 6 && width(row.slice(b)) >= 6);
}

// ---- ファイル一覧（章・節の順） ----
function topicOf(p: string) { return (p.match(/topic([0-9A]+_\d+)/) as RegExpMatchArray)[1].replace('_', '-'); }
function sectionKey(p: string): [number, number] {
  const m = path.basename(p).match(/_(\d+)\.(\d+)\.tsx$/);
  if (m) return [Number(m[1]), Number(m[2])];
  const e = path.basename(p).match(/_(\d+)\.tsx$/);
  return [e ? Number(e[1]) : 999, 999];
}
function listFiles(): string[] {
  const out: string[] = [];
  for (const topic of fs.readdirSync(ROOT)) {
    const tdir = path.join(ROOT, topic);
    if (!topic.startsWith('topic') || !fs.statSync(tdir).isDirectory()) continue;
    for (const ch of fs.readdirSync(tdir)) {
      const cdir = path.join(tdir, ch);
      if (!ch.startsWith('chapter') || !fs.statSync(cdir).isDirectory()) continue;
      for (const f of fs.readdirSync(cdir)) if (/^(section|exercises).*\.tsx$/.test(f)) out.push(path.join(cdir, f));
    }
  }
  return out.sort((a, b) => {
    const ta = topicOf(a), tb = topicOf(b);
    if (ta !== tb) return ta < tb ? -1 : 1;
    const [a1, a2] = sectionKey(a), [b1, b2] = sectionKey(b);
    return a1 - b1 || a2 - b2;
  });
}

function decodeAttr(s: string) {
  return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
}
function mathStrings(t: string) {
  const out: { tag: string; src: string; pos: number }[] = [];
  const re = /<(InlineMath|BlockMath)\s+math=(?:"([^"]*)"|\{`([^`]*)`\}|\{"([^"]*)"\})\s*\/>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    let src: string;
    if (m[2] !== undefined) src = decodeAttr(m[2]);
    else if (m[3] !== undefined) src = m[3].replace(/\\\\/g, '\\').replace(/\\`/g, '`');
    else src = m[4].replace(/\\\\/g, '\\');
    out.push({ tag: m[1], src, pos: m.index });
  }
  return out;
}

// ---- 点検 ----
const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith('--'));
const summaryOnly = args.includes('--summary');
const firstSeen = new Map<string, boolean>(); // topic|term -> 確認済み

for (const file of listFiles()) {
  const topic = topicOf(file);
  if (only.length && !only.includes(topic)) continue;
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const t = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const isEx = path.basename(file).startsWith('exercises');

  // 数式
  for (const { tag, src, pos } of mathStrings(t)) {
    try {
      katex.renderToString(src, { displayMode: tag === 'BlockMath', throwOnError: true, strict: 'ignore' });
    } catch (e) {
      add('katex', rel, t, pos, `${src.slice(0, 80)} => ${(e as Error).message.slice(0, 80)}`);
    }
    if (tag === 'InlineMath') {
      const before = t.slice(Math.max(0, pos - 300), pos);
      const inHead = /(title=\{<?[^}]*$|<h[1-6][^>]*>[^<]*$)/.test(before);
      if (!inHead && !src.includes('displaystyle')
        && /\\(lim|sum|int|iint|iiint|oint|prod|coprod|bigcup|bigcap|bigoplus|bigotimes|bigsqcup|bigvee|bigwedge|limsup|liminf|varinjlim|varprojlim|sup|inf|max|min)(?![a-zA-Z])\s*[_^]/.test(src)) {
        add('displaystyle', rel, t, pos, src);
      }
    } else {
      if (/(^|\s)\\ +&/.test(src) && /\\begin\{aligned\}/.test(src)) add('alignedBreak', rel, t, pos, src);
      for (const row of src.split('\\\\')) {
        const w = width(row);
        if (w > 40) add(breakable(row) ? 'longBlock' : 'longBlockTight', rel, t, pos, `${w}字: ${row.trim()}`);
      }
    }
  }

  // 数式・SVG・import と属性を、同じ長さの空白で隠した本文
  let text = t.replace(/<(InlineMath|BlockMath)\s+math=(\{`[^`]*`\}|"[^"]*"|\{"[^"]*"\})\s*\/>/g, blank);
  text = text.replace(/<svg[\s\S]*?<\/svg>/g, blank);
  text = text.replace(/^\s*(import|export|\/\/).*$/gm, blank);
  text = text.replace(/\{\/\*[\s\S]*?\*\/\}/g, blank);
  const prose = text.replace(/(className|label|key|to|href|id|src|alt|chapterId|number|type|viewBox|d|fill|stroke)=("[^"]*"|\{[^}]*\})/g, blank);

  const scan = (re: RegExp, kind: string, a = 30, b = 30) => {
    for (const m of prose.matchAll(re)) add(kind, rel, t, m.index ?? 0, prose.slice(Math.max(0, (m.index ?? 0) - a), (m.index ?? 0) + m[0].length + b));
  };
  scan(/\*\*|@@/g, 'md');
  scan(/\$/g, 'dollar');
  scan(new RegExp(`[${SYM}]`, 'g'), 'unicode');
  scan(/[×±]/g, 'times');
  scan(new RegExp(`[${GREEK}]`, 'g'), 'greek');
  scan(/(?<![0-9A-Za-z.])[0-9A]-\d+ (Theorem|Definition|Proposition|Lemma|Corollary|Example|Axiom|§)/g, 'citeNoSubject');
  scan(/(?<![0-9A-Za-z.])[0-9A]-\d+ [^\s、。（）()<>]{2,20}(?<!の) (Theorem|Definition|Proposition|Lemma|Corollary|Example|Axiom)/g, 'citeNoNo');
  scan(/[^\s、。（）]{2,14}(I|II|III)?（[0-9A]-\d+）の|[0-9A]-\d+ [^\s、。（）<>]{2,14}(I|II|III) ?(では|で扱|で学)/g, 'subjectId');
  scan(/([0-9A]-\d+[^。\n]{0,20}|(I|II|III) ?|微積分|線形代数(?!学))で(学んだ|学びました|学んだように)/g, 'learned');
  scan(/§\d+\.\d+ ?の ?(Theorem|Definition|Proposition|Lemma|Corollary|Example|Figure)/g, 'sectRef');

  // 難読語の初出（トピックごと、章・節の順）
  if (!isEx) {
    // 見出し・ボックスのタイトル・図のキャプションの中は数えず、次の本文での出現を初出とみなす
    const body = text
      .replace(/(className|label|key|to|href|id|src|alt|title|caption)=("[^"]*")/g, blank)
      .replace(/title=\{<span>[\s\S]*?<\/span>\}|caption=\{<>[\s\S]*?<\/>\}|<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/g, blank);
    for (const term of HARD_TERMS) {
      const k = `${topic}|${term}`;
      if (firstSeen.has(k)) continue;
      const i = body.indexOf(term);
      if (i < 0) continue;
      firstSeen.set(k, true);
      const after = body.slice(i + term.length, i + term.length + 80);
      // 「捩率（れいりつ）」「劣加法性（れつかほうせい）」「<b>歪度</b>（わいど、skewness）」「（湧点、ゆうてん）」の形を認める
      const ok = /^[一-龥ァ-ヶー々]{0,8}(<\/b>|<\/strong>|」)?（[^）]*[ぁ-ゖ]{2,}[^）]*）/.test(after) || /^[一-龥ァ-ヶー々]{0,8}、[ぁ-ゖ]{2,}/.test(after);
      if (!ok) add('reading', rel, t, i, body.slice(i, i + term.length + 20));
    }
  }

  if (isEx) {
    for (const m of t.matchAll(/<ExerciseProblem[^>]*>([\s\S]*?)<ExerciseSolution>/g)) {
      // 括弧の中の引用（「（Theorem 5.4-1）」など）は可なので、括弧ごと除いてから調べる
      const body = m[1].replace(/<(InlineMath|BlockMath)[^>]*\/>/g, '□').replace(/（[^（）]*）|\([^()]*\)/g, '');
      if (/(Theorem|Proposition|Lemma|Corollary|Definition|Example|Remark|§)\s*[\d.-]*\s*(によ|から|を用い|を使|より|の(?!\s*[)）]))/.test(body)) {
        add('exerciseRef', rel, t, m.index ?? 0, body.replace(/<[^>]+>/g, ''));
      }
    }
    continue;
  }

  // ボックスの並び
  const [secN, secM] = sectionKey(file);
  const boxes: { type: string; title: string; pos: number; body: string }[] = [];
  type Item = { kind: 'box' | 'prose'; type: string; pos: number };
  const seq: Item[] = [];
  let pos = 0;
  for (const chunk of t.split(/(<ContentBox type="\w+"[^>]*>[\s\S]*?\n\s*<\/ContentBox>)/)) {
    const m = chunk.match(/^<ContentBox type="(\w+)"/);
    if (m) {
      const tm = chunk.match(/title=(?:"([^"]*)"|\{([\s\S]*?)\}>)/);
      const title = tm ? (tm[1] ?? tm[2] ?? '').replace(/<\/?span>/g, '') : '';
      boxes.push({ type: m[1], title, pos, body: chunk });
      seq.push({ kind: 'box', type: m[1], pos });
    } else if (/<p[ >]|<h[23]|<ul|<ol|<Figure|<table/.test(chunk)) {
      seq.push({ kind: 'prose', type: '', pos });
    }
    pos += chunk.length;
  }
  if (!boxes.some((b) => b.type === 'remark')) add('noRemark', rel, t, 0, '');
  if (!/title="§[\d.]+ ?のまとめ"/.test(t)) add('noSummary', rel, t, 0, '');

  const counters: Record<string, number> = {};
  for (const b of boxes) {
    const lm = b.title.match(/^(Definition|Theorem|Proposition|Lemma|Corollary|Axiom|Example) (\d+)\.(\d+)-(\d+)/);
    if (lm) {
      if (KIND_OF[lm[1]] !== b.type) add('labelType', rel, t, b.pos, `type="${b.type}" ${b.title}`);
      const next = (counters[lm[1]] ?? 0) + 1;
      counters[lm[1]] = Number(lm[4]);
      if (Number(lm[2]) !== secN || Number(lm[3]) !== secM || Number(lm[4]) !== next) add('labelNumber', rel, t, b.pos, `${b.title}（期待: ${lm[1]} ${secN}.${secM}-${next}）`);
    }
    if (b.type === 'proof' && !/\\square|□/.test(b.body)) add('noSquare', rel, t, b.pos, b.title);
    if (PLAIN_BOX.has(b.type) || (b.type === 'note' && b.title.includes('まとめ'))) {
      const plain = b.body.replace(/<(InlineMath|BlockMath)[^>]*\/>/g, '□').replace(/<[^>]+>/g, '').replace(/\s+/g, '');
      const km = plain.match(/(です|ます|ません|でしょう|ください)(?=[。、）（」]|$)/);
      if (km) add('keigoInBox', rel, t, b.pos, `${b.type}: …${plain.slice(Math.max(0, (km.index ?? 0) - 20), (km.index ?? 0) + 6)}`);
    }
  }
  for (let i = 0; i < seq.length; i++) {
    const it = seq[i];
    if (it.kind !== 'box') continue;
    const rest = seq.slice(i + 1).filter((x) => x.kind === 'box');
    if (RESULT.has(it.type)) {
      const stop = rest.findIndex((x) => RESULT.has(x.type) || x.type === 'definition');
      const upto = stop < 0 ? rest : rest.slice(0, stop);
      if (!upto.some((x) => x.type === 'proof')) add('noProof', rel, t, it.pos, it.type);
    }
    if (it.type === 'definition') {
      const stop = rest.findIndex((x) => x.type === 'definition');
      const upto = stop < 0 ? rest : rest.slice(0, stop);
      if (!upto.some((x) => x.type === 'example')) add('noExample', rel, t, it.pos, 'definition');
    }
    const nx = seq[i + 1];
    if (nx && nx.kind === 'box') {
      const ok = (it.type === 'example' && nx.type === 'example')
        || ((it.type === 'definition' || it.type === 'axiom') && nx.type === 'example')
        || nx.type === 'proof';
      if (!ok) add('consecutive', rel, t, nx.pos, `${it.type} → ${nx.type}`);
    }
  }
}

// ---- 出力 ----
let errors = 0;
for (const [kind, [level, desc]] of Object.entries(CHECKS)) {
  const hs = hits.filter((h) => h.kind === kind);
  if (!hs.length) continue;
  if (level === 'error') errors += hs.length;
  console.log(`\n[${level}] ${kind}: ${desc} … ${hs.length} 件`);
  if (!summaryOnly) for (const h of hs) console.log(`  ${h.file}:${h.line}  ${h.text}`);
}
console.log(`\nerror ${errors} 件 / warn ${hits.length - errors} 件`);
process.exit(errors ? 1 : 0);
