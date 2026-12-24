import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP51 } from '../figures/Figures';

export default function VariationalFormulation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 2 章の楕円型方程式は、弱形式を満たす関数として、ラックス＝ミルグラムの定理で解きました。この章では、同じ方程式を、エネルギーの最小化問題として捉え直します。この見方は、方程式が線形でなくなっても、そのまま使えます。非線形な方程式の解を構成する、強力な方法になります。</p>

            <p className="leading-relaxed">方針は、変分法の<b>直接法</b>です。最小化したい量の列（最小化列）をとり、その極限が最小元になることを示します。そのためには、関数空間の位相について、列が収束する部分列をもつこと（コンパクト性）と、エネルギーが極限で小さくなること（下半連続性）が必要です。この節では、変分問題を定式化し、条件が欠けると何が起こるかを見ます。次の節以降で、この 2 つの条件を調べます。</p>

            <p className="leading-relaxed">以下、<InlineMath math="\Omega" /> は <InlineMath math="\mathbb{R}^n" /> の有界な開集合とし、<InlineMath math="1 < p < \infty" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変分問題の定式化</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (変分問題)">
                <p><InlineMath math="F: \Omega \times \mathbb{R} \times \mathbb{R}^n \to \mathbb{R}" /> を、<InlineMath math="x" /> について可測で、<InlineMath math="(s, \xi)" /> について連続な関数とする。<InlineMath math="u \in W^{1,p}(\Omega)" /> に対し、次の量を、<b>エネルギー汎関数</b>という。</p>
                <BlockMath math="I[u] = \int_\Omega F(x, u(x), \nabla u(x))\,dx" />
                <p><InlineMath math="u_0 \in W^{1,p}(\Omega)" /> を固定し、<b>許容関数の集合</b>を <InlineMath math="\mathcal{A} = u_0 + W_0^{1,p}(\Omega)" /> とする。<InlineMath math="\mathcal{A}" /> 上で <InlineMath math="I" /> を最小にする <InlineMath math="u" /> を求める問題を、<b>変分問題</b>という。最小値 <InlineMath math="\displaystyle m = \inf_{u \in \mathcal{A}}I[u]" /> を達成する <InlineMath math="u \in \mathcal{A}" /> を、<b>最小元</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (代表的な汎関数)">
                <p>(1) ディリクレのエネルギー：<InlineMath math="F = \dfrac{1}{2}|\xi|^2 - f(x)s" />、<InlineMath math="p = 2" />。<InlineMath math="\displaystyle I[u] = \displaystyle \int_\Omega\Bigl(\frac{1}{2}|\nabla u|^2 - fu\Bigr)dx" /> である。これは、ポアソン方程式 <InlineMath math="-\Delta u = f" /> に対応する（Theorem 2.2-2）。</p>
                <p>(2) <InlineMath math="p" /> エネルギー：<InlineMath math="F = \dfrac{1}{p}|\xi|^p - f(x)s" />。<InlineMath math="\displaystyle I[u] = \displaystyle \int_\Omega\Bigl(\frac{1}{p}|\nabla u|^p - fu\Bigr)dx" /> である。対応する方程式は、<InlineMath math="-\operatorname{div}(|\nabla u|^{p-2}\nabla u) = f" />（<b><InlineMath math="p" /> ラプラス方程式</b>）で、<InlineMath math="p \ne 2" /> では非線形である。</p>
                <p>(3) 面積汎関数：<InlineMath math="F = \sqrt{1 + |\xi|^2}" />。<InlineMath math="\displaystyle I[u] = \displaystyle \int_\Omega\sqrt{1 + |\nabla u|^2}\,dx" /> は、グラフ <InlineMath math="z = u(x)" /> の面積で、最小元は、極小曲面を与える。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (平方完成で解ける変分問題)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="p = 2" />、<InlineMath math="F = \dfrac{1}{2}\xi^2 - s" />、<InlineMath math="u_0 = 0" /> とする。<InlineMath math="u_* = \dfrac{x(1-x)}{2}" /> は、<InlineMath math="-u_*'' = 1" />、<InlineMath math="u_*(0) = u_*(1) = 0" /> を満たす。<InlineMath math="u = u_* + v" />（<InlineMath math="v \in H_0^1" />）と書くと、<InlineMath math="\displaystyle \int_0^1u_*'v'\,dx = -\int_0^1u_*''v\,dx = \int_0^1v\,dx" /> なので、次が成り立つ。</p>
                <BlockMath math="I[u_* + v] = I[u_*] + \frac{1}{2}\int_0^1v'^2\,dx = -\frac{1}{24} + \frac{1}{2}\int_0^1v'^2\,dx" />
                <p>ここで <InlineMath math="I[u_*] = \dfrac{1}{2}\cdot\dfrac{1}{12} - \dfrac{1}{12} = -\dfrac{1}{24}" /> である。したがって、<InlineMath math="m = -\dfrac{1}{24}" /> で、最小元は <InlineMath math="u_*" /> だけである。</p>
            </ContentBox>

            <p className="leading-relaxed">最小元が存在するかどうかを調べる前に、近似的な最小元の列を考えます。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (最小化列)">
                <p><InlineMath math="\mathcal{A}" /> の関数の列 <InlineMath math="\{u_k\}" /> が、<InlineMath math="I[u_k] \to m" /> を満たすとき、<b>最小化列</b>という。<InlineMath math="m = -\infty" /> でなければ、最小化列は存在する（下限の定義）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (最小化列の例)">
                <p>Example 5.1-2 で、<InlineMath math="u_k = u_* + \dfrac{1}{k}\sin\pi x" /> とすると、<InlineMath math="v = \dfrac{1}{k}\sin\pi x" /> から、<InlineMath math="I[u_k] = -\dfrac{1}{24} + \dfrac{1}{2}\cdot\dfrac{\pi^2}{2k^2} = -\dfrac{1}{24} + \dfrac{\pi^2}{4k^2}" /> で、<InlineMath math="k \to \infty" /> で <InlineMath math="m = -\dfrac{1}{24}" /> に収束する。したがって、<InlineMath math="\{u_k\}" /> は最小化列で、<InlineMath math="u_*" /> に一様収束する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小元が存在しない例</h2>

            <p className="leading-relaxed">最小化列が、収束する部分列をもたない、または、極限でエネルギーが上がる場合、最小元は存在しないことがあります。次の例は、ワイエルシュトラスによるものとして、古くから知られています。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (ワイエルシュトラスの例)">
                <p><InlineMath math="u \in H^1(-1, 1)" />（<InlineMath math="u(-1) = -1" />、<InlineMath math="u(1) = 1" /> を満たすもの）に対し、次のエネルギーを考える。</p>
                <BlockMath math="J[u] = \int_{-1}^1x^2u'(x)^2\,dx" />
                <p>このとき、<InlineMath math="\inf J = 0" /> だが、<InlineMath math="J[u] = 0" /> となる <InlineMath math="u" /> は存在しない。つまり、最小元はない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="u_\varepsilon(x) = \dfrac{\arctan(x/\varepsilon)}{\arctan(1/\varepsilon)}" /> とおく。<InlineMath math="u_\varepsilon(\pm 1) = \pm 1" /> で、<InlineMath math="u_\varepsilon'(x) = \dfrac{\varepsilon}{\arctan(1/\varepsilon)}\cdot\dfrac{1}{\varepsilon^2 + x^2}" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}J[u_\varepsilon] &= \frac{\varepsilon^2}{\arctan^2(1/\varepsilon)}\int_{-1}^1\frac{x^2}{(\varepsilon^2 + x^2)^2}\,dx \\ &= \frac{\varepsilon\arctan(1/\varepsilon) - \varepsilon^2/(1 + \varepsilon^2)}{\arctan^2(1/\varepsilon)}\end{aligned}" />
                <p><InlineMath math="\varepsilon \to 0" /> では、<InlineMath math="\arctan(1/\varepsilon) \to \pi/2" /> なので、<InlineMath math="J[u_\varepsilon] \to 0" /> である。よって <InlineMath math="\inf J = 0" /> である。</p>
                <p><InlineMath math="J[u] = 0" /> とすると、<InlineMath math="x^2u'^2 = 0" /> がほとんどすべての <InlineMath math="x" /> で成り立つので、<InlineMath math="u' = 0" /> がほとんどすべての <InlineMath math="x" /> で成り立つ。<InlineMath math="u \in H^1(-1, 1)" /> は絶対連続なので、<InlineMath math="u" /> は定数になる。これは、<InlineMath math="u(-1) = -1 \ne 1 = u(1)" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最小化列の様子を、数値で確かめます。</p>

            <ContentBox type="example" title="Example 5.1-4 (ワイエルシュトラスの例の最小化列)">
                <p>Proposition 5.1-1 の <InlineMath math="u_\varepsilon" /> について、<InlineMath math="J[u_\varepsilon]" /> は、<InlineMath math="\varepsilon = 0.5" /> で約 <InlineMath math="0.288" />、<InlineMath math="\varepsilon = 0.1" /> で約 <InlineMath math="0.0634" />、<InlineMath math="\varepsilon = 0.01" /> で約 <InlineMath math="0.00637" /> である。<InlineMath math="u_\varepsilon" /> は、<InlineMath math="x = 0" /> の近くで急激に <InlineMath math="-1" /> から <InlineMath math="1" /> に変化し、その外では、ほぼ一定になる。<InlineMath math="\varepsilon \to 0" /> で、<InlineMath math="u_\varepsilon" /> は、符号関数 <InlineMath math="\operatorname{sgn}x" /> に、各点で収束し、これは <InlineMath math="H^1" /> の元ではない。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>最小化列 <InlineMath math="u_\varepsilon = \arctan(x/\varepsilon)/\arctan(1/\varepsilon)" />（Example 5.1-4。<InlineMath math="\varepsilon = 0.5, 0.1, 0.01" />。<InlineMath math="\varepsilon \to 0" /> で、原点で跳ぶ関数に近づく）</>}>
                <FigP51 />
            </Figure>

            <p className="leading-relaxed">この例から、直接法に必要な条件を、読み取ります。</p>

            <ContentBox type="remark" title="直接法の手順と、必要な条件">
                <p>Proposition 5.1-1 は、直接法のどの条件が失われても、最小元が存在しなくなることがある例です。この例では、重み <InlineMath math="x^2" /> のために、<InlineMath math="J" /> が、勾配について強圧的でなく、最小化列 <InlineMath math="\{u_\varepsilon\}" /> が、<InlineMath math="H^1" /> のノルムで有界でないのです。</p>
                <p>直接法は、次の 4 段階で、進みます。(1) <InlineMath math="m > -\infty" /> を示す。(2) 最小化列が、有界であることを示す（強圧性）。(3) 反射的な空間で、弱収束する部分列を選ぶ（Theorem 5.3-1 で使う）。(4) <InlineMath math="I" /> の弱下半連続性により、極限が最小元であることを示す。次の節で、(2) と (4) の条件を、具体的に調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、変分問題を定式化し、強圧性がないと最小元が存在しない例を見ました。次の §5.2 では、最小元の存在に必要な、強圧性と弱下半連続性を調べます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>変分問題は、エネルギー汎関数 <InlineMath math="I[u] = \int F(x, u, \nabla u)\,dx" /> を、許容関数の集合 <InlineMath math="u_0 + W_0^{1,p}" /> で最小にする問題である（Definition 5.1-1）。</li>
                    <li>最小化列は、<InlineMath math="I[u_k] \to m" /> となる列で、最小元の近似を与える。ポアソン方程式、<InlineMath math="p" /> ラプラス方程式、極小曲面は、いずれも変分問題の形で書ける。</li>
                    <li>強圧性を欠くと、最小化列が有界にならず、最小元が存在しないことがある（ワイエルシュトラスの例、Proposition 5.1-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
