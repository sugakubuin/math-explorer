import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_13_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>道の結合 <InlineMath math="\gamma * \delta" /> の定義を述べよ。また、<InlineMath math="\mathbb{R}^2" /> の道 <InlineMath math="\gamma(t) = (t, 0)" />、<InlineMath math="\delta(t) = (1, t)" /> について、<InlineMath math="(\gamma * \delta)(1/4)" />、<InlineMath math="(\gamma * \delta)(1/2)" />、<InlineMath math="(\gamma * \delta)(3/4)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma(1) = \delta(0)" /> を満たす道に対し、<InlineMath math="(\gamma * \delta)(t) = \gamma(2t)" />（<InlineMath math="0 \leqq t \leqq 1/2" />）、<InlineMath math="\delta(2t - 1)" />（<InlineMath math="1/2 \leqq t \leqq 1" />）と定める（Definition 2.1-2）。</p>
                        <p className="mt-4"><InlineMath math="\gamma(1) = (1, 0) = \delta(0)" /> であり、</p>
                        <BlockMath math="\begin{aligned} (\gamma * \delta)(1/4) &= \gamma(1/2) = (1/2, 0), \\ (\gamma * \delta)(1/2) &= \gamma(1) = (1, 0), \\ (\gamma * \delta)(3/4) &= \delta(1/2) = (1, 1/2) \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>基本群 <InlineMath math="\pi_1(X, x_0)" /> の定義を述べよ。また、<InlineMath math="X \subset \mathbb{R}^n" /> が凸集合ならば、<InlineMath math="\pi_1(X, x_0)" /> は自明群であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_0" /> を基点とするループの道ホモトピー類全体に、道の結合から定まる積を入れた群を、基本群という（Definition 2.2-2、Theorem 2.2-1）。</p>
                        <p className="mt-4"><InlineMath math="\gamma" /> を <InlineMath math="x_0" /> のループとする。<InlineMath math="F(t, s) = (1 - s)\gamma(t) + s x_0" /> は、<InlineMath math="X" /> が凸であるから <InlineMath math="X" /> の点で、連続である。<InlineMath math="F(t, 0) = \gamma(t)" />、<InlineMath math="F(t, 1) = x_0" />、<InlineMath math="F(0, s) = F(1, s) = x_0" /> であるから、<InlineMath math="\gamma \simeq_p c_{x_0}" /> である。したがって <InlineMath math="\pi_1(X, x_0) = 1" /> である（Example 2.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>連続写像 <InlineMath math="f : (X, x_0) \to (Y, y_0)" />、<InlineMath math="g : (Y, y_0) \to (Z, z_0)" /> に対し、<InlineMath math="(g \circ f)_* = g_* \circ f_*" /> を示せ。さらに、同相写像 <InlineMath math="h : (X, x_0) \to (Y, y_0)" /> が、基本群の同型 <InlineMath math="h_*" /> を導くことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_*[\gamma] = [f \circ \gamma]" /> であるから、<InlineMath math="(g \circ f)_*[\gamma] = [(g \circ f) \circ \gamma] = [g \circ (f \circ \gamma)] = g_*(f_*[\gamma])" /> である。また <InlineMath math="(\mathrm{id}_X)_* = \mathrm{id}" /> である（Proposition 2.2-3）。</p>
                        <p className="mt-4"><InlineMath math="h" /> の逆写像 <InlineMath math="h^{-1}" /> について、<InlineMath math="(h^{-1})_* \circ h_* = (h^{-1} \circ h)_* = (\mathrm{id}_X)_* = \mathrm{id}" /> で、同様に <InlineMath math="h_* \circ (h^{-1})_* = \mathrm{id}" /> であるから、<InlineMath math="h_*" /> は同型写像である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>道 <InlineMath math="\gamma : I \to X" /> と、連続写像 <InlineMath math="\varphi : I \to I" />（<InlineMath math="\varphi(0) = 0" />、<InlineMath math="\varphi(1) = 1" />）に対し、<InlineMath math="\gamma \circ \varphi \simeq_p \gamma" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F(t, s) = \gamma\bigl((1 - s)\varphi(t) + s t\bigr)" /> とおく。<InlineMath math="(1 - s)\varphi(t) + st \in I" /> であるから <InlineMath math="F" /> は連続で、<InlineMath math="F(t, 0) = \gamma(\varphi(t))" />、<InlineMath math="F(t, 1) = \gamma(t)" /> である。<InlineMath math="F(0, s) = \gamma(0)" />、<InlineMath math="F(1, s) = \gamma(1)" /> であるから、端点が固定される。したがって <InlineMath math="\gamma \circ \varphi \simeq_p \gamma" /> である（Lemma 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>道 <InlineMath math="\gamma" /> と、その逆道 <InlineMath math="\bar{\gamma}(t) = \gamma(1 - t)" /> について、<InlineMath math="\gamma * \bar{\gamma} \simeq_p c_{\gamma(0)}" /> であることを、道ホモトピーを具体的に書いて示せ。</p>
                    <ExerciseSolution>
                        <BlockMath math="F(t, s) = \begin{cases} \gamma\bigl(2t(1 - s)\bigr) & (0 \leqq t \leqq 1/2) \\ \gamma\bigl((2 - 2t)(1 - s)\bigr) & (1/2 \leqq t \leqq 1) \end{cases}" />
                        <p>とおく。<InlineMath math="t = 1/2" /> では、両式とも <InlineMath math="\gamma(1 - s)" /> であるから、<InlineMath math="F" /> は連続である（閉集合上の貼り合わせ）。<InlineMath math="s = 0" /> では <InlineMath math="F(t, 0) = (\gamma * \bar{\gamma})(t)" />、<InlineMath math="s = 1" /> では <InlineMath math="F(t, 1) = \gamma(0)" /> である。<InlineMath math="F(0, s) = \gamma(0)" />、<InlineMath math="F(1, s) = \gamma(0)" /> であるから、端点は固定される。したがって <InlineMath math="\gamma * \bar{\gamma} \simeq_p c_{\gamma(0)}" /> である（Proposition 2.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>基点を保つ連続写像 <InlineMath math="f, g : (X, x_0) \to (Y, y_0)" /> が、基点を動かさないホモトピー（<InlineMath math="H(x_0, t) = y_0" />）で結ばれているとき、<InlineMath math="f_* = g_*" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H : X \times [0, 1] \to Y" /> を、<InlineMath math="H(x, 0) = f(x)" />、<InlineMath math="H(x, 1) = g(x)" />、<InlineMath math="H(x_0, t) = y_0" /> を満たすホモトピーとする。<InlineMath math="x_0" /> のループ <InlineMath math="\gamma" /> に対し、<InlineMath math="K(t, s) = H(\gamma(t), s)" /> は連続で、<InlineMath math="K(t, 0) = f(\gamma(t))" />、<InlineMath math="K(t, 1) = g(\gamma(t))" />、<InlineMath math="K(0, s) = K(1, s) = H(x_0, s) = y_0" /> である。したがって <InlineMath math="f \circ \gamma \simeq_p g \circ \gamma" /> で、<InlineMath math="f_*[\gamma] = g_*[\gamma]" /> である（Proposition 2.3-1 の特別な場合）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="X" /> が単連結であるとき、<InlineMath math="x_0" /> から <InlineMath math="x_1" /> への 2 つの道 <InlineMath math="\gamma, \delta" /> は、道ホモトピックであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma * \bar{\delta}" /> は <InlineMath math="x_0" /> のループで、<InlineMath math="\pi_1(X, x_0) = 1" /> であるから <InlineMath math="\gamma * \bar{\delta} \simeq_p c_{x_0}" /> である。両辺の右から <InlineMath math="\delta" /> を結合すると、</p>
                        <BlockMath math="\gamma \simeq_p \gamma * (\bar{\delta} * \delta) \simeq_p (\gamma * \bar{\delta}) * \delta \simeq_p c_{x_0} * \delta \simeq_p \delta" />
                        <p>である（Proposition 2.2-2 の (1)〜(4)）。したがって <InlineMath math="\gamma \simeq_p \delta" /> である（Proposition 2.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="A \subset X" />、<InlineMath math="r : X \to A" /> をレトラクション、<InlineMath math="i : A \to X" /> を包含写像、<InlineMath math="a_0 \in A" /> とする。<InlineMath math="i_* : \pi_1(A, a_0) \to \pi_1(X, a_0)" /> が単射で、<InlineMath math="r_*" /> が全射であることを証明せよ。また、<InlineMath math="X" /> が単連結ならば <InlineMath math="A" /> も単連結であることを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="r \circ i = \mathrm{id}_A" /> であるから、<InlineMath math="r_* \circ i_* = \mathrm{id}" /> である（Proposition 2.2-3）。したがって、<InlineMath math="i_*" /> は単射で、<InlineMath math="r_*" /> は全射である。</p>
                        <p className="mt-4"><InlineMath math="X" /> が単連結とする。<InlineMath math="A" /> が弧状連結であることは、<InlineMath math="a, a' \in A" /> を結ぶ <InlineMath math="X" /> の道 <InlineMath math="\gamma" /> に対し、<InlineMath math="r \circ \gamma" /> が <InlineMath math="A" /> の中で <InlineMath math="r(a) = a" /> と <InlineMath math="a'" /> を結ぶことからわかる。また、<InlineMath math="\pi_1(A, a_0)" /> は、単射 <InlineMath math="i_*" /> により、<InlineMath math="\pi_1(X, a_0) = 1" /> の部分群と同型であるから自明である。よって <InlineMath math="A" /> は単連結である（Proposition 2.2-4）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>位相群 <InlineMath math="G" />（単位元 <InlineMath math="e" />、積 <InlineMath math="\cdot" />）の基本群 <InlineMath math="\pi_1(G, e)" /> は可換であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>ループ <InlineMath math="f, g" /> に対し、<InlineMath math="(f \cdot g)(t) = f(t) \cdot g(t)" /> はループである。<InlineMath math="c" /> を <InlineMath math="e" /> での定値ループとする。</p>
                        <p className="mt-4">道ホモトピー <InlineMath math="f * c \simeq_p f" />、<InlineMath math="c * g \simeq_p g" /> の、点ごとの積をとると、道ホモトピー <InlineMath math="(f * c) \cdot (c * g) \simeq_p f \cdot g" /> を得る。一方、<InlineMath math="t \leqq 1/2" /> では <InlineMath math="f(2t) \cdot e = f(2t)" />、<InlineMath math="t \geqq 1/2" /> では <InlineMath math="e \cdot g(2t - 1) = g(2t - 1)" /> であるから、<InlineMath math="(f * c) \cdot (c * g) = f * g" /> である。よって <InlineMath math="f * g \simeq_p f \cdot g" /> である。</p>
                        <p className="mt-4">同様に、<InlineMath math="(c * f) \cdot (g * c)" /> は、<InlineMath math="t \leqq 1/2" /> で <InlineMath math="g(2t)" />、<InlineMath math="t \geqq 1/2" /> で <InlineMath math="f(2t - 1)" /> であるから、<InlineMath math="g * f" /> に等しい。<InlineMath math="c * f \simeq_p f" />、<InlineMath math="g * c \simeq_p g" /> から、<InlineMath math="g * f \simeq_p f \cdot g" /> である。したがって <InlineMath math="f * g \simeq_p g * f" /> で、<InlineMath math="[f][g] = [g][f]" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="X" /> を弧状連結とし、<InlineMath math="\gamma, \delta" /> を <InlineMath math="x_0" /> から <InlineMath math="x_1" /> への道とする。基点変更の同型 <InlineMath math="\varphi_\gamma : \pi_1(X, x_0) \to \pi_1(X, x_1)" /> を <InlineMath math="\varphi_\gamma[f] = [\bar{\gamma} * f * \gamma]" /> で定める。<InlineMath math="\varphi_\gamma = \varphi_\delta" /> が成り立つことは、<InlineMath math="[\gamma * \bar{\delta}]" /> が <InlineMath math="\pi_1(X, x_0)" /> の中心の元であることと同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a = [\gamma * \bar{\delta}] \in \pi_1(X, x_0)" /> とおく。道の類の計算（Proposition 2.2-2）により、<InlineMath math="[\gamma] = [\gamma * \bar{\delta} * \delta] = a[\delta]" /> で、<InlineMath math="[\bar{\gamma}] = [\bar{\delta}]a^{-1}" /> である。</p>
                        <p className="mt-4">したがって <InlineMath math="[f] \in \pi_1(X, x_0)" /> に対し、</p>
                        <BlockMath math="\begin{aligned} \varphi_\gamma[f] &= [\bar{\delta}]\,a^{-1}[f]\,a\,[\delta], \\ \varphi_\delta[f] &= [\bar{\delta}]\,[f]\,[\delta] \end{aligned}" />
                        <p>である。<InlineMath math="[\bar{\delta}]" /> と <InlineMath math="[\delta]" /> は、道の類として互いに逆で、両側から打ち消せるから、<InlineMath math="\varphi_\gamma[f] = \varphi_\delta[f]" /> は <InlineMath math="a^{-1}[f]a = [f]" />、すなわち <InlineMath math="a[f] = [f]a" /> と同値である。これがすべての <InlineMath math="[f]" /> について成り立つことは、<InlineMath math="a" /> が <InlineMath math="\pi_1(X, x_0)" /> の中心の元であることと同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
