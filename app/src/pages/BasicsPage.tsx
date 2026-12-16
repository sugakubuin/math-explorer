import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BlockMath, InlineMath } from 'react-katex';
import SEO from '../components/seo/SEO';

/** 表や配列の中で、TeX のバックスラッシュをそのまま書くためのタグ */
const r = String.raw;

const ALPHABET = Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');

const M = ({ m }: { m: string }) => <InlineMath math={m} />;

const sections = [
    { id: 'logic', title: '論理の記号' },
    { id: 'proof', title: '証明の型' },
    { id: 'sets', title: '集合の記号' },
    { id: 'numbers', title: '数の集合と区間' },
    { id: 'notation', title: '和・積などの表記' },
    { id: 'greek', title: 'ギリシャ文字' },
    { id: 'fonts', title: '花文字とフラクトゥール' },
    { id: 'algebra', title: '式・不等式・数列' },
    { id: 'functions', title: '関数の意味' },
    { id: 'elementary', title: '初等関数' },
    { id: 'e', title: 'ネイピア数 e' },
    { id: 'calculus', title: '極限と微分積分' },
];

function Section({ id, children }: { id: string; children: ReactNode }) {
    const title = sections.find((s) => s.id === id)?.title ?? id;
    return (
        <section id={id} className="scroll-mt-20">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4 border-b border-slate-200 dark:border-slate-800 pb-2">
                {title}
            </h2>
            <div className="space-y-4">{children}</div>
        </section>
    );
}

function Sub({ children }: { children: ReactNode }) {
    return <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 pt-4">{children}</h3>;
}

/** 表のセルの中に添える具体例 */
function Eg({ children }: { children: ReactNode }) {
    return (
        <span className="block mt-1 text-sm text-slate-500 dark:text-slate-400">
            例：{children}
        </span>
    );
}

/** 本文の中の具体例 */
function Example({ children }: { children: ReactNode }) {
    return (
        <div className="border-l-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 rounded-r-lg px-4 py-3 space-y-2 overflow-x-auto overflow-y-hidden">
            <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">例</p>
            {children}
        </div>
    );
}

