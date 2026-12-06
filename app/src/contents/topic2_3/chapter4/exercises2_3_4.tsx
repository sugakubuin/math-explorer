import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_3_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>関数 <InlineMath math="f" /> が点 <InlineMath math="a" /> で連続であることの <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> による定義と、数列による特徴づけを述べよ。また、ディリクレ関数（有理数で <InlineMath math="1" />、無理数で <InlineMath math="0" />）がどの点でも連続でないことを説明せよ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="\delta > 0" /> があり、<InlineMath math="|x - a| < \delta" /> ならば <InlineMath math="|f(x) - f(a)| < \varepsilon" /> となるとき、<InlineMath math="f" /> は <InlineMath math="a" /> で連続であるという（Definition 4.1-1）。これは、<InlineMath math="a" /> に収束する任意の数列 <InlineMath math="\{x_n\}" /> について <InlineMath math="f(x_n) \to f(a)" /> となることと同値である（Proposition 4.1-1）。</p>
                        <p className="mt-2">任意の点 <InlineMath math="a" /> に対し、<InlineMath math="a" /> に収束する有理数列と無理数列がある（有理数・無理数の稠密性）。前者では関数値は <InlineMath math="1" />、後者では <InlineMath math="0" /> に収束するので、少なくとも一方は <InlineMath math="f(a)" /> に収束しない。よってどの点でも連続でない（Example 4.1-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>中間値の定理と最大値・最小値定理を述べよ。また、閉区間でない場合に最大値・最小値定理が成り立たない例を挙げよ。</p>
                    <ExerciseSolution>
                        <p>中間値の定理：<InlineMath math="f" /> が <InlineMath math="[a, b]" /> で連続で <InlineMath math="f(a) \neq f(b)" /> ならば、<InlineMath math="f(a)" /> と <InlineMath math="f(b)" /> の間の任意の <InlineMath math="\mu" /> に対して <InlineMath math="f(c) = \mu" /> となる <InlineMath math="c \in (a, b)" /> が存在する（Theorem 4.3-1）。</p>
                        <p className="mt-2">最大値・最小値定理：<InlineMath math="f" /> が有界閉区間 <InlineMath math="[a, b]" /> で連続ならば、<InlineMath math="f" /> は最大値と最小値をもつ（Theorem 4.4-1）。</p>
                        <p className="mt-2">区間 <InlineMath math="(0, 1]" /> 上の <InlineMath math="f(x) = \frac{1}{x}" /> は連続だが上に有界でなく、最大値をもたない（Example 4.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>凸関数の定義を述べよ。また、<InlineMath math="f(x) = x^2" /> が <InlineMath math="\mathbb{R}" /> 上の凸関数であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>区間 <InlineMath math="I" /> 上の関数 <InlineMath math="f" /> が、任意の <InlineMath math="x, y \in I" /> と <InlineMath math="t \in [0, 1]" /> について</p>
                        <BlockMath math="f(tx + (1 - t)y) \leq tf(x) + (1 - t)f(y)" />
                        <p className="mt-2">をみたすとき、凸関数という（Definition 4.5-2）。</p>
                        <p className="mt-2"><InlineMath math="f(x) = x^2" /> では</p>
                        <BlockMath math="\begin{aligned} &tx^2 + (1 - t)y^2 - (tx + (1 - t)y)^2 \\ &\quad = t(1 - t)(x^2 - 2xy + y^2) \\ &\quad = t(1 - t)(x - y)^2 \geq 0 \end{aligned}" />
                        <p className="mt-2">なので、凸関数である（Example 4.5-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>次の関数の指定された点における不連続点の種類を答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="f(x) = \lfloor x \rfloor" />（<InlineMath math="x" /> 以下の最大の整数）、点 <InlineMath math="x = 1" /></p>
                    <p className="mt-2">(2) <InlineMath math="g(x) = x\sin\frac{1}{x}" />（<InlineMath math="x \neq 0" />）、<InlineMath math="g(0) = 1" />、点 <InlineMath math="x = 0" /></p>
                    <p className="mt-2">(3) <InlineMath math="h(x) = e^{1/x}" />（<InlineMath math="x \neq 0" />）、<InlineMath math="h(0) = 0" />、点 <InlineMath math="x = 0" /></p>
                    <ExerciseSolution>
                        <p>Definition 4.1-2 により分類する。</p>
                        <p className="mt-4">(1) 右側極限は <InlineMath math="1" />、左側極限は <InlineMath math="0" /> で、ともに存在するが異なるので、跳躍不連続点である。</p>
                        <p className="mt-4">(2) <InlineMath math="|x\sin\frac{1}{x}| \leq |x|" /> より <InlineMath math="\displaystyle \lim_{x \to 0} g(x) = 0" /> である。極限は存在するが <InlineMath math="g(0) = 1" /> と異なるので、除去可能不連続点である。</p>
                        <p className="mt-4">(3) <InlineMath math="x \to 0-" /> では <InlineMath math="e^{1/x} \to 0" /> だが、<InlineMath math="x \to 0+" /> では <InlineMath math="e^{1/x} \to \infty" /> で右側極限が（有限値として）存在しないので、本質的不連続点である（Example 4.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>次を示せ。</p>
                    <p className="mt-2">(1) 方程式 <InlineMath math="x = \cos x" /> は区間 <InlineMath math="\left(0, \frac{\pi}{2}\right)" /> にただ一つの解をもつ。</p>
                    <p className="mt-2">(2) 方程式 <InlineMath math="x^5 - 3x + 1 = 0" /> は実数解をもつ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f(x) = x - \cos x" /> は連続で、<InlineMath math="f(0) = -1 < 0" />、<InlineMath math="f\left(\frac{\pi}{2}\right) = \frac{\pi}{2} > 0" /> なので、中間値の定理（Theorem 4.3-1）より解が存在する。<InlineMath math="x < y" /> ならば <InlineMath math="x < y" /> かつ <InlineMath math="\cos x \geq \cos y" />（<InlineMath math="\left[0, \frac{\pi}{2}\right]" /> で <InlineMath math="\cos" /> は単調減少）なので <InlineMath math="f(x) < f(y)" /> である。<InlineMath math="f" /> は狭義単調増加なので、解はただ一つである。</p>
                        <p className="mt-4">(2) 実数係数の奇数次多項式なので、Corollary 4.3-1 より実数解をもつ。具体的には <InlineMath math="f(0) = 1 > 0" />、<InlineMath math="f(1) = -1 < 0" /> なので、<InlineMath math="(0, 1)" /> に解がある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="f(x) = x(1 - x)" /> について、閉区間 <InlineMath math="[0, 1]" /> 上での最大値と最小値を求めよ。また、開区間 <InlineMath math="(0, 1)" /> 上では最小値が存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = \frac{1}{4} - \left(x - \frac{1}{2}\right)^2" /> なので、<InlineMath math="[0, 1]" /> 上で最大値は <InlineMath math="\frac{1}{4}" />（<InlineMath math="x = \frac{1}{2}" />）、最小値は <InlineMath math="0" />（<InlineMath math="x = 0, 1" />）である。これは最大値・最小値定理（Theorem 4.4-1）が保証するとおりである。</p>
                        <p className="mt-2"><InlineMath math="(0, 1)" /> 上では <InlineMath math="f(x) > 0" /> である。最小値 <InlineMath math="f(c) > 0" /> があると仮定すると、<InlineMath math="x \to 0+" /> で <InlineMath math="f(x) \to 0" /> なので <InlineMath math="f(x) < f(c)" /> となる <InlineMath math="x \in (0, 1)" /> があり、矛盾する。よって最小値は存在しない。下限 <InlineMath math="0" /> は値として実現されない（Example 4.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>イェンセンの不等式を用いて、任意の実数 <InlineMath math="a, b, c" /> について</p>
                    <BlockMath math="\left(\frac{a + b + c}{3}\right)^2 \leq \frac{a^2 + b^2 + c^2}{3}" />
                    <p className="mt-2">が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = x^2" /> は凸関数である（問題 4.3）。Proposition 4.5-1 を <InlineMath math="\lambda_1 = \lambda_2 = \lambda_3 = \frac{1}{3}" /> として適用すると</p>
                        <BlockMath math="f\left(\frac{a + b + c}{3}\right) \leq \frac{f(a) + f(b) + f(c)}{3}" />
                        <p className="mt-2">であり、これが主張の不等式である。等号は <InlineMath math="a = b = c" /> のときに成り立つ（Example 4.5-6）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="f(x) = \frac{1}{x}" /> は任意の <InlineMath math="a > 0" /> で連続であることを、<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法で示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="\delta = \min\left\{\frac{a}{2}, \frac{a^2\varepsilon}{2}\right\}" /> とおく。<InlineMath math="|x - a| < \delta" /> ならば、<InlineMath math="|x - a| < \frac{a}{2}" /> より <InlineMath math="x > \frac{a}{2} > 0" /> である。よって</p>
                        <BlockMath math="\left|\frac{1}{x} - \frac{1}{a}\right| = \frac{|x - a|}{xa} < \frac{2|x - a|}{a^2} < \frac{2\delta}{a^2} \leq \varepsilon" />
                        <p className="mt-2">である（Definition 4.1-1）。<InlineMath math="\delta" /> は <InlineMath math="a" /> に依存し、<InlineMath math="a" /> が <InlineMath math="0" /> に近いほど小さくとる必要がある。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="f" /> を <InlineMath math="[0, 1]" /> 上の連続関数で <InlineMath math="f(0) = f(1)" /> とする。<InlineMath math="f(c) = f\left(c + \frac{1}{2}\right)" /> をみたす <InlineMath math="c \in \left[0, \frac{1}{2}\right]" /> が存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(x) = f\left(x + \frac{1}{2}\right) - f(x)" /> を <InlineMath math="\left[0, \frac{1}{2}\right]" /> 上で考える。<InlineMath math="g" /> は連続関数の合成と差なので連続である（Proposition 4.2-1）。</p>
                        <BlockMath math="\begin{aligned} g(0) + g\left(\frac{1}{2}\right) &= \left(f\left(\frac{1}{2}\right) - f(0)\right) + \left(f(1) - f\left(\frac{1}{2}\right)\right) \\ &= f(1) - f(0) = 0 \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="g(0) = 0" /> なら <InlineMath math="c = 0" /> とすればよい。そうでなければ <InlineMath math="g(0)" /> と <InlineMath math="g\left(\frac{1}{2}\right)" /> は異符号であり、中間値の定理（Theorem 4.3-1）より <InlineMath math="g(c) = 0" /> となる <InlineMath math="c \in \left(0, \frac{1}{2}\right)" /> がある。いずれの場合も <InlineMath math="f(c) = f\left(c + \frac{1}{2}\right)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> が連続で、すべての <InlineMath math="x, y" /> について <InlineMath math="f(x + y) = f(x) + f(y)" /> をみたすとする。<InlineMath math="c = f(1)" /> とおくと、すべての <InlineMath math="x" /> について <InlineMath math="f(x) = cx" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>整数：<InlineMath math="x = y = 0" /> とすると <InlineMath math="f(0) = 2f(0)" /> なので <InlineMath math="f(0) = 0" /> である。帰納法で、自然数 <InlineMath math="n" /> について <InlineMath math="f(nx) = nf(x)" /> である。<InlineMath math="f(x) + f(-x) = f(0) = 0" /> より <InlineMath math="f(-x) = -f(x)" /> なので、整数 <InlineMath math="n" /> についても <InlineMath math="f(nx) = nf(x)" /> である。</p>
                        <p className="mt-2">有理数：<InlineMath math="q = \frac{m}{n}" />（<InlineMath math="n \geq 1" />）とすると <InlineMath math="nf\left(\frac{m}{n}\right) = f(m) = mc" /> なので、<InlineMath math="f(q) = cq" /> である。</p>
                        <p className="mt-2">実数：任意の <InlineMath math="x" /> に対し、有理数列 <InlineMath math="q_k \to x" /> がとれる（有理数の稠密性、Theorem 2.4-2）。<InlineMath math="f" /> は連続なので、Proposition 4.1-1 より <InlineMath math="f(x) = \lim f(q_k) = \lim cq_k = cx" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
