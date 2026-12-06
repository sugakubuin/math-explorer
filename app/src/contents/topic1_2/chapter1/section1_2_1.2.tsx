import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function SqueezeTheoremAndBasicLimits() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.1 では、数列の極限の計算規則と、直接求めにくい数列を不等式で挟む<strong>はさみうちの原理</strong>（Theorem 1.1-3）を学びました。
                本節では、この考え方を関数の極限へ広げ、さらに「単調で有界な数列は収束する」という実数の基本性質を用いて、
                ネイピア数 <InlineMath math="e" /> や <InlineMath math="\displaystyle \lim_{x \to 0} \dfrac{\sin x}{x} = 1" /> といった、後の微分で繰り返し使う極限を確立します。
                関数の極限の定義そのものは §1.3 で述べますが、ここでは「<InlineMath math="x" /> が <InlineMath math="a" /> に近づくとき <InlineMath math="f(x)" /> が <InlineMath math="L" /> に近づく」という直感で十分です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関数のはさみうちの原理</h2>

            <p className="leading-relaxed">
                数列のはさみうちは「上下から同じ値に挟まれれば、間の数列もそこに行くしかない」という原理でした。
                関数でも全く同じことが成り立ちます。<InlineMath math="x" /> が <InlineMath math="a" /> に近づくとき、
                グラフが上下から同じ高さに押し込められれば、真ん中の関数もその高さに収束します。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-1 （関数のはさみうちの原理）">
                <p>
                    <InlineMath math="a" /> の近く（ただし <InlineMath math="x \neq a" /> でもよい）で
                    <InlineMath math="g(x) \le f(x) \le h(x)" /> が成り立つとする。
                    このとき
                </p>
                <BlockMath math="\lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L \implies \lim_{x \to a} f(x) = L" />
                <p>
                    が成り立つ。<InlineMath math="x \to \pm\infty" /> の場合も同様である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                証明の骨格は数列の場合と同じです。上下の関数が同じ極限に収束するなら、
                その隙間はいくらでも小さくなり、間に閉じ込められた <InlineMath math="f(x)" /> も同じ値へ追い込まれます。
                厳密な <InlineMath math="\varepsilon\text{-}\delta" /> による記述は 2-3 実解析で扱います。
            </p>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="g(x) \le f(x) \le h(x)" /> より
                    <InlineMath math="0 \le f(x) - g(x) \le h(x) - g(x)" /> である。
                    仮定から <InlineMath math="h(x) - g(x) \to L - L = 0" />（<InlineMath math="x \to a" />）。
                    差 <InlineMath math="f(x) - g(x)" /> は 0 と、0 に収束する量ではさまれるので、それ自身も 0 に収束する。
                    したがって
                </p>
                <BlockMath math="f(x) = g(x) + \bigl(f(x) - g(x)\bigr) \to L + 0 = L" />
                <p>
                    となる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                典型的な使い方は、「振動して値が読みにくい部分」を定数で押さえ、残りの因子を <InlineMath math="0" /> に持っていくことです。
            </p>

            <ContentBox type="example" title="Example 1.2-1">
                <p>
                    <InlineMath math="\displaystyle\lim_{x \to 0} x^2 \sin\dfrac{1}{x}" /> を求めよ。
                </p>
                <p className="mt-2">
                    <InlineMath math="x = 0" /> では <InlineMath math="\sin(1/x)" /> が定義されないが、極限では <InlineMath math="x \neq 0" /> としてよい。
                    <InlineMath math="-1 \le \sin(1/x) \le 1" /> より
                </p>
                <BlockMath math="-x^2 \le x^2 \sin\frac{1}{x} \le x^2" />
                <p>
                    両端は <InlineMath math="x \to 0" /> で <InlineMath math="0" /> に収束する。Theorem 1.2-1 より求める極限は <InlineMath math="0" /> である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                振動そのものは消えていなくても、振幅を潰す因子があれば極限は決まります。
                これが、直接代入できない関数ではさみうちを使う理由です。
            </p>

            <ContentBox type="remark" title="値が読めなくても不等式が読めればよい">
                <p className="leading-relaxed">
                    <InlineMath math="\sin(1/x)" /> は <InlineMath math="x \to 0" /> で激しく振動し、極限を持ちません。
                    それでも振幅が <InlineMath math="1" /> で抑えられることさえ分かれば、
                    <InlineMath math="x^2" /> という「潰す因子」と組み合わせてはさみうちが使えます。
                    「直接代入できない」ことと「極限が存在する」ことは別物です。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調有界数列の収束</h2>

            <p className="leading-relaxed">
                四則演算やはさみうちだけでは、極限値の「候補」が先に見えている必要があります。
                一方、<InlineMath math="(1+1/n)^n" /> のように、収束しそうだが極限値に名前がまだない数列もあります。
                そのようなときに使うのが、<strong>単調</strong>かつ<strong>有界</strong>なら必ず収束するという実数の基本性質です。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 （単調数列・有界数列）">
                <p>数列 <InlineMath math="\{a_n\}" /> について、次のようにいう。</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>
                        すべての <InlineMath math="n" /> に対し <InlineMath math="a_n \le a_{n+1}" /> のとき、<b>単調増加（monotone increasing）</b>
                    </li>
                    <li>
                        すべての <InlineMath math="n" /> に対し <InlineMath math="a_n \ge a_{n+1}" /> のとき、<b>単調減少（monotone decreasing）</b>
                    </li>
                    <li>
                        ある定数 <InlineMath math="M" /> が存在してすべての <InlineMath math="n" /> に対し <InlineMath math="a_n \le M" /> のとき、<b>上に有界</b>
                    </li>
                    <li>
                        ある定数 <InlineMath math="m" /> が存在してすべての <InlineMath math="n" /> に対し <InlineMath math="a_n \ge m" /> のとき、<b>下に有界</b>
                    </li>
                </ul>
                <p className="mt-2">
                    上に有界かつ下に有界であるとき、<b>有界（bounded）</b>という。単調増加または単調減少である数列をまとめて<b>単調数列</b>と呼ぶ。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                「だんだん上がっていくが天井がある」「だんだん下がっていくが床がある」というのが、単調有界のイメージです。
            </p>

            <ContentBox type="example" title="Example 1.2-2">
                <ul className="list-disc pl-6 space-y-2">
                    <li>
                        <InlineMath math="a_n = 1 - 1/n" /> は単調増加かつ上に有界（たとえば <InlineMath math="M = 1" />）である。実際 <InlineMath math="a_n \to 1" />。
                    </li>
                    <li>
                        <InlineMath math="b_n = 2^n" /> は単調増加だが上に有界ではない。この数列は <InlineMath math="+\infty" /> に発散する。
                    </li>
                    <li>
                        <InlineMath math="c_n = (-1)^n" /> は有界だが単調ではない。振動して収束しない。
                    </li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">
                単調であることと有界であることの<strong>両方</strong>が揃うと、実数の世界では必ず極限が存在します。
                これは有理数だけでは成り立たない性質で、実数の<b>完備性</b>と呼ばれるものです。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-2 （単調有界数列は収束する）">
                <p>
                    単調増加かつ上に有界な数列は収束する。単調減少かつ下に有界な数列も収束する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                この定理の完全な証明は、実数をどう構成するかに依存します。
                1-2 微分積分学Iではこれを実数の基本性質として用い、根拠の詳細は 2-3 実解析に譲ります。
            </p>

            <ContentBox type="proof" title="Proof">
                <p>
                    単調増加かつ上に有界な場合を述べる。上に有界な実数の集合は上限（最小上界）を持つ、というのが実数の完備性である（2-3 実解析）。
                    <InlineMath math="\alpha = \sup\{a_n \mid n \in \mathbb{N}\}" /> とおく。
                </p>
                <p className="mt-2">
                    上限の定義より、任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\alpha - \varepsilon" /> より大きい項 <InlineMath math="a_N" /> が存在する。
                    単調増加性から <InlineMath math="n \ge N" /> なら <InlineMath math="a_N \le a_n \le \alpha" /> なので
                    <InlineMath math="|a_n - \alpha| < \varepsilon" />。
                    よって <InlineMath math="a_n \to \alpha" />。
                </p>
                <p className="mt-2">
                    単調減少かつ下に有界な場合は、<InlineMath math="\{-a_n\}" /> に上の議論を適用すればよい。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この性質は有理数だけを集めた世界では成り立ちません。実数を導入したことのご利益が、ここに現れます。
            </p>

            <ContentBox type="remark" title="有理数だけでは足りない理由">
                <p className="leading-relaxed">
                    小数展開をどこまでも続けて <InlineMath math="\sqrt{2}" /> に近づく単調増加な有理数列は、有理数の範囲では「行き着く先」を持ちません。
                    実数を導入してはじめて、単調有界なら必ず極限がある、と言い切れるようになります。
                    Theorem 1.2-2 は「実数直線に穴がない」ことの数列版です。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ネイピア数</h2>

            <p className="leading-relaxed">
                Theorem 1.2-2 の最初の大きな応用が、複利計算や指数関数の底として現れる定数です。
                数列 <InlineMath math="a_n = \bigl(1 + 1/n\bigr)^n" /> は単調増加かつ上に有界であることが示せ、したがって収束します。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 1.2-3 （<InlineMath math="(1+1/n)^n" /> の収束）</span>}>
                <p>
                    数列 <InlineMath math="a_n = \bigl(1 + 1/n\bigr)^n" /> は単調増加かつ上に有界である。したがって収束する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                二項定理で展開し、各項を評価します。計算は少し長いですが、使う道具は高校までの二項係数と Theorem 1.1-1 だけです。
            </p>

            <ContentBox type="proof" title="Proof">
                <p>
                    二項定理より
                </p>
                <BlockMath math="\begin{aligned}
                    a_n &= \sum_{k=0}^{n} \binom{n}{k} \frac{1}{n^k} \\
                    &= 1 + 1 + \sum_{k=2}^{n} \frac{1}{k!} \left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right)\cdots\left(1 - \frac{k-1}{n}\right).
                \end{aligned}" />
                <p>
                    <InlineMath math="n" /> を増やすと、和の項数が増えるうえ、各 <InlineMath math="k" /> に対する括弧内も増加する。よって <InlineMath math="a_n \le a_{n+1}" />（単調増加）。
                </p>
                <p className="mt-2">
                    また <InlineMath math="k \ge 2" /> では括弧はすべて <InlineMath math="1" /> 以下なので
                </p>
                <BlockMath math="\begin{aligned} a_n &\le 1 + 1 + \sum_{k=2}^{n} \frac{1}{k!} \le 2 + \sum_{k=2}^{n} \frac{1}{2^{k-1}} \\ &= 2 + \left(1 - \frac{1}{2^{n-1}}\right) < 3. \end{aligned}" />
                <p>
                    ここで <InlineMath math="k! = 2 \cdot 3 \cdots k \ge 2^{k-1}" /> を用いた。よって上に有界である。
                    Theorem 1.2-2 より <InlineMath math="\{a_n\}" /> は収束する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                収束先に名前を付けます。この定数は指数関数・対数関数の自然な底になり、Chapter 2 以降で繰り返し現れます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 （ネイピア数）">
                <p>
                    Theorem 1.2-3 の極限値を<b>ネイピア数（Napier's constant）</b>または<b>自然対数の底</b>と呼び、<InlineMath math="e" /> と書く：
                </p>
                <BlockMath math="e := \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n" />
                <p>
                    数値的には <InlineMath math="e = 2.71828\ldots" /> である。証明中の評価から <InlineMath math="2 < e \le 3" /> が分かる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                定義だけでは <InlineMath math="e" /> の大きさが実感しにくいので、いくつかの <InlineMath math="n" /> で数値を見てみます。
            </p>

            <ContentBox type="example" title="Example 1.2-3">
                <p>
                    いくつかの <InlineMath math="n" /> で <InlineMath math="a_n" /> を計算すると、単調に <InlineMath math="e" /> へ近づく様子が見える。
                </p>
                <div className="overflow-x-auto my-3">
                    <table className="min-w-full text-sm text-left border border-slate-200 dark:border-slate-700">
                        <thead className="text-xs bg-slate-50 dark:bg-slate-700">
                            <tr>
                                <th className="px-4 py-2 border border-slate-200 dark:border-slate-600"><InlineMath math="n" /></th>
                                <th className="px-4 py-2 border border-slate-200 dark:border-slate-600">1</th>
                                <th className="px-4 py-2 border border-slate-200 dark:border-slate-600">2</th>
                                <th className="px-4 py-2 border border-slate-200 dark:border-slate-600">10</th>
                                <th className="px-4 py-2 border border-slate-200 dark:border-slate-600">100</th>
                                <th className="px-4 py-2 border border-slate-200 dark:border-slate-600">1000</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="px-4 py-2 border border-slate-200 dark:border-slate-600"><InlineMath math="a_n" /></td>
                                <td className="px-4 py-2 border border-slate-200 dark:border-slate-600">2</td>
                                <td className="px-4 py-2 border border-slate-200 dark:border-slate-600">2.25</td>
                                <td className="px-4 py-2 border border-slate-200 dark:border-slate-600">2.5937…</td>
                                <td className="px-4 py-2 border border-slate-200 dark:border-slate-600">2.7048…</td>
                                <td className="px-4 py-2 border border-slate-200 dark:border-slate-600">2.7169…</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p>
                    関連して、実数 <InlineMath math="x" /> に対しても
                    <InlineMath math="\displaystyle\lim_{t \to \infty}\bigl(1 + x/t\bigr)^t = e^x" />
                    が成り立つ。これは後に指数関数を特徴づける性質となる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                この定数が歴史的に現れたのは、対数表と複利計算です。解析学の記号 <InlineMath math="e" /> は、その延長線上にあります。
            </p>

            <ContentBox type="remark" title="複利計算からの動機">
                <p className="leading-relaxed">
                    年利 100% で元本 1 を運用し、利息を年 <InlineMath math="n" /> 回に分けて複利で付けると、1 年後の金額はちょうど <InlineMath math="(1+1/n)^n" /> です。
                    付け方を限りなく細かくした極限が <InlineMath math="e" /> です。
                    ジョン・ネイピア（John Napier）は対数表の作成を通じてこの定数に近づき、のちにオイラーが <InlineMath math="e" /> という記号を定着させました。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三角関数の基本極限</h2>

            <p className="leading-relaxed">
                Chapter 2 で <InlineMath math="(\sin x)' = \cos x" /> を定義から導くとき、本質的に使うのが次の極限です。
                本コースでは角度の単位は<b>ラジアン</b>とします。度数法のままではこの極限は <InlineMath math="1" /> になりません。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 1.2-4 （<InlineMath math="\lim_{x \to 0} \sin x / x = 1" />）</span>}>
                <p>
                    ラジアンで測った角 <InlineMath math="x" /> に対し
                </p>
                <BlockMath math="\lim_{x \to 0} \frac{\sin x}{x} = 1" />
                <p>が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                単位円上で、弦の長さ・弧の長さ・接線の長さを比較してはさみうちします。
            </p>

            <div className="flex flex-col items-center my-8">
                <svg
                    viewBox="0 0 360 240"
                    className="w-full max-w-[420px] h-auto border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded"
                    role="img"
                    aria-label="単位円上で、sin x、弧 x、tan x の大小を比較する図"
                >
                    <line x1="40" y1="200" x2="330" y2="200" stroke="currentColor" strokeWidth="1.2" className="text-slate-600 dark:text-slate-300" />
                    <line x1="80" y1="30" x2="80" y2="210" stroke="currentColor" strokeWidth="1.2" className="text-slate-600 dark:text-slate-300" />
                    <circle cx="80" cy="200" r="120" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-slate-700 dark:text-slate-200" />
                    <line x1="80" y1="200" x2="183.6" y2="80" stroke="currentColor" strokeWidth="1.4" className="text-slate-700 dark:text-slate-200" />
                    <line x1="183.6" y1="80" x2="183.6" y2="200" stroke="#2563eb" strokeWidth="2" />
                    <line x1="80" y1="200" x2="183.6" y2="200" stroke="#dc2626" strokeWidth="2" />
                    <line x1="80" y1="200" x2="248" y2="200" stroke="none" />
                    <line x1="248" y1="200" x2="248" y2="40" stroke="#16a34a" strokeWidth="2" />
                    <line x1="80" y1="200" x2="248" y2="40" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" className="text-slate-500" />
                    <path d="M 140 200 A 60 60 0 0 0 131.8 140.4" fill="none" stroke="#ca8a04" strokeWidth="2" />
                    <text x="190" y="150" fontSize="13" fill="#2563eb">sin x</text>
                    <text x="120" y="218" fontSize="13" fill="#dc2626">cos x</text>
                    <text x="254" y="120" fontSize="13" fill="#16a34a">tan x</text>
                    <text x="145" y="165" fontSize="13" fill="#ca8a04">x</text>
                    <text x="70" y="222" fontSize="12" className="fill-slate-500 dark:fill-slate-400">O</text>
                    <text x="310" y="216" fontSize="12" className="fill-slate-500 dark:fill-slate-400">x</text>
                </svg>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 italic">
                    Figure 1.2-1　単位円において、三角形の面積 <InlineMath math="\le" /> 扇形の面積 <InlineMath math="\le" /> 大きい三角形の面積。
                </p>
            </div>

            <ContentBox type="proof" title="Proof">
                <p>
                    関数 <InlineMath math="\sin x / x" /> は偶関数なので、<InlineMath math="x \to 0+" /> を示せば十分である。
                    <InlineMath math="0 < x < \pi/2" /> とする。単位円において、原点と点 <InlineMath math="(\cos x, \sin x)" /> が作る三角形、
                    中心角 <InlineMath math="x" /> の扇形、原点と接点 <InlineMath math="(1, \tan x)" /> が作る三角形の面積を比べると
                </p>
                <BlockMath math="\frac{1}{2}\sin x \le \frac{1}{2}x \le \frac{1}{2}\tan x" />
                <p>
                    すなわち <InlineMath math="\sin x \le x \le \tan x" />。
                    <InlineMath math="\sin x > 0" /> で割って逆数をとると不等号が逆向きになり
                </p>
                <BlockMath math="\cos x \le \frac{\sin x}{x} \le 1" />
                <p>
                    <InlineMath math="x \to 0+" /> のとき <InlineMath math="\cos x \to 1" /> なので、Theorem 1.2-1 より
                    <InlineMath math="\sin x / x \to 1" />。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この極限から、余弦についての基本極限もすぐに出ます。微分公式 <InlineMath math="(\cos x)' = -\sin x" /> の導出でも使います。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 1.2-1 （<InlineMath math="\lim_{x \to 0}(1-\cos x)/x^2 = 1/2" />）</span>}>
                <p>
                    <InlineMath math="\displaystyle\lim_{x \to 0} \dfrac{1 - \cos x}{x^2} = \dfrac{1}{2}" />。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                半角公式で正弦に直し、Theorem 1.2-4 に帰着します。
            </p>

            <ContentBox type="proof" title="Proof">
                <p>
                    半角公式 <InlineMath math="1 - \cos x = 2\sin^2(x/2)" /> を用いる：
                </p>
                <BlockMath math="\begin{aligned}
                    \frac{1 - \cos x}{x^2}
                    &= \frac{2\sin^2(x/2)}{x^2}
                    = \frac{1}{2} \left(\frac{\sin(x/2)}{x/2}\right)^2.
                \end{aligned}" />
                <p>
                    <InlineMath math="x \to 0" /> のとき <InlineMath math="x/2 \to 0" /> なので、Theorem 1.2-4 よりこの値は <InlineMath math="1/2 \cdot 1^2 = 1/2" /> に収束する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                引数が <InlineMath math="3x" /> のように定数倍されている場合も、形を Theorem 1.2-4 に合わせてから極限を取ります。
            </p>

            <ContentBox type="example" title="Example 1.2-4">
                <div className="space-y-4">
                    <div>
                        <p><strong>(1)</strong> <InlineMath math="\displaystyle\lim_{x \to 0} \dfrac{\sin 3x}{x}" /></p>
                        <BlockMath math="\frac{\sin 3x}{x} = 3 \cdot \frac{\sin 3x}{3x} \to 3 \cdot 1 = 3" />
                    </div>
                    <div>
                        <p><strong>(2)</strong> <InlineMath math="\displaystyle\lim_{x \to 0} \dfrac{1 - \cos x}{x}" /></p>
                        <p className="mt-1">
                            Corollary 1.2-1 より分子はおよそ <InlineMath math="x^2/2" /> の速さで <InlineMath math="0" /> に近づく。したがって
                        </p>
                        <BlockMath math="\frac{1 - \cos x}{x} = x \cdot \frac{1 - \cos x}{x^2} \to 0 \cdot \frac{1}{2} = 0" />
                    </div>
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                面積比較で扇形の面積を <InlineMath math="x/2" /> と書いた仮定が、単位の選択に直結します。
            </p>

            <ContentBox type="remark" title="なぜラジアンでなければならないか">
                <p className="leading-relaxed">
                    面積比較で扇形の面積を <InlineMath math="x/2" /> と書いたのは、中心角をラジアンで測ったからです。
                    度数法なら係数 <InlineMath math="\pi/180" /> が入り、<InlineMath math="\sin x / x" /> の極限は <InlineMath math="\pi/180" /> になります。
                    微分公式をきれいに保つために、解析学ではラジアンを標準とします。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                次節 §1.3 では、本節で使った「近づく」という言葉を定義として固定し、片側極限と無限大への極限を整理します。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>関数のはさみうち（Theorem 1.2-1）は、数列版（Theorem 1.1-3）と同じ発想で使える。</li>
                    <li>単調かつ有界な数列は収束する（Theorem 1.2-2）。これは実数の完備性に基づく。</li>
                    <li>
                        <InlineMath math="\displaystyle e = \lim_{n\to\infty}(1+1/n)^n" /> は単調有界性から存在する（Definition 1.2-2）。
                    </li>
                    <li>
                        ラジアンのもとで <InlineMath math="\displaystyle \lim_{x\to 0}\sin x/x = 1" />（Theorem 1.2-4）。三角関数の微分の土台である。
                    </li>
                </ul>
            </ContentBox>
        </section>
    );
}
