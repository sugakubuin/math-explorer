import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter11() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="11" number={1}>
                    <p>正則曲線の定義を述べよ。また、<InlineMath math="\boldsymbol{r}(t) = (t^2, t^3)" /> と <InlineMath math="\boldsymbol{r}(t) = (\cos t, \sin t, t)" /> が正則曲線であるかどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C^1" /> 級のパラメータ曲線 <InlineMath math="\boldsymbol{r}(t)" /> が、すべての <InlineMath math="t" /> で <InlineMath math="\boldsymbol{r}'(t) \neq \boldsymbol{0}" /> をみたすとき、正則曲線という（Definition 11.1-2）。</p>
                        <p className="mt-2"><InlineMath math="(t^2, t^3)" /> は <InlineMath math="\boldsymbol{r}'(t) = (2t, 3t^2)" /> が <InlineMath math="t = 0" /> で <InlineMath math="\boldsymbol{0}" /> になるので、正則でない。原点で尖点をもつ（Example 11.1-3）。<InlineMath math="(\cos t, \sin t, t)" /> は <InlineMath math="\|\boldsymbol{r}'(t)\| = \sqrt{\sin^2 t + \cos^2 t + 1} = \sqrt{2} \neq 0" /> なので正則である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={2}>
                    <p><InlineMath math="C^1" /> 級曲線の弧長の積分公式を述べよ。また、曲線 <InlineMath math="\boldsymbol{r}(t) = (e^t\cos t,\ e^t\sin t)" />（<InlineMath math="0 \leq t \leq 1" />）の長さを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{r}: [a, b] \to \mathbb{R}^n" /> が <InlineMath math="C^1" /> 級ならば、弧長は <InlineMath math="\displaystyle L = \int_a^b \|\boldsymbol{r}'(t)\|\,dt" /> である（Theorem 11.2-1）。</p>
                        <p className="mt-2"><InlineMath math="\boldsymbol{r}'(t) = e^t(\cos t - \sin t,\ \sin t + \cos t)" /> なので</p>
                        <BlockMath math="\|\boldsymbol{r}'(t)\|^2 = e^{2t}\bigl((\cos t - \sin t)^2 + (\sin t + \cos t)^2\bigr) = 2e^{2t}" />
                        <p className="mt-2">である。よって <InlineMath math="\displaystyle L = \int_0^1 \sqrt{2}e^t\,dt = \sqrt{2}(e - 1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={3}>
                    <p>弧長パラメータで表された曲線の曲率の定義と、一般のパラメータでの曲率の公式を述べよ。また、半径 <InlineMath math="a" /> の円の曲率を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|\boldsymbol{r}'(s)\| = 1" /> のとき、<InlineMath math="\kappa(s) = \|\boldsymbol{r}''(s)\|" /> を曲率、<InlineMath math="\frac{1}{\kappa}" /> を曲率半径という（Definition 11.4-1）。一般のパラメータ <InlineMath math="t" /> では</p>
                        <BlockMath math="\kappa = \frac{\|\boldsymbol{r}'(t) \times \boldsymbol{r}''(t)\|}{\|\boldsymbol{r}'(t)\|^3}" />
                        <p className="mt-2">である（Proposition 11.4-1）。</p>
                        <p className="mt-2"><InlineMath math="\boldsymbol{r}(t) = (a\cos t, a\sin t, 0)" /> とすると、<InlineMath math="\boldsymbol{r}' \times \boldsymbol{r}'' = (0, 0, a^2)" />、<InlineMath math="\|\boldsymbol{r}'\| = a" /> なので、<InlineMath math="\kappa = \frac{a^2}{a^3} = \frac{1}{a}" /> である（Example 11.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="11" number={4}>
                    <p>円柱螺旋 <InlineMath math="\boldsymbol{r}(t) = (3\cos t,\ 3\sin t,\ 4t)" /> を弧長パラメータ <InlineMath math="s" /> で表せ（<InlineMath math="t = 0" /> を基点とする）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{r}'(t) = (-3\sin t, 3\cos t, 4)" /> なので <InlineMath math="\|\boldsymbol{r}'(t)\| = 5" /> である。基点からの弧長は <InlineMath math="\displaystyle s = \int_0^t 5\,d\tau = 5t" /> なので（Definition 11.1-3）、<InlineMath math="t = \frac{s}{5}" /> を代入して</p>
                        <BlockMath math="\boldsymbol{r}(s) = \left(3\cos\frac{s}{5},\ 3\sin\frac{s}{5},\ \frac{4s}{5}\right)" />
                        <p className="mt-2">である。実際 <InlineMath math="\left\|\frac{d\boldsymbol{r}}{ds}\right\| = \frac{1}{5}\sqrt{9 + 16} = 1" /> である（Proposition 11.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={5}>
                    <p>放物線 <InlineMath math="y = x^2" /> を <InlineMath math="\boldsymbol{r}(t) = (t, t^2, 0)" /> と表し、点 <InlineMath math="t" /> における曲率を求めよ。また、原点と点 <InlineMath math="(1, 1)" /> での曲率を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{r}' = (1, 2t, 0)" />、<InlineMath math="\boldsymbol{r}'' = (0, 2, 0)" /> なので <InlineMath math="\boldsymbol{r}' \times \boldsymbol{r}'' = (0, 0, 2)" /> である。Proposition 11.4-1 より</p>
                        <BlockMath math="\kappa(t) = \frac{2}{(1 + 4t^2)^{3/2}}" />
                        <p className="mt-2">である。原点（<InlineMath math="t = 0" />）では <InlineMath math="\kappa = 2" />、点 <InlineMath math="(1, 1)" />（<InlineMath math="t = 1" />）では <InlineMath math="\kappa = \frac{2}{5\sqrt{5}}" /> である。頂点で最も強く曲がっている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={6}>
                    <p>曲面 <InlineMath math="z = x^2 + y^2" /> の、<InlineMath math="x^2 + y^2 \leq 1" /> の上にある部分の面積を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{r}(u, v) = (u, v, u^2 + v^2)" /> とすると <InlineMath math="\boldsymbol{r}_u \times \boldsymbol{r}_v = (-2u, -2v, 1)" /> なので、<InlineMath math="dS = \sqrt{1 + 4u^2 + 4v^2}\,du\,dv" /> である（Definition 11.3-3、Example 11.3-3）。極座標に直して</p>
                        <BlockMath math="\begin{aligned} S &= \int_0^{2\pi}\int_0^1 \sqrt{1 + 4r^2}\,r\,dr\,d\theta \\ &= 2\pi\Bigl[\frac{(1 + 4r^2)^{3/2}}{12}\Bigr]_0^1 \\ &= \frac{\pi(5\sqrt{5} - 1)}{6} \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={7}>
                    <p>パラメータ曲面 <InlineMath math="\boldsymbol{r}(u, v) = (u, v, uv)" /> の、<InlineMath math="(u, v) = (1, 2)" /> に対応する点における法線ベクトルと接平面の方程式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{r}_u = (1, 0, v) = (1, 0, 2)" />、<InlineMath math="\boldsymbol{r}_v = (0, 1, u) = (0, 1, 1)" /> である。法線ベクトルは</p>
                        <BlockMath math="\begin{aligned} \boldsymbol{r}_u \times \boldsymbol{r}_v &= (0 \cdot 1 - 2 \cdot 1,\ 2 \cdot 0 - 1 \cdot 1,\ 1 \cdot 1 - 0 \cdot 0) \\ &= (-2, -1, 1) \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="\boldsymbol{0}" /> でないので正則である（Definition 11.3-2、§11.3 備考）。点 <InlineMath math="(1, 2, 2)" /> での接平面は <InlineMath math="-2(x - 1) - (y - 2) + (z - 2) = 0" />、すなわち <InlineMath math="z = 2x + y - 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="11" number={8}>
                    <p><InlineMath math="\boldsymbol{r}(s)" /> を弧長パラメータで表された <InlineMath math="C^2" /> 級の曲線とする。<InlineMath math="\boldsymbol{r}'(s)" /> と <InlineMath math="\boldsymbol{r}''(s)" /> は直交することを示せ。また、曲率が恒等的に <InlineMath math="0" /> ならば曲線は直線（の一部）であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|\boldsymbol{r}'(s)\|^2 = \boldsymbol{r}'(s) \cdot \boldsymbol{r}'(s) = 1" /> の両辺を <InlineMath math="s" /> で微分すると、内積の積の微分法則より <InlineMath math="2\boldsymbol{r}'(s) \cdot \boldsymbol{r}''(s) = 0" /> である。よって直交する。</p>
                        <p className="mt-2">曲率が恒等的に <InlineMath math="0" /> ならば、<InlineMath math="\kappa = \|\boldsymbol{r}''(s)\| = 0" />（Definition 11.4-1）より <InlineMath math="\boldsymbol{r}'' = \boldsymbol{0}" /> である。各成分の導関数が <InlineMath math="0" /> なので <InlineMath math="\boldsymbol{r}'(s) = \boldsymbol{c}" />（定ベクトル）であり、さらに積分して <InlineMath math="\boldsymbol{r}(s) = \boldsymbol{r}(0) + s\boldsymbol{c}" /> である。これは直線である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={9}>
                    <p><InlineMath math="f" /> を <InlineMath math="C^2" /> 級関数とし、平面曲線 <InlineMath math="y = f(x)" /> を考える。曲率が</p>
                    <BlockMath math="\kappa = \frac{|f''(x)|}{(1 + f'(x)^2)^{3/2}}" />
                    <p className="mt-2">で与えられることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{r}(x) = (x, f(x), 0)" /> とおくと、<InlineMath math="\boldsymbol{r}' = (1, f', 0)" />、<InlineMath math="\boldsymbol{r}'' = (0, f'', 0)" /> である。外積は</p>
                        <BlockMath math="\begin{aligned} \boldsymbol{r}' \times \boldsymbol{r}'' &= (f' \cdot 0 - 0 \cdot f'',\ 0 \cdot 0 - 1 \cdot 0,\ 1 \cdot f'' - f' \cdot 0) \\ &= (0, 0, f'') \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="\|\boldsymbol{r}'\| = \sqrt{1 + f'^2} \neq 0" /> なので曲線は正則である。Proposition 11.4-1 より</p>
                        <BlockMath math="\kappa = \frac{|f''|}{(1 + f'^2)^{3/2}}" />
                        <p className="mt-2">である。問題 11.5 の結果は、<InlineMath math="f(x) = x^2" /> の場合にあたる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={10}>
                    <p><InlineMath math="\boldsymbol{r}(s)" /> を弧長パラメータで表された <InlineMath math="C^3" /> 級の曲線とし、曲率は常に正、捩率は恒等的に <InlineMath math="0" /> であるとする。このとき曲線は一つの平面に含まれることを示せ。</p>
                    <ExerciseSolution>
                        <p>フルネ＝セレの公式（Theorem 11.4-1）より <InlineMath math="\boldsymbol{B}'(s) = -\tau(s)\boldsymbol{N}(s) = \boldsymbol{0}" /> なので、従法線ベクトル <InlineMath math="\boldsymbol{B}" /> は定ベクトル <InlineMath math="\boldsymbol{B}_0" /> である（Definition 11.4-2）。</p>
                        <p className="mt-2"><InlineMath math="\varphi(s) = (\boldsymbol{r}(s) - \boldsymbol{r}(0)) \cdot \boldsymbol{B}_0" /> とおくと</p>
                        <BlockMath math="\varphi'(s) = \boldsymbol{r}'(s) \cdot \boldsymbol{B}_0 = \boldsymbol{T}(s) \cdot \boldsymbol{B}(s) = 0" />
                        <p className="mt-2">である。<InlineMath math="\boldsymbol{T}" /> と <InlineMath math="\boldsymbol{B}" /> は直交するからである。よって <InlineMath math="\varphi" /> は定数で、<InlineMath math="\varphi(0) = 0" /> より恒等的に <InlineMath math="0" /> である。したがって曲線は、点 <InlineMath math="\boldsymbol{r}(0)" /> を通り <InlineMath math="\boldsymbol{B}_0" /> を法線とする平面に含まれる（§11.4 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
