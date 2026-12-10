import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_4_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>第1種ベッセル関数 <InlineMath math="J_\nu" /> の級数を書き、整数 <InlineMath math="n" /> に対する <InlineMath math="J_{-n}" /> と <InlineMath math="J_n" /> の関係を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle J_\nu(z) = \displaystyle\sum_{m=0}^\infty\frac{(-1)^m}{m!\,\Gamma(m+\nu+1)}\left(\frac z2\right)^{2m+\nu}" /> である。整数次では <InlineMath math="J_{-n} = (-1)^nJ_n" /> が成り立つ（Definition 5.1-1、Theorem 5.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>整数次のベッセル関数の母関数を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t \ne 0" /> で次が成り立つ（Theorem 5.1-3）。</p>
                        <BlockMath math="e^{(z/2)(t-1/t)} = \sum_{n=-\infty}^\infty J_n(z)\,t^n" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="J_{1/2}" /> を初等関数で表し、その正の零点を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="J_{1/2}(z) = \sqrt{2/(\pi z)}\sin z" /> である。正の零点は <InlineMath math="z = k\pi" />（<InlineMath math="k = 1, 2, \dots" />）である（Proposition 5.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>漸化式 <InlineMath math="J_{\nu-1} + J_{\nu+1} = (2\nu/z)J_\nu" /> を使って、<InlineMath math="J_3" /> を <InlineMath math="J_0" /> と <InlineMath math="J_1" /> で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="J_2 = (2/z)J_1 - J_0" />、<InlineMath math="J_3 = (4/z)J_2 - J_1" /> であるから、次を得る。</p>
                        <BlockMath math="J_3 = \left(\frac{8}{z^2} - 1\right)J_1 - \frac4z\,J_0" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>公式 <InlineMath math="(x^\nu J_\nu)' = x^\nu J_{\nu-1}" /> を使って、<InlineMath math="\displaystyle\int_0^ax^3J_0(x)\,dx" /> を <InlineMath math="J_1(a)" /> と <InlineMath math="J_2(a)" /> で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^3J_0 = x^2(xJ_1)'" /> と書いて部分積分し、<InlineMath math="x^2J_1 = (x^2J_2)'" /> を使うと</p>
                        <BlockMath math="\int_0^ax^3J_0\,dx = a^3J_1(a) - 2a^2J_2(a)" />
                        <p>となる（Theorem 5.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>レイリーの公式を使って <InlineMath math="j_1(z)" /> を求めよ。公式は <InlineMath math="j_n(z) = (-z)^n\bigl(z^{-1}d/dz\bigr)^n(\sin z/z)" /> である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 1" /> では <InlineMath math="j_1 = -(\sin z/z)'" /> である。微分を計算すると</p>
                        <BlockMath math="j_1(z) = \frac{\sin z}{z^2} - \frac{\cos z}{z}" />
                        <p>となる（Proposition 5.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>半径 <InlineMath math="a = 0.3" /> m の円形の膜で、波の速さが <InlineMath math="c = 100" /> m/s、周は固定されている。最も低い固有振動数（Hz）を求めよ。<InlineMath math="j_{0,1} \approx 2.405" /> とする。</p>
                    <ExerciseSolution>
                        <p>固有角振動数は <InlineMath math="cj_{0,1}/a" /> なので、振動数は <InlineMath math="cj_{0,1}/(2\pi a)" /> である。数値を代入すると約 <InlineMath math="128" /> Hz となる（Theorem 5.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>展開 <InlineMath math="\displaystyle e^{ix\sin\theta} = \sum_{n=-\infty}^\infty J_n(x)e^{in\theta}" /> を使い、実数 <InlineMath math="x" /> と <InlineMath math="n \ge 1" /> に対して <InlineMath math="|J_0(x)| \le 1" />、<InlineMath math="|J_n(x)| \le 1/\sqrt{2}" /> が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>左辺の絶対値は <InlineMath math="1" /> である。パーセヴァルの等式より</p>
                        <BlockMath math="\sum_{n=-\infty}^\infty J_n(x)^2 = \frac{1}{2\pi}\int_{-\pi}^\pi1\,d\theta = 1" />
                        <p>となる。<InlineMath math="J_{-n}^2 = J_n^2" /> なので <InlineMath math="\displaystyle J_0^2 + 2\sum_{n\ge1}J_n^2 = 1" /> である。各項は非負だから、<InlineMath math="J_0^2 \le 1" />、<InlineMath math="2J_n^2 \le 1" /> が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="p > 0" /> に対し、次の等式を証明せよ。</p>
                    <BlockMath math="\int_0^\infty e^{-px}J_0(x)\,dx = \frac{1}{\sqrt{1+p^2}}" />
                    <ExerciseSolution>
                        <p>ベッセルの積分より <InlineMath math="\displaystyle J_0(x) = \frac1\pi\int_0^\pi\cos(x\sin\theta)\,d\theta" /> である（Theorem 5.2-2）。被積分関数は <InlineMath math="e^{-px}" /> で抑えられるから、積分の順序を交換できる。内側の積分は <InlineMath math="p/(p^2+\sin^2\theta)" /> である。さらに</p>
                        <BlockMath math="\int_0^\pi\frac{d\theta}{p^2+\sin^2\theta} = \frac{\pi}{p\sqrt{1+p^2}}" />
                        <p>なので、これらを合わせれば結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="x > 0" /> に対し、次の等式を証明せよ。</p>
                    <BlockMath math="\int_0^xt\,J_0(t)^2\,dt = \frac{x^2}{2}\bigl(J_0(x)^2 + J_1(x)^2\bigr)" />
                    <ExerciseSolution>
                        <p>右辺を <InlineMath math="F(x)" /> とおく。<InlineMath math="J_0' = -J_1" /> と、<InlineMath math="(xJ_1)' = xJ_0" /> から従う <InlineMath math="J_1' = J_0 - J_1/x" /> を使う（Theorem 5.2-1）。すると</p>
                        <BlockMath math="\begin{aligned} F' &= x\,(J_0^2 + J_1^2) \\ &\quad + x^2\left(-J_0J_1 + J_1J_0 - \frac{J_1^2}{x}\right) \\ &= x\,J_0^2 \end{aligned}" />
                        <p>となる。<InlineMath math="F(0) = 0" /> なので、両辺を <InlineMath math="0" /> から <InlineMath math="x" /> まで積分すれば結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
