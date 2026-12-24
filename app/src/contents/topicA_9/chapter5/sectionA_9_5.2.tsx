import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConvexFunctionProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">凸関数の最大の利点は、局所的な最小点が、そのまま大域的な最小点になることです。山と谷が入り組んだ関数では、谷に降りてみても、それが一番深い谷かどうかは、分かりません。凸関数では、谷は 1 つだけなので、見つけた谷底が最小点です。この節では、この事実を証明します。</p>

            <p className="leading-relaxed">次に、微分可能な関数が凸かどうかを、導関数で判定する条件を導きます。一階の条件は、接線（接平面）がグラフの下にあることを、二階の条件は、ヘッセ行列が半正定値であることを述べます。最後に、第7章の勾配法の収束解析で使う、強凸性と滑らかさを定義し、ヘッセ行列の固有値で評価します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所最小点と大域最小点</h2>

            <ContentBox type="theorem" title="Theorem 5.2-1 (凸関数の最小点)">
                <p><InlineMath math="C" /> を凸集合、<InlineMath math="f : C \to \mathbb{R}" /> を凸関数とする。</p>
                <p>(1) <InlineMath math="f" /> の局所最小点は、大域最小点である。</p>
                <p className="mt-2">(2) 最小点の集合は、凸集合である。</p>
                <p className="mt-2">(3) <InlineMath math="f" /> が狭義凸ならば、最小点は、存在すれば、ただ 1 つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x^{*}" /> が局所最小点で、大域最小点でないと仮定する。すると、ある <InlineMath math="y \in C" /> で <InlineMath math="f(y) < f(x^{*})" /> である。<InlineMath math="\theta \in (0, 1]" /> に対し、凸性により、次が成り立つ。</p>
                <BlockMath math="f(\theta y + (1 - \theta) x^{*}) \le \theta f(y) + (1 - \theta) f(x^{*}) < f(x^{*})" />
                <p className="mt-2"><InlineMath math="\theta" /> を十分小さくとれば、<InlineMath math="\theta y + (1 - \theta) x^{*}" /> は <InlineMath math="x^{*}" /> のいくらでも近くにあり、<InlineMath math="f" /> の値が <InlineMath math="f(x^{*})" /> より小さい。これは、<InlineMath math="x^{*}" /> が局所最小点であることに反する。</p>
                <p className="mt-2">(2) 最小値を <InlineMath math="f^{*}" /> とすると、最小点の集合は <InlineMath math="\{ x \in C \mid f(x) \le f^{*} \}" /> である。2 つの最小点 <InlineMath math="x, y" /> の凸結合 <InlineMath math="z" /> は、<InlineMath math="f(z) \le \theta f^{*} + (1 - \theta) f^{*} = f^{*}" /> なので、最小点である。</p>
                <p className="mt-2">(3) 異なる最小点 <InlineMath math="x \ne y" /> があれば、中点 <InlineMath math="z" /> は、狭義凸性により <InlineMath math="f(z) < f^{*}" /> となり、最小値であることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">凸でない関数では、この定理は成り立ちません。比較してみます。</p>

            <ContentBox type="example" title="Example 5.2-1 (凸でない関数との比較)">
                <p>凸でない関数 <InlineMath math="f(x) = x^4 - 2x^2 + x" /> では、<InlineMath math="f'(x) = 4x^3 - 4x + 1 = 0" /> が 3 つの実数解（約 <InlineMath math="-1.107, \ 0.270, \ 0.837" />）をもつ。<InlineMath math="x \approx 0.837" /> は局所最小点で <InlineMath math="f \approx -0.07" />、<InlineMath math="x \approx -1.107" /> は大域最小点で <InlineMath math="f \approx -2.06" /> である。局所最小点が大域最小点でない例である。</p>
                <p className="mt-2">凸関数 <InlineMath math="f(x) = x^2" /> では、局所最小点 <InlineMath math="x = 0" /> が、そのまま大域最小点であり、狭義凸なので、他に最小点はない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分による凸性の判定</h2>

            <p className="leading-relaxed">微分可能な関数では、接線がグラフの下にあることが、凸性と同値になります。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (一階の条件)">
                <p><InlineMath math="C" /> を開凸集合、<InlineMath math="f : C \to \mathbb{R}" /> を微分可能な関数とする。<InlineMath math="f" /> が凸関数であることは、すべての <InlineMath math="x, y \in C" /> について、次が成り立つことと同値である。</p>
                <BlockMath math="f(y) \ge f(x) + \nabla f(x)^{\top} (y - x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：<InlineMath math="d = y - x" /> とおく。<InlineMath math="t \in (0, 1]" /> に対し、凸性により <InlineMath math="f(x + t d) \le (1 - t) f(x) + t f(y)" /> なので、次が成り立つ。</p>
                <BlockMath math="\frac{f(x + t d) - f(x)}{t} \le f(y) - f(x)" />
                <p className="mt-2"><InlineMath math="t \to 0+" /> とすると、左辺は方向微分 <InlineMath math="\nabla f(x)^{\top} d" /> に収束し、求める不等式を得る。</p>
                <p className="mt-2">十分性：<InlineMath math="z = \theta x + (1 - \theta) y" /> とする。仮定の不等式を、点 <InlineMath math="z" /> で、<InlineMath math="x" /> と <InlineMath math="y" /> に適用すると、<InlineMath math="f(x) \ge f(z) + \nabla f(z)^{\top} (x - z)" /> と <InlineMath math="f(y) \ge f(z) + \nabla f(z)^{\top} (y - z)" /> を得る。前者に <InlineMath math="\theta" />、後者に <InlineMath math="1 - \theta" /> を掛けて足すと、<InlineMath math="\theta (x - z) + (1 - \theta)(y - z) = 0" /> なので、<InlineMath math="\theta f(x) + (1 - \theta) f(y) \ge f(z)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 回微分可能な関数では、ヘッセ行列の半正定値性が、凸性と同値になります。</p>

            <ContentBox type="theorem" title="Theorem 5.2-3 (二階の条件)">
                <p><InlineMath math="C" /> を開凸集合、<InlineMath math="f : C \to \mathbb{R}" /> を <InlineMath math="C^2" /> 級の関数とする。<InlineMath math="f" /> が凸関数であることは、すべての <InlineMath math="x \in C" /> で、ヘッセ行列が半正定値であることと同値である。</p>
                <BlockMath math="\nabla^2 f(x) \succeq 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性：<InlineMath math="x, y \in C" /> に対し、テイラーの定理により、線分上のある点 <InlineMath math="\xi" /> で <InlineMath math="f(y) = f(x) + \nabla f(x)^{\top} d + \tfrac{1}{2} d^{\top} \nabla^2 f(\xi) d" /> である（<InlineMath math="d = y - x" />）。半正定値性から最後の項は 0 以上なので、<InlineMath math="f(y) \ge f(x) + \nabla f(x)^{\top} d" /> で、Theorem 5.2-2 により凸である。</p>
                <p className="mt-2">必要性：<InlineMath math="x \in C" />、<InlineMath math="d \in \mathbb{R}^n" /> を固定し、<InlineMath math="g(t) = f(x + t d)" /> とおく。Proposition 5.1-3 (3) により、<InlineMath math="g" /> は <InlineMath math="t = 0" /> の近くで凸なので、Theorem 5.2-2 により、<InlineMath math="g(t) \ge g(0) + g'(0) t" /> である。一方、テイラー展開で <InlineMath math="g(t) = g(0) + g'(0) t + \tfrac{1}{2} g''(0) t^2 + o(t^2)" /> なので、<InlineMath math="\tfrac{1}{2} g''(0) t^2 + o(t^2) \ge 0" /> である。<InlineMath math="t \to 0" /> として <InlineMath math="g''(0) \ge 0" />、すなわち <InlineMath math="d^{\top} \nabla^2 f(x) d \ge 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 変数の 2 次関数で、二階の条件を使います。</p>

            <ContentBox type="example" title="Example 5.2-2 (ヘッセ行列による判定)">
                <p><InlineMath math="f(x) = x_1^2 + x_1 x_2 + x_2^2" /> のヘッセ行列は <InlineMath math="\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> で、固有値は 3 と 1 で、正定値である。したがって、凸関数で、実際は狭義凸である。</p>
                <p className="mt-2"><InlineMath math="g(x) = x_1^2 + 4 x_1 x_2 + x_2^2" /> のヘッセ行列は <InlineMath math="\begin{pmatrix} 2 & 4 \\ 4 & 2 \end{pmatrix}" /> で、固有値は 6 と <InlineMath math="-2" /> である。負の固有値があるので、半正定値でなく、<InlineMath math="g" /> は凸関数でない。実際、<InlineMath math="d = (1, -1)" /> の方向では <InlineMath math="d^{\top} \nabla^2 g \, d = 2 - 8 + 2 = -4 < 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強凸性と滑らかさ</h2>

            <p className="leading-relaxed">第7章の勾配法の収束の速さは、関数がどれだけ曲がっているかで決まります。曲がり具合の下限と上限を、次の 2 つの量で表します。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (強凸性と滑らかさ)">
                <p>微分可能な関数 <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> と、<InlineMath math="0 < m \le L" /> について、すべての <InlineMath math="x, y" /> で次が成り立つとき、<InlineMath math="f" /> を<b><InlineMath math="m" />-強凸</b>、<b><InlineMath math="L" />-滑らか</b>（<InlineMath math="L" />-smooth）という。</p>
                <BlockMath math="\begin{aligned} f(y) &\ge f(x) + \nabla f(x)^{\top} (y - x) + \tfrac{m}{2} \|y - x\|^2 \\ f(y) &\le f(x) + \nabla f(x)^{\top} (y - x) + \tfrac{L}{2} \|y - x\|^2 \end{aligned}" />
                <p>前者が強凸性、後者が滑らかさの条件である。比 <InlineMath math="\kappa = L / m" /> を<b>条件数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (2 次関数)">
                <p><InlineMath math="f(x) = \tfrac{1}{2} x^{\top} Q x - q^{\top} x" />（<InlineMath math="Q" /> は対称な正定値行列）は、<InlineMath math="f(y) = f(x) + \nabla f(x)^{\top} d + \tfrac{1}{2} d^{\top} Q d" />（<InlineMath math="d = y - x" />）を満たし、<InlineMath math="\lambda_{\min} \|d\|^2 \le d^{\top} Q d \le \lambda_{\max} \|d\|^2" /> なので、<InlineMath math="m = \lambda_{\min}(Q)" />、<InlineMath math="L = \lambda_{\max}(Q)" /> である。<InlineMath math="Q = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> ならば、<InlineMath math="m = 1" />、<InlineMath math="L = 3" />、<InlineMath math="\kappa = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">2 回微分可能な関数では、ヘッセ行列の固有値の範囲から、強凸性と滑らかさが従います。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (ヘッセ行列による評価)">
                <p><InlineMath math="f" /> が <InlineMath math="C^2" /> 級で、すべての <InlineMath math="x" /> について、次が成り立つとする。</p>
                <BlockMath math="m I \preceq \nabla^2 f(x) \preceq L I" />
                <p>このとき、<InlineMath math="f" /> は、<InlineMath math="m" />-強凸かつ <InlineMath math="L" />-滑らかである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>テイラーの定理により、<InlineMath math="d = y - x" /> に対し、ある <InlineMath math="\xi" /> で <InlineMath math="f(y) = f(x) + \nabla f(x)^{\top} d + \tfrac{1}{2} d^{\top} \nabla^2 f(\xi) d" /> である。仮定から <InlineMath math="m \|d\|^2 \le d^{\top} \nabla^2 f(\xi) d \le L \|d\|^2" /> なので、2 つの不等式が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">強凸性と滑らかさの意味と、条件数の役割について、補足します。</p>

            <ContentBox type="remark" title="条件数と最適化の難しさ">
                <p>強凸性は、関数が、少なくとも <InlineMath math="m" /> の曲がりをもち、最小点が 1 つに定まることを保証します。滑らかさは、曲がりが高々 <InlineMath math="L" /> であり、勾配が急に変化しないことを保証します。条件数 <InlineMath math="\kappa = L / m" /> が大きいと、等高線は細長い楕円になり、勾配法が最小点に向かって、ジグザグに進みます。第7章で、勾配法の収束の速さが、<InlineMath math="\kappa" /> で決まることを示します。この条件数は、線形代数学で学ぶ行列の条件数と、同じ考え方です。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、微分できない凸関数にも使える、勾配の一般化である劣勾配を導入します。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>凸関数の局所最小点は大域最小点で、最小点の集合は凸集合である。狭義凸ならば最小点は一意である。</li>
                    <li>微分可能な関数が凸であることは、接平面がグラフの下にあること（一階の条件）と同値で、<InlineMath math="C^2" /> 級ならば、ヘッセ行列が半正定値であること（二階の条件）と同値である。</li>
                    <li><InlineMath math="m" />-強凸と <InlineMath math="L" />-滑らかは、曲がりの下限と上限で、<InlineMath math="mI \preceq \nabla^2 f \preceq LI" /> ならば成り立つ。比 <InlineMath math="L/m" /> を条件数という。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
