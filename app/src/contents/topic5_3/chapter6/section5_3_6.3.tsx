import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigEnergyOrbit } from '../figures/Figures';

export default function EnergyMethodGlobal() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">非線形の発展方程式では、解が存在する時間の長さが、一般には、初期値の大きさに依存します。たとえば、<InlineMath math="u' = u^2" /> の解 <InlineMath math="u = u_0/(1 - u_0t)" /> は、<InlineMath math="u_0 > 0" /> のとき、有限の時間 <InlineMath math="t = 1/u_0" /> で無限大になります。このように、解が有限時間で発散することを<b>爆発</b>といい、爆発しないで、すべての時間 <InlineMath math="t \ge 0" /> で存在することを<b>大域解</b>の存在といいます。</p>

            <p className="leading-relaxed">大域解の存在を示す標準的な方法は、2 段階です。まず、局所解の存在と、「爆発しない限り解は延長できる」という延長原理を示します。次に、<b>エネルギー</b>（解の大きさを測る量）が、保存されるか、減少するならば、解は有界に留まり、爆発しないことを示します。この節では、バナッハ空間での常微分方程式の枠組みで、この方法を説明します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所解と延長原理</h2>

            <ContentBox type="theorem" title="Theorem 6.3-1 (局所存在と延長原理)">
                <p><InlineMath math="X" /> をバナッハ空間とし、<InlineMath math="G: X \to X" /> が、局所リプシッツ連続（任意の有界集合上でリプシッツ連続）とする。このとき、任意の <InlineMath math="u_0 \in X" /> に対し、次を満たす最大存在時間 <InlineMath math="T^* \in (0, \infty]" /> と、<InlineMath math="u \in C^1([0, T^*); X)" /> が、ただ 1 つ存在する。</p>
                <BlockMath math="u'(t) = G(u(t)), \qquad u(0) = u_0" />
                <p>さらに、<InlineMath math="T^* < \infty" /> ならば、<InlineMath math="\displaystyle\sup_{0 \le t < T^*}\|u(t)\| = \infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(局所解) <InlineMath math="R = \|u_0\| + 1" /> とし、<InlineMath math="B_R" /> 上の <InlineMath math="G" /> のリプシッツ定数を <InlineMath math="\ell" />、<InlineMath math="\displaystyle \sup_{B_R}\|G\| = M" /> とする（局所リプシッツ連続な関数は、有界集合上で有界）。<InlineMath math="\tau = \min(1/(2\ell), 1/M)" /> とおき、<InlineMath math="\displaystyle \Phi(v)(t) = u_0 + \int_0^tG(v(s))\,ds" /> を、完備距離空間 <InlineMath math="\{v \in C([0, \tau]; X) : \|v(t) - u_0\| \le 1\}" /> で考える。<InlineMath math="\|\Phi(v)(t) - u_0\| \le M\tau \le 1" /> で、<InlineMath math="\|\Phi(v) - \Phi(w)\|_\infty \le \ell\tau\|v - w\|_\infty \le \tfrac12\|v - w\|_\infty" /> なので、<InlineMath math="\Phi" /> は縮小写像である。バナッハの不動点定理（4-1 関数解析 の Theorem 2.5-1）により、局所解がただ 1 つ存在し、これが <InlineMath math="C^1" /> 級であることは明らかである。</p>
                <p>(一意性) 2 つの解 <InlineMath math="u, v" /> について、有界な範囲で、<InlineMath math="\displaystyle \|u(t) - v(t)\| \le \ell\int_0^t\|u - v\|\,ds" /> で、グロンウォールの不等式から <InlineMath math="u = v" /> である。したがって、解は、任意の存在区間の和集合まで、ただ 1 つに延長でき、最大存在時間 <InlineMath math="T^*" /> が定まる。</p>
                <p>(延長原理) <InlineMath math="T^* < \infty" /> かつ <InlineMath math="\sup\|u(t)\| \le R'" /> と仮定する。<InlineMath math="\|u'(t)\| = \|G(u(t))\| \le M'" />（<InlineMath math="B_{R'}" /> 上の上界）なので、<InlineMath math="u" /> は <InlineMath math="[0, T^*)" /> で一様連続で、<InlineMath math="t \to T^*" /> で極限 <InlineMath math="u^* = \lim u(t)" /> が存在する。<InlineMath math="u^*" /> を初期値として、<InlineMath math="T^*" /> から再び局所解をつなぐと、<InlineMath math="T^*" /> より先に延長できて、最大性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">簡単な例で、延長原理が働く様子を見ます。</p>

            <ContentBox type="example" title="Example 6.3-1 (爆発する場合と、しない場合)">
                <p><InlineMath math="X = \mathbb{R}" />、<InlineMath math="G(u) = u^2" /> は、局所リプシッツ連続である。<InlineMath math="u_0 = 1" /> のとき、<InlineMath math="u(t) = 1/(1 - t)" /> で、<InlineMath math="T^* = 1" /> で、<InlineMath math="t \to 1" /> のとき <InlineMath math="u(t) \to \infty" /> である。たとえば、<InlineMath math="u(\tfrac12) = 2" />、<InlineMath math="u(0.9) = 10" />、<InlineMath math="u(0.99) = 100" /> である。</p>
                <p>一方、<InlineMath math="G(u) = -u^3" /> では、<InlineMath math="u(t) = (u_0^{-2} + 2t)^{-1/2}" /> は、すべての <InlineMath math="t \ge 0" /> で存在し、<InlineMath math="|u(t)| \le |u_0|" /> なので、延長原理により <InlineMath math="T^* = \infty" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">爆発しない理由は、解の大きさがあらかじめ分かっていることです。次の定理は、それを、エネルギーを使って言い換えたものです。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">保存則・散逸則と大域解</h2>

            <ContentBox type="theorem" title="Theorem 6.3-2 (エネルギーによる大域存在)">
                <p><InlineMath math="G" /> を Theorem 6.3-1 の通りとする。連続関数 <InlineMath math="E: X \to \mathbb{R}" /> が、次の 2 条件を満たすとする。</p>
                <p>(1) <b>散逸性</b>: 解 <InlineMath math="u" /> について、<InlineMath math="t \mapsto E(u(t))" /> は非増加である（とくに、保存されるときも含む）。</p>
                <p>(2) <b>強圧性</b>: 任意の <InlineMath math="c \in \mathbb{R}" /> について、<InlineMath math="\{v \in X : E(v) \le c\}" /> は有界である。</p>
                <p>このとき、任意の <InlineMath math="u_0" /> に対し、解は大域的に存在する（<InlineMath math="T^* = \infty" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針は、背理法です。<InlineMath math="T^* < \infty" /> と仮定すると、エネルギーの非増加と強圧性から、解が有界な集合の中にとどまります。そこで、延長原理（Theorem 6.3-1）により、解は <InlineMath math="T^*" /> を超えて延長でき、最大存在時間であることに反します。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c = E(u_0)" /> とおく。(1) から、すべての <InlineMath math="t < T^*" /> で <InlineMath math="E(u(t)) \le c" /> で、(2) から、<InlineMath math="\|u(t)\| \le R(c) := \sup\{\|v\| : E(v) \le c\} < \infty" /> である。<InlineMath math="T^* < \infty" /> ならば、延長原理（Theorem 6.3-1）に反するので、<InlineMath math="T^* = \infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">エネルギーが保存される例として、ハミルトン系を見ます。</p>

            <ContentBox type="example" title="Example 6.3-2 (保存則: 非線形振動子)">
                <p><InlineMath math="u'' + u + u^3 = 0" /> を、<InlineMath math="X = \mathbb{R}^2" /> の 1 階の系 <InlineMath math="(x, y)' = (y, -x - x^3)" /> に書き直す（<InlineMath math="G" /> は多項式で、局所リプシッツ連続）。エネルギー <InlineMath math="E(x, y) = \tfrac12y^2 + \tfrac12x^2 + \tfrac14x^4" /> は、<InlineMath math="\dfrac{d}{dt}E = y(-x - x^3) + (x + x^3)y = 0" /> で保存され、<InlineMath math="E \to \infty" /> <InlineMath math="(|(x, y)| \to \infty)" /> なので強圧的である。Theorem 6.3-2 により、解は大域的である。</p>
                <p><InlineMath math="x(0) = 1" />、<InlineMath math="y(0) = 0" /> のとき、<InlineMath math="E = \tfrac12 + \tfrac14 = \tfrac34" /> である。<InlineMath math="\tfrac12x^2 + \tfrac14x^4 \le \tfrac34" /> は、<InlineMath math="x^4 + 2x^2 - 3 = (x^2 - 1)(x^2 + 3) \le 0" />、すなわち <InlineMath math="|x| \le 1" /> と同値で、解は、<InlineMath math="|x(t)| \le 1" /> の範囲で振動する。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>非線形振動子 <InlineMath math="u'' + u + u^3 = 0" /> のエネルギー曲線（位相平面 <InlineMath math="(x, y) = (u, u')" />。Example 6.3-2。赤は <InlineMath math="E = 3/4" /> で、<InlineMath math="x(0) = 1" />、<InlineMath math="y(0) = 0" /> の解の軌道であり、<InlineMath math="|x| \le 1" /> の範囲に留まる）</>}>
                <FigEnergyOrbit />
            </Figure>

            <ContentBox type="example" title="Example 6.3-3 (保存則があっても爆発する場合)">
                <p><InlineMath math="u'' = 2u^3" /> を、<InlineMath math="(x, y)' = (y, 2x^3)" /> に書き直すと、<InlineMath math="E = \tfrac12y^2 - \tfrac12x^4" /> が保存される。しかし、<InlineMath math="E" /> は強圧的でなく（<InlineMath math="y = x^2" /> 上で <InlineMath math="E = 0" />）、Theorem 6.3-2 は使えない。実際、<InlineMath math="u(0) = 1" />、<InlineMath math="u'(0) = 1" /> の解は <InlineMath math="u(t) = 1/(1 - t)" />（<InlineMath math="u'' = 2/(1 - t)^3 = 2u^3" />、<InlineMath math="E = 0" />）で、<InlineMath math="t = 1" /> で爆発する。</p>
            </ContentBox>

            <p className="leading-relaxed">エネルギーが、減少するだけでなく、減少の速さが分かる場合には、解の長時間の挙動もわかります。代表的なのが、勾配流です。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (勾配流の大域存在と収束)">
                <p><InlineMath math="\Phi: \mathbb{R}^n \to \mathbb{R}" /> を <InlineMath math="C^1" /> 級で、<InlineMath math="\nabla\Phi" /> が局所リプシッツ連続、かつ強圧的（<InlineMath math="\Phi(v) \to \infty" />、<InlineMath math="|v| \to \infty" />）とする。<InlineMath math="u' = -\nabla\Phi(u)" />、<InlineMath math="u(0) = u_0" /> の解は、大域的に存在し、次が成り立つ。</p>
                <BlockMath math="\Phi(u(t)) + \int_0^t|u'(s)|^2ds = \Phi(u_0)" />
                <p>さらに、<InlineMath math="\displaystyle\int_0^\infty|u'|^2ds < \infty" /> で、<InlineMath math="\nabla\Phi(u(t)) \to 0" />（<InlineMath math="t \to \infty" />）である。とくに、<InlineMath math="u(t)" /> の集積点は、すべて <InlineMath math="\Phi" /> の臨界点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\dfrac{d}{dt}\Phi(u) = \nabla\Phi(u)\cdot u' = -|u'|^2" /> から、エネルギー等式が従う。<InlineMath math="\Phi" /> は強圧的なので、<InlineMath math="\Phi" /> を <InlineMath math="E" /> として Theorem 6.3-2 を使うと、解は大域的である。エネルギー等式から、<InlineMath math="\displaystyle \int_0^\infty|u'|^2 \le \Phi(u_0) - \inf\Phi < \infty" /> である。</p>
                <p><InlineMath math="g(t) = |\nabla\Phi(u(t))|^2 = |u'(t)|^2" /> は、非負で可積分である。<InlineMath math="u" /> は有界なので、<InlineMath math="|u'| = |\nabla\Phi(u)|" /> も有界で、<InlineMath math="u" /> はリプシッツ連続である。<InlineMath math="\nabla\Phi" /> は有界集合上でリプシッツ連続なので、<InlineMath math="t \mapsto \nabla\Phi(u(t))" /> もリプシッツ連続で、その大きさの 2 乗 <InlineMath math="g" /> は一様連続である。非負で可積分な一様連続関数は、<InlineMath math="t \to \infty" /> で <InlineMath math="0" /> に収束するので、<InlineMath math="\nabla\Phi(u(t)) \to 0" /> である。<InlineMath math="u(t_k) \to v" /> ならば、<InlineMath math="\nabla\Phi(v) = \lim\nabla\Phi(u(t_k)) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な二重井戸のエネルギーで、この性質を確かめます。</p>

            <ContentBox type="example" title="Example 6.3-4 (二重井戸型の勾配流)">
                <p><InlineMath math="\Phi(x, y) = \tfrac14(x^2 - 1)^2 + \tfrac12y^2" /> とすると、勾配流は <InlineMath math="x' = -x(x^2 - 1)" />、<InlineMath math="y' = -y" /> である。<InlineMath math="(x(0), y(0)) = (2, 0)" /> では、<InlineMath math="y \equiv 0" /> で、<InlineMath math="x(t) = \bigl(1 - \tfrac34e^{-2t}\bigr)^{-1/2}" /> である。<InlineMath math="x(1) \approx 1.0550" />、<InlineMath math="x(2) \approx 1.0069" /> で、<InlineMath math="x(t) \to 1" /> で、極限 <InlineMath math="(1, 0)" /> は <InlineMath math="\Phi" /> の臨界点（最小点）である。</p>
                <p>エネルギーは、<InlineMath math="\Phi(x(1), 0) \approx 3.19 \times 10^{-3}" />、<InlineMath math="\Phi(x(2), 0) \approx 4.85 \times 10^{-5}" /> と減少する。エネルギー等式の確認として、<InlineMath math="\Phi(2, 0) = \tfrac14(4 - 1)^2 = 2.25" />、<InlineMath math="\Phi(1, 0) = 0" /> から、<InlineMath math="\displaystyle \int_0^\infty|u'|^2dt = 2.25" /> で、数値積分でも <InlineMath math="2.2500" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の方法は、無限次元の発展方程式にも、そのまま持ち込めます。</p>

            <ContentBox type="remark" title="偏微分方程式への応用と限界">
                <p>偏微分方程式では、<InlineMath math="G" /> が非有界作用素（<InlineMath math="-\Delta" /> を含む）になるので、Theorem 6.3-1 の代わりに、半群（§6.1）またはガレルキン法（§6.2）で局所解をつくります。エネルギーによる大域存在の議論は、同じ形で使えます。たとえば、アレン＝カーン方程式 <InlineMath math="u_t = \Delta u + u - u^3" /> では、エネルギー <InlineMath math="E(u) = \int\bigl(\tfrac12|\nabla u|^2 + \tfrac14(u^2 - 1)^2\bigr)dx" /> が、解に沿って減少し（<InlineMath math="\dfrac{d}{dt}E = -\|u_t\|^2" />）、強圧的なので、大域解が存在します。非線形シュレーディンガー方程式では、質量とエネルギーの 2 つの保存則が、大域存在の根拠になります。</p>
                <p>一方、保存則や散逸則があっても、それが解の大きさを押さえる形でなければ、爆発は防げません（Example 6.3-3）。次の §6.4 では、エネルギーが負、またはポテンシャル井戸の外にあるとき、解が爆発することを示します。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、局所解と延長原理、エネルギーによる大域存在の枠組みを見ました。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="G" /> が局所リプシッツ連続なら、<InlineMath math="u' = G(u)" /> の最大解がただ 1 つ存在し、<InlineMath math="T^* < \infty" /> ならば <InlineMath math="\sup\|u\| = \infty" /> である（Theorem 6.3-1）。<InlineMath math="u' = u^2" /> は <InlineMath math="T^* = 1/u_0" /> で爆発し、<InlineMath math="u' = -u^3" /> は大域解である（Example 6.3-1）。</li>
                    <li>散逸的（または保存される）で強圧的なエネルギー <InlineMath math="E" /> があれば、解は大域的である（Theorem 6.3-2）。非線形振動子 <InlineMath math="u'' + u + u^3 = 0" /> では <InlineMath math="|x| \le 1" /> の範囲に留まる（Example 6.3-2）。</li>
                    <li>保存則があっても、強圧的でなければ爆発しうる。<InlineMath math="u'' = 2u^3" /> は <InlineMath math="t = 1" /> で爆発する（Example 6.3-3）。</li>
                    <li>勾配流では、<InlineMath math="\displaystyle \Phi(u(t)) + \int_0^t|u'|^2 = \Phi(u_0)" /> で、<InlineMath math="\nabla\Phi(u(t)) \to 0" /> である（Proposition 6.3-1）。二重井戸では <InlineMath math="\displaystyle \int_0^\infty|u'|^2 = 2.25" /> である（Example 6.3-4）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
