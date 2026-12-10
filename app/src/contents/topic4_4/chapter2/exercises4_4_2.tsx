import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_4_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p><InlineMath math="x \to \infty" /> で <InlineMath math="\displaystyle f(x) \sim \sum a_nx^{-n}" /> であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての非負整数 <InlineMath math="N" /> に対し、<InlineMath math="\displaystyle f(x) - \sum_{n=0}^Na_nx^{-n} = O(x^{-N-1})" /> が成り立つことである（Definition 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>スターリングの公式を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \to \infty" /> で <InlineMath math="\Gamma(x+1) \sim \sqrt{2\pi x}\,(x/e)^x" /> である（Theorem 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>エアリーの方程式を書き、<InlineMath math="x \to +\infty" /> で減衰する解の指数部分を答えよ。</p>
                    <ExerciseSolution>
                        <p>方程式は <InlineMath math="y'' = xy" /> である。減衰する解 <InlineMath math="\mathrm{Ai}" /> の指数部分は <InlineMath math="e^{-(2/3)x^{3/2}}" /> である（Definition 2.5-1、Theorem 2.5-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="\displaystyle\int_0^\infty e^{-xt}\cos t\,dt" /> の <InlineMath math="x \to \infty" /> の漸近展開を、<InlineMath math="\cos t" /> の展開から求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\cos t = 1 - t^2/2 + t^4/24 - \cdots" /> にワトソンの補題を適用する。<InlineMath math="t^{2m}" /> の項は <InlineMath math="(2m)!/x^{2m+1}" /> を与えるので</p>
                        <BlockMath math="\frac1x - \frac1{x^3} + \frac1{x^5} - \cdots" />
                        <p>となる。これは厳密な値 <InlineMath math="x/(x^2+1)" /> の展開と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="\displaystyle\int_{-1}^{2}e^{-x t^2}(1 + t)\,dt" /> の <InlineMath math="x \to \infty" /> の主要項を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\phi(t) = -t^2" /> は内点 <InlineMath math="t = 0" /> で最大で、<InlineMath math="\phi''(0) = -2" />、<InlineMath math="g(0) = 1" /> である。ラプラスの方法より主要項は</p>
                        <BlockMath math="\sqrt{\frac{2\pi}{2x}} = \sqrt{\frac{\pi}{x}}" />
                        <p>である（Theorem 2.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>積分 <InlineMath math="\displaystyle\int_{-1}^1e^{ixt^2}dt" /> の <InlineMath math="x \to \infty" /> の主要項を求めよ。</p>
                    <ExerciseSolution>
                        <p>停留点は <InlineMath math="t = 0" /> で、<InlineMath math="\psi''(0) = 2 > 0" /> である。停留位相法より主要項は</p>
                        <BlockMath math="\sqrt{\frac{\pi}{x}}\;e^{i\pi/4}" />
                        <p>である（Theorem 2.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="y'' = \lambda^2x^2y" />（<InlineMath math="1 \le x \le 2" />）の WKB 近似解を2つ書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q = x^2" />、<InlineMath math="q^{-1/4} = x^{-1/2}" /> で、<InlineMath math="\int\sqrt{q}\,dx = x^2/2" /> である。よって</p>
                        <BlockMath math="y_{\pm} \approx x^{-1/2}e^{\pm\lambda x^2/2}" />
                        <p>である（Theorem 2.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="\displaystyle f \sim \sum_{n\ge0}a_nx^{-n}" /> で <InlineMath math="a_0 \ne 0" /> ならば、<InlineMath math="1/f" /> も漸近展開をもつことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = a_0(1 + h)" /> とおくと <InlineMath math="h = O(1/x)" /> で、<InlineMath math="h" /> は漸近展開をもつ。<InlineMath math="N" /> を固定すると</p>
                        <BlockMath math="\frac{1}{1+h} = \sum_{k=0}^N(-h)^k + \frac{(-h)^{N+1}}{1+h}" />
                        <p>である。大きい <InlineMath math="x" /> では <InlineMath math="|1+h| \ge 1/2" /> なので、剰余は <InlineMath math="O(x^{-N-1})" /> である。各 <InlineMath math="h^k" /> は積の性質から漸近展開をもつ（Theorem 2.1-2）。有限和をとり、<InlineMath math="x^{-N}" /> までの項を残せば、残りは <InlineMath math="O(x^{-N-1})" /> となる。したがって <InlineMath math="1/f" /> は漸近展開をもつ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>関数を <InlineMath math="\displaystyle f(x) =\displaystyle\int_0^\infty\frac{e^{-xt}}{1+t}dt" /> とする。<InlineMath math="x > 0" /> で <InlineMath math="\dfrac{1}{x} - \dfrac1{x^2} \le f(x) \le \dfrac1x" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t \ge 0" /> では <InlineMath math="1 - t \le 1/(1+t) \le 1" /> が成り立つ。実際、<InlineMath math="(1-t)(1+t) = 1 - t^2 \le 1" /> である。各辺に <InlineMath math="e^{-xt} > 0" /> を掛けて積分すると</p>
                        <BlockMath math="\int_0^\infty(1-t)e^{-xt}dt \le f(x) \le \int_0^\infty e^{-xt}dt" />
                        <p>となる。左辺は <InlineMath math="1/x - 1/x^2" />、右辺は <InlineMath math="1/x" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="y'' = xy" /> の解 <InlineMath math="y" /> が <InlineMath math="x > 0" /> で <InlineMath math="y(0) > 0" />、<InlineMath math="y'(0) \ge 0" /> を満たすならば、<InlineMath math="y" /> は <InlineMath math="x > 0" /> で単調増加で、<InlineMath math="x \to \infty" /> で発散することを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x > 0" /> で <InlineMath math="y > 0" /> である間は <InlineMath math="y'' = xy > 0" /> なので <InlineMath math="y'" /> は増加し、<InlineMath math="y' > y'(0) \ge 0" /> となる。したがって <InlineMath math="y" /> は増加して正のままであり、この状態は崩れない。よって <InlineMath math="x > 0" /> 全体で <InlineMath math="y' > 0" />、<InlineMath math="y" /> は単調増加である。さらに <InlineMath math="x \ge 1" /> では <InlineMath math="y'' \ge y(0) > 0" /> なので、<InlineMath math="y'(x) \ge y'(1) + y(0)(x-1)" /> となる。右辺は無限大に発散するから、<InlineMath math="y" /> も発散する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
