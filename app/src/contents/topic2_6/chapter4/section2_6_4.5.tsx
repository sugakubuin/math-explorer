import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CauchyEulerEquation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">係数が定数でない線形方程式は、一般には初等的に解けません。しかし、係数が <InlineMath math="x" /> のべきで、微分の階数とそろっている場合は、定数係数の方程式に帰着できます。本節では、このコーシー＝オイラー方程式を解きます。以下では <InlineMath math="x > 0" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">方程式と変数変換</h2>
            <p className="leading-relaxed"><InlineMath math="x" /> を定数倍しても形が変わらないことが、この方程式の特徴です。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (コーシー＝オイラー方程式)">
                <p>定数 <InlineMath math="a_1, \ldots, a_n" /> をもつ次の形の方程式を、<b>コーシー＝オイラー方程式（Cauchy-Euler equation、オイラー型方程式、等次元方程式）</b>という。</p>
                <BlockMath math="x^n y^{(n)} + a_1 x^{n-1} y^{(n-1)} + \cdots + a_n y = r(x)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (2階の例)">
                <p><InlineMath math="x^2 y'' - 2y = 0" /> は <InlineMath math="n = 2" />、<InlineMath math="a_1 = 0" />、<InlineMath math="a_2 = -2" /> のコーシー＝オイラー方程式である。<InlineMath math="y = x^2" /> と <InlineMath math="y = x^{-1}" /> は、代入すると解であることがわかる。</p>
            </ContentBox>
            <p className="leading-relaxed">解がべき関数になる理由は、<InlineMath math="x = e^t" /> と置くと明らかになります。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (定数係数への変換)">
                <p><InlineMath math="x = e^t" /> とおき、<InlineMath math="D = d/dt" /> とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} x y' &= D y, \\ x^2 y'' &= D (D - 1) y \end{aligned}" />
                <p>一般に <InlineMath math="x^k y^{(k)} = D (D - 1) \cdots (D - k + 1) y" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律より <InlineMath math="Dy = y' \cdot dx/dt = x y'" /> である。一般の式を <InlineMath math="k" /> の帰納法で示す。<InlineMath math="x^k y^{(k)}" /> に <InlineMath math="D = x\, d/dx" /> を施すと、次のようになる。</p>
                <BlockMath math="D \bigl( x^k y^{(k)} \bigr) = k x^k y^{(k)} + x^{k+1} y^{(k+1)}" />
                <p>よって <InlineMath math="x^{k+1} y^{(k+1)} = (D - k) (x^k y^{(k)})" /> であり、帰納法の仮定を代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">変換後は <InlineMath math="t" /> の定数係数線形方程式なので、この章で学んだ方法がそのまま使えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特性根による分類</h2>
            <p className="leading-relaxed">2階の斉次方程式 <InlineMath math="x^2 y'' + a x y' + b y = 0" /> の場合を詳しく調べます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (2階コーシー＝オイラー方程式の一般解)">
                <p><InlineMath math="a, b" /> を実数とし、<InlineMath math="\lambda^2 + (a - 1) \lambda + b = 0" /> の解を <InlineMath math="\lambda_1, \lambda_2" /> とする。<InlineMath math="x > 0" /> における一般解は次の形である。</p>
                <p>(1) 相異なる実数解のとき。</p>
                <BlockMath math="y = C_1 x^{\lambda_1} + C_2 x^{\lambda_2}" />
                <p>(2) 重解 <InlineMath math="\lambda" /> のとき。</p>
                <BlockMath math="y = (C_1 + C_2 \log x)\, x^{\lambda}" />
                <p>(3) 虚数解 <InlineMath math="\alpha \pm i\beta" /> のとき。</p>
                <BlockMath math="y = x^{\alpha} \bigl( C_1 \cos(\beta \log x) + C_2 \sin(\beta \log x) \bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.5-1 より、方程式は <InlineMath math="D(D-1) y + a D y + b y = 0" />、すなわち <InlineMath math="D^2 y + (a - 1) D y + b y = 0" /> となる。これは特性方程式 <InlineMath math="\lambda^2 + (a-1) \lambda + b = 0" /> をもつ定数係数方程式である。定数係数の場合の一般解を <InlineMath math="t" /> で書き、<InlineMath math="e^t = x" />、<InlineMath math="t = \log x" /> を戻せばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">特性方程式は、<InlineMath math="y = x^{\lambda}" /> を代入して得られる式 <InlineMath math="\lambda(\lambda - 1) + a \lambda + b = 0" /> と覚えると便利です。</p>

            <ContentBox type="example" title="Example 4.5-2 (重解と虚数解)">
                <p><InlineMath math="x^2 y'' - 3x y' + 4y = 0" /> の特性方程式は <InlineMath math="\lambda^2 - 4\lambda + 4 = 0" /> で、重解 <InlineMath math="2" /> をもつ。一般解は <InlineMath math="(C_1 + C_2 \log x) x^2" /> である。<InlineMath math="x^2 y'' + x y' + 4y = 0" /> では <InlineMath math="\lambda = \pm 2i" /> で、一般解は <InlineMath math="C_1 \cos(2 \log x) + C_2 \sin(2 \log x)" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">非斉次の場合も、<InlineMath math="t" /> の方程式に直してから解きます。</p>

            <ContentBox type="example" title="Example 4.5-3 (非斉次の場合)">
                <p><InlineMath math="x^2 y'' - 2y = x^3" /> を解く。<InlineMath math="t" /> の方程式は <InlineMath math="(D^2 - D - 2) y = e^{3t}" /> である。<InlineMath math="y = C e^{3t}" /> を代入すると <InlineMath math="4C = 1" /> となる。よって一般解は次のようになる。</p>
                <BlockMath math="y = C_1 x^2 + C_2 x^{-1} + \frac{x^3}{4}" />
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="確定特異点への入り口">
                <p>この方程式は <InlineMath math="x = 0" /> で最高階の係数が <InlineMath math="0" /> になる特異点をもちます。このような「おとなしい」特異点を確定特異点といいます。一般の確定特異点の近くでは、解を <InlineMath math="x^{\lambda}" /> と級数の積の形で探します（フロベニウス法、3-5 微分方程式II）。<InlineMath math="x < 0" /> では、<InlineMath math="x" /> を <InlineMath math="|x|" /> に置き換えた形の解になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コーシー＝オイラー方程式は、<InlineMath math="x = e^t" /> で定数係数の方程式になる。</li>
                    <li>特性方程式は、<InlineMath math="y = x^{\lambda}" /> を代入して得られる。</li>
                    <li>重解では <InlineMath math="\log x" /> が現れ、虚数解では <InlineMath math="\log x" /> の三角関数が現れる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
