import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter12() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="12" number={1}>
                    <p>スカラー場の線積分を、曲線のパラメータ表示を用いて計算する公式を述べよ。また、原点から点 <InlineMath math="(1, 1)" /> への線分 <InlineMath math="C" /> について <InlineMath math="\displaystyle \int_C (x + y)\,ds" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C" /> が正則曲線 <InlineMath math="\boldsymbol{r}(t)" />（<InlineMath math="a \leq t \leq b" />）で表されるとき</p>
                        <BlockMath math="\int_C f\,ds = \int_a^b f(\boldsymbol{r}(t))\|\boldsymbol{r}'(t)\|\,dt" />
                        <p className="mt-2">である（Proposition 12.1-1）。</p>
                        <p className="mt-2"><InlineMath math="\boldsymbol{r}(t) = (t, t)" />（<InlineMath math="0 \leq t \leq 1" />）とすると <InlineMath math="\|\boldsymbol{r}'\| = \sqrt{2}" /> なので、<InlineMath math="\displaystyle \int_0^1 2t\sqrt{2}\,dt = \sqrt{2}" /> である（Example 12.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={2}>
                    <p>ベクトル場の線積分の定義を述べよ。また、線積分の基本定理（経路独立性）を述べよ。</p>
                    <ExerciseSolution>
                        <p>向き付けられた曲線 <InlineMath math="C" /> が <InlineMath math="\boldsymbol{r}(t)" />（<InlineMath math="a \leq t \leq b" />）で表されるとき、<InlineMath math="\displaystyle \int_C \boldsymbol{F} \cdot d\boldsymbol{r} = \int_a^b \boldsymbol{F}(\boldsymbol{r}(t)) \cdot \boldsymbol{r}'(t)\,dt" /> である（Definition 12.2-1）。</p>
                        <p className="mt-2">開領域 <InlineMath math="D" /> 上の連続なベクトル場 <InlineMath math="\boldsymbol{F}" /> について、次の 3 条件は同値である（Theorem 12.2-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="\boldsymbol{F} = \nabla f" /> となるポテンシャル <InlineMath math="f" /> が存在する。</p>
                        <p className="mt-4">(2) 線積分は始点と終点だけで決まり、経路によらない。</p>
                        <p className="mt-4">(3) <InlineMath math="D" /> 内の任意の閉曲線に沿う線積分は <InlineMath math="0" /> である。</p>
                        <p className="mt-4">(1) のとき、始点 <InlineMath math="\boldsymbol{p}" /> から終点 <InlineMath math="\boldsymbol{q}" /> への曲線 <InlineMath math="C" /> について <InlineMath math="\displaystyle \int_C \boldsymbol{F} \cdot d\boldsymbol{r} = f(\boldsymbol{q}) - f(\boldsymbol{p})" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={3}>
                    <p>グリーンの定理を述べよ。また、それから得られる面積の公式を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> を区分的に滑らかな境界をもつ有界閉領域とし、境界 <InlineMath math="\partial D" /> に正の向き（領域を左手に見る向き）をつける。<InlineMath math="P, Q" /> が <InlineMath math="D" /> を含む開集合上で <InlineMath math="C^1" /> 級ならば</p>
                        <BlockMath math="\oint_{\partial D} P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy" />
                        <p className="mt-2">である（Theorem 12.4-1）。</p>
                        <p className="mt-2"><InlineMath math="Q = x" />、<InlineMath math="P = 0" /> とすると右辺は面積になり、面積は <InlineMath math="\displaystyle \oint_{\partial D} x\,dy = -\oint_{\partial D} y\,dx = \frac{1}{2}\oint_{\partial D} (x\,dy - y\,dx)" /> と表される（Corollary 12.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="12" number={4}>
                    <p>ベクトル場 <InlineMath math="\boldsymbol{F} = (y, 2x)" /> の、単位円を反時計回りに 1 周する線積分を、直接計算せよ。また、グリーンの定理で確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{r}(t) = (\cos t, \sin t)" />（<InlineMath math="0 \leq t \leq 2\pi" />）とすると、<InlineMath math="\boldsymbol{F} \cdot \boldsymbol{r}' = \sin t(-\sin t) + 2\cos t\cos t" /> である（Definition 12.2-1）。</p>
                        <BlockMath math="\int_0^{2\pi} (2\cos^2 t - \sin^2 t)\,dt = 2\pi - \pi = \pi" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">グリーンの定理（Theorem 12.4-1）では、<InlineMath math="\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 2 - 1 = 1" /> なので、右辺は単位円板の面積 <InlineMath math="\pi" /> であり、一致する（Example 12.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={5}>
                    <p><InlineMath math="\boldsymbol{F} = (2xy + 1,\ x^2 + 3y^2)" /> のポテンシャル関数を求め、原点から点 <InlineMath math="(1, 2)" /> への任意の経路に沿う線積分の値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_x = 2xy + 1" /> を <InlineMath math="x" /> で積分すると <InlineMath math="f = x^2y + x + h(y)" /> である。<InlineMath math="f_y = x^2 + h'(y) = x^2 + 3y^2" /> より <InlineMath math="h(y) = y^3" /> としてよい。よって <InlineMath math="f = x^2y + x + y^3" /> はポテンシャルであり、<InlineMath math="\boldsymbol{F}" /> は保存力場である（Definition 12.2-2）。</p>
                        <p className="mt-2">Theorem 12.2-1 より、線積分は経路によらず</p>
                        <BlockMath math="f(1, 2) - f(0, 0) = 2 + 1 + 8 = 11" />
                        <p className="mt-2">である（Example 12.2-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={6}>
                    <p>グリーンの定理を用いて、<InlineMath math="\displaystyle \oint_C (x^2 - y)\,dx + (x + y^2)\,dy" /> を求めよ。ここで <InlineMath math="C" /> は正方形 <InlineMath math="[0, 1] \times [0, 1]" /> の境界を反時計回りに 1 周する曲線である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P = x^2 - y" />、<InlineMath math="Q = x + y^2" /> なので、<InlineMath math="\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1 - (-1) = 2" /> である。Theorem 12.4-1 より</p>
                        <BlockMath math="\oint_C P\,dx + Q\,dy = \iint_{[0,1]^2} 2\,dx\,dy = 2" />
                        <p className="mt-2">である（Example 12.4-2）。4 本の辺を個別にパラメータ表示して計算するよりも簡単である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={7}>
                    <p>曲面 <InlineMath math="S" />：<InlineMath math="z = x^2 + y^2" />（<InlineMath math="x^2 + y^2 \leq 1" />）に、<InlineMath math="\boldsymbol{r}_u \times \boldsymbol{r}_v" /> の向き（上向き）をつける。ベクトル場 <InlineMath math="\boldsymbol{F} = (x, y, z)" /> の <InlineMath math="S" /> を通る流束を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{r}(u, v) = (u, v, u^2 + v^2)" /> とすると <InlineMath math="\boldsymbol{r}_u \times \boldsymbol{r}_v = (-2u, -2v, 1)" /> で、第 3 成分が正なので上向きである。Proposition 12.3-1 より、流束は</p>
                        <BlockMath math="\begin{aligned} &\iint_D \boldsymbol{F} \cdot (\boldsymbol{r}_u \times \boldsymbol{r}_v)\,du\,dv \\ &= \iint_D (-2u^2 - 2v^2 + u^2 + v^2)\,du\,dv \\ &= -\iint_D (u^2 + v^2)\,du\,dv \end{aligned}" />
                        <p className="mt-2">である。極座標で <InlineMath math="\displaystyle -\int_0^{2\pi}\int_0^1 r^3\,dr\,d\theta = -\frac{\pi}{2}" /> である（Example 12.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="12" number={8}>
                    <p><InlineMath math="C" /> を正則曲線 <InlineMath math="\boldsymbol{r}(t)" />（<InlineMath math="a \leq t \leq b" />）、<InlineMath math="\varphi: [\alpha, \beta] \to [a, b]" /> を <InlineMath math="\varphi' > 0" /> の <InlineMath math="C^1" /> 級全単射とし、<InlineMath math="\tilde{\boldsymbol{r}}(\tau) = \boldsymbol{r}(\varphi(\tau))" /> とおく。連続関数 <InlineMath math="f" /> について</p>
                    <BlockMath math="\begin{aligned} &\int_\alpha^\beta f(\tilde{\boldsymbol{r}}(\tau))\|\tilde{\boldsymbol{r}}'(\tau)\|\,d\tau \\ &\quad = \int_a^b f(\boldsymbol{r}(t))\|\boldsymbol{r}'(t)\|\,dt \end{aligned}" />
                    <p className="mt-2">が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p>連鎖律より <InlineMath math="\tilde{\boldsymbol{r}}'(\tau) = \boldsymbol{r}'(\varphi(\tau))\varphi'(\tau)" /> であり、<InlineMath math="\varphi' > 0" /> なので <InlineMath math="\|\tilde{\boldsymbol{r}}'(\tau)\| = \|\boldsymbol{r}'(\varphi(\tau))\|\varphi'(\tau)" /> である。よって左辺は</p>
                        <BlockMath math="\begin{aligned} &\int_\alpha^\beta f(\boldsymbol{r}(\varphi(\tau))) \\ &\qquad \times \|\boldsymbol{r}'(\varphi(\tau))\|\varphi'(\tau)\,d\tau \end{aligned}" />
                        <p className="mt-2">である。置換積分 <InlineMath math="t = \varphi(\tau)" /> を行うと、<InlineMath math="\varphi(\alpha) = a" />、<InlineMath math="\varphi(\beta) = b" /> より右辺に等しい。</p>
                        <p className="mt-2">したがってスカラー場の線積分はパラメータの取り方によらない（Proposition 12.1-1、§12.1 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={9}>
                    <p><InlineMath math="\mathbb{R}^2 \setminus \{(0, 0)\}" /> 上のベクトル場 <InlineMath math="\boldsymbol{F} = \left(\frac{-y}{x^2 + y^2},\ \frac{x}{x^2 + y^2}\right)" /> について、<InlineMath math="\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}" /> が成り立つが、<InlineMath math="\boldsymbol{F}" /> はこの領域で保存力場でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s = x^2 + y^2" /> とおくと</p>
                        <BlockMath math="\begin{aligned} \frac{\partial Q}{\partial x} &= \frac{s - 2x^2}{s^2} = \frac{y^2 - x^2}{s^2}, \\ \frac{\partial P}{\partial y} &= \frac{-s + 2y^2}{s^2} = \frac{y^2 - x^2}{s^2} \end{aligned}" />
                        <p className="mt-2">であり、両者は等しい。</p>
                        <p className="mt-2">一方、単位円を反時計回りに 1 周する <InlineMath math="\boldsymbol{r}(t) = (\cos t, \sin t)" /> に沿うと</p>
                        <BlockMath math="\oint \boldsymbol{F} \cdot d\boldsymbol{r} = \int_0^{2\pi} (\sin^2 t + \cos^2 t)\,dt = 2\pi \neq 0" />
                        <p className="mt-2">である。閉曲線に沿う線積分が <InlineMath math="0" /> でないので、Theorem 12.2-1 より <InlineMath math="\boldsymbol{F}" /> は保存力場でない。</p>
                        <p className="mt-2">領域が原点を除いているため、単位円の内部全体ではグリーンの定理が使えない。条件 <InlineMath math="Q_x = P_y" /> だけでは保存力場とは限らない（§12.2 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={10}>
                    <p>原点 <InlineMath math="O" />、点 <InlineMath math="A(x_1, y_1)" />、点 <InlineMath math="B(x_2, y_2)" /> が反時計回りに並ぶ三角形の面積が <InlineMath math="\frac{1}{2}(x_1y_2 - x_2y_1)" /> であることを、線積分による面積の公式を用いて示せ。</p>
                    <ExerciseSolution>
                        <p>Corollary 12.4-1 より、面積は <InlineMath math="\displaystyle S = \frac{1}{2}\oint_{\partial D} (x\,dy - y\,dx)" /> である。点 <InlineMath math="\boldsymbol{p}" /> から点 <InlineMath math="\boldsymbol{q}" /> への線分 <InlineMath math="\boldsymbol{r}(t) = \boldsymbol{p} + t(\boldsymbol{q} - \boldsymbol{p})" />（<InlineMath math="0 \leq t \leq 1" />）に沿う積分を計算する。<InlineMath math="\boldsymbol{d} = \boldsymbol{q} - \boldsymbol{p}" /> とおくと</p>
                        <BlockMath math="\begin{aligned} \int_0^1 \bigl((p_1 + td_1)d_2 - (p_2 + td_2)d_1\bigr)\,dt &= p_1d_2 - p_2d_1 \\ &= p_1q_2 - p_2q_1 \end{aligned}" />
                        <p className="mt-2">である（<InlineMath math="t" /> を含む項は打ち消し合う）。</p>
                        <p className="mt-2">境界は <InlineMath math="O \to A \to B \to O" /> である。<InlineMath math="O" /> を端点とする線分 <InlineMath math="O \to A" />、<InlineMath math="B \to O" /> では、上の式で <InlineMath math="\boldsymbol{p}" /> または <InlineMath math="\boldsymbol{q}" /> が原点なので値は <InlineMath math="0" /> である。<InlineMath math="A \to B" /> では値は <InlineMath math="x_1y_2 - x_2y_1" /> である。よって <InlineMath math="S = \frac{1}{2}(x_1y_2 - x_2y_1)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
