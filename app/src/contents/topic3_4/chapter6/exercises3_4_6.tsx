import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_4_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>次の関数のラプラス変換 <InlineMath math="\displaystyle F(s) = \int_0^\infty f(t)e^{-st}dt" /> を求めよ。</p>
                    <p>(1) <InlineMath math="f(t) = 3t^2 - 2e^{-t} + 4" /></p>
                    <p>(2) <InlineMath math="f(t) = e^{-2t}\cos 3t" /></p>
                    <p>(3) <InlineMath math="f(t) = \sin^2t" /></p>
                    <ExerciseSolution>
                        <p>(1) 線形性と <InlineMath math="\mathcal{L}[t^2] = 2/s^3" />、<InlineMath math="\mathcal{L}[e^{-t}] = 1/(s + 1)" />、<InlineMath math="\mathcal{L}[1] = 1/s" /> から</p>
                        <BlockMath math="F(s) = \frac{6}{s^3} - \frac{2}{s + 1} + \frac{4}{s} \qquad (\mathrm{Re}\,s > 0)" />
                        <p>である。</p>
                        <p className="mt-4">(2) <InlineMath math="\mathcal{L}[\cos 3t] = s/(s^2 + 9)" /> と推移法則（Proposition 6.2-3 (1)、<InlineMath math="a = -2" />）から <InlineMath math="F(s) = \frac{s + 2}{(s + 2)^2 + 9}" />（<InlineMath math="\mathrm{Re}\,s > -2" />）である。</p>
                        <p className="mt-4">(3) <InlineMath math="\sin^2t = (1 - \cos 2t)/2" /> なので</p>
                        <BlockMath math="F(s) = \frac{1}{2s} - \frac{s}{2(s^2 + 4)} = \frac{2}{s(s^2 + 4)} \qquad (\mathrm{Re}\,s > 0)" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>次の関数を変換に持つ連続関数（(3) では <InlineMath math="t = 2" /> を除いて連続な関数）を求めよ。<InlineMath math="H" /> は単位ステップ関数である。</p>
                    <p>(1) <InlineMath math="F(s) = \frac{1}{s^2 + 4}" /></p>
                    <p>(2) <InlineMath math="F(s) = \frac{2s + 1}{s(s + 1)}" /></p>
                    <p>(3) <InlineMath math="F(s) = \frac{e^{-2s}}{s - 1}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\mathcal{L}[\sin 2t] = 2/(s^2 + 4)" /> なので <InlineMath math="f(t) = \frac{1}{2}\sin 2t" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\frac{2s + 1}{s(s + 1)} = \frac{1}{s} + \frac{1}{s + 1}" /> なので <InlineMath math="f(t) = 1 + e^{-t}" /> である（ヘヴィサイドの展開定理でも <InlineMath math="P(0)/Q'(0) = 1" />、<InlineMath math="P(-1)/Q'(-1) = (-1)/(-1) = 1" />）。</p>
                        <p className="mt-4">(3) <InlineMath math="1/(s - 1)" /> は <InlineMath math="e^t" /> の変換なので、遅延の推移法則（Proposition 6.2-3 (2)）より <InlineMath math="f(t) = H(t - 2)e^{t-2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p><InlineMath math="F(s) = \frac{3s + 2}{s(s + 2)}" /> とする。初期値定理と最終値定理を用いて <InlineMath math="f(0)" /> と <InlineMath math="\displaystyle \lim_{t\to\infty}f(t)" /> を求め、逆変換 <InlineMath math="f" /> を求めて確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="sF(s) = \frac{3s + 2}{s + 2}" /> は <InlineMath math="s \to \infty" /> で 3、<InlineMath math="s \to +0" /> で 1 に収束する。</p>
                        <p className="mt-4">部分分数分解 <InlineMath math="F(s) = \frac{1}{s} + \frac{2}{s + 2}" /> より <InlineMath math="f(t) = 1 + 2e^{-2t}" /> である。<InlineMath math="f(0) = 3" />、<InlineMath math="f(t) \to 1" /> であり、一致する。<InlineMath math="f' = -4e^{-2t}" /> は可積分なので、最終値定理（Proposition 6.2-4 (2)）の仮定は満たされている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>ラプラス変換を用いて、初期値問題 <InlineMath math="y'' + 4y = 8" />、<InlineMath math="y(0) = 0" />、<InlineMath math="y'(0) = 2" /> を解け。</p>
                    <ExerciseSolution>
                        <p>変換すると <InlineMath math="s^2Y - 0\cdot s - 2 + 4Y = 8/s" /> なので</p>
                        <BlockMath math="Y = \frac{2}{s^2 + 4} + \frac{8}{s(s^2 + 4)} = \frac{2}{s^2 + 4} + \frac{2}{s} - \frac{2s}{s^2 + 4}" />
                        <p>である。逆変換して</p>
                        <BlockMath math="y(t) = \sin 2t + 2 - 2\cos 2t" />
                        <p>を得る。検算：<InlineMath math="y(0) = 0" />、<InlineMath math="y'(t) = 2\cos 2t + 4\sin 2t" /> より <InlineMath math="y'(0) = 2" />、<InlineMath math="y'' = -4\sin 2t + 8\cos 2t" /> より <InlineMath math="y'' + 4y = 8" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>ラプラス変換を用いて、連立方程式 <InlineMath math="x' = 3x - 2y" />、<InlineMath math="y' = 2x - 2y" />、<InlineMath math="x(0) = 1" />、<InlineMath math="y(0) = 0" /> を解け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = \begin{pmatrix} 3 & -2 \\ 2 & -2 \end{pmatrix}" /> とすると <InlineMath math="\det(sI - A) = (s - 3)(s + 2) + 4 = (s - 2)(s + 1)" /> であり、Proposition 6.4-2 より</p>
                        <BlockMath math="\begin{pmatrix} X \\ Y \end{pmatrix} = \frac{1}{(s - 2)(s + 1)}\begin{pmatrix} s + 2 & -2 \\ 2 & s - 3 \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix}" />
                        <p>である。部分分数分解すると</p>
                        <BlockMath math="X = \frac{4/3}{s - 2} - \frac{1/3}{s + 1}, \qquad Y = \frac{2/3}{s - 2} - \frac{2/3}{s + 1}" />
                        <p>なので</p>
                        <BlockMath math="x(t) = \frac{4}{3}e^{2t} - \frac{1}{3}e^{-t}, \qquad y(t) = \frac{2}{3}\big(e^{2t} - e^{-t}\big)" />
                        <p>である。検算：<InlineMath math="x(0) = 1" />、<InlineMath math="y(0) = 0" />、<InlineMath math="3x - 2y = \frac{8}{3}e^{2t} + \frac{1}{3}e^{-t} = x'" />、<InlineMath math="2x - 2y = \frac{4}{3}e^{2t} + \frac{2}{3}e^{-t} = y'" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>指数位数の連続関数 <InlineMath math="y" /> で、すべての <InlineMath math="t \ge 0" /> について</p>
                    <BlockMath math="y(t) + \int_0^t(t - \tau)\,y(\tau)\,d\tau = 1" />
                    <p>を満たすものを求めよ。また、それが実際に方程式を満たすことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>積分項は <InlineMath math="t" /> と <InlineMath math="y" /> の畳み込みなので、畳み込み定理（Theorem 6.2-1）と <InlineMath math="\mathcal{L}[t] = 1/s^2" /> より</p>
                        <BlockMath math="Y + \frac{Y}{s^2} = \frac{1}{s}" />
                        <p>である。よって <InlineMath math="Y = \frac{s}{s^2 + 1}" /> であり、レルヒの定理（Proposition 6.1-1）と連続性から <InlineMath math="y(t) = \cos t" /> に限る。</p>
                        <p className="mt-4">検算：部分積分により <InlineMath math="\displaystyle \int_0^t(t - \tau)\cos\tau\,d\tau = \big[(t - \tau)\sin\tau\big]_0^t + \int_0^t\sin\tau\,d\tau = 1 - \cos t" /> なので、左辺は <InlineMath math="\cos t + 1 - \cos t = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>入力 <InlineMath math="u" />、出力 <InlineMath math="y" /> のシステム <InlineMath math="y'' + 3y' + 2y = u" />（初期値 0）について、次に答えよ。</p>
                    <p>(1) 伝達関数 <InlineMath math="G" /> とインパルス応答 <InlineMath math="g" /> を求め、BIBO 安定かどうかを判定せよ。また <InlineMath math="\|g\|_1" /> を求めよ。</p>
                    <p>(2) 単位ステップ入力 <InlineMath math="u = H" /> に対する出力を求め、その定常値が <InlineMath math="G(0)" /> に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="G(s) = \frac{1}{s^2 + 3s + 2} = \frac{1}{s + 1} - \frac{1}{s + 2}" /> なので <InlineMath math="g(t) = e^{-t} - e^{-2t}" /> である。極 <InlineMath math="-1" />、<InlineMath math="-2" /> の実部は負なので、Theorem 6.5-1 より BIBO 安定である。<InlineMath math="t \ge 0" /> で <InlineMath math="g \ge 0" /> なので <InlineMath math="\displaystyle \|g\|_1 = \int_0^\infty(e^{-t} - e^{-2t})dt = 1 - \frac{1}{2} = \frac{1}{2}" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="Y = \frac{1}{s(s + 1)(s + 2)}" /> であり、ヘヴィサイドの展開定理（<InlineMath math="Q' = 3s^2 + 6s + 2" />）から</p>
                        <BlockMath math="y(t) = \frac{1}{2} - e^{-t} + \frac{1}{2}e^{-2t}" />
                        <p>である。<InlineMath math="t \to \infty" /> で <InlineMath math="y \to 1/2 = G(0)" /> である。<InlineMath math="y' = g \ge 0" /> より <InlineMath math="y" /> は単調増加で <InlineMath math="0 \le y < 1/2" /> であり、BIBO の評価 <InlineMath math="\sup|y| \le \|g\|_1\sup|u| = 1/2" /> とも整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="f" /> を <InlineMath math="[0, \infty)" /> 上の連続関数で、指数位数 <InlineMath math="\alpha" /> であり、<InlineMath math="f(t)/t" /> が <InlineMath math="0 < t \le 1" /> で有界であるとする。実数 <InlineMath math="s > \alpha" /> について、次を証明せよ。</p>
                    <BlockMath math="\mathcal{L}\Big[\frac{f(t)}{t}\Big](s) = \int_s^\infty F(u)\,du" />
                    <p>さらに、これを用いて <InlineMath math="\mathcal{L}[\sin t/t](s) = \arctan(1/s)" />（<InlineMath math="s > 0" />）を示せ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（絶対可積分性）</b>：<InlineMath math="|f(t)| \le Me^{\alpha t}" />、<InlineMath math="0 < t \le 1" /> で <InlineMath math="|f(t)/t| \le K" /> とする。<InlineMath math="s > \alpha" /> のとき、トネリの定理より</p>
                        <BlockMath math="\begin{aligned} &\int_s^\infty\!\!\int_0^\infty|f(t)|e^{-ut}\,dt\,du \\ &\quad= \int_0^\infty\frac{|f(t)|}{t}e^{-st}\,dt \end{aligned}" />
                        <p>である。右辺は <InlineMath math="0 < t \le 1" /> で <InlineMath math="Ke^{|s|}" /> 以下、<InlineMath math="t > 1" /> で <InlineMath math="Me^{(\alpha - s)t}" /> 以下の関数の積分なので有限である。</p>
                        <p className="mt-4"><b>Step 2（積分順序の交換）</b>：Step 1 よりフビニの定理が使え、</p>
                        <BlockMath math="\begin{aligned} \int_s^\infty F(u)\,du &= \int_0^\infty f(t)\int_s^\infty e^{-ut}\,du\,dt \\ &= \int_0^\infty\frac{f(t)}{t}e^{-st}\,dt \end{aligned}" />
                        <p>である（<InlineMath math="t > 0" /> で <InlineMath math="\displaystyle \int_s^\infty e^{-ut}du = e^{-st}/t" />）。</p>
                        <p className="mt-4"><b>Step 3（応用）</b>：<InlineMath math="f(t) = \sin t" /> は指数位数 0 で、<InlineMath math="|\sin t/t| \le 1" /> である。<InlineMath math="s > 0" /> で</p>
                        <BlockMath math="\mathcal{L}\Big[\frac{\sin t}{t}\Big](s) = \int_s^\infty\frac{du}{u^2 + 1} = \frac{\pi}{2} - \arctan s = \arctan\frac{1}{s}" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="T > 0" /> とし、<InlineMath math="f" /> を <InlineMath math="[0, \infty)" /> 上の局所可積分関数で、すべての <InlineMath math="t \ge 0" /> について <InlineMath math="f(t + T) = f(t)" /> を満たすとする。</p>
                    <p>(1) <InlineMath math="\mathrm{Re}\,s > 0" /> で <InlineMath math="F(s)" /> は絶対収束し、次が成り立つことを証明せよ。</p>
                    <BlockMath math="F(s) = \frac{1}{1 - e^{-sT}}\int_0^Tf(t)e^{-st}\,dt" />
                    <p>(2) <InlineMath math="T = 2" /> で、<InlineMath math="0 \le t < 1" /> では <InlineMath math="f = 1" />、<InlineMath math="1 \le t < 2" /> では <InlineMath math="f = -1" /> となる矩形波について、<InlineMath math="F(s) = \frac{1}{s}\tanh\frac{s}{2}" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（絶対収束）</b>：<InlineMath math="\displaystyle c = \int_0^T|f|" /> とし、<InlineMath math="\sigma = \mathrm{Re}\,s > 0" /> とする。周期性から</p>
                        <BlockMath math="\begin{aligned} \int_{nT}^{(n+1)T}|f(t)|e^{-\sigma t}\,dt &\le e^{-\sigma nT}\int_0^T|f(\tau)|\,d\tau \\ &= ce^{-\sigma nT} \end{aligned}" />
                        <p>であり、<InlineMath math="\displaystyle \sum_nce^{-\sigma nT} < \infty" /> なので <InlineMath math="\displaystyle \int_0^\infty|f|e^{-\sigma t} < \infty" /> である。</p>
                        <p className="mt-4"><b>Step 2（区間ごとの和）</b>：絶対収束するので、積分を区間 <InlineMath math="[nT, (n+1)T]" /> の和に分けられる。<InlineMath math="t = \tau + nT" /> と置換し、周期性 <InlineMath math="f(\tau + nT) = f(\tau)" /> を使うと</p>
                        <BlockMath math="F(s) = \sum_{n=0}^{\infty}e^{-snT}\int_0^Tf(\tau)e^{-s\tau}\,d\tau" />
                        <p>である。<InlineMath math="|e^{-sT}| = e^{-\sigma T} < 1" /> なので、等比級数の和 <InlineMath math="\displaystyle \sum_n e^{-snT} = 1/(1 - e^{-sT})" /> から (1) を得る。</p>
                        <p className="mt-4"><b>Step 3（矩形波）</b>：</p>
                        <BlockMath math="\begin{aligned} \int_0^2f(t)e^{-st}\,dt &= \frac{1 - e^{-s}}{s} - \frac{e^{-s} - e^{-2s}}{s} \\ &= \frac{(1 - e^{-s})^2}{s} \end{aligned}" />
                        <p>なので、<InlineMath math="1 - e^{-2s} = (1 - e^{-s})(1 + e^{-s})" /> を使って</p>
                        <BlockMath math="\begin{aligned} F(s) &= \frac{1 - e^{-s}}{s(1 + e^{-s})} \\ &= \frac{1}{s}\cdot\frac{e^{s/2} - e^{-s/2}}{e^{s/2} + e^{-s/2}} = \frac{1}{s}\tanh\frac{s}{2} \end{aligned}" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="G" /> を厳密にプロパーな有理関数で、すべての極の実部が負であるとし、<InlineMath math="g = \mathcal{L}^{-1}[G]" /> とする。実数 <InlineMath math="\omega" /> について、入力 <InlineMath math="u(t) = e^{i\omega t}" /> に対する出力 <InlineMath math="y = g * u" /> が</p>
                    <BlockMath math="y(t) - G(i\omega)e^{i\omega t} \to 0 \qquad (t \to \infty)" />
                    <p>を満たすことを証明せよ（<InlineMath math="G(i\omega)" /> を<b>周波数応答</b>という）。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（出力の変換）</b>：<InlineMath math="g" /> は連続で指数位数であり（Proposition 6.3-1）、<InlineMath math="\mathcal{L}[u] = 1/(s - i\omega)" />（<InlineMath math="\mathrm{Re}\,s > 0" />）なので、畳み込み定理より十分大きな <InlineMath math="\mathrm{Re}\,s" /> で</p>
                        <BlockMath math="Y(s) = \frac{G(s)}{s - i\omega}" />
                        <p>である。極の実部はすべて負なので <InlineMath math="i\omega" /> は <InlineMath math="G" /> の極でなく、<InlineMath math="G(i\omega)" /> は有限である。</p>
                        <p className="mt-4"><b>Step 2（分解）</b>：<InlineMath math="R(s) = \frac{G(s) - G(i\omega)}{s - i\omega}" /> とおくと</p>
                        <BlockMath math="Y(s) = \frac{G(i\omega)}{s - i\omega} + R(s)" />
                        <p>である。<InlineMath math="R" /> の分子は <InlineMath math="s = i\omega" /> で 0 になるので、<InlineMath math="R" /> は <InlineMath math="i\omega" /> で除去可能な特異点を持つだけで、その極は <InlineMath math="G" /> の極に含まれる。また <InlineMath math="s \to \infty" /> で <InlineMath math="G(s) \to 0" /> なので <InlineMath math="R(s) \to 0" /> であり、<InlineMath math="R" /> は厳密にプロパーな有理関数である。</p>
                        <p className="mt-4"><b>Step 3（逆変換と極限）</b>：Proposition 6.3-1 より、<InlineMath math="r = \mathcal{L}^{-1}[R]" /> は <InlineMath math="R" /> の極 <InlineMath math="s_k" />（<InlineMath math="\mathrm{Re}\,s_k < 0" />）についての <InlineMath math="(\text{多項式})\times e^{s_kt}" /> の和なので、<InlineMath math="t \to \infty" /> で 0 に収束する。<InlineMath math="y" /> と <InlineMath math="G(i\omega)e^{i\omega t} + r(t)" /> はともに連続で同じ変換を持つので、レルヒの定理より一致する。よって <InlineMath math="y(t) - G(i\omega)e^{i\omega t} = r(t) \to 0" /> である。</p>
                        <p className="mt-4">（注）<InlineMath math="G" /> が実係数なら、実部を取ることで、入力 <InlineMath math="\cos\omega t" /> に対する定常出力は <InlineMath math="|G(i\omega)|\cos(\omega t + \arg G(i\omega))" /> となる。振幅は <InlineMath math="|G(i\omega)|" /> 倍になり、位相は <InlineMath math="\arg G(i\omega)" /> だけずれる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
