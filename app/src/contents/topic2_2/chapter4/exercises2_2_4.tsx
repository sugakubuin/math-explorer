import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>2 変数関数の極限 <InlineMath math="\displaystyle \lim_{(x, y) \to (a, b)} f(x, y) = L" /> の <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> による定義を述べよ。また、<InlineMath math="\displaystyle \lim_{(x, y) \to (0, 0)} (x^2 + y^2) = 0" /> を定義に従って示せ。</p>
                    <ExerciseSolution>
                        <p>次の条件が成り立つことである（Definition 4.1-1）。</p>
                        <BlockMath math="\begin{aligned} &\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall (x, y) \\ &\quad \Bigl(0 < \sqrt{(x - a)^2 + (y - b)^2} < \delta \\ &\qquad \Rightarrow |f(x, y) - L| < \varepsilon\Bigr) \end{aligned}" />
                        <p className="mt-2"><InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta = \sqrt{\varepsilon}" /> とおく。<InlineMath math="0 < \sqrt{x^2 + y^2} < \delta" /> ならば <InlineMath math="|x^2 + y^2 - 0| < \delta^2 = \varepsilon" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>偏導関数、方向微分、勾配の定義を述べよ。また、<InlineMath math="f(x, y) = x^2y + y^3" /> の点 <InlineMath math="(1, 2)" /> における勾配と、単位ベクトル <InlineMath math="\boldsymbol{u} = \left(\frac{3}{5}, \frac{4}{5}\right)" /> 方向の方向微分を求めよ。</p>
                    <ExerciseSolution>
                        <p>偏導関数は <InlineMath math="\displaystyle f_x(a, b) = \lim_{h \to 0} \frac{f(a + h, b) - f(a, b)}{h}" />（<InlineMath math="f_y" /> も同様）（Definition 4.2-1）、方向微分は <InlineMath math="\displaystyle D_{\boldsymbol{u}}f(a, b) = \lim_{t \to 0} \frac{f(a + tu_1, b + tu_2) - f(a, b)}{t}" />（Definition 4.2-2）、勾配は <InlineMath math="\nabla f = (f_x, f_y)" /> である（Definition 4.2-3）。</p>
                        <p className="mt-2"><InlineMath math="f_x = 2xy" />、<InlineMath math="f_y = x^2 + 3y^2" /> なので、<InlineMath math="\nabla f(1, 2) = (4, 13)" /> である。<InlineMath math="f" /> は多項式で全微分可能なので、<InlineMath math="D_{\boldsymbol{u}}f = \nabla f \cdot \boldsymbol{u}" /> で計算でき（Proposition 4.3-1）</p>
                        <BlockMath math="D_{\boldsymbol{u}}f(1, 2) = 4 \cdot \frac{3}{5} + 13 \cdot \frac{4}{5} = \frac{64}{5}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>全微分可能性の定義を述べ、全微分可能性、偏微分可能性、連続性、<InlineMath math="C^1" /> 級の間の関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>定数 <InlineMath math="A, B" /> があって</p>
                        <BlockMath math="\begin{aligned} f(a + h, b + k) &= f(a, b) + Ah + Bk + \varepsilon(h, k), \\ \lim_{(h, k) \to (0, 0)} \frac{\varepsilon(h, k)}{\sqrt{h^2 + k^2}} &= 0 \end{aligned}" />
                        <p className="mt-2">となるとき、<InlineMath math="f" /> は <InlineMath math="(a, b)" /> で全微分可能であるという（Definition 4.3-1）。</p>
                        <p className="mt-2">全微分可能ならば連続かつ偏微分可能で、<InlineMath math="A = f_x(a, b)" />、<InlineMath math="B = f_y(a, b)" /> である（Proposition 4.3-1）。<InlineMath math="C^1" /> 級（偏導関数が存在して連続）ならば全微分可能である（Theorem 4.4-1）。逆向きはいずれも成り立たず、偏微分可能でも連続とは限らない（Example 4.2-3、§4.3 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="f(x, y) = \frac{xy^2}{x^2 + y^4}" />（<InlineMath math="(x, y) \neq (0, 0)" />）について、原点を通るすべての直線に沿った極限は <InlineMath math="0" /> であるが、<InlineMath math="\displaystyle \lim_{(x, y) \to (0, 0)} f(x, y)" /> は存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>直線 <InlineMath math="y = mx" /> に沿うと、<InlineMath math="x \neq 0" /> で</p>
                        <BlockMath math="f(x, mx) = \frac{m^2x^3}{x^2 + m^4x^4} = \frac{m^2x}{1 + m^4x^2} \to 0" />
                        <p className="mt-2">である。直線 <InlineMath math="x = 0" /> に沿うと <InlineMath math="f(0, y) = 0" /> である。</p>
                        <p className="mt-2">一方、放物線 <InlineMath math="x = y^2" /> に沿うと、<InlineMath math="y \neq 0" /> で <InlineMath math="f(y^2, y) = \frac{y^4}{2y^4} = \frac{1}{2}" /> である。経路によって極限が異なるので、Proposition 4.1-1 より極限は存在しない（§4.1 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="\displaystyle \lim_{(x, y) \to (0, 0)} \frac{x^2y^2}{x^2 + y^2} = 0" /> を、<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法で示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(x, y) \neq (0, 0)" /> のとき、<InlineMath math="\frac{x^2}{x^2 + y^2} \leq 1" /> なので</p>
                        <BlockMath math="\left|\frac{x^2y^2}{x^2 + y^2}\right| \leq y^2 \leq x^2 + y^2" />
                        <p className="mt-2">である。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta = \sqrt{\varepsilon}" /> とおくと、<InlineMath math="0 < \sqrt{x^2 + y^2} < \delta" /> ならば値の絶対値は <InlineMath math="\delta^2 = \varepsilon" /> より小さい（Definition 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="f(x, y) = x^2 + 3xy" /> の点 <InlineMath math="(1, 1)" /> における、単位ベクトル <InlineMath math="\boldsymbol{u} = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)" /> 方向の方向微分を、定義に従って計算せよ。また、勾配との内積と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s = \frac{t}{\sqrt{2}}" /> とおくと、<InlineMath math="f(1 + s, 1 + s) = (1 + s)^2 + 3(1 + s)^2 = 4(1 + s)^2" /> である。よって</p>
                        <BlockMath math="\begin{aligned} \frac{f(1 + s, 1 + s) - f(1, 1)}{t} &= \frac{4(2s + s^2)}{t} \\ &= \frac{4}{\sqrt{2}}(2 + s) \to \frac{8}{\sqrt{2}} = 4\sqrt{2} \end{aligned}" />
                        <p className="mt-2">である（Definition 4.2-2）。</p>
                        <p className="mt-2"><InlineMath math="\nabla f = (2x + 3y, 3x)" /> より <InlineMath math="\nabla f(1, 1) = (5, 3)" /> であり、<InlineMath math="\nabla f \cdot \boldsymbol{u} = \frac{5 + 3}{\sqrt{2}} = 4\sqrt{2}" /> となって一致する（Proposition 4.3-1、Example 4.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="f(x, y) = x^2 + 2y^2" /> について、点 <InlineMath math="(1, 1)" /> で <InlineMath math="f" /> が最も速く増加する方向の単位ベクトルと、その方向の方向微分の値を求めよ。また、方向微分が <InlineMath math="0" /> となる方向を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\nabla f = (2x, 4y)" /> より <InlineMath math="\nabla f(1, 1) = (2, 4)" /> で、<InlineMath math="|\nabla f| = 2\sqrt{5}" /> である。Theorem 4.4-2 より、最も速く増加する方向は <InlineMath math="\frac{1}{\sqrt{5}}(1, 2)" /> で、その方向微分は <InlineMath math="2\sqrt{5}" /> である。</p>
                        <p className="mt-2"><InlineMath math="D_{\boldsymbol{u}}f = \nabla f \cdot \boldsymbol{u} = 0" /> となるのは、<InlineMath math="\boldsymbol{u}" /> が <InlineMath math="(2, 4)" /> と直交する <InlineMath math="\pm\frac{1}{\sqrt{5}}(2, -1)" /> のときである。これは等高線 <InlineMath math="x^2 + 2y^2 = 3" /> の点 <InlineMath math="(1, 1)" /> での接線方向である（§4.4 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="\displaystyle \lim_{(x, y) \to (1, 2)} (x^2 + y) = 3" /> を、<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法で示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="r = \sqrt{(x - 1)^2 + (y - 2)^2}" /> とおくと、<InlineMath math="|x - 1| \leq r" />、<InlineMath math="|y - 2| \leq r" /> である。</p>
                        <p className="mt-2"><InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="\delta = \min\left\{1, \frac{\varepsilon}{4}\right\}" /> とおく。<InlineMath math="0 < r < \delta" /> ならば <InlineMath math="|x - 1| < 1" /> より <InlineMath math="0 < x < 2" /> なので <InlineMath math="|x + 1| < 3" /> である。よって</p>
                        <BlockMath math="\begin{aligned} |x^2 + y - 3| &= |(x - 1)(x + 1) + (y - 2)| \\ &\leq 3|x - 1| + |y - 2| \leq 4r < 4\delta \leq \varepsilon \end{aligned}" />
                        <p className="mt-2">である（Definition 4.1-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="f(x, y) = \frac{x^3 - y^3}{x^2 + y^2}" />（<InlineMath math="(x, y) \neq (0, 0)" />）、<InlineMath math="f(0, 0) = 0" /> とする。<InlineMath math="f" /> は原点で連続であり、<InlineMath math="f_x(0, 0) = 1" />、<InlineMath math="f_y(0, 0) = -1" /> であるが、原点で全微分可能でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>連続性：<InlineMath math="|x^3| \leq |x|(x^2 + y^2)" />、<InlineMath math="|y^3| \leq |y|(x^2 + y^2)" /> なので <InlineMath math="|f(x, y)| \leq |x| + |y| \leq 2\sqrt{x^2 + y^2}" /> であり、<InlineMath math="\delta = \frac{\varepsilon}{2}" /> とすれば定義（Definition 4.1-2）をみたす。</p>
                        <p className="mt-2">偏導関数：<InlineMath math="f(h, 0) = h" />、<InlineMath math="f(0, h) = -h" /> なので、<InlineMath math="f_x(0, 0) = 1" />、<InlineMath math="f_y(0, 0) = -1" /> である（Definition 4.2-1）。</p>
                        <p className="mt-2">全微分可能でないこと：全微分可能なら <InlineMath math="A = 1" />、<InlineMath math="B = -1" /> でなければならない（Proposition 4.3-1）。このとき</p>
                        <BlockMath math="\begin{aligned} \varepsilon(h, k) &= f(h, k) - h + k \\ &= \frac{h^3 - k^3 - (h - k)(h^2 + k^2)}{h^2 + k^2} \\ &= \frac{hk(h - k)}{h^2 + k^2} \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="k = -h" />（<InlineMath math="h > 0" />）とすると <InlineMath math="\varepsilon(h, -h) = \frac{-2h^3}{2h^2} = -h" />、<InlineMath math="\sqrt{h^2 + k^2} = \sqrt{2}h" /> なので、比は <InlineMath math="-\frac{1}{\sqrt{2}}" /> であり <InlineMath math="0" /> に収束しない。Definition 4.3-1 をみたさないので、全微分可能でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="f(x, y) = \sqrt{|xy|}" /> は原点で偏微分可能であるが、全微分可能でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>偏導関数：<InlineMath math="f(h, 0) = 0" />、<InlineMath math="f(0, h) = 0" /> なので、<InlineMath math="f_x(0, 0) = f_y(0, 0) = 0" /> である（Definition 4.2-1）。</p>
                        <p className="mt-2">全微分可能でないこと：全微分可能なら <InlineMath math="A = B = 0" /> であり（Proposition 4.3-1）、<InlineMath math="\varepsilon(h, k) = \sqrt{|hk|}" /> について <InlineMath math="\frac{\varepsilon(h, k)}{\sqrt{h^2 + k^2}} \to 0" /> でなければならない。しかし <InlineMath math="k = h \neq 0" /> とすると</p>
                        <BlockMath math="\frac{\sqrt{h^2}}{\sqrt{2h^2}} = \frac{1}{\sqrt{2}}" />
                        <p className="mt-2">であり、<InlineMath math="0" /> に収束しない。よって全微分可能でない（Definition 4.3-1）。</p>
                        <p className="mt-2">この <InlineMath math="f" /> は原点で連続であり（<InlineMath math="\sqrt{|xy|} \leq \sqrt{x^2 + y^2}" />）、偏微分可能かつ連続でも全微分可能とは限らないことを示している（Example 4.3-4）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
