import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_5_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>次の行列 <InlineMath math="A" /> について <InlineMath math="e^{At}" /> を求めよ。</p>
                    <p className="mt-4">(1) <InlineMath math="A = \begin{pmatrix}2&0\\0&-1\end{pmatrix}" /></p>
                    <p className="mt-4">(2) <InlineMath math="A = \begin{pmatrix}3&1\\0&3\end{pmatrix}" /></p>
                    <ExerciseSolution>
                        <p>(1) 対角行列なので <InlineMath math="e^{At} = \mathrm{diag}(e^{2t}, e^{-t})" /> である（Example 2.1-1）。</p>
                        <p>(2) 2 次のジョルダン細胞なので、Theorem 2.2-1 から</p>
                        <BlockMath math="e^{At} = e^{3t}\begin{pmatrix}1&t\\0&1\end{pmatrix}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="A = \begin{pmatrix}1&2\\3&4\end{pmatrix}" /> とし、<InlineMath math="X" /> を <InlineMath math="X' = AX" />、<InlineMath math="\det X(0) = 2" /> を満たす行列値関数とする。<InlineMath math="X" /> を求めずに <InlineMath math="\det X(t)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{tr}A = 5" /> なので、リウヴィルの公式（Proposition 2.3-1）から</p>
                        <BlockMath math="\det X(t) = 2e^{5t}" />
                        <p>である。特にすべての <InlineMath math="t" /> で 0 にならず、<InlineMath math="X" /> は基本行列である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="A = \begin{pmatrix}-1&0\\0&-2\end{pmatrix}" />、<InlineMath math="f = (1, 1)^T" /> とする。<InlineMath math="x' = Ax + f" />、<InlineMath math="x(0) = 0" /> の解を、公式 <InlineMath math="\displaystyle x(t) = e^{At}x_0 + \int_0^te^{A(t-s)}f(s)\,ds" /> で求めよ。また <InlineMath math="t \to \infty" /> での極限を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e^{A(t-s)} = \mathrm{diag}(e^{-(t-s)}, e^{-2(t-s)})" /> なので（Theorem 2.4-1）</p>
                        <BlockMath math="\begin{aligned} x_1(t) &= \int_0^te^{-(t-s)}\,ds = 1 - e^{-t}, \\ x_2(t) &= \int_0^te^{-2(t-s)}\,ds = \frac{1 - e^{-2t}}{2} \end{aligned}" />
                        <p>である。<InlineMath math="t \to \infty" /> で <InlineMath math="x(t) \to (1, 1/2)^T" /> に近づく。これは <InlineMath math="Ax + f = 0" /> の解、すなわち平衡点 <InlineMath math="-A^{-1}f" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix}0&1\\-1&0\end{pmatrix}" /> とする。<InlineMath math="A^2 = -I" /> を使って定義の級数を偶数次と奇数次に分け、<InlineMath math="e^{At}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^{2k} = (-1)^kI" />、<InlineMath math="A^{2k+1} = (-1)^kA" /> なので</p>
                        <BlockMath math="\begin{aligned} e^{At} &= \sum_{k}\frac{(-1)^kt^{2k}}{(2k)!}I \\ &\quad + \sum_{k}\frac{(-1)^kt^{2k+1}}{(2k+1)!}A \\ &= (\cos t)I + (\sin t)A \end{aligned}" />
                        <p>である。成分で書くと</p>
                        <BlockMath math="e^{At} = \begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}" />
                        <p>であり、平面の回転を表す（Definition 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="A = \begin{pmatrix}2&1\\-1&0\end{pmatrix}" /> について <InlineMath math="e^{At}" /> を求め、<InlineMath math="x' = Ax" />、<InlineMath math="x(0) = (1, 0)^T" /> の解を求めよ。</p>
                    <ExerciseSolution>
                        <p>固有多項式は <InlineMath math="\lambda^2 - 2\lambda + 1 = (\lambda - 1)^2" /> である。<InlineMath math="N = A - I = \begin{pmatrix}1&1\\-1&-1\end{pmatrix}" /> は <InlineMath math="N^2 = O" /> を満たすので、Example 2.2-2 と同様に</p>
                        <BlockMath math="e^{At} = e^t(I + tN) = e^t\begin{pmatrix}1 + t&t\\-t&1 - t\end{pmatrix}" />
                        <p>である。解は第 1 列 <InlineMath math="x(t) = (e^t(1 + t), -te^t)^T" /> である。検算：<InlineMath math="x_1' = e^t(2 + t)" /> と <InlineMath math="2x_1 + x_2 = e^t(2 + 2t - t)" /> が一致し、<InlineMath math="x_2' = -e^t(1 + t) = -x_1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="A = \begin{pmatrix}1&-1\\1&1\end{pmatrix}" /> の固有値を求めよ。また <InlineMath math="A = I + B" />、<InlineMath math="B = \begin{pmatrix}0&-1\\1&0\end{pmatrix}" /> と分けて <InlineMath math="e^{At}" /> を求め、解の軌道がどのような曲線になるか述べよ。</p>
                    <ExerciseSolution>
                        <p>固有多項式は <InlineMath math="(\lambda - 1)^2 + 1" /> なので、固有値は <InlineMath math="1 \pm i" /> である。<InlineMath math="I" /> と <InlineMath math="B" /> は可換なので、Proposition 2.1-1 (2) から <InlineMath math="e^{At} = e^te^{Bt}" /> である。<InlineMath math="B^2 = -I" /> なので、問題 2.4 と同様に <InlineMath math="e^{Bt} = (\cos t)I + (\sin t)B" /> であり</p>
                        <BlockMath math="e^{At} = e^t\begin{pmatrix}\cos t&-\sin t\\\sin t&\cos t\end{pmatrix}" />
                        <p>を得る。解は角度 <InlineMath math="t" /> だけ反時計回りに回転しながら、原点からの距離が <InlineMath math="e^t|x_0|" /> で増えるので、軌道は外向きの対数らせんである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="y'' + 4y = \sin 2t" />、<InlineMath math="y(0) = y'(0) = 0" /> の解を、公式 <InlineMath math="\displaystyle y(t) = \frac{1}{\omega}\int_0^t\sin\omega(t - s)\,g(s)\,ds" />（<InlineMath math="\omega = 2" />）で求め、方程式を満たすことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>積和公式から <InlineMath math="\sin 2(t - s)\sin 2s = \frac{1}{2}(\cos(2t - 4s) - \cos 2t)" /> であり、<InlineMath math="\displaystyle \int_0^t\cos(2t - 4s)\,ds = \frac{\sin 2t}{2}" /> なので</p>
                        <BlockMath math="y(t) = \frac{1}{2}\cdot\frac{1}{2}\Big(\frac{\sin 2t}{2} - t\cos 2t\Big) = \frac{\sin 2t}{8} - \frac{t\cos 2t}{4}" />
                        <p>である。検算：<InlineMath math="y' = \frac{t\sin 2t}{2}" />、<InlineMath math="y'' = \frac{\sin 2t}{2} + t\cos 2t" /> なので <InlineMath math="y'' + 4y = \sin 2t" /> であり、<InlineMath math="y(0) = y'(0) = 0" /> である。外力の振動数が固有振動数 2 に等しいので、振幅 <InlineMath math="t/4" /> が増大する共鳴が起こる（Example 2.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>任意の <InlineMath math="n" /> 次実正方行列 <InlineMath math="A" /> に対して <InlineMath math="\det e^A = e^{\mathrm{tr}A}" /> が成り立つことを示せ。また、このことから <InlineMath math="\mathrm{diag}(-1, 1)" /> は実行列 <InlineMath math="A" /> の指数関数 <InlineMath math="e^A" /> として表せないことを示せ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（リウヴィルの公式の適用）</b> <InlineMath math="X(t) = e^{At}" /> は <InlineMath math="X' = AX" />、<InlineMath math="X(0) = I" /> を満たす（Theorem 2.1-1）。Proposition 2.3-1 から</p>
                        <BlockMath math="\det e^{At} = \det I\cdot e^{t\,\mathrm{tr}A} = e^{t\,\mathrm{tr}A}" />
                        <p>であり、<InlineMath math="t = 1" /> とすると <InlineMath math="\det e^A = e^{\mathrm{tr}A}" /> を得る。</p>
                        <p><b>Step 2（表せない行列）</b> <InlineMath math="A" /> が実行列なら <InlineMath math="\mathrm{tr}A" /> は実数なので、<InlineMath math="\det e^A = e^{\mathrm{tr}A} > 0" /> である。一方 <InlineMath math="\det\mathrm{diag}(-1, 1) = -1 < 0" /> なので、<InlineMath math="e^A = \mathrm{diag}(-1, 1)" /> となる実行列 <InlineMath math="A" /> は存在しない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="A" /> を実正方行列とする。すべての <InlineMath math="t \in \mathbb{R}" /> で <InlineMath math="e^{At}" /> が直交行列であるための必要十分条件は、<InlineMath math="A^T = -A" />（交代行列）であることを示せ。また、このとき <InlineMath math="x' = Ax" /> の解は <InlineMath math="|x(t)| = |x(0)|" /> を満たすことを示せ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（十分性）</b> <InlineMath math="A^T = -A" /> とする。Proposition 2.1-1 (3)(4) から</p>
                        <BlockMath math="(e^{At})^T = e^{A^Tt} = e^{-At} = (e^{At})^{-1}" />
                        <p>なので、<InlineMath math="e^{At}" /> は直交行列である。</p>
                        <p><b>Step 2（必要性）</b> <InlineMath math="Q(t) = e^{At}" /> がすべての <InlineMath math="t" /> で <InlineMath math="Q(t)^TQ(t) = I" /> を満たすとする。両辺を <InlineMath math="t" /> で微分すると、Theorem 2.1-1 から <InlineMath math="Q'(t) = AQ(t)" /> なので</p>
                        <BlockMath math="Q(t)^TA^TQ(t) + Q(t)^TAQ(t) = O" />
                        <p>である。<InlineMath math="t = 0" /> を代入すると <InlineMath math="Q(0) = I" /> から <InlineMath math="A^T + A = O" /> を得る。</p>
                        <p><b>Step 3（ノルムの保存）</b> 解は <InlineMath math="x(t) = e^{At}x(0)" /> であり、直交行列はノルムを保つので</p>
                        <BlockMath math="|x(t)|^2 = x(0)^T(e^{At})^Te^{At}x(0) = |x(0)|^2" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="A" /> のすべての固有値の実部が負であり、<InlineMath math="f" /> は <InlineMath math="[0, \infty)" /> で連続で <InlineMath math="\displaystyle \lim_{t\to\infty}f(t) = 0" /> を満たすとする。このとき <InlineMath math="x' = Ax + f(t)" /> の任意の解が <InlineMath math="\displaystyle \lim_{t\to\infty}x(t) = 0" /> を満たすことを証明せよ。ただし、ある <InlineMath math="K, \alpha > 0" /> で <InlineMath math="\|e^{At}\| \le Ke^{-\alpha t}" />（<InlineMath math="t \ge 0" />）となることは用いてよい（Proposition 2.4-1）。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（準備）</b> <InlineMath math="f" /> は連続で極限を持つので有界であり、<InlineMath math="F = \sup|f|" /> とおく。<InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="s \ge T" /> で <InlineMath math="|f(s)| \le \varepsilon" /> となる <InlineMath math="T" /> をとる。</p>
                        <p><b>Step 2（解の公式の分割）</b> Theorem 2.4-1 から、<InlineMath math="t \ge T" /> で</p>
                        <BlockMath math="\begin{aligned} x(t) &= e^{At}x_0 + \int_0^Te^{A(t-s)}f(s)\,ds \\ &\quad + \int_T^te^{A(t-s)}f(s)\,ds \end{aligned}" />
                        <p>である。各項を評価すると</p>
                        <BlockMath math="\begin{aligned} |e^{At}x_0| &\le Ke^{-\alpha t}|x_0|, \\ \Big|\int_0^Te^{A(t-s)}f\,ds\Big| &\le KF\int_0^Te^{-\alpha(t-s)}ds \\ &\le \frac{KF}{\alpha}e^{-\alpha(t-T)}, \\ \Big|\int_T^te^{A(t-s)}f\,ds\Big| &\le K\varepsilon\int_T^te^{-\alpha(t-s)}ds \le \frac{K\varepsilon}{\alpha} \end{aligned}" />
                        <p>である。</p>
                        <p><b>Step 3（極限）</b> 第 1 項と第 2 項は <InlineMath math="t \to \infty" /> で 0 に近づくので、<InlineMath math="\displaystyle \limsup_{t\to\infty}|x(t)| \le K\varepsilon/\alpha" /> である。<InlineMath math="\varepsilon" /> は任意なので <InlineMath math="x(t) \to 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
