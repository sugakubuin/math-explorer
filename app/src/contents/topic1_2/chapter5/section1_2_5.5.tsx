import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig5_5_1 } from '../figures/Figures';

export default function ExtremaOfMultivariableFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                微分の最大の応用の一つが「関数の最大値・最小値」や「極値」を求めることです。
                多変数関数の場合も、1変数のとき（「微分がゼロの点が候補」で「2次微分の符号で判断」）とアイデアは似ていますが、<strong>変数が交ざり合うことによる複雑さ</strong>を、2階偏導関数を組み合わせた量で処理する必要があります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 臨界点
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">極値と臨界点</h2>

            <p className="leading-relaxed">まず、2変数関数の極値を、1変数の場合（§2.7）と同じように定めます。点の「近く」は、その点からの距離が小さい点全体のことです。</p>

            <ContentBox type="definition" title="Definition 5.5-1 （2変数関数の極値）">
                <p>
                    点 <InlineMath math="(a, b)" /> に十分近い、<InlineMath math="(a, b)" /> と異なるすべての点 <InlineMath math="(x, y)" /> で
                </p>
                <BlockMath math="f(x, y) < f(a, b)" />
                <p>
                    が成り立つとき、<InlineMath math="f" /> は <InlineMath math="(a, b)" /> で<strong>極大</strong>になるといい、<InlineMath math="f(a, b)" /> を<strong>極大値</strong>という。不等号を逆にして<strong>極小</strong>・<strong>極小値</strong>を定め、まとめて<strong>極値</strong>という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 （極値の例）">
                <p>
                    <InlineMath math="f(x, y) = x^2 + y^2" /> は、<InlineMath math="(x, y) \neq (0, 0)" /> で <InlineMath math="f(x, y) > 0 = f(0, 0)" /> なので、原点で極小値 <InlineMath math="0" /> をとる。
                    <InlineMath math="f(x, y) = 1 - x^2 - y^2" /> は、原点で極大値 <InlineMath math="1" /> をとる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">1変数の場合と同じく、山の頂上や谷の底では、<InlineMath math="x" /> 軸方向に切っても <InlineMath math="y" /> 軸方向に切っても接線が水平です。そこで、2つの偏微分がともに <InlineMath math="0" /> になる点に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 5.5-2 （臨界点・停留点）">
                <p>
                    偏微分可能な関数 <InlineMath math="f(x, y)" /> について、
                </p>
                <BlockMath math="f_x(a,b) = 0, \quad f_y(a,b) = 0" />
                <p>
                    を同時に満たす点 <InlineMath math="(a,b)" /> を、<InlineMath math="f" /> の<strong>臨界点 (Critical point)</strong> または<strong>停留点</strong>（ていりゅうてん）という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-2 （臨界点と鞍点）">
                <p>
                    <InlineMath math="f(x, y) = x^2 - y^2" /> では <InlineMath math="f_x = 2x" />、<InlineMath math="f_y = -2y" /> なので、臨界点は原点だけである。
                    しかし、<InlineMath math="x" /> 軸上では <InlineMath math="f(x, 0) = x^2" /> で原点が最小、<InlineMath math="y" /> 軸上では <InlineMath math="f(0, y) = -y^2" /> で原点が最大なので、原点の近くには <InlineMath math="f(0,0) = 0" /> より大きい値も小さい値もあり、原点は極値ではない。
                </p>
                <p>
                    このように、ある方向には谷、別の方向には山になっている臨界点を<strong>鞍点</strong>（あんてん、saddle point）という。グラフが馬の鞍の形になることからの名前である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">臨界点は、極値の候補です。極値をとる点は必ず臨界点になりますが、上の例のように、臨界点が極値とは限りません。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 （極値の必要条件）">
                <p>
                    関数 <InlineMath math="f(x, y)" /> が偏微分可能で、点 <InlineMath math="(a, b)" /> で極値をとるならば、<InlineMath math="(a, b)" /> は臨界点である。すなわち、次が成り立つ。
                </p>
                <BlockMath math="f_x(a,b) = 0, \quad f_y(a,b) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="f" /> が <InlineMath math="(a, b)" /> で極大になるとする。1変数関数 <InlineMath math="g(x) = f(x, b)" /> は、<InlineMath math="x = a" /> の近くで <InlineMath math="g(x) < g(a)" />（<InlineMath math="x \neq a" />）をみたすので、<InlineMath math="x = a" /> で極大になる。
                    1変数の極値の必要条件（Theorem 2.7-3）より <InlineMath math="g'(a) = f_x(a, b) = 0" /> である。<InlineMath math="y" /> についても同様で、極小の場合も同じである。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 第2次導関数による極値判定とヘッセ行列
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">第2次導関数による極値判定とヘッセ行列</h2>

            <p>
                臨界点が見つかった後、それが極大か、極小か、あるいは鞍点かを判定するためには、2階の偏微分を調べます。2変数の場合は混合偏微分も考慮する必要があります。
            </p>

            <p className="leading-relaxed">ここでは、数を縦横に並べた<strong>行列</strong>（ぎょうれつ）の記法を使います。2行2列の行列 <InlineMath math="\begin{pmatrix} p & q \\ r & s \end{pmatrix}" /> に対し、数 <InlineMath math="ps - qr" /> をその<strong>行列式</strong>（ぎょうれつしき）といい、<InlineMath math="\det" /> で表します。行列や行列式の一般論は線形代数学で学びますが、ここではこの式だけを使います。</p>

            <ContentBox type="definition" title="Definition 5.5-3 （ヘッセ行列 / Hessian Matrix）">
                <p>
                    2階偏導関数が連続な（<InlineMath math="C^2" /> 級の）関数 <InlineMath math="f(x, y)" /> について、点 <InlineMath math="(a, b)" /> での2階偏導関数を並べた行列
                </p>
                <BlockMath math="H = \begin{pmatrix} f_{xx}(a,b) & f_{xy}(a,b) \\ f_{yx}(a,b) & f_{yy}(a,b) \end{pmatrix}" />
                <p>
                    を<strong>ヘッセ行列</strong>という。シュワルツの定理（Theorem 5.2-1）より <InlineMath math="f_{xy} = f_{yx}" /> なので、その行列式 <InlineMath math="D" /> は次のようになる。<InlineMath math="D" /> を<strong>ヘッシアン</strong>ともいう。
                </p>
                <BlockMath math="\begin{aligned} D = \det H &= f_{xx}(a,b) f_{yy}(a,b) \\ &\quad - \{ f_{xy}(a,b) \}^2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-3 （ヘッセ行列の計算）">
                <p>
                    <InlineMath math="f(x, y) = x^2 y + y^3" /> とすると、<InlineMath math="f_{xx} = 2y" />、<InlineMath math="f_{xy} = 2x" />、<InlineMath math="f_{yy} = 6y" /> である。点 <InlineMath math="(1, 1)" /> では
                </p>
                <BlockMath math="H = \begin{pmatrix} 2 & 2 \\ 2 & 6 \end{pmatrix}, \quad D = 2 \cdot 6 - 2^2 = 8" />
                <p>となる。</p>
            </ContentBox>

            <p className="leading-relaxed">判定の考え方は、臨界点の近くで関数を2次式で近似することです。1次の項は消えるので、残る2次の項がどの方向でも正なら極小、どの方向でも負なら極大になります。行列式の符号は、この区別を一度に行う道具です。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 （2変数関数の極値判定定理）">
                <p>
                    関数 <InlineMath math="f(x,y)" /> は点 <InlineMath math="(a,b)" /> の近くで連続な2階偏導関数をもち、<InlineMath math="(a, b)" /> は臨界点であるとする。
                    <InlineMath math="(a, b)" /> での値 <InlineMath math="D = f_{xx}f_{yy} - (f_{xy})^2" /> の符号によって、次のように判定される。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-3">
                    <li>
                        <strong><InlineMath math="D > 0" /> のとき：</strong> 極値をとる。<br />
                        さらに <InlineMath math="f_{xx} > 0" /> （下に凸）ならば<strong>極小値</strong>。<br />
                        <InlineMath math="f_{xx} < 0" /> （上に凸）ならば<strong>極大値</strong>。
                    </li>
                    <li>
                        <strong><InlineMath math="D < 0" /> のとき：</strong> 極値をもたない（<strong>鞍点</strong>である）。
                    </li>
                    <li>
                        <strong><InlineMath math="D = 0" /> のとき：</strong> この方法では判定できない。
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="A = f_{xx}(a,b)" />、<InlineMath math="B = f_{xy}(a,b)" />、<InlineMath math="C = f_{yy}(a,b)" /> とおき、<InlineMath math="(h, k) \neq (0, 0)" /> に対して
                </p>
                <BlockMath math="Q(h, k) = Ah^2 + 2Bhk + Ck^2" />
                <p>
                    とする。<InlineMath math="\varphi(t) = f(a + th, b + tk)" /> とおくと、連鎖律（Theorem 5.4-1）とシュワルツの定理より
                </p>
                <BlockMath math="\begin{aligned} \varphi'(t) &= h f_x + k f_y, \\ \varphi''(t) &= h^2 f_{xx} + 2hk f_{xy} + k^2 f_{yy} \end{aligned}" />
                <p>
                    （右辺は点 <InlineMath math="(a + th, b + tk)" /> での値）である。<InlineMath math="\varphi'(0) = 0" /> なので、テイラーの定理（Theorem 4.4-1、<InlineMath math="n = 1" />）より、<InlineMath math="t \neq 0" /> に対して、<InlineMath math="0 < \theta < 1" /> があって
                </p>
                <BlockMath math="f(a + th, b + tk) - f(a, b) = \frac{t^2}{2} \varphi''(\theta t)" />
                <p>
                    となる。<InlineMath math="t" /> が小さいとき、2階偏導関数の連続性より、<InlineMath math="\varphi''(\theta t)" /> の係数は <InlineMath math="A, B, C" /> に近い。
                </p>
                <p>
                    <InlineMath math="D > 0" /> かつ <InlineMath math="A > 0" /> のとき：平方完成すると
                </p>
                <BlockMath math="Q(h, k) = A\left(h + \frac{B}{A}k\right)^2 + \frac{D}{A} k^2" />
                <p>
                    であり、<InlineMath math="(h, k) \neq (0, 0)" /> なら <InlineMath math="Q > 0" /> である。<InlineMath math="(a, b)" /> の十分近くの点での2階偏導関数の値で作った <InlineMath math="A, D" /> も連続性により正なので、同じ式で、十分小さな <InlineMath math="t" /> に対して <InlineMath math="\varphi''(\theta t) > 0" /> となる。よって <InlineMath math="f(a+th, b+tk) > f(a, b)" /> で、極小である。<InlineMath math="A < 0" /> なら同様に極大である。
                </p>
                <p>
                    <InlineMath math="D < 0" /> のとき：<InlineMath math="Q" /> が正の値と負の値の両方をとる向き <InlineMath math="(h, k)" /> がある。実際、<InlineMath math="A \neq 0" /> なら <InlineMath math="Q(1, 0) = A" /> と <InlineMath math="Q(-B, A) = AD" /> の符号が逆である。<InlineMath math="A = 0" /> で <InlineMath math="C \neq 0" /> なら <InlineMath math="h, k" /> の役割を入れ替え、<InlineMath math="A = C = 0" /> なら <InlineMath math="B \neq 0" /> で <InlineMath math="Q(1, 1) = 2B" />、<InlineMath math="Q(1, -1) = -2B" /> である。
                    <InlineMath math="Q(h, k) > 0" /> となる向きに沿って <InlineMath math="(a, b)" /> に十分近い点 <InlineMath math="(a + th, b + tk)" /> をとると、連続性より <InlineMath math="\varphi''" /> も正で <InlineMath math="f" /> は <InlineMath math="f(a, b)" /> より大きく、<InlineMath math="Q < 0" /> の向きでは小さい。よって極値ではない。
                </p>
                <p>
                    <InlineMath math="D = 0" /> のときに判定できないことは、下の Remark の例からわかる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="Q(h, k)" /> は、臨界点から向き <InlineMath math="(h, k)" /> に進んだときの、関数の曲がり方を表しています。<InlineMath math="D > 0" /> はどの向きにも同じ曲がり方をすること、<InlineMath math="D < 0" /> は向きによって曲がり方が変わることを意味します。</p>

            <ContentBox type="remark" title="判定できない場合 (D = 0)">
                <p>
                    <InlineMath math="f(x, y) = x^4 + y^4" /> と <InlineMath math="g(x, y) = x^4 - y^4" /> は、どちらも原点が臨界点で、2階偏導関数はすべて原点で <InlineMath math="0" /> なので <InlineMath math="D = 0" /> です。
                    しかし、<InlineMath math="f" /> は原点で極小値 <InlineMath math="0" /> をとり、<InlineMath math="g" /> は <InlineMath math="x" /> 軸上で正、<InlineMath math="y" /> 軸上で負の値をとるので原点は鞍点です。
                    このように <InlineMath math="D = 0" /> のときは、関数の形を直接調べる必要があります。
                </p>
            </ContentBox>

            <p className="leading-relaxed">判定定理を使って、具体的な関数の極値を求めます。</p>

            <ContentBox type="example" title="Example 5.5-4 （極値の判定）">
                <p>
                    関数 <InlineMath math="f(x,y) = x^2 + 2y^2 - 4x + 4y" /> の極値を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    1. まず臨界点を求める：
                </p>
                <BlockMath math="f_x = 2x - 4 = 0 \implies x = 2" />
                <BlockMath math="f_y = 4y + 4 = 0 \implies y = -1" />
                <p>臨界点は <InlineMath math="(2, -1)" /> のみ。</p>
                <p>
                    2. 2階偏導関数を計算し、行列式 <InlineMath math="D" /> を求める：
                </p>
                <BlockMath math="f_{xx} = 2, \quad f_{yy} = 4, \quad f_{xy} = 0" />
                <BlockMath math="D = 2 \cdot 4 - 0^2 = 8" />
                <p>
                    3. 判定：<br />
                    <InlineMath math="D = 8 > 0" /> であり、かつ <InlineMath math="f_{xx} = 2 > 0" /> であるため、定理よりこの点で<strong>極小値</strong>をとる。
                </p>
                <p>
                    極小値は <InlineMath math="f(2,-1) = 4 + 2 - 8 - 4 = -6" />。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この例の関数は、平方完成をすると、2つの2乗の和と定数の形になるので、得られた点が最小値を与えることも確かめられます。判定定理が教えるのは、あくまで臨界点の近くの様子だけです。全体の最大値や最小値を知るには、定義域の端や遠方でのふるまいも調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 ラグランジュの未定乗数法
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">制約条件つき極値問題（ラグランジュの未定乗数法）</h2>

            <p>
                「円周 <InlineMath math="x^2+y^2=1" /> 上で関数 <InlineMath math="xy" /> の最大値を求めよ」のように、<strong>条件式（制約）</strong>が存在する下での極値を求める強力な手法です。
                等高線と制約条件の曲線が「接する」という幾何学的な直観に基づいています。
            </p>

            <ContentBox type="theorem" title="Theorem 5.5-2 （ラグランジュの未定乗数法 / Lagrange Multipliers）">
                <p>
                    <InlineMath math="f(x, y)" />、<InlineMath math="g(x, y)" /> を <InlineMath math="C^1" /> 級の関数とする。条件 <InlineMath math="g(x,y) = 0" /> をみたす点の中で、<InlineMath math="f" /> が点 <InlineMath math="(a,b)" /> で極値をとる（<InlineMath math="(a, b)" /> の近くの曲線 <InlineMath math="g = 0" /> 上の点の中で、最大または最小になる）とする。
                </p>
                <p>
                    <InlineMath math="g_x(a, b), g_y(a, b)" /> の少なくとも一方が <InlineMath math="0" /> でなければ、ある実数 <InlineMath math="\lambda" />（<strong>未定乗数</strong>という）が存在して、次が成り立つ。
                </p>
                <BlockMath math="\begin{cases} f_x(a,b) = \lambda g_x(a,b) \\ f_y(a,b) = \lambda g_y(a,b) \\ g(a,b) = 0 \end{cases}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="g_y(a, b) \neq 0" /> の場合を示す（<InlineMath math="g_x \neq 0" /> の場合は <InlineMath math="x, y" /> の役割を入れ替える）。陰関数定理（§5.4 の Remark）より、<InlineMath math="(a, b)" /> の近くでは曲線 <InlineMath math="g = 0" /> は微分可能な関数のグラフ <InlineMath math="y = \varphi(x)" />（<InlineMath math="\varphi(a) = b" />）で表され、Proposition 5.4-2 より <InlineMath math="\varphi'(a) = -g_x(a,b)/g_y(a,b)" /> である。
                </p>
                <p>
                    1変数関数 <InlineMath math="h(x) = f(x, \varphi(x))" /> は <InlineMath math="x = a" /> で最大または最小をとる。Theorem 2.7-3 は狭義の極値についての定理だが、内点で最大・最小（広義の極値）をとる場合も同じ証明で成り立つ。これと連鎖律より
                </p>
                <BlockMath math="h'(a) = f_x(a,b) + f_y(a,b)\varphi'(a) = 0" />
                <p>
                    である。<InlineMath math="\lambda = f_y(a,b)/g_y(a,b)" /> とおくと、<InlineMath math="f_y(a,b) = \lambda g_y(a,b)" /> であり、上の式から <InlineMath math="f_x(a,b) = f_y(a,b) g_x(a,b)/g_y(a,b) = \lambda g_x(a,b)" /> となる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">偏導関数を並べたベクトル <InlineMath math="\nabla f = (f_x, f_y)" /> を、<InlineMath math="f" /> の<strong>勾配</strong>（こうばい）といいます。記号 <InlineMath math="\nabla" /> は「ナブラ」と読みます。定理の結論は <InlineMath math="\nabla f = \lambda \nabla g" />、つまり極値をとる点で2つの勾配が平行になることを表しています。また、関数 <InlineMath math="L(x,y,\lambda) = f(x,y) - \lambda g(x,y)" /> を考えると、定理の3つの式は <InlineMath math="L" /> の3つの偏導関数がすべて <InlineMath math="0" /> になることと同じです。</p>

            <Figure label="Figure 5.5-1" caption={<>拘束条件 <InlineMath math="g = 0" /> のもとでの <InlineMath math="f" /> の極値。等高線 <InlineMath math="f = c" /> が <InlineMath math="g = 0" /> に接する点で、<InlineMath math="\nabla f" /> と <InlineMath math="\nabla g" /> は平行になる。</>}>
                <Fig5_5_1 />
            </Figure>

            <p className="leading-relaxed">この方法を、具体的な問題に適用します。</p>

            <ContentBox type="example" title="Example 5.5-5 （ラグランジュの未定乗数法の利用）">
                <p>
                    条件 <InlineMath math="x^2 + y^2 = 1" /> のもとで、関数 <InlineMath math="f(x,y) = xy" /> の最大値と最小値を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    条件を <InlineMath math="g(x,y) = x^2 + y^2 - 1 = 0" /> とおく。<br />
                    ラグランジュの未定乗数法の連立方程式を立てる：
                </p>
                <BlockMath math="\begin{cases} f_x = \lambda g_x \implies y = \lambda (2x) \quad \dots (1) \\ f_y = \lambda g_y \implies x = \lambda (2y) \quad \dots (2) \\ x^2 + y^2 = 1 \quad \dots (3) \end{cases}" />
                <p>
                    (1) より <InlineMath math="y = 2\lambda x" /> を (2) に代入すると <InlineMath math="x = 2\lambda (2\lambda x) = 4\lambda^2 x" />。<br />
                    したがって <InlineMath math="x(1 - 4\lambda^2) = 0" /> となる。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>
                        <InlineMath math="x = 0" /> のとき：(1) より <InlineMath math="y = 0" />。しかしこれは (3) を満たさないため不適。
                    </li>
                    <li>
                        <InlineMath math="1 - 4\lambda^2 = 0" /> のとき：<InlineMath math="\lambda = \pm \frac{1}{2}" />。<br />
                        <InlineMath math="\lambda = \frac{1}{2}" /> ならば (1) より <InlineMath math="y = x" />。これを (3) に代入して <InlineMath math="2x^2 = 1 \implies x = \pm \frac{1}{\sqrt{2}}" />。<br />
                        <InlineMath math="\lambda = -\frac{1}{2}" /> ならば (1) より <InlineMath math="y = -x" />。これを (3) に代入して <InlineMath math="2x^2 = 1 \implies x = \pm \frac{1}{\sqrt{2}}" />。
                    </li>
                </ul>
                <p>
                    候補となる点は <InlineMath math="\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right), \left(-\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}\right)" /> と <InlineMath math="\left(\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}\right), \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)" /> の4点。
                </p>
                <p>
                    各点における関数値は：<br />
                    ・<InlineMath math="f\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right) = f\left(-\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}\right) = \frac{1}{2}" /><br />
                    ・<InlineMath math="f\left(\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}\right) = f\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right) = -\frac{1}{2}" />
                </p>
                <p>
                    円周上で <InlineMath math="g_x = 2x" />、<InlineMath math="g_y = 2y" /> が同時に <InlineMath math="0" /> になることはないので、最大値・最小値をとる点はこの4点のどれかである。連続関数 <InlineMath math="f" /> は円周上で最大値と最小値をとる（2変数の最大値・最小値の定理。微分積分学II で扱う）ので、<strong>最大値 <InlineMath math="\frac{1}{2}" /></strong>、<strong>最小値 <InlineMath math="-\frac{1}{2}" /></strong> である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この結果は、<InlineMath math="x = \cos\theta" />、<InlineMath math="y = \sin\theta" /> とおいて <InlineMath math="xy = \frac{1}{2}\sin 2\theta" /> と変形しても確かめられます。この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多変数関数の極値の候補は、すべての1階偏微分が0になる<strong>臨界点</strong>である（Proposition 5.5-1）。臨界点には極値でない<strong>鞍点</strong>もある。</li>
                    <li>臨界点が極値かどうか（極大・極小・鞍点）は、2階偏微分の値で構成される<strong>ヘッセ行列式の値 <InlineMath math="D" /></strong> と <InlineMath math="f_{xx}" /> の符号によって判定できる（Theorem 5.5-1）。</li>
                    <li>条件付き極値問題（<InlineMath math="g(x,y)=0" /> の下での最大・最小）は、<strong>ラグランジュの未定乗数法</strong>を使って解くことができる（Theorem 5.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
