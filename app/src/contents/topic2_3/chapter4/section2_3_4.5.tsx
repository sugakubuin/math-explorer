import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_5_1 } from '../figures/Figures';

export default function MonotoneAndConvexFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                この章の最後として、連続性とは少し違った角度から関数を分類する2つの重要な性質、「単調性」と「凸性」について考察します。
                これらは関数の変化の方向や曲がり具合に関する性質であり、関数が連続でなくとも定義できる場合がありますが、これらの性質を持つ関数は解析学的に非常に「良い」振る舞いをすることが知られています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調関数</h2>

            <p>
                単調関数は、入力が増加したときに出力も常に増加する（あるいは常に減少する）関数のことです。一度上がったら下がらない、という直感的な性質です。
            </p>

            <ContentBox type="definition" title="Definition 4.5-1 (単調増加・単調減少関数)">
                <p>
                    区間 <InlineMath math="I" /> 上で定義された関数 <InlineMath math="f" /> が、任意の <InlineMath math="x, y \in I" /> （<InlineMath math="x < y" />）に対して
                </p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                    <li><BlockMath math="f(x) \leq f(y)" />を満たすとき、<InlineMath math="f" /> は <InlineMath math="I" /> 上で<strong>単調増加</strong>（または広義単調増加、非減少）であるという。</li>
                    <li><BlockMath math="f(x) \geq f(y)" />を満たすとき、<InlineMath math="f" /> は <InlineMath math="I" /> 上で<strong>単調減少</strong>（または広義単調減少、非増加）であるという。</li>
                </ul>
                <p className="mt-2">
                    これらを総称して<strong>単調関数</strong>（monotone function）と呼ぶ。
                    等号を許さず <InlineMath math="f(x) < f(y)" />（増加）、<InlineMath math="f(x) > f(y)" />（減少）が成り立つ場合は、<strong>狭義単調増加</strong>（strictly increasing）、<strong>狭義単調減少</strong>（strictly decreasing）と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (単調性の確認)">
                <p><InlineMath math="f(x) = x^3" /> は、<InlineMath math="x < y" /> ならば <InlineMath math="y^3 - x^3 = (y - x)(x^2 + xy + y^2) > 0" /> であるから狭義単調増加である。床関数 <InlineMath math="\lfloor x \rfloor" />（<InlineMath math="x" /> 以下の最大の整数。たとえば <InlineMath math="\lfloor 2.7 \rfloor = 2" />、<InlineMath math="\lfloor -0.5 \rfloor = -1" />）は、<InlineMath math="x < y" /> ならば <InlineMath math="\lfloor x \rfloor \le \lfloor y \rfloor" /> であるから単調増加であるが、狭義ではなく、整数点で不連続である。</p>
            </ContentBox>

            <p>
                単調関数は至る所で連続とは限りませんが、単調であるという制約から、極限の振る舞いには強い制限がかかります。特に「片側極限」が常に存在し、振動して極限が存在しないような本質的不連続点を持たないことが示されます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (単調関数の片側極限の存在)">
                <p>
                    関数 <InlineMath math="f" /> が区間 <InlineMath math="(a, b)" /> 上で単調増加であるとする。
                    このとき、区間内の任意の点 <InlineMath math="c \in (a, b)" /> において、右側極限と左側極限が存在し、
                </p>
                <BlockMath math="\begin{aligned}\sup_{a < x < c} f(x) & = \lim_{x \to c-0} f(x) \leq f(c) \\ &\leq \lim_{x \to c+0} f(x) = \inf_{c < x < b} f(x)\end{aligned}" />
                <p>
                    が成り立つ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c \in (a, b)" /> とし、<InlineMath math="s = \sup\{f(x) \mid a < x < c\}" /> とおく。この集合は <InlineMath math="f(c)" /> を上界にもつので <InlineMath math="s" /> が存在し、<InlineMath math="s \le f(c)" /> である。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="s - \varepsilon" /> は上界でないから、<InlineMath math="f(x_0) > s - \varepsilon" /> となる <InlineMath math="x_0 \in (a, c)" /> がある。<InlineMath math="f" /> は単調増加であるから、<InlineMath math="x_0 < x < c" /> のとき <InlineMath math="s - \varepsilon < f(x_0) \le f(x) \le s" /> となる。したがって、<InlineMath math="\delta = c - x_0" /> とすれば、<InlineMath math="c - \delta < x < c" /> のとき <InlineMath math="|f(x) - s| < \varepsilon" /> となり、<InlineMath math="\displaystyle \lim_{x \to c-} f(x) = s" /> である。右側極限も、<InlineMath math="\inf\{f(x) \mid c < x < b\}" /> について同様に示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理から、単調関数が点 <InlineMath math="c" /> で不連続であるとすれば、それは必ず左側極限と右側極限が異なる「跳躍不連続点」であることがわかります（段差ができる状態）。
                さらに驚くべきことに、その不連続点の数には上限があることが知られています。
            </p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (単調関数の不連続点の集合は高々可算)">
                <p>開区間 <InlineMath math="(a, b)" /> 上の単調関数 <InlineMath math="f" /> の不連続点の集合は、高々可算集合（有限個か、自然数と1対1に対応する無限個）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c" /> を <InlineMath math="f" /> の不連続点とする。Theorem 4.5-1 により左右の極限が存在し、<InlineMath math="f(c-) \le f(c) \le f(c+)" /> であり、<InlineMath math="c" /> で不連続であることから <InlineMath math="f(c-) < f(c+)" /> である。開区間 <InlineMath math="J_c = (f(c-), f(c+))" /> をとる。<InlineMath math="c < c'" /> を2つの不連続点とすると、<InlineMath math="c < x < c'" /> なる <InlineMath math="x" /> について <InlineMath math="f(c+) \le f(x) \le f(c'-)" /> であるから、<InlineMath math="J_c" /> と <InlineMath math="J_{c'}" /> は交わらない。各 <InlineMath math="J_c" /> は有理数を含む（有理数の稠密性、Theorem 2.4-2）ので、<InlineMath math="J_c" /> に含まれる有理数を1つ選んで <InlineMath math="c" /> に対応させると、不連続点の集合から有理数全体への単射が得られる。有理数全体は可算であるから、不連続点の集合は高々可算である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 4.5-2 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.5-2 (不連続点が稠密な単調関数)">
                <p>有理数全体を数列 <InlineMath math="q_1, q_2, \dots" /> として並べ（Example 2.3-6）、<InlineMath math="\displaystyle f(x) = \sum_{n:\ q_n \le x} 2^{-n}" /> と定める。これは <InlineMath math="\sum 2^{-n} = 1" /> より <InlineMath math="0 \le f \le 1" /> をみたす単調増加関数である。各有理数 <InlineMath math="q_n" /> で、<InlineMath math="f(q_n+) - f(q_n-) \ge 2^{-n} > 0" /> となる跳びがあるので不連続であり、不連続点は有理数全体（稠密）である。一方、無理数 <InlineMath math="x" /> では、跳びの大きさ <InlineMath math="2^{-n}" /> の項を有限個除いた残りが小さく抑えられることから連続である。Theorem 4.5-2 により不連続点は高々可算であり、この例ではちょうど有理数全体である。</p>
            </ContentBox>

            <p>
                単調関数と連続関数の組合せから、逆関数の連続性が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.5-3 (連続な狭義単調関数の逆関数は連続)">
                <p>区間 <InlineMath math="I" /> 上の連続かつ狭義単調増加な関数 <InlineMath math="f" /> について、像 <InlineMath math="J = f(I)" /> は区間であり、逆関数 <InlineMath math="f^{-1}: J \to I" /> は連続である（狭義単調減少の場合も同様）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 4.3-2 により <InlineMath math="J" /> は区間である。<InlineMath math="g = f^{-1}" /> は <InlineMath math="J" /> から <InlineMath math="I" /> への狭義単調増加な全単射である。<InlineMath math="g" /> がある点 <InlineMath math="y_0 \in J" /> で不連続とすると、Theorem 4.5-1 により左右の極限が存在し、跳びがある。たとえば <InlineMath math="g(y_0) < g(y_0+)" /> とすると、<InlineMath math="y > y_0" /> のとき <InlineMath math="g(y) \ge g(y_0+)" />、<InlineMath math="y \le y_0" /> のとき <InlineMath math="g(y) \le g(y_0)" /> であるから、<InlineMath math="g(y_0) < u < g(y_0+)" /> をみたす <InlineMath math="u" /> は <InlineMath math="g" /> の値にならない。しかし <InlineMath math="g(y_0)" /> と <InlineMath math="g(y_1)" />（<InlineMath math="y_1 > y_0" />）はともに <InlineMath math="I" /> の元であり、<InlineMath math="I" /> は区間であるから <InlineMath math="u \in I" /> であり、<InlineMath math="u = g(y)" /> となる <InlineMath math="y \in J" /> が存在して矛盾する。左側の跳びや端点の場合も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 4.5-3 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 4.5-3 (逆関数の連続性)">
                <p><InlineMath math="f(x) = x^n" /> は <InlineMath math="[0, \infty)" /> 上で連続かつ狭義単調増加で、像は <InlineMath math="[0, \infty)" /> である。したがって、逆関数 <InlineMath math="x \mapsto \sqrt[n]{x}" /> は <InlineMath math="[0, \infty)" /> 上で連続である。</p>
            </ContentBox>

            <p>
                ディリクレ関数の様に「非可算（実数濃度）個の不連続点を持つ関数」が存在する一方で、単調という縛りを入れるだけで不連続点はパラパラとしか存在し得なくなるという、解析学における際立った対比です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">凸関数</h2>

            <p>
                次に「凸（Convex）」という性質に関しても見ていきましょう。直感的には、「グラフ上の任意の2点を結んだ線分が、常にグラフの曲線よりも上側にくる」ような形状を表します。鍋のような形、あるいは下に出っ張っている形状です。
            </p>

            <ContentBox type="definition" title="Definition 4.5-2 (凸関数・凹関数)">
                <p>
                    区間 <InlineMath math="I" /> 上で定義された関数 <InlineMath math="f" /> が、任意の <InlineMath math="x, y \in I" /> と任意の <InlineMath math="t \in [0, 1]" /> に対して、
                </p>
                <BlockMath math="f(tx + (1-t)y) \leq t f(x) + (1-t)f(y)" />
                <p>
                    を満たすとき、<InlineMath math="f" /> を<strong>凸関数</strong>（または下に凸、convex function）という。
                </p>
                <p className="mt-2">
                    不等号の向きが逆（<InlineMath math="\geq" />）であるとき、<InlineMath math="f" /> を<strong>凹関数</strong>（または上に凸、concave function）という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-4 (凸性の確認)">
                <p><InlineMath math="f(x) = x^2" /> について、</p>
                <BlockMath math="\begin{aligned} &tf(x) + (1 - t)f(y) - f(tx + (1 - t)y) \\ &\quad = t(1 - t)(x - y)^2 \quad \ge 0 \end{aligned}" />
                <p className="mt-2">が成り立つ（右辺を展開して確認できる）ので、<InlineMath math="x^2" /> は凸関数である。また <InlineMath math="|x|" /> は、三角不等式から <InlineMath math="|tx + (1 - t)y| \le t|x| + (1 - t)|y|" /> となるので凸関数である。</p>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption={<>凸関数 <InlineMath math="f(x)=x^2" />。2点を結ぶ弦は、グラフの上にある。</>}>
                <Fig4_5_1 />
            </Figure>

            <figure className="my-10 flex flex-col items-center">
                <svg viewBox="0 0 400 340" className="w-full max-w-lg bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                    {/* Axes */}
                    <g className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.5">
                        <line x1="30" y1="280" x2="380" y2="280" />
                        <polygon points="380,277 386,280 380,283" className="fill-slate-400 dark:fill-slate-500" strokeWidth="0" />
                        <line x1="40" y1="300" x2="40" y2="20" />
                        <polygon points="37,20 40,14 43,20" className="fill-slate-400 dark:fill-slate-500" strokeWidth="0" />
                    </g>

                    {/* Vertical Drop Lines */}
                    <g className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.5" strokeDasharray="4,4">
                        <line x1="110" y1="160.4" x2="110" y2="280" />
                        <line x1="260" y1="207.4" x2="260" y2="280" />
                        <line x1="185" y1="183.9" x2="185" y2="280" />
                    </g>

                    {/* Curve */}
                    <path d="M 50 10 Q 200 480 350 10" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.5" />

                    {/* Chord */}
                    <line x1="110" y1="160.4" x2="260" y2="207.4" className="stroke-purple-600 dark:stroke-purple-400" strokeWidth="2" strokeDasharray="5,5" />

                    {/* Vertical comparing line */}
                    <line x1="185" y1="183.9" x2="185" y2="242.65" className="stroke-red-500 dark:stroke-red-400" strokeWidth="2.5" />

                    {/* Points */}
                    <g className="fill-slate-50 dark:fill-slate-900 stroke-2">
                        <circle cx="110" cy="160.4" r="4" className="stroke-blue-600 dark:stroke-blue-400" />
                        <circle cx="260" cy="207.4" r="4" className="stroke-blue-600 dark:stroke-blue-400" />
                        <circle cx="185" cy="183.9" r="4" className="stroke-purple-600 dark:stroke-purple-400 fill-purple-600 dark:fill-purple-400" />
                        <circle cx="185" cy="242.65" r="4" className="stroke-blue-600 dark:stroke-blue-400 fill-blue-600 dark:fill-blue-400" />
                    </g>

                    {/* Labels */}
                    <g className="fill-slate-800 dark:fill-slate-200 font-serif" style={{ fontSize: '13px' }}>
                        <text x="110" y="298" textAnchor="middle" className="italic">x</text>
                        <text x="260" y="298" textAnchor="middle" className="italic">y</text>
                        <text x="185" y="318" textAnchor="middle" className="italic" style={{ fontSize: '11px' }}>tx + (1-t)y</text>

                        <text x="100" y="150" textAnchor="end" className="italic">(x, f(x))</text>
                        <text x="270" y="222" textAnchor="start" className="italic">(y, f(y))</text>

                        <text x="275" y="175" textAnchor="end" className="fill-purple-700 dark:fill-purple-400 italic" style={{ fontSize: '11px' }}>t f(x) + (1-t)f(y)</text>
                        <text x="110" y="250" textAnchor="start" className="fill-blue-700 dark:fill-blue-400 italic" style={{ fontSize: '11px' }}>f(tx + (1-t)y)</text>
                    </g>
                </svg>
                <figcaption className="text-sm text-slate-500 dark:text-slate-400 mt-4 text-center leading-relaxed">
                    図：凸関数の性質。区間内の任意の2点を結んだ線分（紫）が、常に関数のグラフ（青）の上側に位置する。<br />
                    赤い線分は、不等式 <InlineMath math="f(tx+(1-t)y) \leq t f(x) + (1-t)f(y)" /> の差を表している。
                </figcaption>
            </figure>

            <p>
                凸関数もまた、単調関数と同様に「形」に関する制約ですが、これが関数の連続性を自然にもたらすという重要な結果があります。
            </p>

            <ContentBox type="lemma" title="Lemma 4.5-1 (傾きの不等式（three-chord lemma）)">
                <p><InlineMath math="f" /> が区間 <InlineMath math="I" /> 上の凸関数で <InlineMath math="x < y < z" /> が <InlineMath math="I" /> の点ならば、</p>
                <BlockMath math="\frac{f(y) - f(x)}{y - x} \le \frac{f(z) - f(x)}{z - x} \le \frac{f(z) - f(y)}{z - y}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t = \dfrac{z - y}{z - x} \in (0, 1)" /> とおくと <InlineMath math="y = tx + (1 - t)z" /> であり、凸性から <InlineMath math="f(y) \le tf(x) + (1 - t)f(z)" /> である。これより</p>
                <BlockMath math="\begin{aligned} f(y) - f(x) &\le (1 - t)(f(z) - f(x)) \\ &= \dfrac{y - x}{z - x}(f(z) - f(x)) \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="y - x" /> で割れば左の不等式を得る。また、</p>
                <BlockMath math="\begin{aligned} f(z) - f(y) &\ge t(f(z) - f(x)) \\ &= \dfrac{z - y}{z - x}(f(z) - f(x)) \end{aligned}" />
                <p className="mt-2">であるから、<InlineMath math="z - y" /> で割れば右の不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                傾きの不等式を使うと、凸関数が連続であることを示せます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.5-4 (凸関数は連続である)">
                <p>
                    開区間 <InlineMath math="(a, b)" /> 上で定義された凸関数 <InlineMath math="f" /> は、その区間の各点で連続である。
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    ※ 注意：定義域を閉区間 <InlineMath math="[a, b]" /> とした場合、開区間 <InlineMath math="(a, b)" /> では連続になるが、端点 <InlineMath math="a" /> や <InlineMath math="b" /> においては不連続になる場合がある（例：端点だけ値が跳ね上がっているような凸関数）。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c \in (a, b)" /> をとり、<InlineMath math="h > 0" /> を <InlineMath math="[c - h, c + h] \subseteq (a, b)" /> となるようにとる。<InlineMath math="s_- = \dfrac{f(c) - f(c - h)}{h}" />、<InlineMath math="s_+ = \dfrac{f(c + h) - f(c)}{h}" /> とおく。<InlineMath math="c < x < c + h" /> のとき、傾きの不等式（Lemma 4.5-1）を <InlineMath math="c - h < c < x" /> と <InlineMath math="c < x < c + h" /> に適用すると、<InlineMath math="s_- \le \dfrac{f(x) - f(c)}{x - c} \le s_+" /> となる。同様に <InlineMath math="c - h < x < c" /> のとき、<InlineMath math="s_- \le \dfrac{f(c) - f(x)}{c - x} \le s_+" /> となる。したがって <InlineMath math="K = \max\{|s_-|, |s_+|\}" /> とおくと、<InlineMath math="|x - c| < h" /> で <InlineMath math="|f(x) - f(c)| \le K|x - c|" /> が成り立ち、<InlineMath math="f" /> は <InlineMath math="c" /> で連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 4.5-4 が実際にどう働くかを、次の例で確認します。
            </p>

            <ContentBox type="example" title="Example 4.5-5 (端点での不連続)">
                <p>閉区間 <InlineMath math="[0, 1]" /> 上で <InlineMath math="f(x) = 0" /> (<InlineMath math="0 \le x < 1" />)、<InlineMath math="f(1) = 1" /> と定める。<InlineMath math="x, y < 1" /> ならば <InlineMath math="f(tx + (1-t)y) = 0 \le tf(x) + (1-t)f(y)" />、<InlineMath math="y = 1" />、<InlineMath math="x < 1" />、<InlineMath math="0 < t \le 1" /> のとき <InlineMath math="tx + (1-t) < 1" /> であるから <InlineMath math="f(tx + (1-t)\cdot 1) = 0 \le (1 - t)" /> が成り立つので、<InlineMath math="f" /> は凸関数である。しかし <InlineMath math="f" /> は <InlineMath math="x = 1" /> で不連続である。Theorem 4.5-4 の連続性は開区間の内部でしか保証されない。</p>
            </ContentBox>

            <p>
                最後に、凸関数の性質を多変量（複数点の平均）に一般化した強力な不等式を紹介します。これは確率論や情報理論など、多岐にわたる分野で基本的な道具として用いられます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (凸関数のイェンセンの不等式)">
                <p><InlineMath math="f" /> が区間 <InlineMath math="I" /> 上の凸関数であるとする。任意の点 <InlineMath math="x_1, x_2, \dots, x_n \in I" /> と、<InlineMath math="\displaystyle \sum_{i=1}^n \lambda_i = 1" /> を満たす非負の実数 <InlineMath math="\lambda_1, \dots, \lambda_n" /> に対して、</p>
                <BlockMath math="f\left(\sum_{i=1}^n \lambda_i x_i\right) \le \sum_{i=1}^n \lambda_i f(x_i)" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 1" /> は自明である。<InlineMath math="n - 1" /> のとき成り立つとし、<InlineMath math="\lambda_n = 1" /> の場合は自明なので <InlineMath math="\lambda_n < 1" /> とする。<InlineMath math="\mu = 1 - \lambda_n" /> とおくと <InlineMath math="\displaystyle \sum_{i=1}^{n-1}\lambda_i/\mu = 1" /> であり、<InlineMath math="\displaystyle y = \sum_{i=1}^{n-1}(\lambda_i/\mu)x_i \in I" /> である。凸性より</p>
                <BlockMath math="\begin{aligned} f\left(\sum_{i=1}^n \lambda_i x_i\right) &= f(\mu y + \lambda_n x_n) \\ &\le \mu f(y) + \lambda_n f(x_n) \end{aligned}" />
                <p className="mt-2">であり、帰納法の仮定より <InlineMath math="\displaystyle f(y) \le \sum_{i=1}^{n-1}(\lambda_i/\mu)f(x_i)" /> であるから、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 4.5-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.5-6 (算術平均と幾何平均の不等式)">
                <p><InlineMath math="-\ln x" /> は <InlineMath math="(0, \infty)" /> 上の凸関数である（Proposition 6.2-3）。<InlineMath math="\lambda_i = 1/n" /> としてイェンセンの不等式を適用すると、正の数 <InlineMath math="x_1, \dots, x_n" /> に対して</p>
                <BlockMath math="-\ln\left(\dfrac{x_1 + \cdots + x_n}{n}\right) \le -\dfrac{1}{n}\sum_{i=1}^n \ln x_i" />
                <p className="mt-2">が得られる。これは</p>
                <BlockMath math="\dfrac{x_1 + \cdots + x_n}{n} \ge \sqrt[n]{x_1 \cdots x_n}" />
                <p className="mt-2">（算術平均と幾何平均の不等式）と同値である。</p>
            </ContentBox>

            <p>
                凸関数の理論は、微分可能性を仮定しなくても進められます。後の章で、微分との関係を扱います。
            </p>

            <ContentBox type="remark" title="凸関数の微分による特徴づけ">
                <p>微分可能な凸関数は、2階導関数が非負であることと同値になります（Proposition 6.2-3）。また、凸関数の理論は、関数解析や最適化の基礎となる凸解析に発展します。</p>
            </ContentBox>

            <p>
                単調関数や凸関数は、微分可能性という強い条件を直接仮定しなくとも、関数への強い制約となり有益な性質を引き出せます。
                連続関数の理論を終え、次なる Chapter 5 では、「連続性」という概念を区間全体で一様（均等）にする「一様連続」へと理論をさらに深化させていきます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単調関数は、片側極限が常に存在し、不連続点は跳躍不連続点に限られる。</li>
                    <li>単調関数の不連続点は最悪でも可算個しか存在しない。</li>
                    <li>開区間上の凸関数は自動的に連続となる（端点での挙動には注意が必要）。</li>
                    <li>凸関数の定義の一般化として、イェンセンの不等式が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
