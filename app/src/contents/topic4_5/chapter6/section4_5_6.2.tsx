import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StrongDualityAndSlater() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">弱双対定理の不等式は、いつ等式になるでしょうか。鍵は、制約を少し動かしたときの最適値の変化を調べることです。この関数の劣勾配が、双対問題の解になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2つの最適値の差を双対ギャップといいます。差がなければ、双対問題を解くことで、もとの問題の値がわかります。凸性と、定義域が適切に交わるという条件が、これを保証します。</p>
            <p className="leading-relaxed">弱双対定理の次の問題は、この差が消える条件を見つけることです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">フェンシェルの強双対定理</h2>

            <ContentBox type="theorem" title="Theorem 6.2-1 (フェンシェル＝ロッカフェラーの双対定理)">
                <p><InlineMath math="Ax_0 \in \mathrm{ri}(\mathrm{dom}\,g)" /> となる <InlineMath math="x_0 \in \mathrm{ri}(\mathrm{dom}\,f)" /> があるとする。このとき <InlineMath math="p = d" /> である。さらに <InlineMath math="p" /> が有限ならば、双対問題は最適解をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>摂動（せつどう）した問題の値</p>
                <BlockMath math="v(u) = \inf_x\bigl(f(x) + g(Ax + u)\bigr)" />
                <p>を考える。Proposition 3.3-2 (3) より <InlineMath math="v" /> は凸で、<InlineMath math="v(0) = p" /> である。<InlineMath math="\mathrm{dom}\,v = \mathrm{dom}\,g - A(\mathrm{dom}\,f)" /> なので、Theorem 1.4-3 より</p>
                <BlockMath math="\mathrm{ri}(\mathrm{dom}\,v) = \mathrm{ri}(\mathrm{dom}\,g) - A\,\mathrm{ri}(\mathrm{dom}\,f)" />
                <p>となり、仮定はこれが <InlineMath math="0" /> を含むことを意味する。<InlineMath math="p = -\infty" /> ならば弱双対定理より <InlineMath math="d = -\infty" /> である。<InlineMath math="p" /> が有限ならば、Proposition 3.3-1 より <InlineMath math="v" /> は真なので、Theorem 4.1-1 より <InlineMath math="s \in \partial v(0)" /> がある。<InlineMath math="v(u) \ge p + \langle s, u\rangle" /> より、すべての <InlineMath math="x" /> と <InlineMath math="w = Ax + u" /> で</p>
                <BlockMath math="f(x) + g(w) - \langle s, w - Ax\rangle \ge p" />
                <p>である。左辺の下限は <InlineMath math="-f^*(-A^\top s) - g^*(s)" /> なので、<InlineMath math="y = -s" /> とおくと双対の目的値が <InlineMath math="p" /> 以上になる。弱双対定理と合わせて、<InlineMath math="y" /> は最適解で <InlineMath math="d = p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">統計や信号処理で使われる問題に適用してみます。</p>

            <ContentBox type="example" title="Example 6.2-1 (ラッソの双対)">
                <p><InlineMath math="\|Ax - b\|^2/2 + \lambda\|x\|_1" /> の最小化では、<InlineMath math="f = \lambda\|\cdot\|_1" />、<InlineMath math="g(w) = \|w - b\|^2/2" /> はともに全体で有限なので、仮定は成り立つ。<InlineMath math="f^* = \delta_{\{\|z\|_\infty\le\lambda\}}" />、<InlineMath math="g^*(v) = \|v\|^2/2 + \langle b, v\rangle" /> なので、双対問題は</p>
                <BlockMath math="\max_{\|A^\top y\|_\infty\le\lambda}\Bigl(\langle b, y\rangle - \frac12\|y\|^2\Bigr)" />
                <p>である。これは <InlineMath math="b" /> を凸多面体に射影する問題にほかならない。</p>
            </ContentBox>
            <p className="leading-relaxed">仮定がないと、双対ギャップが残ったり、双対の解が存在しなかったりすることがあります。<InlineMath math="f(x) = -\sqrt{x}" />（<InlineMath math="x \ge 0" />）、<InlineMath math="g = \delta_{\{0\}}" /> では <InlineMath math="p = 0" /> ですが、双対の上限は達成されません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ラッソの双対では、制約が最大値ノルムの形で現れました。解では、残差と各列の内積の絶対値が正則化の係数を超えません。この条件から、解の成分が <InlineMath math="0" /> になる仕組みが読み取れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">和の共役</h2>
            <p className="leading-relaxed">双対定理を <InlineMath math="A = I" /> の場合に使うと、和の共役の公式が得られます。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (和の共役)">
                <p><InlineMath math="\mathrm{ri}(\mathrm{dom}\,f) \cap \mathrm{ri}(\mathrm{dom}\,g) \ne \emptyset" /> ならば、次が成り立ち、右辺の下限は（有限なら）達成される。</p>
                <BlockMath math="(f + g)^* = f^* \mathbin{\square} g^*" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s" /> を固定し、<InlineMath math="f_s = f - \langle s, \cdot\rangle" /> とする。<InlineMath math="f_s^*(y) = f^*(y + s)" /> である。Theorem 6.2-1 より</p>
                <BlockMath math="\begin{aligned} -(f+g)^*(s) &= \inf_x\,(f_s(x) + g(x)) \\ &= \max_y\,\bigl(-f^*(y+s) - g^*(-y)\bigr) \end{aligned}" />
                <p>である。<InlineMath math="u = y + s" /> とおくと、<InlineMath math="\displaystyle (f+g)^*(s) = \min_u (f^*(u) + g^*(s - u))" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">和の共役の公式は、下限畳み込みと和が双対の関係にあることの、もう一方の向きです。条件がないと閉包が必要になりますが、交わりの条件の下では下限が達成されます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">スレーターの条件</h2>
            <p className="leading-relaxed">不等式制約をもつ通常の凸計画にも、同じ方法が使えます。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (凸計画とスレーターの条件)">
                <p><InlineMath math="f_0, f_1, \ldots, f_m" /> を <InlineMath math="\mathbb{R}^n" /> 上の有限な凸関数、<InlineMath math="B" /> を <InlineMath math="k \times n" /> 行列、<InlineMath math="c \in \mathbb{R}^k" /> とする。<InlineMath math="f_i(x) \le 0" />（<InlineMath math="1 \le i \le m" />）、<InlineMath math="Bx = c" /> のもとで <InlineMath math="f_0" /> を最小にする問題を<b>凸計画問題（convex program）</b>という。<InlineMath math="f_i(\hat{x}) < 0" />（<InlineMath math="1 \le i \le m" />）、<InlineMath math="B\hat{x} = c" /> を満たす <InlineMath math="\hat{x}" /> があるとき、<b>スレーターの条件（Slater's condition）</b>が成り立つという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (条件が成り立たない例)">
                <p>制約 <InlineMath math="x^2 \le 0" /> を満たすのは <InlineMath math="x = 0" /> だけで、<InlineMath math="x^2 < 0" /> となる点はないので、スレーターの条件は成り立たない。制約 <InlineMath math="x^2 \le 1" /> では <InlineMath math="\hat{x} = 0" /> がある。</p>
            </ContentBox>
            <p className="leading-relaxed">この条件があれば、制約を「価格」に置き換えて、制約なしの問題にできます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (乗数の存在)">
                <p>凸計画問題がスレーターの条件を満たし、最適値 <InlineMath math="p" /> が有限とする。このとき <InlineMath math="\lambda \in \mathbb{R}^m_+" /> と <InlineMath math="\nu \in \mathbb{R}^k" /> で、次を満たすものがある。</p>
                <BlockMath math="p = \inf_x\Bigl(f_0(x) + \sum_i\lambda_if_i(x) + \langle\nu, Bx - c\rangle\Bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(u, w) \in \mathbb{R}^m \times \mathbb{R}^k" /> に対し、<InlineMath math="f_i(x) \le u_i" />、<InlineMath math="Bx - c = w" /> のもとでの <InlineMath math="f_0" /> の下限を <InlineMath math="v(u, w)" /> とする。<InlineMath math="v" /> は凸の周辺関数で、<InlineMath math="v(0,0) = p" /> である。<InlineMath math="\mathrm{dom}\,v" /> は <InlineMath math="\mathbb{R}^m \times (\mathrm{Im}\,B - c)" /> に含まれる。<InlineMath math="w \in \mathrm{Im}\,B" /> が小さいとき、<InlineMath math="Bx - c = w" /> となる <InlineMath math="x" /> を <InlineMath math="\hat{x}" /> の近くにとれるので、<InlineMath math="f_i(x) < u_i" /> が小さい <InlineMath math="u" /> で成り立つ。よって <InlineMath math="(0,0) \in \mathrm{ri}(\mathrm{dom}\,v)" /> である。Proposition 3.3-1 と Theorem 4.1-1 より <InlineMath math="(-\lambda, -\nu) \in \partial v(0,0)" /> がある。<InlineMath math="v" /> は <InlineMath math="u" /> について単調非増加なので、<InlineMath math="\lambda \ge 0" /> である。任意の <InlineMath math="x" /> に対し <InlineMath math="u_i = f_i(x)" />、<InlineMath math="w = Bx - c" /> とすると</p>
                <BlockMath math="\begin{aligned} f_0(x) &\ge v(u, w) \\ &\ge p - \langle\lambda, u\rangle - \langle\nu, w\rangle \end{aligned}" />
                <p>である。よって右辺の下限は <InlineMath math="p" /> 以上である。逆の不等式は、実行可能な <InlineMath math="x" /> で <InlineMath math="\lambda_if_i(x) \le 0" /> であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="感度の解釈">
                <p><InlineMath math="(-\lambda, -\nu)" /> は、最適値関数 <InlineMath math="v" /> の劣勾配です。つまり乗数 <InlineMath math="\lambda_i" /> は、第 <InlineMath math="i" /> 制約をゆるめたときに最適値が下がる速さを表します。線形計画で述べた影の価格が、凸計画全体に広がりました。</p>
            </ContentBox>
            <p className="leading-relaxed">強双対性は、解の存在と特徴づけの両方に使える道具です。次節では、制約の関数を直接扱うラグランジュの定式化と比べます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>相対的内部の条件のもとで、双対ギャップは <InlineMath math="0" /> で双対解が存在する（Theorem 6.2-1）。</li>
                    <li>同じ条件で、和の共役は共役の下限畳み込みになる（Corollary 6.2-1）。</li>
                    <li>凸計画では、スレーターの条件のもとで乗数が存在する（Theorem 6.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
