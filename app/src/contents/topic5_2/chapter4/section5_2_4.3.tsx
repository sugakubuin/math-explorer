import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP43 } from '../figures/Figures';

export default function FinitePropagationSpeed() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">熱方程式では、初期値のどんな小さな変化も、ただちに全空間に伝わりました（§3.4 の Remark）。波動方程式では、情報の伝わる速さは有限です。音は、遠くへ、有限の時間をかけて届きます。この節では、この性質を、エネルギー法で示します。鍵は、時間とともに縮んでいく球の中のエネルギーを考えることです。</p>

            <p className="leading-relaxed">この節では、<InlineMath math="\mathbb{R}^n" /> 上の波動方程式 <InlineMath math="\partial_t^2u = \Delta u" />（伝播速度 <InlineMath math="1" />）の、<InlineMath math="C^2" /> 級の解を考えます。<InlineMath math="C^2" /> 級の解の存在は、§4.4 で、初期値が滑らかな場合に示します。<InlineMath math="n" /> 次元の球に対する発散定理を、<InlineMath math="C^1" /> 級のベクトル場について使います。<InlineMath math="B(x_0, r)" /> は、中心 <InlineMath math="x_0" />、半径 <InlineMath math="r" /> の閉球とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">依存領域と影響領域</h2>

            <p className="leading-relaxed">時空の点から見て、どこまでの初期値が関係するかを、円錐で表します。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (依存領域と影響領域)">
                <p>点 <InlineMath math="(x_0, t_0)" />（<InlineMath math="t_0 > 0" />）に対し、次の集合を、<InlineMath math="(x_0, t_0)" /> の<b>後ろ向きの円錐</b>という。</p>
                <BlockMath math="K(x_0, t_0) = \{(x, t) : 0 \le t \le t_0,\ |x - x_0| \le t_0 - t\}" />
                <p>初期時刻 <InlineMath math="t = 0" /> での断面 <InlineMath math="B(x_0, t_0)" /> を、<InlineMath math="(x_0, t_0)" /> の<b>依存領域</b>という。また、<InlineMath math="\mathbb{R}^n" /> の集合 <InlineMath math="S" /> に対し、<InlineMath math="\{(x, t) : t \ge 0,\ \operatorname{dist}(x, S) \le t\}" /> を、<InlineMath math="S" /> の<b>影響領域</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (円錐と影響領域)">
                <p><InlineMath math="n = 2" /> とする。点 <InlineMath math="(x_0, t_0) = (0, 2)" /> の依存領域は、原点を中心とする半径 <InlineMath math="2" /> の円板 <InlineMath math="B(0, 2)" /> で、時刻 <InlineMath math="t = 1" /> での円錐 <InlineMath math="K" /> の断面は、半径 <InlineMath math="1" /> の円板である。また、原点 <InlineMath math="S = \{0\}" /> の影響領域の、時刻 <InlineMath math="t = 3" /> での断面は、半径 <InlineMath math="3" /> の円板である。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>点 <InlineMath math="(x_0, t_0) = (0, 2)" /> の依存領域と、後ろ向きの円錐（Example 4.3-1。<InlineMath math="n = 2" /> の円錐を、<InlineMath math="x_1" /> 軸を含む断面で描いた。<InlineMath math="t = 1" /> での断面は半径 <InlineMath math="1" />、<InlineMath math="t = 0" /> では半径 <InlineMath math="2" /> である）</>}>
                <FigP43 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所エネルギーの減少</h2>

            <p className="leading-relaxed">円錐の断面での、局所的なエネルギーが、時間とともに増えないことを示します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (局所エネルギーの非増加)">
                <p><InlineMath math="u \in C^2(\mathbb{R}^n \times [0, T])" /> が <InlineMath math="\partial_t^2u = \Delta u" /> を満たすとする。<InlineMath math="(x_0, t_0)" />（<InlineMath math="t_0 \le T" />）に対し、次で <InlineMath math="e(t)" /> を定める。</p>
                <BlockMath math="e(t) = \frac{1}{2}\int_{B(x_0, t_0 - t)}\bigl(u_t^2 + |\nabla u|^2\bigr)\,dx \qquad (0 \le t \le t_0)" />
                <p>このとき、<InlineMath math="e" /> は、<InlineMath math="[0, t_0]" /> で単調に減少する（非増加である）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>球の半径が <InlineMath math="t_0 - t" /> で、時間とともに縮むことに注意して、微分する。半径の変化による境界項と、積分の中の時間微分から、次を得る。</p>
                <BlockMath math="\begin{aligned}e'(t) &= \int_{B}\bigl(u_tu_{tt} + \nabla u \cdot \nabla u_t\bigr)\,dx \\ &\quad - \frac{1}{2}\int_{\partial B}\bigl(u_t^2 + |\nabla u|^2\bigr)\,dS\end{aligned}" />
                <p>ここで <InlineMath math="B = B(x_0, t_0 - t)" /> である。発散定理により、<InlineMath math="\displaystyle \int_B\nabla u \cdot \nabla u_t\,dx = \int_{\partial B}u_t\,\frac{\partial u}{\partial\nu}\,dS - \int_Bu_t\Delta u\,dx" /> である（<InlineMath math="\nu" /> は外向き単位法線）。<InlineMath math="u_{tt} = \Delta u" /> から、体積積分は打ち消し合い、次を得る。</p>
                <BlockMath math="e'(t) = \int_{\partial B}\Bigl(u_t\frac{\partial u}{\partial\nu} - \frac{1}{2}u_t^2 - \frac{1}{2}|\nabla u|^2\Bigr)\,dS" />
                <p><InlineMath math="\bigl|u_t\,\partial u/\partial\nu\bigr| \le |u_t||\nabla u| \le \dfrac{1}{2}u_t^2 + \dfrac{1}{2}|\nabla u|^2" /> なので、被積分関数は <InlineMath math="0" /> 以下で、<InlineMath math="e'(t) \le 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な解で、局所エネルギーが減ることを確かめます。</p>

            <ContentBox type="example" title="Example 4.3-2 (定在波の局所エネルギー)">
                <p><InlineMath math="n = 1" /> で、<InlineMath math="u(x, t) = \cos x\cos t" /> は、<InlineMath math="u_{tt} = u_{xx}" /> を満たす。<InlineMath math="(x_0, t_0) = (0, \pi/2)" /> とし、<InlineMath math="r = \dfrac{\pi}{2} - t" /> とすると、<InlineMath math="u_t^2 + u_x^2 = \cos^2x\sin^2t + \sin^2x\cos^2t" /> なので、<InlineMath math="\displaystyle e(t) = \dfrac{1}{2}\displaystyle \int_{-r}^r(\cos^2x\sin^2t + \sin^2x\cos^2t)\,dx" /> である。<InlineMath math="t = 0" />（<InlineMath math="r = \pi/2" />）では <InlineMath math="\displaystyle e(0) = \dfrac{1}{2}\int_{-\pi/2}^{\pi/2}\sin^2x\,dx = \dfrac{\pi}{4} \approx 0.785" /> である。<InlineMath math="t = \pi/4" />（<InlineMath math="r = \pi/4" />）では、<InlineMath math="\sin^2t = \cos^2t = \dfrac{1}{2}" /> なので、<InlineMath math="e(\pi/4) = \dfrac{1}{2}\cdot\dfrac{1}{2}\cdot\dfrac{\pi}{2} = \dfrac{\pi}{8} \approx 0.393" /> である。<InlineMath math="t = \pi/2" /> では <InlineMath math="r = 0" /> で <InlineMath math="e = 0" /> なので、<InlineMath math="e" /> は、確かに減少している。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限伝播速度</h2>

            <p className="leading-relaxed">Theorem 4.3-1 から、依存領域の外の初期値は、点 <InlineMath math="(x_0, t_0)" /> での解に影響しないことが、従います。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (有限伝播速度)">
                <p><InlineMath math="u \in C^2(\mathbb{R}^n \times [0, T])" /> が <InlineMath math="\partial_t^2u = \Delta u" /> を満たし、<InlineMath math="B(x_0, t_0)" /> で、<InlineMath math="u(\cdot, 0) = 0" />、<InlineMath math="u_t(\cdot, 0) = 0" /> とする。このとき、円錐 <InlineMath math="K(x_0, t_0)" /> 全体で、<InlineMath math="u = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>仮定より <InlineMath math="e(0) = 0" /> である。<InlineMath math="e \ge 0" /> で非増加（Theorem 4.3-1）なので、<InlineMath math="e(t) = 0" />（<InlineMath math="0 \le t \le t_0" />）で、したがって、<InlineMath math="B(x_0, t_0 - t)" /> で <InlineMath math="u_t = 0" />、<InlineMath math="\nabla u = 0" /> である。<InlineMath math="(x, t) \in K(x_0, t_0)" /> とすると、<InlineMath math="0 \le s \le t" /> のとき <InlineMath math="(x, s) \in K(x_0, t_0)" /> なので、<InlineMath math="u_t(x, s) = 0" /> で、<InlineMath math="u(x, t) = u(x, 0) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、初期値の台（<InlineMath math="0" /> にならない部分の閉包）の言葉で、言い換えます。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (波の到達範囲)">
                <p><InlineMath math="u \in C^2" /> が、<InlineMath math="\partial_t^2u = \Delta u" /> を満たし、初期値 <InlineMath math="u(\cdot, 0)" />、<InlineMath math="u_t(\cdot, 0)" /> が、集合 <InlineMath math="S" /> の外で <InlineMath math="0" /> であるとする。このとき、<InlineMath math="S" /> の影響領域の外、つまり、<InlineMath math="\operatorname{dist}(x, S) > t" /> を満たす <InlineMath math="(x, t)" /> では、<InlineMath math="u(x, t) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\operatorname{dist}(x, S) > t" /> とすると、球 <InlineMath math="B(x, t)" /> は <InlineMath math="S" /> と交わらないので、その上で初期値は <InlineMath math="0" /> である。Theorem 4.3-2（<InlineMath math="(x_0, t_0) = (x, t)" />）により、<InlineMath math="u(x, t) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">伝播速度は、ちょうど <InlineMath math="1" /> で、これ以上に小さくすることはできません。</p>

            <ContentBox type="example" title="Example 4.3-3 (伝播速度の鋭さ)">
                <p><InlineMath math="n = 1" /> とし、<InlineMath math="g = 0" />、<InlineMath math="h \ge 0" /> を、<InlineMath math="(-1, 1)" /> で正で、その外で <InlineMath math="0" /> の滑らかな関数とする。ダランベールの公式（3-5 微分方程式II の Theorem 6.2-1）から、<InlineMath math="\displaystyle u(x, t) = \dfrac{1}{2}\displaystyle \int_{x-t}^{x+t}h(y)\,dy" /> である。<InlineMath math="x > 1" /> のとき、<InlineMath math="[x - t, x + t]" /> が <InlineMath math="(-1, 1)" /> と交わるのは、<InlineMath math="x - t < 1" />、つまり <InlineMath math="t > x - 1" /> のときで、このとき <InlineMath math="u > 0" /> である。したがって、<InlineMath math="u(x, t) > 0" /> となる最初の時刻は、ちょうど <InlineMath math="t = x - 1 = \operatorname{dist}(x, [-1, 1])" /> で、Corollary 4.3-1 の評価は、改善できない。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の結果を、熱方程式と比べて、整理します。</p>

            <ContentBox type="remark" title="無限伝播速度との対比と一般化">
                <p>Corollary 4.3-1 は、熱方程式の性質（解は、<InlineMath math="t > 0" /> で、あらゆる点で正になる）と、鋭い対照をなします。熱方程式の情報は無限の速さで伝わり、波動方程式の情報は、速さ <InlineMath math="1" /> で伝わります。実際の波動方程式 <InlineMath math="u_{tt} = c^2\Delta u" /> では、速さは <InlineMath math="c" /> で、円錐は <InlineMath math="|x - x_0| \le c(t_0 - t)" /> です。</p>
                <p>証明の方法（局所エネルギーの減少）は、係数が変数に依存する、<InlineMath math="u_{tt} = \sum\partial_i(a_{ij}\partial_ju)" /> にも使え、伝播速度は、<InlineMath math="a_{ij}" /> の大きさで決まります。また、この節では、解が <InlineMath math="C^2" /> 級であることを仮定しました。弱解については、近似により、同じ結果が成り立ちます。有界領域では、境界での反射が起こり、円錐の議論は、波が境界に届く前の時間でだけ、そのまま使えます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、局所エネルギーの評価から、波の伝わる速さが 1 以下であることを示しました。次の §4.4 では、空間の次元ごとに、解の公式を具体的に求めます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円錐 <InlineMath math="K(x_0, t_0) = \{|x - x_0| \le t_0 - t\}" /> の断面での局所エネルギー <InlineMath math="e(t)" /> は、非増加である（Theorem 4.3-1）。</li>
                    <li>したがって、依存領域で初期値が <InlineMath math="0" /> ならば、円錐全体で解は <InlineMath math="0" /> で（Theorem 4.3-2）、波は、速さ <InlineMath math="1" /> 以下でしか伝わらない（Corollary 4.3-1）。</li>
                    <li>速さ <InlineMath math="1" /> は、<InlineMath math="n = 1" /> の例で、実際に達成され、改善できない（Example 4.3-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
