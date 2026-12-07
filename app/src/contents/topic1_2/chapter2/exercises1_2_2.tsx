import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_2_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>関数 <InlineMath math="f" /> の導関数の定義を述べよ。また、定義に従って <InlineMath math="f(x) = \frac{1}{x}" />（<InlineMath math="x \neq 0" />）の導関数を求めよ。</p>
                    <ExerciseSolution>
                        <p>差分商の <InlineMath math="h \to 0" /> での極限</p>
                        <BlockMath math="f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}" />
                        <p className="mt-2">が存在するとき、<InlineMath math="f" /> は <InlineMath math="x" /> で微分可能であるといい、これを導関数という（Definition 2.1-2）。</p>
                        <p className="mt-2"><InlineMath math="f(x) = 1/x" /> について、<InlineMath math="h \neq 0" /> が十分小さいとき</p>
                        <BlockMath math="\frac{f(x + h) - f(x)}{h} = \frac{1}{h}\left(\frac{1}{x + h} - \frac{1}{x}\right) = \frac{-1}{x(x + h)}" />
                        <p className="mt-2">である。<InlineMath math="h \to 0" /> とすると <InlineMath math="-\frac{1}{x^2}" /> に収束するので、<InlineMath math="f'(x) = -\frac{1}{x^2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>微分可能性と連続性の関係について成り立つ定理を述べよ。また、その逆が成り立たない例を挙げよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> が <InlineMath math="x = a" /> で微分可能ならば、<InlineMath math="f" /> は <InlineMath math="x = a" /> で連続である（Theorem 2.1-1）。</p>
                        <p className="mt-2">逆は成り立たない。<InlineMath math="f(x) = |x|" /> は <InlineMath math="x = 0" /> で連続だが、差分商 <InlineMath math="\frac{|h|}{h}" /> は <InlineMath math="h \to 0+" /> で <InlineMath math="1" />、<InlineMath math="h \to 0-" /> で <InlineMath math="-1" /> に近づくので極限をもたず、<InlineMath math="x = 0" /> で微分可能でない（Example 2.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>ロルの定理と平均値の定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>ロルの定理（Theorem 2.7-1）：<InlineMath math="f" /> が <InlineMath math="[a, b]" /> で連続、<InlineMath math="(a, b)" /> で微分可能で、<InlineMath math="f(a) = f(b)" /> ならば、<InlineMath math="f'(c) = 0" /> となる <InlineMath math="c \in (a, b)" /> が存在する。</p>
                        <p className="mt-2">平均値の定理（Theorem 2.7-2）：<InlineMath math="f" /> が <InlineMath math="[a, b]" /> で連続、<InlineMath math="(a, b)" /> で微分可能ならば</p>
                        <BlockMath math="\frac{f(b) - f(a)}{b - a} = f'(c)" />
                        <p className="mt-2">となる <InlineMath math="c \in (a, b)" /> が存在する。ロルの定理は、平均値の定理で <InlineMath math="f(a) = f(b)" /> とした特別な場合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>次の関数の導関数を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="y = x^3e^x" /></p>
                    <p className="mt-2">(2) <InlineMath math="y = \frac{\log x}{x}" /></p>
                    <p className="mt-2">(3) <InlineMath math="y = \cos(x^2 + 1)" /></p>
                    <ExerciseSolution>
                        <p>(1) 積の微分法則（Theorem 2.2-1）より</p>
                        <BlockMath math="y' = 3x^2e^x + x^3e^x = (x^3 + 3x^2)e^x" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) 商の微分法則（Proposition 2.2-2）より</p>
                        <BlockMath math="y' = \frac{\frac{1}{x} \cdot x - \log x \cdot 1}{x^2} = \frac{1 - \log x}{x^2}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(3) <InlineMath math="u = x^2 + 1" /> とおくと <InlineMath math="y = \cos u" /> であり、連鎖律（Theorem 2.3-1）より</p>
                        <BlockMath math="y' = -\sin u \cdot 2x = -2x\sin(x^2 + 1)" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>次の問いに答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="y = x^{\sin x}" />（<InlineMath math="x > 0" />）の導関数を、対数微分法で求めよ。</p>
                    <p className="mt-2">(2) 曲線 <InlineMath math="x^2 + xy + y^2 = 7" /> 上の点 <InlineMath math="(1, 2)" /> における接線の傾きを求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="y > 0" /> なので両辺の自然対数をとると <InlineMath math="\log y = \sin x \cdot \log x" /> である。両辺を <InlineMath math="x" /> で微分すると、左辺は連鎖律、右辺は積の微分法則により</p>
                        <BlockMath math="\frac{y'}{y} = \cos x \cdot \log x + \frac{\sin x}{x}" />
                        <p className="mt-2">となる（Proposition 2.3-1）。よって</p>
                        <BlockMath math="y' = x^{\sin x}\left(\cos x \log x + \frac{\sin x}{x}\right)" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) 点 <InlineMath math="(1, 2)" /> は <InlineMath math="1 + 2 + 4 = 7" /> より曲線上にある。両辺を <InlineMath math="x" /> で微分すると、<InlineMath math="y" /> を含む項には連鎖律で <InlineMath math="y'" /> が掛かるので（Proposition 2.3-2）</p>
                        <BlockMath math="2x + (y + xy') + 2yy' = 0" />
                        <p className="mt-2">である。<InlineMath math="y'" /> について解くと <InlineMath math="y' = -\frac{2x + y}{x + 2y}" /> であり、点 <InlineMath math="(1, 2)" /> では <InlineMath math="y' = -\frac{4}{5}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>次の極限を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{x \to 0} \frac{e^x - 1 - x}{x^2}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{x \to \infty} \frac{\log x}{x}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \lim_{x \to 0+} x^x" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="0/0" /> 型なので、ロピタルの定理（Theorem 2.6-1）より</p>
                        <BlockMath math="\lim_{x \to 0} \frac{e^x - 1 - x}{x^2} = \lim_{x \to 0} \frac{e^x - 1}{2x}" />
                        <p className="mt-2">である。右辺も <InlineMath math="0/0" /> 型なので、もう一度適用して <InlineMath math="\displaystyle \lim_{x \to 0} \frac{e^x}{2} = \frac{1}{2}" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\infty/\infty" /> 型なので、ロピタルの定理より <InlineMath math="\displaystyle \lim_{x \to \infty} \frac{1/x}{1} = 0" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="x^x = e^{x\log x}" /> である。<InlineMath math="x\log x" /> は <InlineMath math="0 \cdot \infty" /> 型で、<InlineMath math="x\log x = \frac{\log x}{1/x}" /> と変形してロピタルの定理を使うと</p>
                        <BlockMath math="\lim_{x \to 0+} \frac{1/x}{-1/x^2} = \lim_{x \to 0+} (-x) = 0" />
                        <p className="mt-2">である（Example 2.6-3）。指数関数は連続なので（Proposition 1.4-1）、<InlineMath math="x^x \to e^0 = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>関数 <InlineMath math="y = x^3 - 3x^2 + 1" /> の増減と凹凸を調べ、極値と変曲点を求めよ。</p>
                    <ExerciseSolution>
                        <p>導関数は</p>
                        <BlockMath math="\begin{aligned} y' &= 3x^2 - 6x = 3x(x - 2), \\ y'' &= 6x - 6 = 6(x - 1) \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">増減：<InlineMath math="x < 0" /> と <InlineMath math="x > 2" /> で <InlineMath math="y' > 0" />、<InlineMath math="0 < x < 2" /> で <InlineMath math="y' < 0" /> なので、Proposition 2.7-1 より <InlineMath math="y" /> は <InlineMath math="x \leq 0" /> で増加、<InlineMath math="0 \leq x \leq 2" /> で減少、<InlineMath math="x \geq 2" /> で増加する。よって <InlineMath math="x = 0" /> で極大値 <InlineMath math="1" />、<InlineMath math="x = 2" /> で極小値 <InlineMath math="8 - 12 + 1 = -3" /> をとる（Definition 2.7-1）。</p>
                        <p className="mt-2">凹凸：<InlineMath math="x < 1" /> で <InlineMath math="y'' < 0" /> なので上に凸、<InlineMath math="x > 1" /> で <InlineMath math="y'' > 0" /> なので下に凸である。<InlineMath math="x = 1" /> の前後で <InlineMath math="y''" /> の符号が変わるので、点 <InlineMath math="(1, -1)" /> は変曲点である（Proposition 2.7-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="2" number={8}>
                    <p>関数 <InlineMath math="y = \log (\cosh x)" /> の1階と2階の導関数を求め、<InlineMath math="y'' = 1 - (y')^2" /> が成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>合成関数の微分と Proposition 2.4-2 より <InlineMath math="y' = \sinh x / \cosh x = \tanh x" />、<InlineMath math="y'' = 1/\cosh^2 x" /> である。</p>
                        <p>Proposition 2.4-1 の <InlineMath math="\cosh^2 x - \sinh^2 x = 1" /> の両辺を <InlineMath math="\cosh^2 x" /> で割ると <InlineMath math="1 - \tanh^2 x = 1/\cosh^2 x" /> を得る。よって <InlineMath math="y'' = 1 - (y')^2" /> が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={9}>
                    <p>正の整数 <InlineMath math="n" /> について、次の等式を示せ。</p>
                    <BlockMath math="(x\sin x)^{(n)} = x\sin\left(x + \frac{n\pi}{2}\right) + n\sin\left(x + \frac{(n - 1)\pi}{2}\right)" />
                    <ExerciseSolution>
                        <p>まず、<InlineMath math="0" /> 以上の整数 <InlineMath math="k" /> について <InlineMath math="(\sin x)^{(k)} = \sin\left(x + \frac{k\pi}{2}\right)" /> を帰納法で示す。<InlineMath math="k = 0" /> では成り立つ。<InlineMath math="k" /> で成り立つとすると、連鎖律より</p>
                        <BlockMath math="(\sin x)^{(k+1)} = \cos\left(x + \frac{k\pi}{2}\right) = \sin\left(x + \frac{k\pi}{2} + \frac{\pi}{2}\right)" />
                        <p className="mt-2">であり、<InlineMath math="k + 1" /> でも成り立つ。</p>
                        <p className="mt-2"><InlineMath math="u = \sin x" />、<InlineMath math="v = x" /> としてライプニッツの公式（Theorem 2.5-1）を使う。<InlineMath math="v' = 1" />、<InlineMath math="v^{(k)} = 0" />（<InlineMath math="k \geq 2" />）なので、和の <InlineMath math="k = 0, 1" /> の項だけが残り</p>
                        <BlockMath math="\begin{aligned} (x\sin x)^{(n)} &= \binom{n}{0}u^{(n)}v + \binom{n}{1}u^{(n-1)}v' \\ &= x\sin\left(x + \frac{n\pi}{2}\right) + n\sin\left(x + \frac{(n - 1)\pi}{2}\right) \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="0 < a < b" /> のとき、次の不等式が成り立つことを示せ。</p>
                    <BlockMath math="\frac{b - a}{b} < \log b - \log a < \frac{b - a}{a}" />
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = \log x" /> は <InlineMath math="[a, b]" /> で連続、<InlineMath math="(a, b)" /> で微分可能で、<InlineMath math="f'(x) = 1/x" /> である（Proposition 2.1-1）。平均値の定理（Theorem 2.7-2）より</p>
                        <BlockMath math="\frac{\log b - \log a}{b - a} = \frac{1}{c}" />
                        <p className="mt-2">となる <InlineMath math="c \in (a, b)" /> が存在する。<InlineMath math="0 < a < c < b" /> なので <InlineMath math="\frac{1}{b} < \frac{1}{c} < \frac{1}{a}" /> である。各辺に <InlineMath math="b - a > 0" /> を掛けると</p>
                        <BlockMath math="\frac{b - a}{b} < \log b - \log a < \frac{b - a}{a}" />
                        <p className="mt-2">を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={11}>
                    <p>すべての実数 <InlineMath math="x" /> について <InlineMath math="e^x \geq 1 + x" /> が成り立ち、等号が成り立つのは <InlineMath math="x = 0" /> のときに限ることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(x) = e^x - 1 - x" /> とおくと、<InlineMath math="g" /> は微分可能で <InlineMath math="g'(x) = e^x - 1" />、<InlineMath math="g(0) = 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="x > 0" /> のとき：平均値の定理（Theorem 2.7-2）より、<InlineMath math="g(x) - g(0) = g'(c)x" /> となる <InlineMath math="c \in (0, x)" /> がある。<InlineMath math="c > 0" /> なので <InlineMath math="g'(c) = e^c - 1 > 0" /> であり、<InlineMath math="g(x) = g'(c)x > 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="x < 0" /> のとき：同様に <InlineMath math="g(0) - g(x) = g'(c)(0 - x)" /> となる <InlineMath math="c \in (x, 0)" /> がある。<InlineMath math="c < 0" /> なので <InlineMath math="g'(c) = e^c - 1 < 0" /> であり、<InlineMath math="-x > 0" /> と合わせて <InlineMath math="g(0) - g(x) < 0" />、すなわち <InlineMath math="g(x) > 0" /> である。</p>
                        <p className="mt-2">以上より、<InlineMath math="x \neq 0" /> では <InlineMath math="g(x) > 0" />、すなわち <InlineMath math="e^x > 1 + x" /> であり、<InlineMath math="x = 0" /> では等号が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="2" number={12}>
                    <p><InlineMath math="|x| < 1" /> において次の等式が成り立つことを証明せよ。</p>
                    <BlockMath math="\tanh^{-1} x = \frac{1}{2} \log \frac{1 + x}{1 - x}" />
                    <ExerciseSolution>
                        <p><InlineMath math="y = \tanh^{-1} x" /> とおくと、Definition 2.4-1 より次が成り立つ。</p>
                        <BlockMath math="x = \frac{e^y - e^{-y}}{e^y + e^{-y}} = \frac{e^{2y} - 1}{e^{2y} + 1}" />
                        <p>分母を払うと <InlineMath math="x e^{2y} + x = e^{2y} - 1" /> となり、<InlineMath math="e^{2y} (1 - x) = 1 + x" /> を得る。<InlineMath math="|x| < 1" /> なので <InlineMath math="(1+x)/(1-x) > 0" /> であり、対数をとれば主張の式になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
