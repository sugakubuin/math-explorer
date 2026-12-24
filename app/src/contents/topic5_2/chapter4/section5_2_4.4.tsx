import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP44 } from '../figures/Figures';

export default function KirchhoffPoissonFormulas() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">1 次元の波動方程式の初期値問題は、ダランベールの公式で解けました（3-5 微分方程式II の Theorem 6.2-1）。この節では、空間が 2 次元と 3 次元の場合の解の公式を導きます。3 次元の公式（キルヒホッフの公式）は、球面上の平均だけで書けるという、美しい形をしています。2 次元の公式（ポアソンの公式）は、3 次元の公式から、「次元を下げる」方法で導かれます。</p>

            <p className="leading-relaxed">2 つの公式を比べると、波の伝わり方が、空間の次元で、本質的に異なることが分かります。3 次元では、波は、通り過ぎた後に何も残さず、2 次元では、尾を引きます。以下、<InlineMath math="\mathbb{R}^n" /> 上の初期値問題 <InlineMath math="\partial_t^2u = \Delta u" />、<InlineMath math="u(\cdot, 0) = g" />、<InlineMath math="u_t(\cdot, 0) = h" /> の、<InlineMath math="C^2" /> 級の解を考えます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">球面平均</h2>

            <p className="leading-relaxed">球面上の関数の平均を、解の表示に使います。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (球面平均)">
                <p><InlineMath math="\varphi" /> を <InlineMath math="\mathbb{R}^n" /> 上の連続関数とし、<InlineMath math="\omega_n" /> を単位球面の表面積とする。<InlineMath math="x \in \mathbb{R}^n" />、<InlineMath math="r > 0" /> に対し、次で定まる <InlineMath math="M_\varphi(x; r)" /> を、<InlineMath math="x" /> を中心とする半径 <InlineMath math="r" /> の球面での、<InlineMath math="\varphi" /> の<b>球面平均</b>という。</p>
                <BlockMath math="\begin{aligned}M_\varphi(x; r) &= \frac{1}{\omega_nr^{n-1}}\int_{\partial B(x, r)}\varphi\,dS \\ &= \frac{1}{\omega_n}\int_{|\omega| = 1}\varphi(x + r\omega)\,dS(\omega)\end{aligned}" />
                <p>また、<InlineMath math="M_\varphi(x; 0) = \varphi(x)" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (2 次関数の球面平均)">
                <p><InlineMath math="\varphi(y) = |y|^2" /> とする。<InlineMath math="\displaystyle \frac{1}{\omega_n}\int_{|\omega|=1}\omega\,dS(\omega) = 0" /> と <InlineMath math="|\omega| = 1" /> から、<InlineMath math="\displaystyle M_\varphi(x; r) = \dfrac{1}{\omega_n}\displaystyle \int_{|\omega|=1}\bigl(|x|^2 + 2r\,x \cdot \omega + r^2\bigr)\,dS(\omega) = |x|^2 + r^2" /> である。たとえば、<InlineMath math="x = (1, 0, 0)" />、<InlineMath math="r = 2" /> では、球面平均は <InlineMath math="1 + 4 = 5" /> で、中心での値 <InlineMath math="\varphi(x) = 1" /> より大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">波動方程式の解の球面平均は、<InlineMath math="r" /> と <InlineMath math="t" /> についての、1 変数の偏微分方程式を満たします。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (オイラー＝ポアソン＝ダルブーの方程式)">
                <p><InlineMath math="u \in C^2(\mathbb{R}^n \times [0, \infty))" /> が <InlineMath math="\partial_t^2u = \Delta u" /> を満たすとし、<InlineMath math="U(r, t) = M_{u(\cdot, t)}(x; r)" />（<InlineMath math="x" /> を固定）とおく。このとき、<InlineMath math="r > 0" /> で、次が成り立つ。</p>
                <BlockMath math="U_{tt} = U_{rr} + \frac{n - 1}{r}U_r" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle U(r, t) = \dfrac{1}{\omega_n}\displaystyle \int_{|\omega|=1}u(x + r\omega, t)\,dS(\omega)" /> を、<InlineMath math="r" /> で微分すると、発散定理から、次を得る。</p>
                <BlockMath math="\begin{aligned}U_r &= \frac{1}{\omega_n}\int_{|\omega|=1}\nabla u(x + r\omega, t) \cdot \omega\,dS(\omega) \\ &= \frac{1}{\omega_nr^{n-1}}\int_{B(x, r)}\Delta u\,dy\end{aligned}" />
                <p>よって <InlineMath math="\displaystyle r^{n-1}U_r = \dfrac{1}{\omega_n}\displaystyle \int_{B(x, r)}\Delta u\,dy" /> で、これを <InlineMath math="r" /> で微分すると、<InlineMath math="\displaystyle (r^{n-1}U_r)_r = \dfrac{1}{\omega_n}\displaystyle \int_{\partial B(x, r)}\Delta u\,dS = r^{n-1}M_{\Delta u}(x; r)" /> である。<InlineMath math="\Delta u = u_{tt}" /> から、<InlineMath math="M_{\Delta u} = U_{tt}" /> なので、<InlineMath math="(r^{n-1}U_r)_r = r^{n-1}U_{tt}" /> で、左辺を展開して <InlineMath math="r^{n-1}" /> で割ると、示すべき式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3 次元の解の公式</h2>

            <p className="leading-relaxed">3 次元では、<InlineMath math="rU" /> が、1 次元の波動方程式を満たします。これにより、ダランベールの公式が使えます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (キルヒホッフの公式)">
                <p><InlineMath math="n = 3" /> とし、<InlineMath math="g \in C^3" />、<InlineMath math="h \in C^2" /> とする。このとき、<InlineMath math="C^2" /> 級の解 <InlineMath math="u" /> は、次の式で与えられる。</p>
                <BlockMath math="u(x, t) = \frac{\partial}{\partial t}\bigl(t\,M_g(x; t)\bigr) + t\,M_h(x; t)" />
                <p><InlineMath math="F_{x,t}(y) = g(y) + \nabla g(y) \cdot (y - x) + t\,h(y)" /> とおくと、同じことだが、次のように書ける。</p>
                <BlockMath math="u(x, t) = \frac{1}{4\pi t^2}\int_{\partial B(x, t)}F_{x,t}(y)\,dS(y)" />
                <p>逆に、この式で定まる <InlineMath math="u" /> は、<InlineMath math="C^2" /> 級の解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）<InlineMath math="x" /> を固定し、<InlineMath math="\tilde{U}(r, t) = rU(r, t)" /> とおく。<InlineMath math="n = 3" /> では、<InlineMath math="\tilde{U}_{rr} = rU_{rr} + 2U_r" /> なので、Lemma 4.4-1 から、<InlineMath math="\tilde{U}_{tt} = \tilde{U}_{rr}" />（<InlineMath math="r > 0" />）で、<InlineMath math="\tilde{U}(0, t) = 0" /> である。初期値は、<InlineMath math="\tilde{G}(r) = rM_g(x; r)" />、<InlineMath math="\tilde{H}(r) = rM_h(x; r)" /> とすると、<InlineMath math="\tilde{U}(r, 0) = \tilde{G}(r)" />、<InlineMath math="\tilde{U}_t(r, 0) = \tilde{H}(r)" /> で、<InlineMath math="\tilde{G}" />、<InlineMath math="\tilde{H}" /> は奇関数として <InlineMath math="\mathbb{R}" /> に延長される。ダランベールの公式から、<InlineMath math="0 < r < t" /> で、次が成り立つ。</p>
                <BlockMath math="\tilde{U}(r, t) = \frac{1}{2}\bigl(\tilde{G}(t + r) - \tilde{G}(t - r)\bigr) + \frac{1}{2}\int_{t-r}^{t+r}\tilde{H}(y)\,dy" />
                <p><InlineMath math="\displaystyle u(x, t) = \displaystyle \lim_{r \to 0}U(r, t) = \lim_{r \to 0}\dfrac{\tilde{U}(r, t)}{r} = \tilde{G}'(t) + \tilde{H}(t)" /> なので、1 つ目の式を得る。<InlineMath math="\tilde{G}'(t) = M_g + t\,\partial_tM_g" /> で、<InlineMath math="\displaystyle \partial_tM_g(x; t) = \dfrac{1}{4\pi t^2}\displaystyle \int_{\partial B(x, t)}\nabla g(y) \cdot \dfrac{y - x}{t}\,dS(y)" /> なので、2 つ目の式も得る。逆に、この式で定まる関数が、<InlineMath math="g \in C^3" />、<InlineMath math="h \in C^2" /> のもとで、<InlineMath math="C^2" /> 級の解になることは、<InlineMath math="\tilde{U}" /> の公式を逆にたどって確かめられる（詳細は省く）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な初期値で、公式を使います。</p>

            <ContentBox type="example" title="Example 4.4-2 (球に集中した初速度)">
                <p><InlineMath math="n = 3" />、<InlineMath math="g = 0" />、<InlineMath math="h = \mathbf{1}_{|y| < 1}" />（単位球の指示関数）とする。<InlineMath math="h" /> は連続ではないが、公式は、そのまま使える（なめらかな関数で近似した解の極限として、一般化された意味の解を与える）。<InlineMath math="u(x, t) = t\,M_h(x; t)" /> で、<InlineMath math="M_h" /> は、球面 <InlineMath math="\partial B(x, t)" /> のうち、単位球に含まれる部分の面積の割合である。</p>
                <p>原点では、<InlineMath math="|y| = t" /> の球面が、<InlineMath math="t < 1" /> ならば単位球に完全に入り、<InlineMath math="t > 1" /> なら外に出るので、<InlineMath math="u(0, t) = t" />（<InlineMath math="t < 1" />）、<InlineMath math="u(0, t) = 0" />（<InlineMath math="t > 1" />）である。<InlineMath math="|x| = d > 1" /> では、球面と単位球の交わりは、余弦定理から、<InlineMath math="d - 1 < t < d + 1" /> のときだけ空でなく、<InlineMath math="M_h = \dfrac{1 - (d - t)^2}{4dt}" /> となるので、次が成り立つ。</p>
                <BlockMath math="u(x, t) = \begin{cases}\dfrac{1 - (d - t)^2}{4d} & (d - 1 < t < d + 1) \\ 0 & (\text{それ以外})\end{cases}" />
                <p>たとえば、<InlineMath math="d = 2" />、<InlineMath math="t = 2" /> では、<InlineMath math="u = \dfrac{1}{8}" /> である。波は、時刻 <InlineMath math="d - 1" /> に到着し、時刻 <InlineMath math="d + 1" /> に通り過ぎて、その後には何も残らない。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2 次元の解の公式</h2>

            <p className="leading-relaxed">2 次元の解は、<InlineMath math="x_3" /> によらない 3 次元の解とみなせます。この方法を、降下法といいます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (ポアソンの公式)">
                <p><InlineMath math="n = 2" /> とし、<InlineMath math="g \in C^3" />、<InlineMath math="h \in C^2" /> とする。<InlineMath math="F_{x,t}" /> を、Theorem 4.4-1 と同じ式で定める。このとき、<InlineMath math="C^2" /> 級の解 <InlineMath math="u" /> は、次の式で与えられる。</p>
                <BlockMath math="u(x, t) = \frac{1}{2\pi t}\int_{B(x, t)}\frac{F_{x,t}(y)}{\sqrt{t^2 - |y - x|^2}}\,dy" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\bar{u}(x_1, x_2, x_3, t) = u(x_1, x_2, t)" /> は、<InlineMath math="\mathbb{R}^3" /> 上の波動方程式の解で、初期値は、<InlineMath math="\bar{g}(x_1, x_2, x_3) = g(x_1, x_2)" /> と <InlineMath math="\bar{h}" /> である。Theorem 4.4-1 を、点 <InlineMath math="(x, 0)" /> で使うと、球面 <InlineMath math="\partial B((x, 0), t)" /> 上の積分になる。この球面は、2 つの半球面に分かれ、それぞれ、円板 <InlineMath math="B(x, t)" /> 上のグラフ <InlineMath math="y_3 = \pm\sqrt{t^2 - |y - x|^2}" /> である。面積要素は、<InlineMath math="dS = \dfrac{t}{\sqrt{t^2 - |y - x|^2}}\,dy" /> で、<InlineMath math="\nabla\bar{g}" /> の第 3 成分は <InlineMath math="0" /> である。2 つの半球面の寄与は等しいので、<InlineMath math="\dfrac{1}{4\pi t^2} \cdot 2 \cdot t = \dfrac{1}{2\pi t}" /> から、示すべき式を得る。<InlineMath math="C^2" /> 級の解の一意性は、Theorem 4.3-2 から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 次元の公式で、同じ初期値の解を調べ、3 次元との違いを確かめます。</p>

            <ContentBox type="example" title="Example 4.4-3 (2 次元での尾)">
                <p><InlineMath math="n = 2" />、<InlineMath math="g = 0" />、<InlineMath math="h = \mathbf{1}_{|y| < 1}" /> とする。原点では、<InlineMath math="\displaystyle u(0, t) = \dfrac{1}{2\pi}\displaystyle \int_{|y| < \min(1, t)}\dfrac{dy}{\sqrt{t^2 - |y|^2}} = t - \sqrt{t^2 - \min(1, t)^2}" /> である。<InlineMath math="t < 1" /> では <InlineMath math="u(0, t) = t" /> で、<InlineMath math="t > 1" /> では <InlineMath math="u(0, t) = t - \sqrt{t^2 - 1}" /> となる。たとえば、<InlineMath math="u(0, 2) = 2 - \sqrt{3} \approx 0.268" />、<InlineMath math="u(0, 10) = 10 - \sqrt{99} \approx 0.050" /> で、<InlineMath math="t \to \infty" /> で <InlineMath math="\dfrac{1}{2t} \to 0" /> には近づくが、いつまでも <InlineMath math="0" /> にならない。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>原点での解 <InlineMath math="u(0, t)" />（Example 4.4-2、4.4-3。3 次元では <InlineMath math="t = 1" /> 以降 <InlineMath math="0" /> になるが、2 次元では <InlineMath math="t - \sqrt{t^2 - 1}" /> という尾が残る）</>}>
                <FigP44 />
            </Figure>

            <p className="leading-relaxed">3 次元の公式の特徴を、初期値の台との関係で、一般的に述べます。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (ホイヘンスの原理)">
                <p><InlineMath math="n = 3" /> で、初期値 <InlineMath math="g" />、<InlineMath math="h" /> が、有界集合 <InlineMath math="S" /> の外で <InlineMath math="0" /> とする。このとき、<InlineMath math="u(x, t)" /> が <InlineMath math="0" /> でない値をとりうるのは、<InlineMath math="\displaystyle \operatorname{dist}(x, S) \le t \le \sup_{y \in S}|x - y|" /> のときだけである。特に、<InlineMath math="u(x, t)" /> は、球面 <InlineMath math="\partial B(x, t)" /> 上の初期値だけで決まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.4-1 の式は、球面 <InlineMath math="\partial B(x, t)" /> 上の <InlineMath math="g" />、<InlineMath math="\nabla g" />、<InlineMath math="h" /> の値だけを使う。この球面が <InlineMath math="S" /> と交わらなければ、積分は <InlineMath math="0" /> である。<InlineMath math="t < \operatorname{dist}(x, S)" /> なら、球面は <InlineMath math="S" /> の外にあり、<InlineMath math="\displaystyle t > \sup_{y \in S}|x - y|" /> なら、球面は <InlineMath math="S" /> を完全に越えて外にある。どちらの場合も、<InlineMath math="u(x, t) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上の結果から、波の伝わり方が、次元によって異なることを、整理します。</p>

            <ContentBox type="remark" title="次元による波の違い">
                <p>Corollary 4.4-1 は、3 次元（一般に、<InlineMath math="3" /> 以上の奇数次元）での、<b>ホイヘンスの原理</b>です。波は、時刻 <InlineMath math="\operatorname{dist}(x, S)" /> に到着し、時刻 <InlineMath math="\sup|x - y|" /> に通り過ぎて、その後は静かになります。音が、3 次元で、きれいに聞こえるのはこのためです。一方、2 次元（偶数次元）では、Example 4.4-3 のように、波が通り過ぎた後にも、尾が残ります。水面の波が、石を投げた後に、いつまでも揺れが残るのと対応します。</p>
                <p>1 次元では、ダランベールの公式 <InlineMath math="\displaystyle u(x, t) = \dfrac{1}{2}\int_{x-t}^{x+t}h(y)\,dy" /> から、パルスが通り過ぎた後には、<InlineMath math="\dfrac{1}{2}\int h" /> という一定値が残ります。つまり、1 次元でも、ホイヘンスの原理は成り立ちません。ホイヘンスの原理は、奇数次元で、かつ <InlineMath math="n \ge 3" /> の場合の、特別な性質です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、球面平均を使って、3 次元と 2 次元の解の公式を求め、次元によって波の伝わり方が異なることを見ました。次の第 5 章では、方程式を、エネルギーの最小化問題として捉える変分法に移ります。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>球面平均 <InlineMath math="M_\varphi(x; r)" /> は、波動方程式の解について、<InlineMath math="U_{tt} = U_{rr} + \dfrac{n-1}{r}U_r" /> を満たす（Lemma 4.4-1）。</li>
                    <li><InlineMath math="n = 3" /> では、<InlineMath math="rU" /> が 1 次元の波動方程式を満たし、キルヒホッフの公式 <InlineMath math="u = \partial_t(tM_g) + tM_h" /> が得られる（Theorem 4.4-1）。<InlineMath math="n = 2" /> のポアソンの公式は、降下法で得られる（Theorem 4.4-2）。</li>
                    <li>3 次元では、波は通り過ぎた後に何も残さず（ホイヘンスの原理）、2 次元と 1 次元では、尾が残る（Corollary 4.4-1、Example 4.4-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
