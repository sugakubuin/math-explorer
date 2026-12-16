import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig2_3_1 } from '../figures/Figures';

export default function CompositeInverseDerivatives() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節までの法則を使えば基本的な関数の和・積・商の微分ができます。
                しかし、<InlineMath math="\sin(x^2)" /> や <InlineMath math="e^{3x}" /> のような<strong>合成関数</strong>や、平方根などの
                逆関数の微分にはさらに強力なルールが必要です。本節では連鎖律（チェインルール）などの発展的な微分計算テクニックを学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 合成関数の微分（連鎖律）
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">合成関数の微分（連鎖律）</h2>

            <p>
                関数 <InlineMath math="y = f(g(x))" /> は、<InlineMath math="u = g(x)" /> と置くと <InlineMath math="y = f(u)" /> と書けます。
                このとき、<InlineMath math="x" /> に対する <InlineMath math="y" /> の変化率（微小変化）は、
                「<InlineMath math="x" /> に対する <InlineMath math="u" /> の変化率」と「<InlineMath math="u" /> に対する <InlineMath math="y" /> の変化率」の掛け算で表現できます。
            </p>

            <p className="leading-relaxed">たとえば、半径が時間とともに大きくなる円の面積を考えると、面積は半径の関数で、半径は時間の関数です。面積が時間に対してどれだけ速く増えるかは、2つの変化の速さを掛けることで求まります。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 （連鎖律：Chain Rule）">
                <p>
                    関数 <InlineMath math="u = g(x)" /> が <InlineMath math="x" /> で微分可能であり、関数 <InlineMath math="y = f(u)" /> が <InlineMath math="u" /> で微分可能であるとき、
                    合成関数 <InlineMath math="y = f(g(x))" /> は <InlineMath math="x" /> で微分可能であり、導関数は次のようになる：
                </p>
                <BlockMath math="\{f(g(x))\}' = f'(g(x)) \cdot g'(x)" />
                <p className="mt-3">
                    ライプニッツの記法（<InlineMath math="\frac{dy}{dx}" />）を用いると、まるで分数の約分のように覚えやすく表現できる：
                </p>
                <BlockMath math="\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="u = g(x)" /> とし、<InlineMath math="x" /> の増分 <InlineMath math="\Delta x \neq 0" /> に対する <InlineMath math="u" /> の増分を <InlineMath math="\Delta u = g(x+\Delta x) - g(x)" />、
                    <InlineMath math="y" /> の増分を <InlineMath math="\Delta y = f(u+\Delta u) - f(u)" /> とする。
                    <InlineMath math="\Delta u \neq 0" /> なら <InlineMath math="\dfrac{\Delta y}{\Delta x} = \dfrac{\Delta y}{\Delta u} \cdot \dfrac{\Delta u}{\Delta x}" /> と分数のように約分できるが、<InlineMath math="\Delta u = 0" /> となる場合もあるので、次の補助関数を使う。
                </p>
                <BlockMath math="
                    \varphi(k) =
                    \begin{cases}
                    \dfrac{f(u+k) - f(u)}{k} & (k \neq 0) \\
                    f'(u) & (k = 0)
                    \end{cases}
                " />
                <p>
                    <InlineMath math="f" /> は <InlineMath math="u" /> で微分可能なので <InlineMath math="\displaystyle \lim_{k \to 0} \varphi(k) = f'(u) = \varphi(0)" />、つまり <InlineMath math="\varphi" /> は <InlineMath math="k = 0" /> で連続である。
                    また、<InlineMath math="k = 0" /> のときも両辺が <InlineMath math="0" /> になることから、すべての <InlineMath math="k" /> で <InlineMath math="f(u+k) - f(u) = \varphi(k)\,k" /> が成り立つ。<InlineMath math="k = \Delta u" /> とおいて <InlineMath math="\Delta x" /> で割ると
                </p>
                <BlockMath math="\frac{\Delta y}{\Delta x} = \varphi(\Delta u) \cdot \frac{\Delta u}{\Delta x}" />
                <p>
                    となる。<InlineMath math="\Delta x \to 0" /> とすると、<InlineMath math="g" /> の連続性（Theorem 2.1-1）から <InlineMath math="\Delta u \to 0" /> なので <InlineMath math="\varphi(\Delta u) \to f'(u)" /> であり、<InlineMath math="\Delta u / \Delta x \to g'(x)" /> である。よって
                </p>
                <BlockMath math="\lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x} = f'(g(x)) \cdot g'(x)" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の考え方は、変化率の掛け算を分数の約分のように扱うことでした。具体的な計算では、内側の関数を <InlineMath math="u" /> とおくと見通しがよくなります。</p>

            <ContentBox type="example" title="Example 2.3-1 （連鎖律の適用）">
                <p>
                    <InlineMath math="y = (3x^2 + 1)^5" /> の導関数を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    <InlineMath math="u = 3x^2 + 1" /> とおくと、<InlineMath math="y = u^5" />。<br />
                    <InlineMath math="\frac{dy}{du} = 5u^4" />、かつ <InlineMath math="\frac{du}{dx} = 6x" />。連鎖律より、
                </p>
                <BlockMath math="\begin{aligned} \frac{dy}{dx} &= \frac{dy}{du} \cdot \frac{du}{dx} \\ &= 5u^4 \cdot (6x) \\ &= 5(3x^2 + 1)^4 \cdot 6x \\ &= 30x(3x^2 + 1)^4 \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">合成関数の微分では、外側の関数を微分してから、内側の関数の導関数を掛けます。内側の導関数を掛け忘れるのが、最もよくある誤りです。展開してから微分することもできますが、指数が大きいほど、連鎖律の方がはるかに速く計算できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 逆関数の微分
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">逆関数の微分</h2>

            <p>
                関数 <InlineMath math="y = f(x)" /> が単調増加（または減少）の場合、<strong>逆関数</strong> <InlineMath math="x = f^{-1}(y)" /> を持ちます。
                逆関数のグラフは元のグラフを直線 <InlineMath math="y=x" /> で折り返したものなので、その接線の傾きも逆数になります。
            </p>

            <p className="leading-relaxed">指数関数の逆が対数関数であるように、すでに知っている関数の逆として定義される関数は少なくありません。そのような関数は、元の関数の導関数を使って微分できます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 （逆関数の微分法則）">
                <p>
                    関数 <InlineMath math="y = f(x)" /> は区間で連続かつ狭義単調であるとし、その逆関数を <InlineMath math="x = f^{-1}(y)" /> とする。
                    ここで狭義単調とは、区間内の <InlineMath math="x_1 < x_2" /> に対して常に <InlineMath math="f(x_1) < f(x_2)" />（狭義単調増加）、または常に <InlineMath math="f(x_1) > f(x_2)" />（狭義単調減少）となることをいう。
                    <InlineMath math="f" /> が点 <InlineMath math="x" /> で微分可能で <InlineMath math="f'(x) \neq 0" /> ならば、<InlineMath math="f^{-1}" /> は <InlineMath math="y = f(x)" /> で微分可能であり、次が成り立つ。
                </p>
                <BlockMath math="(f^{-1})'(y) = \frac{1}{f'(x)}" />
                <p className="mt-2">
                    ライプニッツの記法では <InlineMath math="\dfrac{dx}{dy} = 1 \Big/ \dfrac{dy}{dx}" /> と書ける。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="f" /> のグラフは途切れず、<InlineMath math="f^{-1}" /> のグラフはそれを直線 <InlineMath math="y = x" /> で折り返したものなので、<InlineMath math="f^{-1}" /> も連続である（連続で狭義単調な関数の逆関数が連続になることは、中間値の定理から従う。厳密な証明は微分積分学IIで扱う）。
                    <InlineMath math="k \neq 0" /> に対し <InlineMath math="\Delta x = f^{-1}(y+k) - f^{-1}(y)" /> とおくと、<InlineMath math="f^{-1}" /> は単射なので <InlineMath math="\Delta x \neq 0" /> であり、連続性より <InlineMath math="k \to 0" /> のとき <InlineMath math="\Delta x \to 0" /> である。
                    <InlineMath math="f(x + \Delta x) = y + k" /> なので <InlineMath math="k = f(x+\Delta x) - f(x)" /> であり、
                </p>
                <BlockMath math="\frac{f^{-1}(y+k) - f^{-1}(y)}{k} = 1 \Bigg/ \frac{f(x+\Delta x) - f(x)}{\Delta x}" />
                <p>
                    となる。<InlineMath math="k \to 0" /> のとき右辺の分母は <InlineMath math="f'(x) \neq 0" /> に近づくので、左辺は <InlineMath math="1/f'(x)" /> に近づく。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>逆関数のグラフは、直線 <InlineMath math="y = x" /> に関して、元のグラフと対称である。対応する点の接線の傾きは、互いに逆数になる。</>}>
                <Fig2_3_1 />
            </Figure>

            <p className="leading-relaxed">逆関数の微分の公式を、具体例で確かめます。<InlineMath math="e^x" /> は連続で狭義単調増加なので、定理の仮定を満たします。</p>

            <ContentBox type="example" title="Example 2.3-2 （自然対数関数の微分の別証明）">
                <p>
                    <InlineMath math="y = \log x" /> （<InlineMath math="x > 0" />）の導関数を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    <InlineMath math="y = \log x \iff x = e^y" />。<br />
                    この逆関数 <InlineMath math="x = e^y" /> を <InlineMath math="y" /> で微分すると、<InlineMath math="\frac{dx}{dy} = e^y" />。<br />
                    逆関数の微分法則を用いると、
                </p>
                <BlockMath math="\frac{dy}{dx} = \frac{1}{\frac{dx}{dy}} = \frac{1}{e^y} = \frac{1}{x}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 対数微分法
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">対数微分法</h2>

            <p>
                両辺の自然対数（絶対値）をとってから連鎖律を用いて微分する手法を<strong>対数微分法</strong>と呼びます。
                関数がたくさん掛け算されている場合や、<InlineMath math="x^x" /> のような指数にも底にも変数が含まれる関数の微分に有効です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 （対数微分法）">
                <p>
                    <InlineMath math="x \neq 0" /> で <InlineMath math="(\log|x|)' = \dfrac{1}{x}" /> である。
                    したがって、関数 <InlineMath math="y = f(x)" /> が微分可能で <InlineMath math="f(x) \neq 0" /> ならば、次が成り立つ。
                </p>
                <BlockMath math="(\log|f(x)|)' = \frac{f'(x)}{f(x)}" />
                <p>
                    特に <InlineMath math="y' = y \cdot (\log|y|)'" /> である。そこで、<InlineMath math="\log|y|" /> を計算しやすい形に変形してから微分し、最後に <InlineMath math="y" /> を掛けて <InlineMath math="y'" /> を求める方法を<strong>対数微分法</strong>という。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="x > 0" /> では <InlineMath math="\log|x| = \log x" /> なので導関数は <InlineMath math="1/x" /> である（Proposition 2.1-1）。
                    <InlineMath math="x < 0" /> では <InlineMath math="\log|x| = \log(-x)" /> なので、連鎖律より導関数は <InlineMath math="\dfrac{1}{-x} \cdot (-1) = \dfrac{1}{x}" /> である。
                    よって <InlineMath math="(\log|x|)' = 1/x" /> である。これと連鎖律より
                </p>
                <BlockMath math="(\log|f(x)|)' = \frac{1}{f(x)} \cdot f'(x)" />
                <p>
                    を得る。両辺に <InlineMath math="y = f(x)" /> を掛ければ <InlineMath math="y' = y \cdot (\log|y|)'" /> となる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対数をとると、積は和に、累乗は積に変わります。そのため、指数にも底にも変数を含む関数を微分するときに威力を発揮します。</p>

            <ContentBox type="example" title="Example 2.3-3">
                <p>
                    <InlineMath math="y = x^x \quad (x > 0)" /> の導関数を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    両辺の自然対数をとる（<InlineMath math="y > 0" /> なので絶対値は不要）：
                </p>
                <BlockMath math="\log y = \log(x^x) \iff \log y = x \log x" />
                <p>
                    両辺を <InlineMath math="x" /> で微分する。左辺は連鎖律、右辺は積の微分法則を用いる：
                </p>
                <BlockMath math="\begin{aligned} \frac{y'}{y} &= (x)'\log x + x(\log x)' \\ &= 1\cdot\log x + x \cdot \frac{1}{x} \\ &= \log x + 1 \end{aligned}" />
                <p>
                    両辺に <InlineMath math="y" /> （<InlineMath math="= x^x" />）を掛ける：
                </p>
                <BlockMath math="y' = x^x(\log x + 1)" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 陰関数微分法
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">陰関数微分法</h2>

            <p>
                円の方程式 <InlineMath math="x^2 + y^2 = 1" /> のように、<InlineMath math="y = f(x)" /> の形（陽関数）に綺麗に解けないままでも、
                方程式の両辺をそのまま <InlineMath math="x" /> で微分（<InlineMath math="y" /> は <InlineMath math="x" /> の関数として連鎖律を適用）することで <InlineMath math="y'" /> を求めることができます。
            </p>

            <ContentBox type="remark" title="陽関数と陰関数">
                <p>
                    <InlineMath math="y = x^2 + 3x" /> のように、<InlineMath math="y" /> が <InlineMath math="x" /> の式で直接表されている形を<strong>陽関数 (Explicit function)</strong> と呼びます。<br />
                    これに対し、<InlineMath math="x^2 + y^2 - 1 = 0" /> のように、ある関係式 <InlineMath math="F(x, y) = 0" /> の中に <InlineMath math="y" /> が「陰に」潜んでいて、
                    部分的に <InlineMath math="y" /> を <InlineMath math="x" /> の関数 <InlineMath math="y = f(x)" /> と見なせる状態のことを<strong>陰関数 (Implicit function)</strong> と呼びます。
                    例えば円 <InlineMath math="x^2 + y^2 = 1" /> の上半分は <InlineMath math="y = \sqrt{1 - x^2}" /> と陽に書けますが、一般の関係式ではこのように解けるとは限りません。
                    陰関数がどのようなときに存在するかは、多変数の微分積分学（陰関数定理）で扱います。
                </p>
            </ContentBox>

            <p className="leading-relaxed">陰関数が存在して微分可能であることがわかっていれば、式を <InlineMath math="y" /> について解かなくても導関数を計算できます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 （陰関数微分法）">
                <p>
                    微分可能な関数 <InlineMath math="y = y(x)" /> が関係式 <InlineMath math="F(x, y(x)) = 0" /> を恒等的に満たすとする。
                    このとき、関係式の両辺を <InlineMath math="x" /> で微分した式が成り立つ。その際、<InlineMath math="y" /> を含む項 <InlineMath math="g(y)" /> の微分は次のようになる。
                </p>
                <BlockMath math="\frac{d}{dx} g(y) = g'(y) \cdot y'" />
                <p>
                    得られた式を <InlineMath math="y'" /> について解けば、<InlineMath math="y'" /> が <InlineMath math="x" /> と <InlineMath math="y" /> の式で求まる。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    左辺 <InlineMath math="F(x, y(x))" /> は <InlineMath math="x" /> の関数として恒等的に <InlineMath math="0" /> なので、<InlineMath math="x \mapsto F(x, y(x))" /> が微分可能であれば、その導関数も <InlineMath math="0" /> であり、両辺を微分した式が成り立つ（<InlineMath math="F" /> が <InlineMath math="x, y" /> の式で、<InlineMath math="y(x)" /> が微分可能なので、以下の規則で微分できる）。
                    <InlineMath math="x y^2" /> のように <InlineMath math="x" /> と <InlineMath math="y" /> の積の形の項（混合項）は、積の微分法則（Theorem 2.2-1）と組み合わせて微分する。
                    <InlineMath math="g(y)" /> の形の項は <InlineMath math="g" /> と <InlineMath math="y(x)" /> の合成関数なので、連鎖律（Theorem 2.3-1）より
                </p>
                <BlockMath math="\frac{d}{dx}\big[g(y)\big] = \frac{d}{dy}\big[g(y)\big] \cdot \frac{dy}{dx} = g'(y) \cdot y'" />
                <p>
                    となる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円の接線の傾きを、この方法で求めてみます。</p>

            <ContentBox type="example" title="Example 2.3-4">
                <p>
                    <InlineMath math="x^2 + y^2 = 25" /> 上の点 <InlineMath math="(3, 4)" /> における接線の傾き（<InlineMath math="y'" />）を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    両辺を <InlineMath math="x" /> で微分する：
                </p>
                <BlockMath math="\frac{d}{dx}(x^2) + \frac{d}{dx}(y^2) = \frac{d}{dx}(25)" />
                <p>
                    連鎖律より <InlineMath math="\frac{d}{dx}(y^2) = \frac{d}{dy}(y^2) \cdot \frac{dy}{dx} = 2y \cdot y'" /> なので：
                </p>
                <BlockMath math="2x + 2y y' = 0" />
                <p>
                    <InlineMath math="y \neq 0" /> ならば、解いて <InlineMath math="y' = -\frac{x}{y}" />。<br />
                    点 <InlineMath math="(3, 4)" /> においては、<InlineMath math="y' = -\frac{3}{4}" /> となる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">得られた傾きは、原点と点を結ぶ半径の傾き <InlineMath math="\frac{4}{3}" /> と掛けると <InlineMath math="-1" /> になります。円の接線は半径に直交する、という図形の性質と一致しており、計算の確かめになります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>連鎖律：</strong> 合成関数の微分は「外の微分×中の微分」。<InlineMath math="\frac{dy}{dx} = \frac{dy}{du}\frac{du}{dx}" /></li>
                    <li><strong>逆関数の微分：</strong> <InlineMath math="\frac{dx}{dy} = 1 \Big/ \left(\frac{dy}{dx}\right)" /></li>
                    <li><strong>対数微分法：</strong> 累積積や <InlineMath math="f(x)^{g(x)}" /> 型の関数には、対数をとってから微分する。</li>
                    <li><strong>陰関数の微分：</strong> <InlineMath math="y" /> を <InlineMath math="x" /> の関数と見なして方程式のまま両辺を <InlineMath math="x" /> で微分する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
