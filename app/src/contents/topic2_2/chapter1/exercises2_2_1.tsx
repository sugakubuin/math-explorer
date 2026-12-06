import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" /> の <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> による定義を述べよ。また、その否定「<InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" /> でない」を論理式で書け。</p>
                    <ExerciseSolution>
                        <p>次の条件が成り立つことである（Definition 1.1-1）。</p>
                        <BlockMath math="\begin{aligned} &\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \\ &\quad \bigl(0 < |x - a| < \delta \Rightarrow |f(x) - L| < \varepsilon\bigr) \end{aligned}" />
                        <p className="mt-2">量化子を入れ替えて結論を否定すると、否定は</p>
                        <BlockMath math="\begin{aligned} &\exists \varepsilon > 0,\ \forall \delta > 0,\ \exists x \\ &\quad \bigl(0 < |x - a| < \delta \text{ and } |f(x) - L| \geq \varepsilon\bigr) \end{aligned}" />
                        <p className="mt-2">である。どんなに <InlineMath math="\delta" /> を小さくしても、<InlineMath math="a" /> の <InlineMath math="\delta" /> 近くに <InlineMath math="f(x)" /> が <InlineMath math="L" /> から <InlineMath math="\varepsilon" /> 以上離れる点がある、という意味である（§1.1 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>不連続点の 3 つの種類を述べよ。また、次の関数の <InlineMath math="x = 0" /> における不連続点の種類を答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="f(x) = \frac{\sin x}{x}" />（<InlineMath math="x \neq 0" />）、<InlineMath math="f(0) = 0" /></p>
                    <p className="mt-2">(2) <InlineMath math="g(x) = 1" />（<InlineMath math="x \geq 0" />）、<InlineMath math="g(x) = -1" />（<InlineMath math="x < 0" />）</p>
                    <p className="mt-2">(3) <InlineMath math="h(x) = \sin\frac{1}{x}" />（<InlineMath math="x \neq 0" />）、<InlineMath math="h(0) = 0" /></p>
                    <ExerciseSolution>
                        <p>極限が存在するが関数値と異なる（または関数値がない）点を除去可能不連続点、左右の片側極限が存在するが異なる点を跳躍不連続点、片側極限の少なくとも一方が存在しない点を本質的不連続点という（Definition 1.3-3）。</p>
                        <p className="mt-4">(1) <InlineMath math="\displaystyle \lim_{x \to 0} \frac{\sin x}{x} = 1 \neq f(0)" /> なので、除去可能不連続点である（Example 1.2-5）。<InlineMath math="f(0) = 1" /> と定め直せば連続になる。</p>
                        <p className="mt-4">(2) 右側極限は <InlineMath math="1" />、左側極限は <InlineMath math="-1" /> で異なるので、跳躍不連続点である。</p>
                        <p className="mt-4">(3) 片側極限が存在しないので、本質的不連続点である（Example 1.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>ハイネの定理（数列による極限の特徴づけ）を述べよ。また、これを用いて <InlineMath math="\displaystyle \lim_{x \to 0} \cos\frac{1}{x}" /> が存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" /> であることは、<InlineMath math="a" /> に収束する任意の数列 <InlineMath math="\{x_n\}" />（<InlineMath math="x_n \neq a" />）について <InlineMath math="f(x_n) \to L" /> となることと同値である（Theorem 1.1-1）。</p>
                        <p className="mt-2"><InlineMath math="x_n = \frac{1}{2n\pi}" />、<InlineMath math="y_n = \frac{1}{(2n + 1)\pi}" /> とおくと、ともに <InlineMath math="0" /> に収束し <InlineMath math="0" /> と異なる。<InlineMath math="\cos\frac{1}{x_n} = \cos 2n\pi = 1" />、<InlineMath math="\cos\frac{1}{y_n} = \cos(2n + 1)\pi = -1" /> なので、2 つの数列で関数値の極限が異なる。ハイネの定理より、極限は存在しない（Example 1.1-6）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法を用いて、次の極限を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{x \to 2} (3x - 1) = 5" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{x \to 3} x^2 = 9" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="\delta = \frac{\varepsilon}{3}" /> とおく。<InlineMath math="0 < |x - 2| < \delta" /> ならば</p>
                        <BlockMath math="|(3x - 1) - 5| = 3|x - 2| < 3\delta = \varepsilon" />
                        <p className="mt-2">である（Definition 1.1-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="\delta = \min\left\{1, \frac{\varepsilon}{7}\right\}" /> とおく。<InlineMath math="0 < |x - 3| < \delta" /> ならば、<InlineMath math="|x - 3| < 1" /> より <InlineMath math="2 < x < 4" /> なので <InlineMath math="|x + 3| < 7" /> である。よって</p>
                        <BlockMath math="|x^2 - 9| = |x - 3||x + 3| < 7\delta \leq \varepsilon" />
                        <p className="mt-2">である。<InlineMath math="\delta" /> を <InlineMath math="1" /> 以下に制限して <InlineMath math="|x + 3|" /> を抑えるのが要点である（Example 1.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法を用いて、<InlineMath math="\displaystyle \lim_{x \to 1} \frac{1}{x} = 1" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="\delta = \min\left\{\frac{1}{2}, \frac{\varepsilon}{2}\right\}" /> とおく。<InlineMath math="0 < |x - 1| < \delta" /> ならば、<InlineMath math="|x - 1| < \frac{1}{2}" /> より <InlineMath math="x > \frac{1}{2}" /> なので <InlineMath math="\frac{1}{|x|} < 2" /> である。よって</p>
                        <BlockMath math="\left|\frac{1}{x} - 1\right| = \frac{|x - 1|}{|x|} < 2|x - 1| < 2\delta \leq \varepsilon" />
                        <p className="mt-2">である（Definition 1.1-1）。分母 <InlineMath math="|x|" /> が <InlineMath math="0" /> に近づかないように、先に <InlineMath math="\delta \leq \frac{1}{2}" /> と制限している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="\displaystyle \lim_{x \to \infty} \frac{2x + 1}{x + 3} = 2" /> を、定義に従って証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="R = \frac{5}{\varepsilon}" /> とおく。<InlineMath math="x > R" /> ならば <InlineMath math="x + 3 > R > 0" /> であり</p>
                        <BlockMath math="\begin{aligned} \left|\frac{2x + 1}{x + 3} - 2\right| &= \frac{|2x + 1 - 2x - 6|}{x + 3} \\ &= \frac{5}{x + 3} < \frac{5}{R} = \varepsilon \end{aligned}" />
                        <p className="mt-2">である。Definition 1.1-3 より主張が成り立つ（Example 1.1-5）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="f(x) = x^2\sin\frac{1}{x}" />（<InlineMath math="x \neq 0" />）、<InlineMath math="f(0) = 0" /> とする。<InlineMath math="f" /> は <InlineMath math="x = 0" /> で微分可能で <InlineMath math="f'(0) = 0" /> であることを確かめよ。また、<InlineMath math="\displaystyle \lim_{x \to 0} f'(x)" /> が存在しないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h \neq 0" /> のとき</p>
                        <BlockMath math="\left|\frac{f(h) - f(0)}{h}\right| = \left|h\sin\frac{1}{h}\right| \leq |h|" />
                        <p className="mt-2">なので、はさみうちの原理（Theorem 1.2-3）より差分商は <InlineMath math="0" /> に収束する。Definition 1.4-1 より <InlineMath math="f'(0) = 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="x \neq 0" /> では、積の微分法則と連鎖律（Theorem 1.4-2）より</p>
                        <BlockMath math="f'(x) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}" />
                        <p className="mt-2">である。第 1 項は <InlineMath math="0" /> に収束するが、第 2 項 <InlineMath math="\cos\frac{1}{x}" /> は <InlineMath math="x \to 0" /> で極限をもたない（問題 1.3）。よって <InlineMath math="\displaystyle \lim_{x \to 0} f'(x)" /> は存在しない。<InlineMath math="f" /> は微分可能だが、導関数は <InlineMath math="0" /> で連続でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="f" /> が点 <InlineMath math="a" /> で連続で <InlineMath math="f(a) > 0" /> ならば、ある <InlineMath math="\delta > 0" /> が存在して、<InlineMath math="|x - a| < \delta" /> をみたすすべての <InlineMath math="x" /> について <InlineMath math="f(x) > 0" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon = \frac{f(a)}{2} > 0" /> とおく。連続性の定義（Definition 1.3-1）より、ある <InlineMath math="\delta > 0" /> が存在して、<InlineMath math="|x - a| < \delta" /> ならば <InlineMath math="|f(x) - f(a)| < \varepsilon" /> である。このとき</p>
                        <BlockMath math="f(x) > f(a) - \varepsilon = \frac{f(a)}{2} > 0" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">この性質は、連続関数の符号が点の近くで保たれることを意味する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>関数 <InlineMath math="f" /> を、<InlineMath math="x" /> が有理数のとき <InlineMath math="f(x) = x" />、<InlineMath math="x" /> が無理数のとき <InlineMath math="f(x) = 0" /> と定める。<InlineMath math="f" /> は <InlineMath math="x = 0" /> で連続であり、<InlineMath math="a \neq 0" /> では連続でないことを示せ。ただし、どんな開区間にも有理数と無理数が含まれることは用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = 0" /> での連続性：すべての <InlineMath math="x" /> で <InlineMath math="|f(x)| \leq |x|" /> である。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta = \varepsilon" /> とすると、<InlineMath math="|x| < \delta" /> ならば <InlineMath math="|f(x) - f(0)| = |f(x)| \leq |x| < \varepsilon" /> である（Definition 1.3-1）。</p>
                        <p className="mt-2"><InlineMath math="a \neq 0" /> での不連続性：各 <InlineMath math="n" /> について区間 <InlineMath math="\left(a - \frac{1}{n}, a + \frac{1}{n}\right)" /> から <InlineMath math="a" /> と異なる有理数 <InlineMath math="x_n" /> と無理数 <InlineMath math="y_n" /> をとる。<InlineMath math="x_n \to a" />、<InlineMath math="y_n \to a" /> であり</p>
                        <BlockMath math="f(x_n) = x_n \to a, \qquad f(y_n) = 0 \to 0" />
                        <p className="mt-2">である。<InlineMath math="a \neq 0" /> なので 2 つの極限は異なり、ハイネの定理（Theorem 1.1-1）より <InlineMath math="\displaystyle \lim_{x \to a} f(x)" /> は存在しない。よって <InlineMath math="f" /> は <InlineMath math="a" /> で連続でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="f(x) = \sqrt{x}" />（<InlineMath math="x \geq 0" />）について、次を <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法で示せ。</p>
                    <p className="mt-2">(1) 任意の <InlineMath math="a > 0" /> で <InlineMath math="f" /> は連続である。</p>
                    <p className="mt-2">(2) <InlineMath math="f" /> は <InlineMath math="x = 0" /> で右側から連続である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="\delta = \min\{a, \varepsilon\sqrt{a}\}" /> とおく。<InlineMath math="|x - a| < \delta" /> ならば <InlineMath math="x > 0" /> であり</p>
                        <BlockMath math="|\sqrt{x} - \sqrt{a}| = \frac{|x - a|}{\sqrt{x} + \sqrt{a}} \leq \frac{|x - a|}{\sqrt{a}} < \frac{\delta}{\sqrt{a}} \leq \varepsilon" />
                        <p className="mt-2">である（Definition 1.3-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="\delta = \varepsilon^2" /> とおく。<InlineMath math="0 \leq x < \delta" /> ならば <InlineMath math="|\sqrt{x} - 0| = \sqrt{x} < \sqrt{\delta} = \varepsilon" /> である。よって <InlineMath math="f" /> は <InlineMath math="0" /> で右側から連続であり、区間 <InlineMath math="[0, \infty)" /> 上で連続である（Definition 1.3-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