/** スマホでも横スクロールしないように、余白と文字を小さくして折り返す。hideOnMobile の列は狭い画面で隠す */
function Table({ head, rows, hideOnMobile }: { head: string[]; rows: ReactNode[][]; hideOnMobile?: number }) {
    const cell = (j: number) =>
        `px-1 py-1.5 sm:px-3 sm:py-2 border border-slate-200 dark:border-slate-700 ${j === hideOnMobile ? 'hidden sm:table-cell' : ''}`;
    return (
        <table className="w-full text-xs sm:text-base break-words border border-slate-200 dark:border-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-800">
                <tr>
                    {head.map((h, j) => (
                        <th key={h} className={`text-left font-bold ${cell(j)}`}>
                            {h}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map((row, i) => (
                    <tr key={i}>
                        {row.map((content, j) => (
                            <td key={j} className={`align-middle ${cell(j)}`}>
                                {content}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

/** 記号、読み方、意味の3列の表。記号は TeX で渡す。狭い画面では、読み方を意味の列の先頭に置く */
function SymbolTable({ rows }: { rows: [string, string, ReactNode][] }) {
    return (
        <Table
            head={['記号', '読み方', '意味']}
            hideOnMobile={1}
            rows={rows.map(([symbol, reading, meaning]) => [
                <span className="whitespace-nowrap"><M m={symbol} /></span>,
                reading,
                <>
                    <span className="block sm:hidden font-bold">{reading}</span>
                    {meaning}
                </>,
            ])}
        />
    );
}

function Formula({ m }: { m: string }) {
    return (
        <div className="overflow-x-auto overflow-y-hidden">
            <BlockMath math={m} />
        </div>
    );
}

export default function BasicsPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-slate-950">
            <SEO
                title="数学基本事項集 | Math Explorer"
                url="/basics"
                description="論理記号や集合の記号の意味、ℝなどのよく使う表記、関数と初等関数の定義、ネイピア数 e など、大学数学を読むための基本事項をまとめたページです。"
            />
            <div className="container mx-auto px-6 md:px-8 py-12 md:py-20">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-6 tracking-tight leading-tight">
                        数学基本事項集
                    </h1>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                        このサイトの本文を読むときに必要になる記号、表記、高校数学の基本事項をまとめたページです。分からない記号が出てきたときに、辞書のように使ってください。
                    </p>

                    <nav aria-label="目次" className="bg-slate-50 dark:bg-slate-900/50 p-4 sm:p-6 rounded-2xl border border-slate-100 dark:border-slate-800 mb-12">
                        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm font-bold">
                            {sections.map((s) => (
                                <li key={s.id}>
                                    <a href={`#${s.id}`} className="text-primary hover:underline">{s.title}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="space-y-16 text-slate-700 dark:text-slate-300 leading-relaxed">
                        <Section id="logic">
                            <p>
                                正しいか正しくないかが、はっきり定まる文を<b>命題</b>といいます。たとえば「<M m="1 + 1 = 2" />」は正しい命題、「<M m="1 > 2" />」は正しくない命題です。
                            </p>
                            <p>
                                「<M m="x > 0" />」のように、<M m="x" /> を決めて初めて正しいかどうかが定まる文を、<M m="x" /> についての<b>条件</b>といい、<M m="P(x)" /> のように書きます。
                            </p>
                            <p>次の表の <M m="P, Q" /> は命題（または条件）を表します。</p>
                            <SymbolTable rows={[
                                [r`P \Rightarrow Q`, 'P ならば Q', <>P が正しいときは、必ず Q も正しい<Eg><M m={r`x = 2 \Rightarrow x^2 = 4`} /></Eg></>],
                                [r`P \Leftarrow Q`, 'Q ならば P', <><M m={r`Q \Rightarrow P`} /> と同じ意味（矢印の向きが「ならば」の向き）</>],
                                [r`P \Leftrightarrow Q`, 'P と Q は同値', <><M m={r`P \Rightarrow Q`} /> と <M m={r`Q \Rightarrow P`} /> の両方が成り立つ。英語では iff（if and only if の略）とも書く<Eg><M m={r`x + 1 = 3 \Leftrightarrow x = 2`} /></Eg></>],
                                [r`P \land Q`, 'P かつ Q', 'P と Q の両方が正しい'],
                                [r`P \lor Q`, 'P または Q', 'P と Q の少なくとも一方が正しい（両方が正しい場合も含む）'],
                                [r`\lnot P`, 'P でない', <>P の否定。P が正しければ正しくなく、P が正しくなければ正しい。<M m={r`\overline{P}`} /> とも書く</>],
                                [r`\forall x \in A,\ P(x)`, 'A のすべての x について P(x)', <>集合 <M m="A" /> のどの元 <M m="x" /> についても <M m="P(x)" /> が成り立つ（All の頭文字 A を逆さにした形）<Eg><M m={r`\forall x \in \mathbb{R},\ x^2 \geq 0`} />（どんな実数も、2乗すると <M m="0" /> 以上）</Eg></>],
                                [r`\exists x \in A,\ P(x)`, 'P(x) となる A の x が存在する', <><M m="P(x)" /> が成り立つ <M m="x" /> が、<M m="A" /> の中に少なくとも1つある（Exists の頭文字 E を逆向きにした形）<Eg><M m={r`\exists x \in \mathbb{R},\ x^2 = 4`} />（<M m="x = 2, -2" /> がある）</Eg></>],
                                [r`\exists ! x \in A,\ P(x)`, 'P(x) となる A の x がただ1つ存在する', <><M m="P(x)" /> が成り立つ <M m="x" /> が、<M m="A" /> の中にちょうど1つある<Eg><M m={r`\exists ! x \in \mathbb{R},\ 2x = 4`} /></Eg></>],
                                [r`A := B`, 'A を B で定める', <>「これから <M m="A" /> という記号は <M m="B" /> のことである」という約束。正しいかどうかを問う等式ではない<Eg><M m={r`f(x) := x^2 + 1`} /></Eg></>],
                                [r`P :\Leftrightarrow Q`, 'P であることを Q で定める', <>左の言葉 P の意味を、右の条件 Q で決める<Eg><M m={r`(n \text{ は偶数}) :\Leftrightarrow (n \text{ は 2 で割り切れる})`} /></Eg></>],
                                [r`\therefore`, 'ゆえに', <>直前までに述べたことから、次のことが分かる<Eg><M m={r`x = 2 \quad \therefore\ x^2 = 4`} /></Eg></>],
                                [r`\because`, 'なぜならば', <>直前に述べたことの理由を、次に述べる<Eg><M m={r`x^2 = 4 \quad \because\ x = 2`} /></Eg></>],
                            ]} />
                            <p>
                                <M m={r`\forall x`} /> のように <M m="x" /> の範囲を省くこともあります。そのときは、文脈から <M m="x" /> がどの集合の元かを読み取ります。
                            </p>

                            <Sub>「ならば」の意味</Sub>
                            <p>
                                <M m={r`P \Rightarrow Q`} /> が正しくないのは、「<M m="P" /> は正しいのに、<M m="Q" /> は正しくない」場合だけです。<M m="P" /> が正しくない場合は、<M m="Q" /> が何であっても <M m={r`P \Rightarrow Q`} /> は正しいと約束します。
                            </p>
                            <Example>
                                <p>「雨が降れば、地面がぬれる」という主張が破られるのは、雨が降ったのに地面がぬれなかったときだけです。雨が降らなかった日は、地面がぬれていてもいなくても、この主張に反しません。</p>
                            </Example>

                            <Sub>必要条件と十分条件</Sub>
                            <p>
                                <M m={r`P \Rightarrow Q`} /> が正しいとき、次のようにいいます。
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><M m="P" /> は <M m="Q" /> の<b>十分条件</b>（<M m="Q" /> が成り立つには、<M m="P" /> が成り立てば十分）</li>
                                <li><M m="Q" /> は <M m="P" /> の<b>必要条件</b>（<M m="P" /> が成り立つには、<M m="Q" /> が成り立つことが必要）</li>
                            </ul>
                            <p><M m={r`P \Leftrightarrow Q`} /> が正しいとき、<M m="P" /> は <M m="Q" /> の<b>必要十分条件</b>であるといいます。</p>
                            <Example>
                                <p><M m={r`x = 2 \Rightarrow x^2 = 4`} /> は正しいので、「<M m="x = 2" />」は「<M m="x^2 = 4" />」の十分条件で、「<M m="x^2 = 4" />」は「<M m="x = 2" />」の必要条件です。</p>
                            </Example>

                            <Sub>逆・裏・対偶</Sub>
                            <p>もとの命題が <M m={r`P \Rightarrow Q`} /> のとき、次の3つを、その逆、裏、対偶といいます。</p>
                            <Table
                                head={['名称', '形', 'もとの命題との関係']}
                                rows={[
                                    ['もとの命題', <M m={r`P \Rightarrow Q`} />, '（これを基準にする）'],
                                    ['逆', <M m={r`Q \Rightarrow P`} />, 'もとの命題が正しくても、正しいとは限らない'],
                                    ['裏', <M m={r`\lnot P \Rightarrow \lnot Q`} />, 'もとの命題が正しくても、正しいとは限らない'],
                                    ['対偶', <M m={r`\lnot Q \Rightarrow \lnot P`} />, 'もとの命題と、正しいかどうかがつねに一致する'],
                                ]}
                            />
                            <Example>
                                <p><M m="x" /> を実数とし、もとの命題を「<M m="x = 2" /> ならば <M m="x^2 = 4" />」とします。これは正しい命題です。</p>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>逆「<M m="x^2 = 4" /> ならば <M m="x = 2" />」は、正しくありません（<M m="x = -2" /> があります）。</li>
                                    <li>裏「<M m={r`x \neq 2`} /> ならば <M m={r`x^2 \neq 4`} />」は、正しくありません（<M m="x = -2" /> があります）。</li>
                                    <li>対偶「<M m={r`x^2 \neq 4`} /> ならば <M m={r`x \neq 2`} />」は、正しい命題です。</li>
                                </ul>
                            </Example>

                            <Sub>否定の作り方</Sub>
                            <p>否定をとると、「かつ」と「または」が入れ替わり、「すべて」と「存在する」が入れ替わります。</p>
                            <Table
                                head={['もとの文', 'その否定']}
                                rows={[
                                    [<><M m="P" /> かつ <M m="Q" /></>, <><M m="P" /> でない、または、<M m="Q" /> でない</>],
                                    [<><M m="P" /> または <M m="Q" /></>, <><M m="P" /> でない、かつ、<M m="Q" /> でない</>],
                                    [<>すべての <M m="x" /> で <M m="P(x)" /></>, <><M m="P(x)" /> でない <M m="x" /> が存在する</>],
                                    [<><M m="P(x)" /> となる <M m="x" /> が存在する</>, <>すべての <M m="x" /> で <M m="P(x)" /> でない</>],
                                    [<><M m="P" /> ならば <M m="Q" /></>, <><M m="P" /> であるのに <M m="Q" /> でない</>],
                                ]}
                            />
                            <p>記号で書くと、次のようになります。</p>
                            <Formula m={r`\begin{aligned}
                                \lnot (P \land Q) &\Leftrightarrow \lnot P \lor \lnot Q \\
                                \lnot (P \lor Q) &\Leftrightarrow \lnot P \land \lnot Q \\
                                \lnot (\forall x,\, P(x)) &\Leftrightarrow \exists x,\, \lnot P(x) \\
                                \lnot (\exists x,\, P(x)) &\Leftrightarrow \forall x,\, \lnot P(x) \\
                                \lnot (P \Rightarrow Q) &\Leftrightarrow P \land \lnot Q
                            \end{aligned}`} />
                            <Example>
                                <p>「<M m="x > 0" /> かつ <M m="y > 0" />」の否定は、「<M m={r`x \leq 0`} /> または <M m={r`y \leq 0`} />」です。</p>
                                <p>「すべての生徒が合格した」の否定は、「合格しなかった生徒が少なくとも1人いる」です。「全員が不合格だった」ではありません。</p>
                            </Example>

                            <Sub>「すべて」と「存在する」の順序</Sub>
                            <p><M m={r`\forall`} /> と <M m={r`\exists`} /> は、並べる順番を変えると意味が変わります。次の2つでは、<M m="x, y" /> はどちらも整数です。</p>
                            <Formula m={r`\forall x \in \mathbb{Z},\ \exists y \in \mathbb{Z},\ x < y`} />
                            <p>
                                「どんな整数 <M m="x" /> に対しても、それより大きい整数 <M m="y" /> がある」という意味です。<M m="y" /> は <M m="x" /> を見てから選べるので、<M m="y = x + 1" /> とすればよく、これは<b>正しい</b>命題です。
                            </p>
                            <Formula m={r`\exists y \in \mathbb{Z},\ \forall x \in \mathbb{Z},\ x < y`} />
                            <p>
                                「ある1つの整数 <M m="y" /> があって、どんな整数 <M m="x" /> もそれより小さい」という意味です。<M m="y" /> を先に1つ決めなければならないので、<M m="x = y" /> が反する例になり、これは<b>正しくない</b>命題です。
                            </p>
                        </Section>

                        <Section id="proof">
                            <p>よく使われる証明の進め方は、次の5つです。</p>
                            <Table
                                head={['型', '進め方']}
                                rows={[
                                    [<span className="whitespace-nowrap">直接証明</span>, <>仮定 <M m="P" /> から出発し、推論を重ねて結論 <M m="Q" /> を導く</>],
                                    [<span className="whitespace-nowrap">対偶による証明</span>, <><M m={r`P \Rightarrow Q`} /> を示す代わりに、同じ意味の <M m={r`\lnot Q \Rightarrow \lnot P`} /> を示す</>],
                                    [<span className="whitespace-nowrap">背理法</span>, '示したい結論が正しくないと仮定して、矛盾を導く。矛盾が出るので、結論は正しい'],
                                    [<span className="whitespace-nowrap">数学的帰納法</span>, <>すべての正の整数 <M m="n" /> について <M m="P(n)" /> を示す方法。まず <M m="P(1)" /> を示し、次に、どの <M m="n" /> でも <M m={r`P(n) \Rightarrow P(n+1)`} /> が成り立つことを示す</>],
                                    [<span className="whitespace-nowrap">反例</span>, <>「すべての <M m="x" /> で成り立つ」という主張が正しくないことを示す方法。成り立たない <M m="x" /> を1つ挙げる</>],
                                ]}
                            />
                            <Example>
                                <p><b>対偶</b>：「整数 <M m="n" /> について、<M m="n^2" /> が偶数ならば <M m="n" /> は偶数」を示すには、「<M m="n" /> が奇数ならば <M m="n^2" /> は奇数」を示します。<M m="n = 2k + 1" /> なら <M m="n^2 = 2(2k^2 + 2k) + 1" /> は奇数です。</p>
                                <p><b>背理法</b>：<M m={r`\sqrt{2}`} /> が有理数だと仮定し、約分しきった分数 <M m={r`p/q`} /> で表します。<M m="p^2 = 2q^2" /> から <M m="p" /> は偶数で、<M m="p = 2r" /> とおくと <M m="q^2 = 2r^2" /> となり <M m="q" /> も偶数です。これは約分しきったことに矛盾します。</p>
                                <p><b>反例</b>：「すべての素数は奇数である」は、素数 <M m="2" /> が反例になるので正しくありません。</p>
                            </Example>
                            <p>
                                証明がそこで終わることを示すために、最後に <M m={r`\square`} /> を付けます。<b>Q.E.D.</b> と書くこともあります。
                            </p>
                        </Section>

                        <Section id="sets">
                            <p>
                                範囲がはっきりした「ものの集まり」を<b>集合</b>、集合に入っている1つ1つのものを<b>元</b>（要素）といいます。集合は、元を <M m={r`\{ \ \}`} /> の中に並べて書きます。並べる順番や、同じ元を重ねて書くことは、区別しません。
                            </p>
                            <p>
                                次の表の例では、<M m={r`A = \{1, 2, 3\}`} />、<M m={r`B = \{3, 4\}`} /> とし、考えているもの全体（<b>全体集合</b>）を <M m={r`U = \{1, 2, 3, 4, 5\}`} /> とします。
                            </p>
                            <SymbolTable rows={[
                                [r`a \in A`, 'a は A の元', <><M m="a" /> が集合 <M m="A" /> に入っている<Eg><M m={r`1 \in A`} /></Eg></>],
                                [r`a \notin A`, 'a は A の元でない', <><M m="a" /> が <M m="A" /> に入っていない<Eg><M m={r`4 \notin A`} /></Eg></>],
                                [r`A \subset B`, 'A は B の部分集合', <><M m="A" /> の元はすべて <M m="B" /> の元でもある。このサイトでは <M m="A = B" /> の場合も含む（<M m={r`\subseteq`} /> とも書く）<Eg><M m={r`\{1, 2\} \subset A`} />、<M m={r`A \subset A`} /></Eg></>],
                                [r`A \subsetneq B`, 'A は B の真部分集合', <><M m={r`A \subset B`} /> で、しかも <M m={r`A \neq B`} /><Eg><M m={r`\{1, 2\} \subsetneq A`} /></Eg></>],
                                [r`A \cup B`, 'A と B の和集合', <><M m="A" /> と <M m="B" /> の少なくとも一方に入っている元の全体<Eg><M m={r`A \cup B = \{1, 2, 3, 4\}`} /></Eg></>],
                                [r`A \cap B`, 'A と B の共通部分', <><M m="A" /> と <M m="B" /> の両方に入っている元の全体<Eg><M m={r`A \cap B = \{3\}`} /></Eg></>],
                                [r`A \setminus B`, 'A から B を引いた差集合', <><M m="A" /> に入っていて <M m="B" /> に入っていない元の全体。<M m="A - B" /> とも書く<Eg><M m={r`A \setminus B = \{1, 2\}`} /></Eg></>],
                                [r`A^c`, 'A の補集合', <>全体集合 <M m="U" /> の元のうち、<M m="A" /> に入っていないものの全体<Eg><M m={r`A^c = \{4, 5\}`} /></Eg></>],
                                [r`\emptyset`, '空集合', <>元を1つも持たない集合<Eg><M m={r`\{1\} \cap \{2\} = \emptyset`} /></Eg></>],
                                [r`A \times B`, 'A と B の直積', <><M m="A" /> の元 <M m="a" /> と <M m="B" /> の元 <M m="b" /> を、この順に並べた組 <M m="(a, b)" /> の全体<Eg><M m={r`\{1, 2\} \times \{3\} = \{(1, 3), (2, 3)\}`} /></Eg></>],
                                [r`2^A`, 'A の冪集合', <><M m="A" /> の部分集合をすべて集めた集合。<M m="P(A)" /> や <M m={r`\mathfrak{P}(A)`} /> とも書く<Eg><M m={r`2^{\{1, 2\}} = \{\emptyset, \{1\}, \{2\}, \{1, 2\}\}`} /></Eg></>],
                                [r`|A|`, 'A の元の個数', <><M m={r`\# A`} /> とも書く。元が無限個ある集合では、個数を一般化した<b>濃度</b>を表す<Eg><M m="|A| = 3" /></Eg></>],
                            ]} />

                            <Sub>条件で集合を表す書き方</Sub>
                            <p>
                                元をすべて並べる代わりに、「どんな元を集めるか」という条件で集合を表すことができます。
                            </p>
                            <Formula m={r`\{ x \in \mathbb{R} \mid x^2 < 2 \}`} />
                            <p>
                                縦線 <M m={r`\mid`} /> の<b>左側</b>は「どこから元を選ぶか」、<b>右側</b>は「選ぶ条件」です。この式は「<b>実数 <M m="x" /> のうち、<M m="x^2 < 2" /> をみたすものをすべて集めた集合</b>」を表します。
                            </p>
                            <p>
                                <M m="x^2 < 2" /> は <M m={r`-\sqrt{2} < x < \sqrt{2}`} /> と同じことなので、この集合は <M m={r`-\sqrt{2}`} /> と <M m={r`\sqrt{2}`} /> の間の実数全体です。たとえば <M m="1" /> は元ですが、<M m="2" /> は元ではありません。
                            </p>
                            <Example>
                                <p>左側に式を書くこともあります。次の集合は、「整数 <M m="n" /> を使って <M m="2n" /> と表せる数の全体」、つまり偶数全体です。</p>
                                <Formula m={r`\{ 2n \mid n \in \mathbb{Z} \}`} />
                            </Example>

                            <Sub>たくさんの集合の和集合と共通部分</Sub>
                            <p>集合 <M m={r`A_1, A_2, \dots, A_n`} /> があるとき、次のように書きます。</p>
                            <Formula m={r`\begin{aligned}
                                \bigcup_{i=1}^{n} A_i &= A_1 \cup A_2 \cup \cdots \cup A_n \\
                                \bigcap_{i=1}^{n} A_i &= A_1 \cap A_2 \cap \cdots \cap A_n
                            \end{aligned}`} />
                            <p>上の式は「どれか1つ以上の <M m="A_i" /> に入っている元の全体」、下の式は「すべての <M m="A_i" /> に入っている元の全体」です。</p>

                            <Sub>ド・モルガンの法則</Sub>
                            <p>同じ全体集合の部分集合 <M m="A, B" /> について、次が成り立ちます。「<M m="A" /> か <M m="B" /> に入っている」の否定は「<M m="A" /> にも <M m="B" /> にも入っていない」である、ということです。</p>
                            <Formula m={r`\begin{aligned}
                                (A \cup B)^c &= A^c \cap B^c \\
                                (A \cap B)^c &= A^c \cup B^c
                            \end{aligned}`} />
                        </Section>

                        <Section id="numbers">
                            <SymbolTable rows={[
                                [r`\mathbb{N}`, '自然数全体', <><M m={r`1, 2, 3, \dots`} /> の全体。<b>分野やページによっては <M m="0" /> も自然数に含めます</b>。どちらの意味かは、各ページの定義で確認してください</>],
                                [r`\mathbb{Z}`, '整数全体', <><M m={r`\dots, -2, -1, 0, 1, 2, \dots`} /> の全体（ドイツ語の Zahlen に由来）</>],
                                [r`\mathbb{Q}`, '有理数全体', <>整数 <M m="p, q" />（<M m={r`q \neq 0`} />）を使って分数 <M m={r`\dfrac{p}{q}`} /> の形に書ける数の全体（Quotient に由来）<Eg><M m={r`\dfrac{1}{2},\ -3,\ 0.25`} /></Eg></>],
                                [r`\mathbb{R}`, '実数全体', <>数直線上の点で表される数の全体。分数で書けない数（<b>無理数</b>）も含む<Eg><M m={r`\sqrt{2},\ \pi`} /> は無理数の実数</Eg></>],
                                [r`\mathbb{C}`, '複素数全体', <>実数 <M m="a, b" /> を使って <M m="a + bi" /> と書ける数の全体。<M m="i" /> は <M m="i^2 = -1" /> となる数（<b>虚数単位</b>）</>],
                                [r`\mathbb{R}_{>0}`, '正の実数全体', <><M m="0" /> より大きい実数の全体（<M m="0" /> は含まない）。右下の小さな条件で、範囲を限っている<Eg><M m={r`\mathbb{Z}_{\geq 0}`} /> は <M m="0" /> 以上の整数全体</Eg></>],
                                [r`\mathbb{R}^n`, 'n 次元実数空間', <>実数を <M m="n" /> 個並べた組 <M m={r`(x_1, \dots, x_n)`} /> の全体<Eg><M m={r`\mathbb{R}^2`} /> は座標平面の点の全体</Eg></>],
                            ]} />
                            <p>これらの集合には、次の包含関係があります。自然数は整数の一部、整数は有理数の一部、という意味です。</p>
                            <Formula m={r`\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}`} />

                            <Sub>区間</Sub>
                            <p>
                                数直線上の「ある範囲の実数全体」を<b>区間</b>といいます。<M m="a, b" /> を <M m="a < b" /> となる実数とします。角かっこは端の数を含み、丸かっこは端の数を含みません。
                            </p>
                            <Table
                                head={['記号', '名称', '意味']}
                                rows={[
                                    [<M m="[a, b]" />, '閉区間', <M m={r`\{ x \in \mathbb{R} \mid a \leq x \leq b \}`} />],
                                    [<M m="(a, b)" />, '開区間', <M m={r`\{ x \in \mathbb{R} \mid a < x < b \}`} />],
                                    [<M m="[a, b)" />, '半開区間', <M m={r`\{ x \in \mathbb{R} \mid a \leq x < b \}`} />],
                                    [<M m="(a, b]" />, '半開区間', <M m={r`\{ x \in \mathbb{R} \mid a < x \leq b \}`} />],
                                    [<M m={r`[a, \infty)`} />, '無限区間', <M m={r`\{ x \in \mathbb{R} \mid a \leq x \}`} />],
                                    [<M m={r`(-\infty, b)`} />, '無限区間', <M m={r`\{ x \in \mathbb{R} \mid x < b \}`} />],
                                ]}
                            />
                            <p><M m={r`\infty`} />（無限大）は数ではありません。<M m={r`[a, \infty)`} /> は「右側に限りがない」ことを表します。</p>
                            <p><M m="(a, b)" /> は、区間のほかに、座標平面の点や2つのものの組を表すこともあります。どちらの意味かは、文脈で判断します。</p>

                            <Sub>絶対値</Sub>
                            <p>実数 <M m="x" /> の<b>絶対値</b> <M m="|x|" /> は、数直線上で <M m="0" /> から <M m="x" /> までの距離です。<M m="x" /> が <M m="0" /> 以上ならそのまま、負なら符号を変えます。</p>
                            <Formula m={r`|x| = \begin{cases} x & (x \geq 0) \\ -x & (x < 0) \end{cases}`} />
                            <p>たとえば <M m="|3| = 3" />、<M m="|-3| = 3" /> です。また <M m="|x - y|" /> は、数直線上の2点 <M m="x, y" /> の間の距離です。</p>

                            <Sub>複素数の用語</Sub>
                            <p><M m="a, b" /> を実数として、複素数 <M m="z = a + bi" /> には次の名前があります。</p>
                            <Table
                                head={['名称', '記号と値', 'z = 3 + 4i の場合']}
                                rows={[
                                    ['実部', <M m={r`\operatorname{Re} z = a`} />, <M m="3" />],
                                    ['虚部', <M m={r`\operatorname{Im} z = b`} />, <><M m="4" />（<M m="4i" /> ではない）</>],
                                    ['共役複素数', <M m={r`\overline{z} = a - bi`} />, <M m="3 - 4i" />],
                                    ['絶対値', <M m={r`|z| = \sqrt{a^2 + b^2}`} />, <M m="5" />],
                                ]}
                            />
                        </Section>

                        <Section id="notation">
                            <Sub>総和と総積</Sub>
                            <p>
                                <M m={r`\sum`} />（シグマ）は和を表します。下の <M m="k=1" /> と上の <M m="n" /> は、「<M m="k" /> を <M m="1" /> から <M m="n" /> まで1ずつ増やして、すべて足す」という意味です。<M m={r`\prod`} />（パイ）は、同じようにして、すべて掛けます。
                            </p>
                            <Formula m={r`\begin{aligned}
                                \sum_{k=1}^{n} a_k &= a_1 + a_2 + \cdots + a_n \\
                                \prod_{k=1}^{n} a_k &= a_1 a_2 \cdots a_n
                            \end{aligned}`} />
                            <Example>
                                <Formula m={r`\begin{aligned}
                                    \sum_{k=1}^{3} k^2 &= 1^2 + 2^2 + 3^2 = 14 \\
                                    \prod_{k=1}^{3} k^2 &= 1^2 \cdot 2^2 \cdot 3^2 = 36
                                \end{aligned}`} />
                            </Example>

                            <Sub>階乗と二項係数</Sub>
                            <p>正の整数 <M m="n" /> に対し、<M m="1" /> から <M m="n" /> までの積を <M m="n" /> の<b>階乗</b>といい、<M m="n!" /> と書きます。<M m="0!" /> は <M m="1" /> と約束します。</p>
                            <p><M m={r`0 \leq k \leq n`} /> のとき、異なる <M m="n" /> 個のものから <M m="k" /> 個を選ぶ方法の数を<b>二項係数</b>といいます。高校の <M m={r`{}_n \mathrm{C}_k`} /> と同じものです。</p>
                            <Formula m={r`\binom{n}{k} = \frac{n!}{k! \, (n-k)!}`} />
                            <p>二項係数は、次の<b>二項定理</b>に現れます。</p>
                            <Formula m={r`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^k b^{n-k}`} />
                            <Example>
                                <p><M m={r`4! = 24`} />、<M m={r`\displaystyle \binom{4}{2} = 6`} /> です。二項定理で <M m="n = 2" /> とすると、<M m="(a + b)^2 = b^2 + 2ab + a^2" /> になります。</p>
                            </Example>

                            <Sub>そのほかの記号</Sub>
                            <SymbolTable rows={[
                                [r`\max A,\ \min A`, 'A の最大値、最小値', <>数の集合 <M m="A" /> の<b>元の中で</b>最も大きいもの、最も小さいもの。存在しないこともある<Eg><M m={r`\max \{1, 5, 3\} = 5`} />。開区間 <M m="(0, 1)" /> には最大値がない</Eg></>],
                                [r`\sup A,\ \inf A`, 'A の上限、下限', <>上限は「<M m="A" /> のどの元もそれを超えない数」のうち最小のもの。下限は「どの元もそれを下回らない数」のうち最大のもの。<M m="A" /> の元でなくてもよい<Eg><M m={r`\sup\, (0, 1) = 1`} />、<M m={r`\inf\, (0, 1) = 0`} /></Eg></>],
                                [r`\lfloor x \rfloor`, 'x の床（切り下げ）', <><M m="x" /> 以下の整数のうち最大のもの。高校では <M m="[x]" />（ガウス記号）とも書く<Eg><M m={r`\lfloor 2.7 \rfloor = 2,\ \lfloor -1.5 \rfloor = -2`} /></Eg></>],
                                [r`\lceil x \rceil`, 'x の天井（切り上げ）', <><M m="x" /> 以上の整数のうち最小のもの<Eg><M m={r`\lceil 2.7 \rceil = 3,\ \lceil -1.5 \rceil = -1`} /></Eg></>],
                                [r`a \approx b`, 'a はほぼ b', <><M m="a" /> と <M m="b" /> の値が近い。どこまで近ければよいかは、文脈による<Eg><M m={r`\pi \approx 3.14`} /></Eg></>],
                                [r`a \ll b`, 'a は b より非常に小さい', <><M m="b" /> に比べて <M m="a" /> が無視できるほど小さい。程度は文脈による<Eg><M m={r`1 \ll 10^{10}`} /></Eg></>],
                                [r`a \mid b`, 'a は b を割り切る', <>整数 <M m="a, b" /> について、<M m="b = ac" /> となる整数 <M m="c" /> がある<Eg><M m={r`3 \mid 12`} />（<M m={r`12 = 3 \cdot 4`} />）</Eg></>],
                                [r`a \equiv b \pmod{m}`, 'm を法として a と b は合同', <><M m="a - b" /> が <M m="m" /> で割り切れる。<M m="m" /> で割った余りが等しい、と言ってもよい<Eg><M m={r`17 \equiv 2 \pmod{5}`} /></Eg></>],
                                [r`f \equiv 0`, 'f は恒等的に 0', <>どの <M m="x" /> でも <M m="f(x) = 0" />（「ある点で <M m="0" />」ではない）。合同の <M m={r`\equiv`} /> とは別の使い方</>],
                                [r`x \mapsto x^2`, 'x を x の2乗にうつす', <>「入力 <M m="x" /> に、値 <M m="x^2" /> を対応させる」という規則を表す。集合から集合への矢印 <M m={r`\to`} /> とは区別する</>],
                            ]} />
                        </Section>

                        <Section id="greek">
                            <p>数学では、文字の種類を増やすためにギリシャ文字をよく使います。読み方は次のとおりです。</p>
                            <Table
                                head={['小文字', '大文字', '読み方']}
                                rows={([
                                    [r`\alpha`, 'A', 'アルファ'],
                                    [r`\beta`, 'B', 'ベータ'],
                                    [r`\gamma`, r`\Gamma`, 'ガンマ'],
                                    [r`\delta`, r`\Delta`, 'デルタ'],
                                    [r`\varepsilon,\ \epsilon`, 'E', 'イプシロン'],
                                    [r`\zeta`, 'Z', 'ゼータ'],
                                    [r`\eta`, 'H', 'イータ'],
                                    [r`\theta`, r`\Theta`, 'シータ'],
                                    [r`\iota`, 'I', 'イオタ'],
                                    [r`\kappa`, 'K', 'カッパ'],
                                    [r`\lambda`, r`\Lambda`, 'ラムダ'],
                                    [r`\mu`, 'M', 'ミュー'],
                                    [r`\nu`, 'N', 'ニュー'],
                                    [r`\xi`, r`\Xi`, 'クシー（グザイ）'],
                                    [r`o`, 'O', 'オミクロン'],
                                    [r`\pi`, r`\Pi`, 'パイ'],
                                    [r`\rho`, 'P', 'ロー'],
                                    [r`\sigma`, r`\Sigma`, 'シグマ'],
                                    [r`\tau`, 'T', 'タウ'],
                                    [r`\upsilon`, r`\Upsilon`, 'ウプシロン'],
                                    [r`\varphi,\ \phi`, r`\Phi`, 'ファイ'],
                                    [r`\chi`, 'X', 'カイ'],
                                    [r`\psi`, r`\Psi`, 'プサイ'],
                                    [r`\omega`, r`\Omega`, 'オメガ'],
                                ] as const).map(([lower, upper, name]) => [
                                    <M m={lower} />,
                                    <M m={upper.startsWith('\\') ? upper : r`\mathrm{${upper}}`} />,
                                    name,
                                ])}
                            />
                        </Section>

                        <Section id="fonts">
                            <p>
                                数学では、同じアルファベットでも<b>書体が違えば別の記号</b>として使います。たとえば <M m="F" /> と <M m={r`\mathcal{F}`} /> は、別のものを表します。よく使われるのが、次の<b>花文字</b>と<b>フラクトゥール</b>（ドイツ文字、ひげ文字）です。
                            </p>
                            <p>
                                花文字には、カリグラフィー体と筆記体（スクリプト体）の2種類があります。どちらも花文字と呼ばれ、大文字を使います。どの文字も、読み方はもとのアルファベットと同じです。
                            </p>
                            <Sub>花文字</Sub>
                            <Table
                                head={['もとの文字', 'カリグラフィー体', '筆記体']}
                                rows={ALPHABET.map((c) => [
                                    <M m={r`\mathrm{${c}}`} />,
                                    <M m={r`\mathcal{${c}}`} />,
                                    <M m={r`\mathscr{${c}}`} />,
                                ])}
                            />

                            <Sub>フラクトゥール</Sub>
                            <p>
                                このサイトのアイコン <M m={r`\mathfrak{M}`} /> は、フラクトゥールの大文字の M です。
                            </p>
                            <Table
                                head={['もとの文字', '大文字', '小文字']}
                                rows={ALPHABET.map((c) => [
                                    <><M m={r`\mathrm{${c}}`} />, <M m={r`\mathrm{${c.toLowerCase()}}`} /></>,
                                    <M m={r`\mathfrak{${c}}`} />,
                                    <M m={r`\mathfrak{${c.toLowerCase()}}`} />,
                                ])}
                            />
                            <p>フラクトゥールには形の似た文字があります。<M m={r`\mathfrak{I}`} />（I）と <M m={r`\mathfrak{J}`} />（J）などは、特に見分けにくいので注意してください。</p>
                            <Example>
                                <p><M m={r`\mathcal{F}`} /> は集合を集めたもの（集合族）に、<M m={r`\mathcal{O}`} /> は開集合の全体を表すのによく使います。</p>
                                <p><M m={r`\mathfrak{g}`} /> はリー環、<M m={r`\mathfrak{p}`} /> は素イデアルを表すのによく使います。</p>
                            </Example>
                        </Section>

                        <Section id="algebra">
                            <Sub>展開と因数分解</Sub>
                            <p>次の式は、どんな実数（複素数）<M m="a, b" /> でも成り立ちます。1行目の <M m={r`\pm`} /> は、「左辺で <M m="+" /> をとるなら右辺も <M m="+" />、左辺で <M m="-" /> をとるなら右辺も <M m="-" />」という意味です。</p>
                            <Formula m={r`\begin{aligned}
                                (a \pm b)^2 &= a^2 \pm 2ab + b^2 \\
                                a^2 - b^2 &= (a + b)(a - b) \\
                                a^3 - b^3 &= (a - b)(a^2 + ab + b^2)
                            \end{aligned}`} />

                            <Sub>2次方程式の解の公式</Sub>
                            <p><M m="a, b, c" /> を実数とし、<M m={r`a \neq 0`} /> とします。方程式 <M m={r`a x^2 + bx + c = 0`} /> の解は、次の式です。</p>
                            <Formula m={r`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`} />
                            <p>根号の中の <M m={r`D = b^2 - 4ac`} /> を<b>判別式</b>といい、解の種類は <M m="D" /> で決まります。</p>
                            <Table
                                head={['D の値', '解', '例']}
                                rows={[
                                    [<M m="D > 0" />, '異なる2つの実数', <><M m="x^2 - 1 = 0" /> の解は <M m={r`\pm 1`} /></>],
                                    [<M m="D = 0" />, '実数の解が1つだけ（重解）', <><M m="x^2 - 2x + 1 = 0" /> の解は <M m="1" /></>],
                                    [<M m="D < 0" />, '実数の解はなく、異なる2つの虚数（実数でない複素数）', <><M m="x^2 + 1 = 0" /> の解は <M m={r`\pm i`} /></>],
                                ]}
                            />

                            <Sub>基本の不等式</Sub>
                            <p>
                                <M m={r`a, b \geq 0`} /> のとき、平均の <M m={r`\dfrac{a+b}{2}`} />（<b>相加平均</b>）は、<M m={r`\sqrt{ab}`} />（<b>相乗平均</b>）以上です。等号が成り立つのは <M m="a = b" /> のときだけです。
                            </p>
                            <Formula m={r`\frac{a + b}{2} \geq \sqrt{ab}`} />
                            <p>実数（複素数）<M m="a, b" /> について、次の<b>三角不等式</b>が成り立ちます。</p>
                            <Formula m={r`|a + b| \leq |a| + |b|`} />

                            <Sub>数列</Sub>
                            <p>
                                番号の順に並んだ数の列 <M m={r`a_1, a_2, a_3, \dots`} /> を<b>数列</b>といいます。<M m="a_n" /> は <M m="n" /> 番目の数（<b>第 n 項</b>）、<M m={r`\{ a_n \}`} /> は数列全体を表します。
                            </p>
                            <p>
                                となり合う項の差 <M m="a_{n+1} - a_n" /> がいつも同じ値 <M m="d" /> である数列が<b>等差数列</b>です。<M m="d" /> を<b>公差</b>といいます。最初の項を <M m="a" /> とすると、次が成り立ちます。
                            </p>
                            <Formula m={r`\begin{aligned}
                                a_n &= a + (n-1) d \\
                                \sum_{k=1}^{n} a_k &= \frac{n (a_1 + a_n)}{2}
                            \end{aligned}`} />
                            <p>
                                次の項が、いつも前の項の <M m="q" /> 倍、つまり <M m="a_{n+1} = q a_n" /> である数列が<b>等比数列</b>です。<M m="q" /> を<b>公比</b>といいます。最初の項を <M m="a" /> とし、<M m={r`q \neq 1`} /> とすると、次が成り立ちます。
                            </p>
                            <Formula m={r`\begin{aligned}
                                a_n &= a q^{n-1} \\
                                \sum_{k=1}^{n} a_k &= \frac{a (1 - q^n)}{1 - q}
                            \end{aligned}`} />
                            <p><M m="q = 1" /> のときは、すべての項が <M m="a" /> なので、和は <M m="na" /> です。</p>
                            <Example>
                                <p><M m={r`2, 5, 8, 11, \dots`} /> は公差 <M m="3" /> の等差数列、<M m={r`2, 6, 18, 54, \dots`} /> は公比 <M m="3" /> の等比数列です。</p>
                            </Example>
                        </Section>

                        <Section id="functions">
                            <p>
                                <M m="X, Y" /> を集合とします。<M m="X" /> の<b>どの元 <M m="x" /> にも</b>、<M m="Y" /> の元を<b>ちょうど1つ</b>対応させる規則を、<M m="X" /> から <M m="Y" /> への<b>関数</b>または<b>写像</b>といいます。
                            </p>
                            <p><M m="f" /> が <M m="X" /> から <M m="Y" /> への関数であることと、<M m="x" /> に対応する値が <M m="f(x)" /> であることを、次のように書きます。</p>
                            <Formula m={r`f : X \to Y, \qquad x \mapsto f(x)`} />
                            <p>
                                値が数のときに関数、一般の集合の元のときに写像と呼ぶことが多いですが、意味は同じです。式で書けなくても、対応がちょうど1つに定まっていれば関数です。
                            </p>
                            <Example>
                                <p>実数 <M m="x" /> に <M m="x^2" /> を対応させる規則は関数です。</p>
                                <p>一方、<M m={r`x \geq 0`} /> に「<M m="y^2 = x" /> となる実数 <M m="y" />」を対応させる規則は、関数ではありません。<M m="x = 4" /> に対して <M m="y = 2" /> と <M m="y = -2" /> の2つがあり、1つに定まらないからです。</p>
                            </Example>
                            <p>次の表の例では、<M m={r`f : \mathbb{R} \to \mathbb{R}`} />、<M m="f(x) = x^2" /> を使います。</p>
                            <Table
                                head={['用語', '意味']}
                                rows={[
                                    ['定義域', <>入力として使う集合 <M m="X" /><Eg><M m={r`\mathbb{R}`} /></Eg></>],
                                    ['終域', <>値が入る先として指定した集合 <M m="Y" /><Eg><M m={r`\mathbb{R}`} /></Eg></>],
                                    ['値域（像）', <>実際に値としてとるものの全体 <M m={r`f(X) = \{ f(x) \mid x \in X \}`} />。終域より小さいこともある<Eg><M m={r`[0, \infty)`} /></Eg></>],
                                    ['逆像', <><M m={r`B \subset Y`} /> に対し、値が <M m="B" /> に入る入力の全体 <M m={r`f^{-1}(B) = \{ x \in X \mid f(x) \in B \}`} />。逆関数がなくても使える記号<Eg><M m={r`f^{-1}(\{4\}) = \{-2, 2\}`} /></Eg></>],
                                    ['グラフ', <>組 <M m="(x, f(x))" />（<M m={r`x \in X`} />）の全体<Eg>放物線 <M m="y = x^2" /></Eg></>],
                                    ['合成', <><M m={r`(g \circ f)(x) = g(f(x))`} />。<b>先に <M m="f" /></b>、次に <M m="g" /> を使う<Eg><M m="g(y) = y + 1" /> なら <M m={r`(g \circ f)(x) = x^2 + 1`} /></Eg></>],
                                    ['単射', <>違う入力は、必ず違う値になる。式で書くと <M m={r`f(a) = f(b) \Rightarrow a = b`} /><Eg><M m="x^2" /> は <M m={r`\mathbb{R}`} /> 上では単射でない（<M m="f(2) = f(-2)" />）</Eg></>],
                                    ['全射', <>終域 <M m="Y" /> のどの元も、ある入力の値になる（値域が <M m="Y" /> と一致する）<Eg><M m={r`f : \mathbb{R} \to \mathbb{R}`} /> は全射でないが、終域を <M m={r`[0, \infty)`} /> にすると全射</Eg></>],
                                    ['全単射', <>単射であり、全射でもある。<M m="X" /> の元と <M m="Y" /> の元が、もれも重なりもなく1対1に対応する<Eg><M m={r`f : [0, \infty) \to [0, \infty)`} />、<M m="f(x) = x^2" /></Eg></>],
                                    ['逆関数', <>全単射 <M m="f" /> の対応を逆向きにした関数 <M m={r`f^{-1} : Y \to X`} />。<M m="y = f(x)" /> のとき <M m="x = f^{-1}(y)" /><Eg>上の全単射の逆関数は <M m={r`\sqrt{y}`} /></Eg></>],
                                    ['単調増加', <><M m={r`a < b`} /> ならば <M m={r`f(a) < f(b)`} />（<b>狭義単調増加</b>）。<M m={r`f(a) \leq f(b)`} /> まで許すものは<b>広義単調増加</b>という。「単調増加」がどちらを指すかは、定義を確認する</>],
                                    ['偶関数', <>どの <M m="x" /> でも <M m="f(-x) = f(x)" />（グラフが <M m="y" /> 軸に関して対称）<Eg><M m="x^2" /></Eg></>],
                                    ['奇関数', <>どの <M m="x" /> でも <M m="f(-x) = -f(x)" />（グラフが原点に関して対称）<Eg><M m="x^3" /></Eg></>],
                                    ['周期関数', <>ある定数 <M m={r`T > 0`} /> があって、どの <M m="x" /> でも <M m="f(x + T) = f(x)" />。この <M m="T" /> を<b>周期</b>という<Eg><M m={r`\sin x`} /> は周期 <M m={r`2\pi`} /></Eg></>],
                                ]}
                            />
                        </Section>

                        <Section id="elementary">
                            <p>
                                次に挙げる関数と、それらを足し引き掛け割りしたり、合成したりして作られる関数を、まとめて<b>初等関数</b>といいます。ここでは高校数学の範囲の定義を述べます。
                            </p>

                            <Sub>多項式関数と有理関数</Sub>
                            <p><M m="n" /> を <M m="0" /> 以上の整数、<M m={r`a_0, \dots, a_n`} /> を定数とします。次の形の関数が<b>多項式関数</b>です。</p>
                            <Formula m={r`P(x) = a_n x^n + \cdots + a_1 x + a_0`} />
                            <p>
                                2つの多項式の比 <M m={r`\dfrac{P(x)}{Q(x)}`} /> で表される関数が<b>有理関数</b>です。分母が <M m="0" /> になる <M m="x" /> は、定義域から除きます。たとえば <M m={r`\dfrac{1}{x - 1}`} /> は <M m={r`x \neq 1`} /> で定義されます。
                            </p>

                            <Sub>累乗と累乗根</Sub>
                            <p><M m={r`a > 0`} /> とし、<M m={r`m, n`} /> を正の整数とします。<M m="a^x" /> の意味は、<M m="x" /> の範囲を次の順に広げて定めます。</p>
                            <Formula m={r`\begin{aligned}
                                a^n &= \underbrace{a \cdot a \cdots a}_{n}, \qquad a^0 = 1 \\
                                a^{-n} &= \frac{1}{a^n}, \qquad a^{m/n} = \sqrt[n]{a^m}
                            \end{aligned}`} />
                            <p>
                                ここで <M m={r`\sqrt[n]{a}`} />（<b><M m="n" /> 乗根</b>）は、<M m="n" /> 乗すると <M m="a" /> になる正の数です。<M m="n = 2" /> のときは、ふつう <M m={r`\sqrt{a}`} /> と書きます。負の分数の指数は <M m={r`a^{-m/n} = 1 / a^{m/n}`} /> と定めます。
                            </p>
                            <p>
                                指数が無理数のときは、その無理数に近づく有理数を指数にして、値が近づいていく先を採用します。たとえば <M m={r`2^{\sqrt{2}}`} /> は、<M m={r`2^{1.4}, 2^{1.41}, 2^{1.414}, \dots`} /> が近づく値です。
                            </p>
                            <Example>
                                <p><M m={r`2^3 = 8`} />、<M m={r`2^{-3} = 1/8`} />、<M m={r`8^{2/3} = \sqrt[3]{64} = 4`} /> です。</p>
                            </Example>

                            <Sub>指数関数</Sub>
                            <p>
                                <M m={r`a > 0`} />、<M m={r`a \neq 1`} /> である定数 <M m="a" /> に対し、<M m="x" /> を入力とする関数 <M m="y = a^x" /> を、<M m="a" /> を<b>底</b>とする<b>指数関数</b>といいます（<M m="a = 1" /> は、値がつねに <M m="1" /> になるので除きます）。
                            </p>
                            <p>定義域は実数全体、値域は正の実数全体です。<M m={r`a > 1`} /> なら単調に増加し、<M m={r`0 < a < 1`} /> なら単調に減少します。次の<b>指数法則</b>が、実数 <M m="x, y" /> と正の数 <M m="a, b" /> で成り立ちます。</p>
                            <Formula m={r`\begin{aligned}
                                a^{x+y} &= a^x a^y \\
                                (a^x)^y &= a^{xy} \\
                                (ab)^x &= a^x b^x
                            \end{aligned}`} />

                            <Sub>対数関数</Sub>
                            <p>
                                <M m={r`a > 0`} />、<M m={r`a \neq 1`} />、<M m={r`x > 0`} /> とします。「<M m="a" /> を何乗すると <M m="x" /> になるか」という指数を <M m={r`\log_a x`} /> と書きます。
                            </p>
                            <Formula m={r`y = \log_a x \iff a^y = x`} />
                            <p>
                                <M m="a" /> を<b>底</b>、<M m="x" /> を<b>真数</b>といいます。<M m="x" /> を入力とする関数 <M m={r`\log_a x`} /> が<b>対数関数</b>で、指数関数 <M m="a^x" /> の逆関数です。たとえば <M m={r`\log_2 8 = 3`} /> です（<M m="2^3 = 8" />）。
                            </p>
                            <p><M m={r`x, y > 0`} />、<M m="p" /> を実数、<M m={r`b > 0`} />、<M m={r`b \neq 1`} /> として、次が成り立ちます。</p>
                            <Formula m={r`\begin{aligned}
                                \log_a (xy) &= \log_a x + \log_a y \\
                                \log_a (x^p) &= p \log_a x \\
                                \log_a x &= \frac{\log_b x}{\log_b a}
                            \end{aligned}`} />
                            <p>
                                底が <a href="#e" className="text-primary hover:underline">ネイピア数</a> <M m="e" /> の対数を<b>自然対数</b>といいます。大学数学では、底を書かずに <M m={r`\log x`} /> と書けば、ふつう自然対数のことです（<M m={r`\ln x`} /> とも書きます）。このサイトの <M m={r`\log x`} /> も自然対数です。高校以外の分野では、底が <M m="10" /> や <M m="2" /> の意味で使うこともあります。
                            </p>

                            <Sub>三角関数</Sub>
                            <p>
                                原点を中心とする半径 <M m="1" /> の円を<b>単位円</b>といいます。点 <M m="(1, 0)" /> から出発し、円の上を反時計回りに角 <M m={r`\theta`} /> だけ回った点を <M m="Q" /> とします。<M m="Q" /> の <M m="x" /> 座標を <M m={r`\cos \theta`} />、<M m="y" /> 座標を <M m={r`\sin \theta`} /> と定めます。
                            </p>
                            <p><M m={r`\theta`} /> が負なら時計回りに回ります。1周より大きい角は、何周もすると考えます。<b>正接</b> <M m={r`\tan \theta`} /> は次の式で定めます。</p>
                            <Formula m={r`\tan \theta = \frac{\sin \theta}{\cos \theta} \quad (\cos \theta \neq 0)`} />
                            <p>
                                角は<b>弧度法</b>（単位は<b>ラジアン</b>）で測ります。これは、単位円の上で進んだ弧の長さを、そのまま角の大きさとする測り方です。半周の長さは <M m={r`\pi`} /> なので、<M m={r`180^\circ = \pi`} /> ラジアンです。<M m={r`\pi`} /> は円周率（円周の長さと直径の比、約 <M m="3.14" />）です。
                            </p>
                            <Table
                                head={['角（ラジアン）', '度', 'sin', 'cos', 'tan']}
                                rows={([
                                    [r`0`, r`0^\circ`, r`0`, r`1`, r`0`],
                                    [r`\pi/6`, r`30^\circ`, r`1/2`, r`\sqrt{3}/2`, r`1/\sqrt{3}`],
                                    [r`\pi/4`, r`45^\circ`, r`\sqrt{2}/2`, r`\sqrt{2}/2`, r`1`],
                                    [r`\pi/3`, r`60^\circ`, r`\sqrt{3}/2`, r`1/2`, r`\sqrt{3}`],
                                    [r`\pi/2`, r`90^\circ`, r`1`, r`0`, r`\text{なし}`],
                                ]).map((row) => row.map((m) => <M m={m} />))}
                            />
                            <p>表の「なし」は、<M m={r`\cos \theta = 0`} /> なので <M m={r`\tan \theta`} /> が定義されないことを表します。基本の関係式と<b>加法定理</b>は次のとおりです。</p>
                            <Formula m={r`\begin{aligned}
                                &\sin^2 \theta + \cos^2 \theta = 1 \\
                                &\sin (\alpha + \beta) \\
                                &\quad = \sin \alpha \cos \beta + \cos \alpha \sin \beta \\
                                &\cos (\alpha + \beta) \\
                                &\quad = \cos \alpha \cos \beta - \sin \alpha \sin \beta
                            \end{aligned}`} />
                            <p><M m={r`\sin^2 \theta`} /> は <M m={r`(\sin \theta)^2`} /> の意味です。<M m={r`\sin (\theta^2)`} /> ではありません。</p>

                            <Sub>逆三角関数</Sub>
                            <p>
                                「<M m={r`\sin \theta = x`} /> となる角 <M m={r`\theta`} />」は無数にあります。そこで、角の範囲を限って1つに定めます。たとえば <M m={r`\arcsin x`} /> は、「<M m={r`\sin \theta = x`} /> となる <M m={r`\theta`} /> のうち、<M m={r`-\pi/2 \leq \theta \leq \pi/2`} /> にあるもの」です。<M m={r`\arccos x`} />、<M m={r`\arctan x`} /> も同じように定めます。
                            </p>
                            <Table
                                head={['関数', '定義域', '値域']}
                                rows={[
                                    [<M m={r`\arcsin x`} />, <M m="[-1, 1]" />, <M m={r`[-\pi/2, \pi/2]`} />],
                                    [<M m={r`\arccos x`} />, <M m="[-1, 1]" />, <M m={r`[0, \pi]`} />],
                                    [<M m={r`\arctan x`} />, <M m={r`\mathbb{R}`} />, <M m={r`(-\pi/2, \pi/2)`} />],
                                ]}
                            />
                            <p>たとえば <M m={r`\arcsin (1/2) = \pi/6`} /> です。<M m={r`\arcsin x`} /> は <M m={r`\sin^{-1} x`} /> とも書きますが、これは <M m={r`1/\sin x`} /> のことではありません。</p>

                            <Sub>双曲線関数</Sub>
                            <p>指数関数 <M m="e^x" /> から作る次の関数を<b>双曲線関数</b>といいます。名前は三角関数に似ていますが、別の関数です。</p>
                            <Formula m={r`\begin{aligned}
                                \sinh x &= \frac{e^x - e^{-x}}{2} \\
                                \cosh x &= \frac{e^x + e^{-x}}{2} \\
                                \tanh x &= \frac{\sinh x}{\cosh x}
                            \end{aligned}`} />
                        </Section>

                        <Section id="e">
                            <p><b>ネイピア数</b>（自然対数の底）<M m="e" /> は、次の極限で定義される定数です。右辺は、「<M m="n" /> を限りなく大きくしていくと、<M m="(1 + 1/n)^n" /> が近づいていく値」を表します。</p>
                            <Formula m={r`e = \lim_{n \to \infty} \left( 1 + \frac{1}{n} \right)^n`} />
                            <Table
                                head={['n', '(1 + 1/n) の n 乗']}
                                rows={[
                                    [<M m="1" />, <M m="2" />],
                                    [<M m="2" />, <M m="2.25" />],
                                    [<M m="10" />, <M m={r`2.5937\dots`} />],
                                    [<M m="100" />, <M m={r`2.7048\dots`} />],
                                    [<M m="1000" />, <M m={r`2.7169\dots`} />],
                                ]}
                            />
                            <p>
                                このようにして近づく値が <M m={r`e = 2.71828\dots`} /> です。<M m="e" /> は無理数です。
                            </p>
                            <p>
                                身近な例は、利息の計算です。<M m="1" /> 円を年利 100% で預け、利息を年 <M m="n" /> 回に分けて、そのたびに元本に加えると、1年後には <M m="(1 + 1/n)^n" /> 円になります。回数 <M m="n" /> をいくら増やしても金額は無限には増えず、<M m="e" /> 円に近づきます。
                            </p>
                            <p>
                                この極限値が存在することの証明は、<Link to="/roadmap/1-2/1/1.2" className="text-primary font-bold hover:underline">微分積分学I の 1.2 節</Link>にあります。
                            </p>
                            <p><M m="e" /> には、次の性質もあります。</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>指数関数 <M m="y = a^x" /> のグラフの、点 <M m="(0, 1)" /> における接線の傾きがちょうど <M m="1" /> になる底 <M m="a" /> は、<M m="e" /> だけです。</li>
                                <li>そのため <M m="e^x" /> は、微分しても同じ <M m="e^x" /> になります。</li>
                                <li>次のように、無限個の数の和（<b>無限級数</b>）でも表せます。</li>
                            </ul>
                            <Formula m={r`\begin{aligned}
                                e &= \sum_{n=0}^{\infty} \frac{1}{n!} \\
                                &= 1 + 1 + \frac{1}{2} + \frac{1}{6} + \cdots
                            \end{aligned}`} />
                            <p><M m="e^x" /> は <M m={r`\exp(x)`} /> とも書きます。指数の部分が長い式になるときに便利です。</p>
                        </Section>

                        <Section id="calculus">
                            <Sub>極限と連続</Sub>
                            <p>
                                <M m="x" /> を、<M m="a" /> とは異なる値をとりながら <M m="a" /> に限りなく近づけます。このとき、どのような近づけ方をしても <M m="f(x)" /> が同じ値 <M m="L" /> に限りなく近づくなら、<M m="L" /> を<b>極限値</b>といい、次のように書きます。
                            </p>
                            <Formula m={r`\lim_{x \to a} f(x) = L`} />
                            <p>
                                極限では <M m="x = a" /> での値 <M m="f(a)" /> は考えません。極限値が <M m="f(a)" /> と一致するとき、つまり次が成り立つとき、<M m="f" /> は <M m="a" /> で<b>連続</b>であるといいます。
                            </p>
                            <Formula m={r`\lim_{x \to a} f(x) = f(a)`} />
                            <p>
                                「限りなく近づく」という言葉を厳密に述べ直したものが、大学で学ぶ <M m={r`\varepsilon`} />-<M m={r`\delta`} /> 論法です。
                            </p>

                            <Sub>微分</Sub>
                            <p>次の極限値が存在するとき、これを <M m="f" /> の <M m="a" /> における<b>微分係数</b>といい、<M m="f'(a)" /> と書きます。グラフの点 <M m="(a, f(a))" /> における接線の傾きです。</p>
                            <Formula m={r`f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}`} />
                            <p>各点 <M m="x" /> に微分係数 <M m="f'(x)" /> を対応させた関数 <M m="f'" /> を<b>導関数</b>といい、導関数を求めることを<b>微分する</b>といいます。</p>
                            <Table
                                head={['関数', '導関数', '条件']}
                                rows={[
                                    [<M m="x^p" />, <M m="p x^{p-1}" />, <><M m="p" /> は実数の定数、<M m="x > 0" /></>],
                                    [<M m="e^x" />, <M m="e^x" />, 'すべての実数'],
                                    [<M m="a^x" />, <M m={r`a^x \log a`} />, <><M m="a > 0" /> は定数</>],
                                    [<M m={r`\log |x|`} />, <M m="1/x" />, <M m={r`x \neq 0`} />],
                                    [<M m={r`\sin x`} />, <M m={r`\cos x`} />, '角はラジアン'],
                                    [<M m={r`\cos x`} />, <M m={r`-\sin x`} />, '角はラジアン'],
                                    [<M m={r`\tan x`} />, <M m={r`1/\cos^2 x`} />, <M m={r`\cos x \neq 0`} />],
                                ]}
                            />
                            <p>微分できる関数 <M m="f, g" /> について、次の公式が成り立ちます。2つ目は <M m={r`g(x) \neq 0`} /> のところで使い、3つ目は合成関数 <M m="g(f(x))" /> の微分です。</p>
                            <Formula m={r`\begin{aligned}
                                (fg)' &= f'g + fg' \\
                                \left( \frac{f}{g} \right)' &= \frac{f'g - fg'}{g^2} \\
                                \left( g(f(x)) \right)' &= g'(f(x)) \, f'(x)
                            \end{aligned}`} />

                            <Sub>積分</Sub>
                            <p>
                                微分すると <M m="f" /> になる関数 <M m="F" />（<M m="F' = f" />）を、<M m="f" /> の<b>原始関数</b>といいます。原始関数に定数を足したものも原始関数です。
                            </p>
                            <p>
                                区間 <M m="[a, b]" /> で連続な <M m="f" /> の<b>定積分</b>は、原始関数 <M m="F" /> を使って次のように計算できます。区間で <M m={r`f(x) \geq 0`} /> なら、この値は、グラフと <M m="x" /> 軸、直線 <M m="x = a" />、<M m="x = b" /> で囲まれた部分の面積です。
                            </p>
                            <Formula m={r`\int_a^b f(x) \, dx = F(b) - F(a)`} />
                            <Example>
                                <p><M m={r`x^3/3`} /> は <M m="x^2" /> の原始関数なので、次のようになります。</p>
                                <Formula m={r`\int_0^1 x^2 \, dx = \frac{1}{3}`} />
                            </Example>
                        </Section>
                    </div>
                </div>
            </div>
        </div>
    );
}
