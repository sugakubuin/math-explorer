import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP64 } from '../figures/Figures';

export default function ViscositySolutions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ハミルトン＝ヤコビ方程式 <InlineMath math="u_t + H(\nabla u) = 0" /> や、その定常版 <InlineMath math="H(\nabla u) = 0" /> は、波面の伝播や、最適制御の価値関数に現れます。3-6 変分法 の §5.4 では、特性曲線の方法で、なめらかな解を作りました。しかし、この方程式の解は、一般に、有限時間で、勾配が不連続になります（折れ目ができます）。折れ目をもつ関数は、ほとんど至るところで方程式を満たしても、一意には決まりません。</p>

            <p className="leading-relaxed">この節では、折れ目をもつ解の中から、正しい解を選ぶ枠組みとして、<b>粘性解</b>を紹介します。粘性解は、解を微分せず、解に触れる、なめらかなテスト関数で、方程式を定義します。以下、<InlineMath math="\Omega \subset \mathbb{R}^n" /> を開集合とし、1 階の方程式 <InlineMath math="F(x, u, \nabla u) = 0" />（<InlineMath math="F" /> は連続）を考えます。具体例は、<InlineMath math="n = 1" />、<InlineMath math="F = p^2 - 1" />（アイコナール方程式 <InlineMath math="u'^2 = 1" />）です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">粘性解の定義</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (粘性解)">
                <p><InlineMath math="u \in C(\Omega)" /> とする。</p>
                <p>(1) すべての <InlineMath math="\varphi \in C^1(\Omega)" /> について、<InlineMath math="u - \varphi" /> が <InlineMath math="x_0" /> で局所極大ならば <InlineMath math="F(x_0, u(x_0), \nabla\varphi(x_0)) \le 0" /> が成り立つとき、<InlineMath math="u" /> を<b>粘性劣解</b>という。</p>
                <p>(2) すべての <InlineMath math="\varphi \in C^1(\Omega)" /> について、<InlineMath math="u - \varphi" /> が <InlineMath math="x_0" /> で局所極小ならば <InlineMath math="F(x_0, u(x_0), \nabla\varphi(x_0)) \ge 0" /> が成り立つとき、<InlineMath math="u" /> を<b>粘性優解</b>という。</p>
                <p>劣解かつ優解である <InlineMath math="u" /> を、<b>粘性解</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (アイコナール方程式の折れ目)">
                <p><InlineMath math="\Omega = (-1, 1)" />、<InlineMath math="F = p^2 - 1" /> とする。<InlineMath math="u = 1 - |x|" /> は粘性解である。<InlineMath math="x \ne 0" /> では <InlineMath math="u" /> は微分可能で、<InlineMath math="|u'| = 1" /> である。<InlineMath math="x = 0" /> では、<InlineMath math="u - \varphi" /> が極大になる <InlineMath math="\varphi" /> は、<InlineMath math="\varphi'(0) = p \in [-1, 1]" /> のものだけで、<InlineMath math="p^2 - 1 \le 0" /> なので劣解の条件が成り立つ。<InlineMath math="u - \varphi" /> が極小になる <InlineMath math="\varphi \in C^1" /> は存在しない（山形の頂点には、下から触れる <InlineMath math="C^1" /> 関数がない）ので、優解の条件は空虚に成り立つ。</p>
                <p>一方、<InlineMath math="u = |x| - 1" /> は、ほとんど至るところで <InlineMath math="u'^2 = 1" /> を満たすが、粘性解ではない。<InlineMath math="x = 0" /> は谷形で、<InlineMath math="\varphi = 0" /> について、<InlineMath math="u - \varphi" /> は <InlineMath math="x = 0" /> で極小で、優解の条件 <InlineMath math="0^2 - 1 \ge 0" /> が成り立たない。のこぎり波 <InlineMath math="u_k(x) = \operatorname{dist}(x, \{-1 + 2j/k\}_{j})" /> も、境界で <InlineMath math="0" /> で、ほとんど至るところ <InlineMath math="|u_k'| = 1" /> だが、谷形の折れ目をもつ（<InlineMath math="k \ge 2" />）ので、粘性解ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">粘性解が、古典解と整合的であることを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (古典解との整合性)">
                <p>(1) <InlineMath math="u \in C^1(\Omega)" /> が、<InlineMath math="F(x, u, \nabla u) = 0" /> を、各点で満たすならば、<InlineMath math="u" /> は粘性解である。(2) <InlineMath math="u" /> が粘性解で、<InlineMath math="x_0" /> で微分可能ならば、<InlineMath math="F(x_0, u(x_0), \nabla u(x_0)) = 0" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="u - \varphi" /> が <InlineMath math="x_0" /> で局所極大ならば、<InlineMath math="C^1" /> 級関数の極値の条件から、<InlineMath math="\nabla u(x_0) = \nabla\varphi(x_0)" /> で、<InlineMath math="F(x_0, u(x_0), \nabla\varphi(x_0)) = F(x_0, u(x_0), \nabla u(x_0)) = 0 \le 0" /> である。極小の場合も同様である。</p>
                <p>(2) （概略）<InlineMath math="u" /> が <InlineMath math="x_0" /> で微分可能なとき、<InlineMath math="u - \varphi" /> が <InlineMath math="x_0" /> で局所極大となる <InlineMath math="C^1" /> 級の <InlineMath math="\varphi" /> で、<InlineMath math="\nabla\varphi(x_0) = \nabla u(x_0)" /> となるものがとれる。これは、<InlineMath math="u(x) - u(x_0) - \nabla u(x_0) \cdot (x - x_0) = o(|x - x_0|)" /> から、標準的な方法で作れる（詳細は省く）。この <InlineMath math="\varphi" /> について、劣解の条件から <InlineMath math="F(x_0, u(x_0), \nabla u(x_0)) \le 0" /> で、同様に、極小となる <InlineMath math="\varphi" /> と優解の条件から <InlineMath math="\ge 0" /> なので、<InlineMath math="F = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">粘性消滅法と安定性</h2>

            <p className="leading-relaxed">粘性解の名前は、方程式に小さな粘性項 <InlineMath math="-\varepsilon u''" /> を加えた方程式の解の、<InlineMath math="\varepsilon \to 0" /> の極限として得られることに由来します。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (粘性消滅法の極限)">
                <p><InlineMath math="\Omega \subset \mathbb{R}" /> とし、<InlineMath math="u^\varepsilon \in C^2(\Omega)" /> が、<InlineMath math="-\varepsilon u^{\varepsilon\prime\prime} + F(u^{\varepsilon\prime}) = 0" /> を満たし、<InlineMath math="u^\varepsilon \to u" />（<InlineMath math="\Omega" /> の任意のコンパクト集合上で一様収束）とする。このとき、<InlineMath math="u" /> は、<InlineMath math="F(u') = 0" /> の粘性解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi \in C^2" /> で、<InlineMath math="u - \varphi" /> が <InlineMath math="x_0" /> で局所極大とする（定義でテスト関数を <InlineMath math="C^2" /> 級に限っても、同値であることは、標準的な事実として認める）。<InlineMath math="\varphi" /> を <InlineMath math="\varphi + (x - x_0)^4" /> に取り替えて、狭義の局所極大としてよい。一様収束により、<InlineMath math="u^\varepsilon - \varphi" /> は、<InlineMath math="x_\varepsilon \to x_0" /> で局所極大になる。<InlineMath math="u^\varepsilon" /> は <InlineMath math="C^2" /> なので、<InlineMath math="u^{\varepsilon\prime}(x_\varepsilon) = \varphi'(x_\varepsilon)" />、<InlineMath math="u^{\varepsilon\prime\prime}(x_\varepsilon) \le \varphi''(x_\varepsilon)" /> である。方程式から、<InlineMath math="F(\varphi'(x_\varepsilon)) = \varepsilon u^{\varepsilon\prime\prime}(x_\varepsilon) \le \varepsilon\varphi''(x_\varepsilon)" /> で、<InlineMath math="\varepsilon \to 0" /> とすると、<InlineMath math="F(\varphi'(x_0)) \le 0" /> である。<InlineMath math="u - \varphi" /> が極小の場合は、不等号の向きが逆になるだけで、同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">粘性消滅法で得られる解を、アイコナール方程式で、具体的に求めます。</p>

            <ContentBox type="example" title="Example 6.4-2 (粘性消滅法の明示解)">
                <p><InlineMath math="\Omega = (-1, 1)" />、<InlineMath math="F = p^2 - 1" /> の粘性方程式 <InlineMath math="-\varepsilon u'' + u'^2 = 1" />、<InlineMath math="u(\pm 1) = 0" /> を考える。<InlineMath math="w = e^{-u/\varepsilon}" /> とおくと、<InlineMath math="u' = -\varepsilon w'/w" />、<InlineMath math="-\varepsilon u'' + u'^2 = \varepsilon^2 w''/w" /> なので、方程式は <InlineMath math="w'' = w/\varepsilon^2" /> になる。対称な解 <InlineMath math="w = C\cosh(x/\varepsilon)" /> から、次を得る。</p>
                <BlockMath math="u^\varepsilon(x) = \varepsilon\ln\frac{\cosh(1/\varepsilon)}{\cosh(x/\varepsilon)}" />
                <p><InlineMath math="\varepsilon \ln\cosh(y/\varepsilon) \to |y|" />（<InlineMath math="\varepsilon \to 0" />）なので、<InlineMath math="u^\varepsilon \to 1 - |x|" /> で、これは、Example 6.4-1 の粘性解である。たとえば、<InlineMath math="\varepsilon = 0.1" /> では、<InlineMath math="u^\varepsilon(0) = 0.1\ln\cosh 10 \approx 0.9307" /> で、<InlineMath math="1 - \varepsilon\ln 2 \approx 0.9307" /> と一致する。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>粘性消滅法の解 <InlineMath math="u^\varepsilon" />（Example 6.4-2。<InlineMath math="\varepsilon = 0.5, 0.1" /> と、極限 <InlineMath math="1 - |x|" />）</>}>
                <FigP64 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">比較原理と一意性</h2>

            <p className="leading-relaxed">粘性解は、比較原理を満たし、そこから、一意性が従います。ここでは、最も簡単な、周期的な場合を扱います。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (比較原理)">
                <p><InlineMath math="H: \mathbb{R}^n \to \mathbb{R}" /> を連続、<InlineMath math="g: \mathbb{R}^n \to \mathbb{R}" /> を、周期的な連続関数、<InlineMath math="\lambda > 0" /> とする。周期的な連続関数 <InlineMath math="u" />、<InlineMath math="v" /> が、それぞれ、方程式 <InlineMath math="\lambda u + H(\nabla u) = g" /> の、粘性劣解、優解ならば、<InlineMath math="u \le v" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="\Phi(x, y) = u(x) - v(y) - \dfrac{|x - y|^2}{2\varepsilon}" /> とおく。<InlineMath math="u" />、<InlineMath math="v" /> が周期的で、<InlineMath math="|x - y| \to \infty" /> で <InlineMath math="\Phi \to -\infty" /> なので、<InlineMath math="\Phi" /> は、最大値を達成する点 <InlineMath math="(x_\varepsilon, y_\varepsilon)" /> をもつ。<InlineMath math="\Phi(x_\varepsilon, x_\varepsilon) \le \Phi(x_\varepsilon, y_\varepsilon)" /> から、<InlineMath math="\dfrac{|x_\varepsilon - y_\varepsilon|^2}{2\varepsilon} \le v(x_\varepsilon) - v(y_\varepsilon) \le 2\|v\|_\infty" /> で、<InlineMath math="|x_\varepsilon - y_\varepsilon| \to 0" /> である。</p>
                <p><InlineMath math="x \mapsto u(x) - \bigl(v(y_\varepsilon) + \dfrac{|x - y_\varepsilon|^2}{2\varepsilon}\bigr)" /> は <InlineMath math="x_\varepsilon" /> で最大なので、劣解の定義から、<InlineMath math="p_\varepsilon = \dfrac{x_\varepsilon - y_\varepsilon}{\varepsilon}" /> について <InlineMath math="\lambda u(x_\varepsilon) + H(p_\varepsilon) \le g(x_\varepsilon)" /> である。同様に、<InlineMath math="y \mapsto v(y) - \bigl(u(x_\varepsilon) - \dfrac{|x_\varepsilon - y|^2}{2\varepsilon}\bigr)" /> は <InlineMath math="y_\varepsilon" /> で最小なので、<InlineMath math="\lambda v(y_\varepsilon) + H(p_\varepsilon) \ge g(y_\varepsilon)" /> である。差をとると、<InlineMath math="\lambda\bigl(u(x_\varepsilon) - v(y_\varepsilon)\bigr) \le g(x_\varepsilon) - g(y_\varepsilon)" /> である。</p>
                <p>任意の <InlineMath math="x" /> について、<InlineMath math="u(x) - v(x) = \Phi(x, x) \le \Phi(x_\varepsilon, y_\varepsilon) \le u(x_\varepsilon) - v(y_\varepsilon) \le \dfrac{1}{\lambda}\bigl(g(x_\varepsilon) - g(y_\varepsilon)\bigr)" /> である。<InlineMath math="g" /> は周期的な連続関数なので一様連続で、<InlineMath math="|x_\varepsilon - y_\varepsilon| \to 0" /> から、右辺は <InlineMath math="0" /> に収束する。よって <InlineMath math="u(x) \le v(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">比較原理を、古典解のある問題で、確かめます。</p>

            <ContentBox type="example" title="Example 6.4-3 (周期的な問題の唯一の粘性解)">
                <p><InlineMath math="n = 1" />、<InlineMath math="\lambda = 1" />、<InlineMath math="H(p) = p^2" />、<InlineMath math="g(x) = \dfrac{1}{2}\sin 2\pi x + \pi^2\cos^2 2\pi x" /> とする。<InlineMath math="u = \dfrac{1}{2}\sin 2\pi x" /> は、<InlineMath math="u' = \pi\cos 2\pi x" /> から、<InlineMath math="u + u'^2 = g" /> を各点で満たす古典解で、Proposition 6.4-1 により粘性解である。Theorem 6.4-2 を、<InlineMath math="(u, v)" /> と <InlineMath math="(v, u)" /> の両方に適用すると、この方程式の周期的な粘性解は、<InlineMath math="u" /> だけである。ほとんど至るところ方程式を満たす連続関数は、一般には、一意でないが（Example 6.4-1）、粘性解の中では、一意である。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の結果から、粘性解の位置づけと、広がりを、整理します。</p>

            <ContentBox type="remark" title="粘性解の広がり">
                <p>粘性解は、最適制御の価値関数と、深く結びついています。たとえば、Example 6.4-1 の <InlineMath math="1 - |x|" /> は、境界までの距離で、境界から出るまでの最短時間（速さ <InlineMath math="1" />）を表します。距離関数は、一般に折れ目をもち、そこで粘性解になります。時間に依存する方程式 <InlineMath math="u_t + H(\nabla u) = 0" /> に対しても、同様の比較原理が成り立ち、初期値問題は、ただ一つの粘性解をもちます。また、§6.3 の保存則との間には、<InlineMath math="v" /> がエントロピー解ならば、<InlineMath math="\displaystyle U(x, t) = \int_{-\infty}^xv(y, t)\,dy" /> が <InlineMath math="U_t + f(U_x) = 0" /> の粘性解になる、という関係があります。</p>
                <p>2 階の方程式 <InlineMath math="F(x, u, \nabla u, D^2u) = 0" />（<InlineMath math="F" /> が、<InlineMath math="D^2u" /> について単調）に対しても、同じ枠組みで、粘性解が定義されます。そこでは、<InlineMath math="\varphi \in C^2" /> をテスト関数にし、極大点で <InlineMath math="F(x_0, u, \nabla\varphi, D^2\varphi) \le 0" /> を要請します。完全非線形の方程式（モンジュ＝アンペール方程式など）を、弱解の理論の外にあった形で扱える点が、この理論の大きな利点です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、粘性解を定義し、粘性消滅法による構成と、比較原理による一意性を示しました。以上で、偏微分方程式の基本的な理論の概観が終わります。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>粘性解は、解に局所的に触れる <InlineMath math="C^1" /> 関数 <InlineMath math="\varphi" /> について、極大点で <InlineMath math="F \le 0" />、極小点で <InlineMath math="F \ge 0" /> を要請して定義する（Definition 6.4-1）。古典解は粘性解で、微分可能な点では、方程式が成り立つ（Proposition 6.4-1）。</li>
                    <li>粘性消滅法の極限は、粘性解である（Theorem 6.4-1）。アイコナール方程式では、<InlineMath math="u^\varepsilon = \varepsilon\ln\frac{\cosh(1/\varepsilon)}{\cosh(x/\varepsilon)} \to 1 - |x|" /> となる（Example 6.4-2）。</li>
                    <li>比較原理（Theorem 6.4-2）から、粘性解は一意で、ほとんど至るところ解になる関数の中から、正しい解を選ぶ。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
