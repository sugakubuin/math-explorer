import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>ロルの定理とラグランジュの平均値定理を述べよ。また、<InlineMath math="f(x) = x^3" /> の区間 <InlineMath math="[0, 2]" /> について、平均値定理の <InlineMath math="c" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>ロルの定理（Theorem 2.1-2）：<InlineMath math="f" /> が <InlineMath math="[a, b]" /> で連続、<InlineMath math="(a, b)" /> で微分可能で <InlineMath math="f(a) = f(b)" /> ならば、<InlineMath math="f'(c) = 0" /> となる <InlineMath math="c \in (a, b)" /> が存在する。</p>
                        <p className="mt-2">平均値定理（Theorem 2.2-1）：<InlineMath math="f" /> が <InlineMath math="[a, b]" /> で連続、<InlineMath math="(a, b)" /> で微分可能ならば、<InlineMath math="f'(c) = \frac{f(b) - f(a)}{b - a}" /> となる <InlineMath math="c \in (a, b)" /> が存在する。</p>
                        <p className="mt-2"><InlineMath math="f(x) = x^3" /> では <InlineMath math="\frac{8 - 0}{2 - 0} = 4 = 3c^2" /> より <InlineMath math="c = \frac{2}{\sqrt{3}}" /> であり、<InlineMath math="0 < \frac{2}{\sqrt{3}} < 2" /> をみたす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>コーシーの平均値定理を述べよ。また、<InlineMath math="f(x) = x^2" />、<InlineMath math="g(x) = x^3" /> の区間 <InlineMath math="[1, 2]" /> について、定理の <InlineMath math="c" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f, g" /> が <InlineMath math="[a, b]" /> で連続、<InlineMath math="(a, b)" /> で微分可能で、<InlineMath math="(a, b)" /> 上で <InlineMath math="g'(x) \neq 0" /> ならば</p>
                        <BlockMath math="\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}" />
                        <p className="mt-2">となる <InlineMath math="c \in (a, b)" /> が存在する（Theorem 2.3-1）。<InlineMath math="g(x) = x" /> とすると、ラグランジュの平均値定理になる（§2.3 備考）。</p>
                        <p className="mt-2">左辺は <InlineMath math="\frac{4 - 1}{8 - 1} = \frac{3}{7}" />、右辺は <InlineMath math="\frac{2c}{3c^2} = \frac{2}{3c}" /> なので、<InlineMath math="c = \frac{14}{9}" /> であり、<InlineMath math="1 < \frac{14}{9} < 2" /> をみたす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="0/0" /> 型のロピタルの定理を述べよ。また、<InlineMath math="\displaystyle \lim_{x \to \infty} \frac{x + \sin x}{x}" /> にロピタルの定理を適用できない理由を述べ、正しい極限を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f, g" /> が <InlineMath math="a" /> の近く（<InlineMath math="a" /> を除く）で微分可能、<InlineMath math="\displaystyle \lim_{x \to a} f(x) = \lim_{x \to a} g(x) = 0" />、<InlineMath math="a" /> の近くで <InlineMath math="g'(x) \neq 0" /> であり、<InlineMath math="\displaystyle \lim_{x \to a} \frac{f'(x)}{g'(x)} = L" /> が存在するならば、<InlineMath math="\displaystyle \lim_{x \to a} \frac{f(x)}{g(x)} = L" /> である（Theorem 2.4-1）。</p>
                        <p className="mt-2">与えられた極限は <InlineMath math="\infty/\infty" /> 型だが、導関数の比 <InlineMath math="\frac{1 + \cos x}{1}" /> は極限をもたないので、定理の仮定をみたさない（§2.4 備考）。実際には <InlineMath math="\left|\frac{\sin x}{x}\right| \leq \frac{1}{x}" /> より <InlineMath math="\frac{x + \sin x}{x} = 1 + \frac{\sin x}{x} \to 1" /> である（Example 2.4-5）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>平均値定理を用いて、次の不等式を示せ。</p>
                    <BlockMath math="10 + \frac{1}{22} < \sqrt{101} < 10 + \frac{1}{20}" />
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = \sqrt{x}" /> を <InlineMath math="[100, 101]" /> で考えると、平均値定理（Theorem 2.2-1）より</p>
                        <BlockMath math="\sqrt{101} - 10 = \frac{1}{2\sqrt{c}}" />
                        <p className="mt-2">となる <InlineMath math="c \in (100, 101)" /> が存在する。<InlineMath math="10 = \sqrt{100} < \sqrt{c} < \sqrt{101} < 11" /> なので</p>
                        <BlockMath math="\frac{1}{22} < \frac{1}{2\sqrt{c}} < \frac{1}{20}" />
                        <p className="mt-2">であり、主張を得る（Example 2.2-5、§2.2 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>方程式 <InlineMath math="x^5 + x - 1 = 0" /> は、ちょうど 1 個の実数解をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = x^5 + x - 1" /> とおく。<InlineMath math="f(0) = -1 < 0" />、<InlineMath math="f(1) = 1 > 0" /> であり、<InlineMath math="f" /> は連続なので、中間値の定理より <InlineMath math="(0, 1)" /> に解が少なくとも 1 個ある。</p>
                        <p className="mt-2">一方、<InlineMath math="f'(x) = 5x^4 + 1 > 0" /> なので、Corollary 2.2-1 より <InlineMath math="f" /> は <InlineMath math="\mathbb{R}" /> 上で狭義単調増加である。よって解は 2 個以上ない。以上より、実数解はちょうど 1 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>次の極限を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{x \to 0} \frac{x - \sin x}{x^3}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{x \to 0+} x\ln x" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \lim_{x \to 0} (1 + 2x)^{1/x}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="0/0" /> 型なので、ロピタルの定理（Theorem 2.4-1）を繰り返し用いる。</p>
                        <BlockMath math="\lim_{x \to 0} \frac{x - \sin x}{x^3} = \lim_{x \to 0} \frac{1 - \cos x}{3x^2} = \lim_{x \to 0} \frac{\sin x}{6x} = \frac{1}{6}" />
                        <p className="mt-2">途中の各段階も <InlineMath math="0/0" /> 型であり、最後の極限が存在するので、各等号が成り立つ。</p>
                        <p className="mt-4">(2) <InlineMath math="0 \cdot \infty" /> 型なので、<InlineMath math="\frac{\ln x}{1/x}" /> と変形して <InlineMath math="\infty/\infty" /> 型にする（Proposition 2.4-1）。Theorem 2.4-2 より</p>
                        <BlockMath math="\lim_{x \to 0+} \frac{1/x}{-1/x^2} = \lim_{x \to 0+} (-x) = 0" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(3) <InlineMath math="1^\infty" /> 型なので、対数をとる。<InlineMath math="\ln(1 + 2x)^{1/x} = \frac{\ln(1 + 2x)}{x}" /> は <InlineMath math="0/0" /> 型で、ロピタルの定理より <InlineMath math="\displaystyle \lim_{x \to 0} \frac{2/(1 + 2x)}{1} = 2" /> である。指数関数の連続性より、極限は <InlineMath math="e^2" /> である（Example 2.4-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="f(x) = \frac{\ln x}{x}" />（<InlineMath math="x > 0" />）の増減を調べ、それを用いて <InlineMath math="\pi^e" /> と <InlineMath math="e^\pi" /> の大小を比較せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f'(x) = \frac{1 - \ln x}{x^2}" /> である。<InlineMath math="0 < x < e" /> で <InlineMath math="f'(x) > 0" />、<InlineMath math="x > e" /> で <InlineMath math="f'(x) < 0" /> なので、Corollary 2.2-1 より <InlineMath math="f" /> は <InlineMath math="(0, e]" /> で狭義単調増加、<InlineMath math="[e, \infty)" /> で狭義単調減少である。</p>
                        <p className="mt-2"><InlineMath math="e < \pi" /> なので <InlineMath math="f(\pi) < f(e)" />、すなわち <InlineMath math="\frac{\ln \pi}{\pi} < \frac{1}{e}" /> である。両辺に <InlineMath math="e\pi > 0" /> を掛けると <InlineMath math="e\ln\pi < \pi" />、すなわち <InlineMath math="\ln(\pi^e) < \ln(e^\pi)" /> である。<InlineMath math="\ln" /> は狭義単調増加なので、<InlineMath math="\pi^e < e^\pi" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}" /> 上の微分可能な関数とし、すべての <InlineMath math="x" /> で <InlineMath math="f'(x) = f(x)" />、かつ <InlineMath math="f(0) = 1" /> とする。このとき <InlineMath math="f(x) = e^x" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(x) = f(x)e^{-x}" /> とおく。積の微分法則と連鎖律（Theorem 1.4-2）より</p>
                        <BlockMath math="\begin{aligned} g'(x) &= f'(x)e^{-x} - f(x)e^{-x} \\ &= (f'(x) - f(x))e^{-x} = 0 \end{aligned}" />
                        <p className="mt-2">である。導関数が恒等的に <InlineMath math="0" /> なので、Corollary 2.2-1 より <InlineMath math="g" /> は定数であり、<InlineMath math="g(x) = g(0) = f(0) = 1" /> である。よって <InlineMath math="f(x) = e^x" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>すべての <InlineMath math="x > 0" /> について、<InlineMath math="\ln(1 + x) > x - \frac{x^2}{2}" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(x) = \ln(1 + x) - x + \frac{x^2}{2}" />（<InlineMath math="x \geq 0" />）とおく。<InlineMath math="g(0) = 0" /> であり</p>
                        <BlockMath math="\begin{aligned} g'(x) &= \frac{1}{1 + x} - 1 + x \\ &= \frac{1 - (1 + x) + x(1 + x)}{1 + x} = \frac{x^2}{1 + x} \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="x > 0" /> で <InlineMath math="g'(x) > 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="x > 0" /> とする。<InlineMath math="g" /> は <InlineMath math="[0, x]" /> で連続、<InlineMath math="(0, x)" /> で微分可能なので、平均値定理（Theorem 2.2-1）より <InlineMath math="g(x) - g(0) = g'(c)x" /> となる <InlineMath math="c \in (0, x)" /> がある。<InlineMath math="g'(c) > 0" />、<InlineMath math="x > 0" /> なので <InlineMath math="g(x) > 0" /> である。</p>
                        <p className="mt-2">Proposition 2.2-1 の <InlineMath math="\ln(1 + x) < x" /> と合わせると、<InlineMath math="x - \frac{x^2}{2} < \ln(1 + x) < x" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="n \geq 2" /> 次の実係数多項式 <InlineMath math="p(x)" /> が相異なる <InlineMath math="n" /> 個の実数解をもつならば、<InlineMath math="p'(x)" /> は相異なる <InlineMath math="n - 1" /> 個の実数解をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p(x) = 0" /> の解を <InlineMath math="a_1 < a_2 < \cdots < a_n" /> とする。各 <InlineMath math="i = 1, \ldots, n - 1" /> について、<InlineMath math="p" /> は <InlineMath math="[a_i, a_{i+1}]" /> で連続、<InlineMath math="(a_i, a_{i+1})" /> で微分可能で、<InlineMath math="p(a_i) = p(a_{i+1}) = 0" /> である。ロルの定理（Theorem 2.1-2）より、<InlineMath math="p'(c_i) = 0" /> となる <InlineMath math="c_i \in (a_i, a_{i+1})" /> が存在する。</p>
                        <p className="mt-2">区間 <InlineMath math="(a_i, a_{i+1})" /> は互いに交わらないので、<InlineMath math="c_1 < c_2 < \cdots < c_{n-1}" /> は相異なる。よって <InlineMath math="p'(x) = 0" /> は相異なる実数解を少なくとも <InlineMath math="n - 1" /> 個もつ。<InlineMath math="p'" /> は <InlineMath math="n - 1" /> 次多項式なので、解は高々 <InlineMath math="n - 1" /> 個であり、ちょうど <InlineMath math="n - 1" /> 個である（Example 2.1-4）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
