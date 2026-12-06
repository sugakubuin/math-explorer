import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_3_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>関数 <InlineMath math="f" /> が点 <InlineMath math="a" /> で微分可能であることの定義を述べよ。また、微分可能性と連続性の関係を述べ、逆が成り立たない例を挙げよ。</p>
                    <ExerciseSolution>
                        <p>極限 <InlineMath math="\displaystyle \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}" /> が有限値として存在するとき、<InlineMath math="f" /> は <InlineMath math="a" /> で微分可能であるといい、その値を <InlineMath math="f'(a)" /> と書く（Definition 6.1-1）。</p>
                        <p className="mt-2"><InlineMath math="a" /> で微分可能ならば <InlineMath math="a" /> で連続である（Theorem 6.1-1）。逆は成り立たない。<InlineMath math="f(x) = |x|" /> は <InlineMath math="0" /> で連続だが、<InlineMath math="h \to 0+" /> での差分商は <InlineMath math="1" />、<InlineMath math="h \to 0-" /> では <InlineMath math="-1" /> なので、微分可能でない（Example 6.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>ロルの定理とラグランジュの平均値定理を述べよ。また、平均値定理から導かれる、導関数の符号と単調性の関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>ロルの定理：<InlineMath math="f" /> が <InlineMath math="[a, b]" /> で連続、<InlineMath math="(a, b)" /> で微分可能で <InlineMath math="f(a) = f(b)" /> ならば、<InlineMath math="f'(c) = 0" /> となる <InlineMath math="c \in (a, b)" /> が存在する（Theorem 6.2-1）。</p>
                        <p className="mt-2">平均値定理：<InlineMath math="f" /> が <InlineMath math="[a, b]" /> で連続、<InlineMath math="(a, b)" /> で微分可能ならば、<InlineMath math="\frac{f(b) - f(a)}{b - a} = f'(c)" /> となる <InlineMath math="c \in (a, b)" /> が存在する（Theorem 6.2-2）。</p>
                        <p className="mt-2">区間 <InlineMath math="I" /> 上で <InlineMath math="f' = 0" /> ならば <InlineMath math="f" /> は定数、<InlineMath math="f' \geq 0" /> ならば単調増加、<InlineMath math="f' > 0" /> ならば狭義単調増加である（Corollary 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>ラグランジュ型の剰余項をもつテイラーの定理を述べよ。また、<InlineMath math="f(x) = e^x" /> に <InlineMath math="a = 0" /> で適用した式を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> が <InlineMath math="[a, b]" /> で <InlineMath math="n" /> 回連続微分可能、<InlineMath math="(a, b)" /> で <InlineMath math="n + 1" /> 回微分可能ならば、ある <InlineMath math="c \in (a, b)" /> について</p>
                        <BlockMath math="\begin{aligned} f(b) &= \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(b - a)^k \\ &\quad + \frac{f^{(n+1)}(c)}{(n + 1)!}(b - a)^{n+1} \end{aligned}" />
                        <p className="mt-2">が成り立つ（Theorem 6.3-1）。</p>
                        <p className="mt-2"><InlineMath math="e^x" /> のすべての階数の導関数は <InlineMath math="e^x" /> で、<InlineMath math="0" /> での値は <InlineMath math="1" /> である。<InlineMath math="x > 0" /> について、ある <InlineMath math="c \in (0, x)" /> により</p>
                        <BlockMath math="e^x = 1 + x + \frac{x^2}{2!} + \cdots + \frac{x^n}{n!} + \frac{e^c}{(n + 1)!}x^{n+1}" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="f(x) = x^2\sin\frac{1}{x}" />（<InlineMath math="x \neq 0" />）、<InlineMath math="f(0) = 0" /> とする。<InlineMath math="f" /> は <InlineMath math="x = 0" /> で微分可能で <InlineMath math="f'(0) = 0" /> であるが、<InlineMath math="f'" /> は <InlineMath math="x = 0" /> で連続でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\left|\frac{f(h) - f(0)}{h}\right| = \left|h\sin\frac{1}{h}\right| \leq |h| \to 0" /> なので、<InlineMath math="f'(0) = 0" /> である（Definition 6.1-1）。</p>
                        <p className="mt-2"><InlineMath math="x \neq 0" /> では積と合成の微分（Proposition 6.1-1）により</p>
                        <BlockMath math="f'(x) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}" />
                        <p className="mt-2">である。<InlineMath math="x_n = \frac{1}{2n\pi} \to 0" /> のとき <InlineMath math="f'(x_n) = -1" />、<InlineMath math="y_n = \frac{1}{(2n + 1)\pi} \to 0" /> のとき <InlineMath math="f'(y_n) = 1" /> である。よって <InlineMath math="\displaystyle \lim_{x \to 0} f'(x)" /> は存在せず、<InlineMath math="f'" /> は <InlineMath math="0" /> で連続でない（Example 6.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>平均値定理を用いて、<InlineMath math="x > 0" /> について</p>
                    <BlockMath math="\frac{x}{1 + x} < \ln(1 + x) < x" />
                    <p className="mt-2">が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(t) = \ln(1 + t)" /> を <InlineMath math="[0, x]" /> で考える。平均値定理（Theorem 6.2-2）より、ある <InlineMath math="c \in (0, x)" /> について</p>
                        <BlockMath math="\ln(1 + x) = \ln(1 + x) - \ln 1 = \frac{x}{1 + c}" />
                        <p className="mt-2">である。<InlineMath math="0 < c < x" /> なので <InlineMath math="\frac{1}{1 + x} < \frac{1}{1 + c} < 1" /> であり、両辺に <InlineMath math="x > 0" /> を掛けて主張を得る（Example 6.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>次の極限を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{x \to 0} \frac{x - \sin x}{x^3}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{x \to 0+} x\ln x" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\frac{0}{0}" /> 型なので、ロピタルの定理（Theorem 6.4-1）を繰り返し適用する。</p>
                        <BlockMath math="\lim_{x \to 0} \frac{x - \sin x}{x^3} = \lim_{x \to 0} \frac{1 - \cos x}{3x^2} = \lim_{x \to 0} \frac{\sin x}{6x} = \frac{1}{6}" />
                        <p className="mt-2">最後は <InlineMath math="\displaystyle \lim_{x \to 0} \frac{\sin x}{x} = 1" /> を用いた。各段階で分母の導関数は <InlineMath math="0" /> の近くの <InlineMath math="x \neq 0" /> で <InlineMath math="0" /> でない。</p>
                        <p className="mt-4">(2) <InlineMath math="x\ln x = \frac{\ln x}{1/x}" /> は <InlineMath math="x \to 0+" /> で <InlineMath math="\frac{-\infty}{\infty}" /> 型である。ロピタルの定理より</p>
                        <BlockMath math="\lim_{x \to 0+} \frac{\ln x}{1/x} = \lim_{x \to 0+} \frac{1/x}{-1/x^2} = \lim_{x \to 0+} (-x) = 0" />
                        <p className="mt-2">である（Example 6.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="e^{0.1}" /> を <InlineMath math="e^x" /> の <InlineMath math="0" /> における 2 次のテイラー多項式で近似し、誤差が <InlineMath math="\frac{1}{3000}" /> 未満であることを示せ。ただし <InlineMath math="e^{0.1} < 2" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p>2 次のテイラー多項式は <InlineMath math="1 + x + \frac{x^2}{2}" /> なので、近似値は <InlineMath math="1 + 0.1 + 0.005 = 1.105" /> である。</p>
                        <p className="mt-2">テイラーの定理（Theorem 6.3-1）より、ある <InlineMath math="c \in (0, 0.1)" /> について剰余は <InlineMath math="\frac{e^c}{3!}(0.1)^3" /> である。<InlineMath math="e^c < e^{0.1} < 2" /> なので</p>
                        <BlockMath math="0 < e^{0.1} - 1.105 = \frac{e^c}{6} \cdot 0.001 < \frac{2 \cdot 0.001}{6} = \frac{1}{3000}" />
                        <p className="mt-2">である（Example 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="f" /> が <InlineMath math="\mathbb{R}" /> 上で微分可能で、すべての <InlineMath math="x" /> について <InlineMath math="f'(x) = f(x)" />、かつ <InlineMath math="f(0) = 1" /> をみたすとする。<InlineMath math="f(x) = e^x" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(x) = f(x)e^{-x}" /> とおく。積の微分（Proposition 6.1-1）より</p>
                        <BlockMath math="\begin{aligned} g'(x) &= f'(x)e^{-x} - f(x)e^{-x} \\ &= (f'(x) - f(x))e^{-x} = 0 \end{aligned}" />
                        <p className="mt-2">である。Corollary 6.2-1 より <InlineMath math="g" /> は定数であり、<InlineMath math="g(x) = g(0) = f(0) = 1" /> である。よって <InlineMath math="f(x) = e^x" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="p > 0" /> とする。方程式 <InlineMath math="x^3 + px + q = 0" /> はただ一つの実数解をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p>存在：<InlineMath math="f(x) = x^3 + px + q" /> は奇数次の実数係数多項式なので、中間値の定理により実数解をもつ（Corollary 4.3-1）。</p>
                        <p className="mt-2">一意性：異なる 2 つの解 <InlineMath math="\alpha < \beta" /> があると仮定する。<InlineMath math="f(\alpha) = f(\beta) = 0" /> なので、ロルの定理（Theorem 6.2-1）より <InlineMath math="f'(c) = 0" /> となる <InlineMath math="c \in (\alpha, \beta)" /> がある。しかし <InlineMath math="f'(c) = 3c^2 + p \geq p > 0" /> であり、矛盾する。よって実数解はただ一つである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="x > 0" /> について <InlineMath math="\sin x > x - \frac{x^3}{6}" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p>まず <InlineMath math="x > 0" /> について <InlineMath math="\sin x < x" /> を示す。<InlineMath math="x > 1" /> ならば <InlineMath math="\sin x \leq 1 < x" /> である。<InlineMath math="0 < x \leq 1" /> ならば、平均値定理（Theorem 6.2-2）より <InlineMath math="\sin x = x\cos c" /> となる <InlineMath math="c \in (0, x)" /> があり、<InlineMath math="0 < c < 1" /> なので <InlineMath math="\cos c < 1" />、よって <InlineMath math="\sin x < x" /> である。</p>
                        <p className="mt-2"><InlineMath math="g(x) = \sin x - x + \frac{x^3}{6}" /> とおく。<InlineMath math="g(0) = 0" /> である。</p>
                        <BlockMath math="g'(x) = \cos x - 1 + \frac{x^2}{2}, \qquad g''(x) = x - \sin x" />
                        <p className="mt-2">であり、<InlineMath math="g'(0) = 0" />、<InlineMath math="x > 0" /> で <InlineMath math="g''(x) > 0" /> である。Corollary 6.2-1 より <InlineMath math="g'" /> は <InlineMath math="[0, \infty)" /> で狭義単調増加なので、<InlineMath math="x > 0" /> で <InlineMath math="g'(x) > g'(0) = 0" /> である。再び Corollary 6.2-1 より <InlineMath math="g" /> は狭義単調増加なので、<InlineMath math="x > 0" /> で <InlineMath math="g(x) > g(0) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
