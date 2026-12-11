import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_2_1, Fig7_2_2 } from '../figures/Figures';

export default function LagrangeMultipliers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                有限次元の最適化では、制約 <InlineMath math="g(x) = c" /> のもとで <InlineMath math="f(x)" /> を極値化するとき、<InlineMath math="\nabla f = \lambda\nabla g" /> を満たす定数 <InlineMath math="\lambda" />（ラグランジュ乗数）が現れました。この節では、同じ考え方を等周問題（Definition 7.1-1）に拡張します。結論は、<InlineMath math="F - \lambda g" /> の E-L 方程式を解けばよいというもので、§7.1 のディドの問題と懸垂線の問題を実際に解きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラグランジュ乗数の導入</h2>

            <p className="leading-relaxed">
                制約 <InlineMath math="G[u] = \ell" /> があると、<InlineMath math="u + \varepsilon\eta" /> は一般に制約を満たしません。そこで 2 つの方向 <InlineMath math="\eta_1, \eta_2" /> を組み合わせ、一方の係数を調節して制約を保つ変分をつくります。以下、<InlineMath math="C^2_0[a, b]" /> は両端で 0 になる <InlineMath math="C^2" /> 級関数の全体です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (オイラーの乗数法則)">
                <p>Definition 7.1-1 の等周問題で、<InlineMath math="u" /> が制約 <InlineMath math="G = \ell" /> のもとで <InlineMath math="J" /> の弱極値を与えるとする。さらに <InlineMath math="u" /> は <InlineMath math="G" /> の停留関数でない、すなわち <InlineMath math="\delta G[u; \eta_2] \ne 0" /> となる <InlineMath math="\eta_2 \in C^2_0[a, b]" /> があるとする。このとき、ある定数 <InlineMath math="\lambda" /> があって、<InlineMath math="u" /> は</p>
                <BlockMath math="\frac{d}{dx}(F - \lambda g)_{u'} = (F - \lambda g)_u" />
                <p>を満たす。<InlineMath math="\lambda" /> を<b>ラグランジュ乗数（Lagrange multiplier）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\eta_1 \in C^2_0[a, b]" /> を任意にとり、</p>
                <BlockMath math="\begin{aligned} \Phi(\varepsilon_1, \varepsilon_2) &= J[u + \varepsilon_1\eta_1 + \varepsilon_2\eta_2], \\ \Psi(\varepsilon_1, \varepsilon_2) &= G[u + \varepsilon_1\eta_1 + \varepsilon_2\eta_2] \end{aligned}" />
                <p>とおく。<InlineMath math="F, g" /> は <InlineMath math="C^2" /> 級なので、積分記号下の微分により <InlineMath math="\Phi, \Psi" /> は <InlineMath math="C^1" /> 級で、偏導関数の <InlineMath math="(0, 0)" /> での値は第一変分 <InlineMath math="\Phi_i = \delta J[u; \eta_i]" />、<InlineMath math="\Psi_i = \delta G[u; \eta_i]" /> である。</p>
                <p><InlineMath math="\Psi(0, 0) = \ell" />、<InlineMath math="\Psi_2 \ne 0" /> なので、陰関数定理から、<InlineMath math="0" /> の近くで定義された <InlineMath math="C^1" /> 級関数 <InlineMath math="\theta" /> で <InlineMath math="\theta(0) = 0" />、<InlineMath math="\Psi(\varepsilon_1, \theta(\varepsilon_1)) = \ell" /> となるものがあり、<InlineMath math="\theta'(0) = -\Psi_1/\Psi_2" /> である。関数 <InlineMath math="u + \varepsilon_1\eta_1 + \theta(\varepsilon_1)\eta_2" /> は境界条件と制約を満たし、<InlineMath math="\varepsilon_1 \to 0" /> で <InlineMath math="C^1" /> ノルムの意味で <InlineMath math="u" /> に近づく。よって <InlineMath math="\varepsilon_1 \mapsto \Phi(\varepsilon_1, \theta(\varepsilon_1))" /> は <InlineMath math="\varepsilon_1 = 0" /> で極値をとり</p>
                <BlockMath math="0 = \Phi_1 + \Phi_2\theta'(0) = \Phi_1 - \frac{\Phi_2}{\Psi_2}\Psi_1" />
                <p>である。<InlineMath math="\lambda = \Phi_2/\Psi_2 = \delta J[u; \eta_2]/\delta G[u; \eta_2]" /> とおくと、これは <InlineMath math="\eta_1" /> によらず、すべての <InlineMath math="\eta_1" /> について</p>
                <BlockMath math="\delta J[u; \eta_1] - \lambda\,\delta G[u; \eta_1] = 0" />
                <p>が成り立つ。左辺は被積分関数 <InlineMath math="F - \lambda g" /> の汎関数の第一変分なので、Theorem 2.1-1 から結論の E-L 方程式が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                手順としては、<InlineMath math="F - \lambda g" /> の E-L 方程式を解き、境界条件と制約から積分定数と <InlineMath math="\lambda" /> を決めます。
            </p>

            <ContentBox type="example" title="Example 7.2-1 (積分を指定した最小化)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^1u'^2\,dx" /> を、<InlineMath math="\displaystyle \int_0^1u\,dx = m" />、<InlineMath math="u(0) = u(1) = 0" /> のもとで最小化する。<InlineMath math="g = u" /> の E-L 方程式は <InlineMath math="0 = 1" /> で解をもたないので、どの <InlineMath math="u" /> も <InlineMath math="G" /> の停留関数でない。<InlineMath math="F - \lambda g = u'^2 - \lambda u" /> の E-L 方程式は <InlineMath math="2u'' = -\lambda" /> で、境界条件から <InlineMath math="u = \frac{\lambda}{4}x(1 - x)" /> である。<InlineMath math="\displaystyle \int_0^1x(1 - x)\,dx = \frac{1}{6}" /> なので、制約から <InlineMath math="\lambda = 24m" /> で</p>
                <BlockMath math="u = 6mx(1 - x)" />
                <p>である。<InlineMath math="u' = 6m(1 - 2x)" /> から <InlineMath math="\displaystyle J[u] = 36m^2\int_0^1(1 - 2x)^2\,dx = 12m^2" /> である。これが実際に最小値であることは、次のように確かめられる。他の許容関数を <InlineMath math="u + w" /> とすると <InlineMath math="w(0) = w(1) = 0" />、<InlineMath math="\displaystyle \int_0^1w\,dx = 0" /> で、部分積分から <InlineMath math="\displaystyle \int_0^1u'w'\,dx = -\int_0^1u''w\,dx = 12m\int_0^1w\,dx = 0" /> なので</p>
                <BlockMath math="J[u + w] = J[u] + \int_0^1w'^2\,dx \ge J[u]" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-2 (乗数法則が使えない例)">
                <p>制約を <InlineMath math="\displaystyle G[u] = \int_0^1u'^2\,dx = 0" />、<InlineMath math="u(0) = u(1) = 0" /> とすると、<InlineMath math="u' = 0" /> から許容関数は <InlineMath math="u = 0" /> だけで、たとえば <InlineMath math="\displaystyle J[u] = \int_0^1u\,dx" /> は自明に <InlineMath math="u = 0" /> で最小になる。しかし <InlineMath math="u - \lambda u'^2" /> の E-L 方程式は <InlineMath math="1 + 2\lambda u'' = 0" /> で、<InlineMath math="u = 0" /> を代入すると <InlineMath math="1 = 0" /> となり、どの <InlineMath math="\lambda" /> でも成り立たない。原因は、<InlineMath math="\delta G[0; \eta] = 2\int 0 \cdot \eta'\,dx = 0" /> で、<InlineMath math="u = 0" /> が <InlineMath math="G" /> の停留関数であることにある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 7.2-2 は、Theorem 7.2-1 の「<InlineMath math="G" /> の停留関数でない」という仮定が省けないことを示しています。乗数 <InlineMath math="\lambda" /> は単なる補助変数ではなく、意味をもつ量です。
            </p>

            <ContentBox type="remark" title="ラグランジュ乗数の意味">
                <p>制約の値 <InlineMath math="\ell" /> を変えたときの最適値を <InlineMath math="J^*(\ell)" /> とすると、適当な滑らかさのもとで <InlineMath math="\frac{dJ^*}{d\ell} = \lambda" /> が成り立ちます。つまり <InlineMath math="\lambda" /> は、制約を少し緩めたときに最適値がどれだけ変わるかを表します。Example 7.2-1 では <InlineMath math="J^*(m) = 12m^2" /> で、<InlineMath math="\frac{d}{dm}12m^2 = 24m = \lambda" /> と確かに一致します。経済学では、資源の制約に対する乗数を<b>影の価格（shadow price）</b>と呼び、資源 1 単位の価値と解釈します。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">具体的な等周問題の解</h2>

            <p className="leading-relaxed">
                §7.1 の 2 つの問題を、乗数法則で解きます。どちらも制約は長さ <InlineMath math="\int\sqrt{1 + u'^2}\,dx" /> です。
            </p>

            <ContentBox type="example" title="Example 7.2-3 (ディドの問題の解)">
                <p>Example 7.1-1 で、<InlineMath math="F - \lambda g = u - \lambda\sqrt{1 + u'^2}" /> の E-L 方程式は</p>
                <BlockMath math="-\frac{d}{dx}\Big(\frac{\lambda u'}{\sqrt{1 + u'^2}}\Big) = 1" />
                <p>である。<InlineMath math="\frac{d}{dx}\frac{u'}{\sqrt{1 + u'^2}} = \frac{u''}{(1 + u'^2)^{3/2}}" /> はグラフの曲率なので、曲率は一定値 <InlineMath math="-1/\lambda" /> である。積分すると <InlineMath math="u'/\sqrt{1 + u'^2} = -(x - x_0)/\lambda" /> で、<InlineMath math="u'" /> について解いて積分すると</p>
                <BlockMath math="(x - x_0)^2 + (u - c)^2 = \lambda^2" />
                <p>となる。したがって解は半径 <InlineMath math="|\lambda|" /> の円弧である。境界条件の対称性から <InlineMath math="x_0 = 0" /> で、たとえば <InlineMath math="\ell = \pi a" /> なら半径 <InlineMath math="a" /> の半円になり、面積は <InlineMath math="\pi a^2/2" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.2-1" caption={<>ディドの問題の解。<InlineMath math="\ell=\pi a" />（<InlineMath math="a=1" />）のとき、半径 <InlineMath math="a" /> の半円で、面積は <InlineMath math="\pi a^2/2" /> である。</>}>
                <Fig7_2_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、懸垂線の問題を解きます。</p>

            <ContentBox type="example" title="Example 7.2-4 (懸垂線)">
                <p>Example 7.1-2 で、<InlineMath math="F - \lambda g = (u - \lambda)\sqrt{1 + u'^2}" /> は <InlineMath math="x" /> を含まない。<InlineMath math="w = u - \lambda" /> とおき、ベルトラミの公式（Proposition 2.1-1）を使うと</p>
                <BlockMath math="w\sqrt{1 + w'^2} - \frac{w\,w'^2}{\sqrt{1 + w'^2}} = \frac{w}{\sqrt{1 + w'^2}} = c" />
                <p>（<InlineMath math="c" /> は定数）である。これを解くと <InlineMath math="w = c\cosh((x - x_0)/c)" />、すなわち</p>
                <BlockMath math="u = \lambda + c\cosh\frac{x - x_0}{c}" />
                <p>である（懸垂線）。境界条件 <InlineMath math="u(\pm a) = 0" /> から <InlineMath math="x_0 = 0" />、<InlineMath math="\lambda = -c\cosh(a/c)" /> で、長さの制約は</p>
                <BlockMath math="\int_{-a}^a\cosh\frac{x}{c}\,dx = 2c\sinh\frac{a}{c} = \ell" />
                <p>となる。<InlineMath math="a = 1" />、<InlineMath math="\ell = 3" /> では数値的に解いて <InlineMath math="c \approx 0.616" />、<InlineMath math="\lambda \approx -1.62" /> で、たるみ（端点と最下点の高さの差）は <InlineMath math="c(\cosh(1/c) - 1) \approx 1.01" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.2-2" caption={<>懸垂線。<InlineMath math="a=1" />、<InlineMath math="\ell=3" /> では <InlineMath math="c\approx0.616" />、<InlineMath math="\lambda\approx-1.62" /> で、たるみは約 <InlineMath math="1.01" /> である。</>}>
                <Fig7_2_2 />
            </Figure>

            <p className="leading-relaxed">
                懸垂線の式 <InlineMath math="w = c\cosh((x - x_0)/c)" /> を厳密に導くこと、<InlineMath math="2c\sinh(a/c) = \ell" /> の解の一意性は、演習問題で扱います。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>オイラーの乗数法則: 制約付き極値は、ある定数 <InlineMath math="\lambda" /> について <InlineMath math="F - \lambda g" /> の E-L 方程式を満たす。</li>
                    <li>証明では、2 パラメータの変分と陰関数定理で制約を保つ変分をつくる。</li>
                    <li><InlineMath math="u" /> が <InlineMath math="G" /> の停留関数のときは、乗数が存在しないことがある。</li>
                    <li>乗数は最適値の制約値についての変化率である。ディドの問題の解は円弧、懸垂線は <InlineMath math="\cosh" /> のグラフである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
