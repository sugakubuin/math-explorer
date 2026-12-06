import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_3_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>区間 <InlineMath math="I" /> 上の関数 <InlineMath math="f" /> が一様連続であることの定義を述べよ。また、各点での連続性の定義との違いを、量化子の順序に注目して説明せよ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="\delta > 0" /> が存在し、<InlineMath math="x, y \in I" /> が <InlineMath math="|x - y| < \delta" /> をみたせば <InlineMath math="|f(x) - f(y)| < \varepsilon" /> となるとき、<InlineMath math="f" /> は <InlineMath math="I" /> 上で一様連続であるという（Definition 5.1-1）。</p>
                        <p className="mt-2">各点での連続性では「任意の点 <InlineMath math="a" /> と任意の <InlineMath math="\varepsilon" /> に対して <InlineMath math="\delta" /> が存在する」ので、<InlineMath math="\delta" /> は <InlineMath math="\varepsilon" /> と点 <InlineMath math="a" /> の両方に依存してよい。一様連続性では <InlineMath math="\delta" /> を選んだ後に点 <InlineMath math="x, y" /> を動かすので、<InlineMath math="\delta" /> は <InlineMath math="\varepsilon" /> だけで決まり、区間内のすべての点で共通にとれる（§5.1 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>ハイネ＝カントールの定理を述べよ。また、区間 <InlineMath math="(0, 1]" /> 上の <InlineMath math="f(x) = \frac{1}{x}" /> がこの定理の結論をみたさないことから、定理のどの仮定が必要であるとわかるかを答えよ。</p>
                    <ExerciseSolution>
                        <p>有界閉区間 <InlineMath math="[a, b]" /> 上で連続な関数は、<InlineMath math="[a, b]" /> 上で一様連続である（Theorem 5.2-1）。</p>
                        <p className="mt-2"><InlineMath math="\frac{1}{x}" /> は <InlineMath math="(0, 1]" /> 上で連続であるが、一様連続でない（Example 5.1-3）。<InlineMath math="(0, 1]" /> は有界だが閉区間でないので、区間が閉じているという仮定は外せない（Example 5.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>リプシッツ連続の定義を述べ、リプシッツ連続、一様連続、各点連続の間の包含関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>ある定数 <InlineMath math="L \geq 0" /> があって、任意の <InlineMath math="x, y \in I" /> について <InlineMath math="|f(x) - f(y)| \leq L|x - y|" /> となるとき、<InlineMath math="f" /> は <InlineMath math="I" /> 上でリプシッツ連続であるという（Definition 5.4-1）。</p>
                        <p className="mt-2">リプシッツ連続ならば一様連続であり、一様連続ならば各点で連続である。逆はどちらも一般には成り立たない（Proposition 5.4-1）。たとえば <InlineMath math="\sqrt{x}" /> は <InlineMath math="[0, 1]" /> 上で一様連続だが、リプシッツ連続でない（Example 5.4-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>次の関数が指定された区間で一様連続であることを、定義に従って示せ。<InlineMath math="\delta" /> を <InlineMath math="\varepsilon" /> の式で与えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="f(x) = 3x + 1" />、区間 <InlineMath math="\mathbb{R}" /></p>
                    <p className="mt-2">(2) <InlineMath math="g(x) = x^2" />、区間 <InlineMath math="[0, 2]" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="|f(x) - f(y)| = 3|x - y|" /> である。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta = \frac{\varepsilon}{3}" /> とすれば、<InlineMath math="|x - y| < \delta" /> ならば <InlineMath math="|f(x) - f(y)| < \varepsilon" /> である（Definition 5.1-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="x, y \in [0, 2]" /> ならば <InlineMath math="|x + y| \leq 4" /> なので、<InlineMath math="|g(x) - g(y)| = |x + y||x - y| \leq 4|x - y|" /> である。<InlineMath math="\delta = \frac{\varepsilon}{4}" /> とすればよい（Example 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="f(x) = x^2" /> は <InlineMath math="\mathbb{R}" /> 上で一様連続でないことを、数列による判定法で示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_n = n + \frac{1}{n}" />、<InlineMath math="y_n = n" /> とおく。<InlineMath math="|x_n - y_n| = \frac{1}{n} \to 0" /> である。一方</p>
                        <BlockMath math="|f(x_n) - f(y_n)| = \left(n + \frac{1}{n}\right)^2 - n^2 = 2 + \frac{1}{n^2} \geq 2" />
                        <p className="mt-2">である。<InlineMath math="\varepsilon_0 = 2" /> として Proposition 5.1-1 の条件がみたされるので、<InlineMath math="f" /> は <InlineMath math="\mathbb{R}" /> 上で一様連続でない（Example 5.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="f(x) = \sin\frac{1}{x}" /> は区間 <InlineMath math="(0, 1)" /> 上で一様連続でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_n = \frac{1}{2n\pi + \frac{\pi}{2}}" />、<InlineMath math="y_n = \frac{1}{2n\pi}" /> とおくと、どちらも <InlineMath math="(0, 1)" /> に属し、<InlineMath math="f(x_n) = 1" />、<InlineMath math="f(y_n) = 0" /> である。</p>
                        <BlockMath math="|x_n - y_n| = \frac{\frac{\pi}{2}}{2n\pi\left(2n\pi + \frac{\pi}{2}\right)} < \frac{1}{8\pi n^2} \to 0" />
                        <p className="mt-2">である。<InlineMath math="\varepsilon_0 = 1" /> として Proposition 5.1-1 の条件がみたされるので、一様連続でない（Example 5.1-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>次の関数がリプシッツ連続であることを示し、リプシッツ定数を一つ与えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="f(x) = \sin x" />、区間 <InlineMath math="\mathbb{R}" /></p>
                    <p className="mt-2">(2) <InlineMath math="g(x) = x^2" />、区間 <InlineMath math="[-1, 3]" /></p>
                    <ExerciseSolution>
                        <p>(1) 和積の公式と、すべての実数 <InlineMath math="t" /> について <InlineMath math="|\sin t| \leq |t|" />、<InlineMath math="|\cos t| \leq 1" /> であることを用いると</p>
                        <BlockMath math="\begin{aligned} |\sin x - \sin y| &= 2\left|\cos\frac{x + y}{2}\right|\left|\sin\frac{x - y}{2}\right| \\ &\leq 2 \cdot \frac{|x - y|}{2} = |x - y| \end{aligned}" />
                        <p className="mt-2">である。よって <InlineMath math="L = 1" /> のリプシッツ連続である（Definition 5.4-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="x, y \in [-1, 3]" /> ならば <InlineMath math="|x + y| \leq 6" /> なので、<InlineMath math="|g(x) - g(y)| = |x + y||x - y| \leq 6|x - y|" /> である。<InlineMath math="L = 6" /> のリプシッツ連続である（Example 5.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="f(x) = \sqrt{x}" /> について、次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="f" /> は <InlineMath math="[0, \infty)" /> 上で一様連続である。</p>
                    <p className="mt-2">(2) <InlineMath math="f" /> は <InlineMath math="[0, 1]" /> 上でリプシッツ連続でない。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x \geq y \geq 0" /> とする。</p>
                        <BlockMath math="\left(\sqrt{y} + \sqrt{x - y}\right)^2 = x + 2\sqrt{y(x - y)} \geq x" />
                        <p className="mt-2">なので <InlineMath math="\sqrt{x} \leq \sqrt{y} + \sqrt{x - y}" />、すなわち <InlineMath math="|\sqrt{x} - \sqrt{y}| \leq \sqrt{|x - y|}" /> である。<InlineMath math="x < y" /> の場合も同様である。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta = \varepsilon^2" /> とすれば、<InlineMath math="|x - y| < \delta" /> ならば <InlineMath math="|\sqrt{x} - \sqrt{y}| < \varepsilon" /> である（Definition 5.1-1）。</p>
                        <p className="mt-4">(2) 定数 <InlineMath math="L" /> でリプシッツ連続であると仮定する。<InlineMath math="0 < x \leq 1" /> について <InlineMath math="\sqrt{x} = |f(x) - f(0)| \leq Lx" /> なので、<InlineMath math="\frac{1}{\sqrt{x}} \leq L" /> である。<InlineMath math="x = \frac{1}{(L + 1)^2}" /> とすると <InlineMath math="L + 1 \leq L" /> となり矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>有界な開区間 <InlineMath math="(a, b)" /> 上で一様連続な関数 <InlineMath math="f" /> は、<InlineMath math="(a, b)" /> 上で有界であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon = 1" /> に対して、一様連続性の <InlineMath math="\delta > 0" /> をとる（Definition 5.1-1）。<InlineMath math="h = \frac{b - a}{m + 1} < \delta" /> となる自然数 <InlineMath math="m" /> をとり、<InlineMath math="c_j = a + jh" />（<InlineMath math="j = 1, \ldots, m" />）とおく。</p>
                        <p className="mt-2">任意の <InlineMath math="x \in (a, b)" /> について、<InlineMath math="|x - c_j| \leq h" /> となる <InlineMath math="j" /> がある。実際、<InlineMath math="x \leq c_1" /> ならば <InlineMath math="j = 1" />、<InlineMath math="x \geq c_m" /> ならば <InlineMath math="j = m" />、<InlineMath math="c_j \leq x \leq c_{j+1}" /> ならばその <InlineMath math="j" /> をとればよい。<InlineMath math="h < \delta" /> なので <InlineMath math="|f(x) - f(c_j)| < 1" /> である。</p>
                        <p className="mt-2">よって、<InlineMath math="M = \max\{|f(c_1)|, \ldots, |f(c_m)|\}" /> とおくと、すべての <InlineMath math="x \in (a, b)" /> について <InlineMath math="|f(x)| < M + 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="f" /> を区間 <InlineMath math="(0, 1]" /> 上で一様連続な関数とする。極限 <InlineMath math="\displaystyle \lim_{x \to 0+} f(x)" /> が存在することを示せ。また、このことから <InlineMath math="\frac{1}{x}" /> と <InlineMath math="\sin\frac{1}{x}" /> が <InlineMath math="(0, 1]" /> 上で一様連続でないことを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\{x_n\}" /> を <InlineMath math="(0, 1]" /> 内の <InlineMath math="0" /> に収束する数列とする。<InlineMath math="\varepsilon > 0" /> に対して、一様連続性の <InlineMath math="\delta" /> をとる。<InlineMath math="n \geq N" /> で <InlineMath math="x_n < \frac{\delta}{2}" /> となる <InlineMath math="N" /> をとると、<InlineMath math="m, n \geq N" /> で <InlineMath math="|x_m - x_n| < \delta" /> なので <InlineMath math="|f(x_m) - f(x_n)| < \varepsilon" /> である。よって <InlineMath math="\{f(x_n)\}" /> はコーシー列であり、収束する（Theorem 3.3-1）。</p>
                        <p className="mt-2">極限が数列の取り方によらないことを示す。<InlineMath math="0" /> に収束する 2 つの数列 <InlineMath math="\{x_n\}" />、<InlineMath math="\{y_n\}" /> について、交互に並べた <InlineMath math="x_1, y_1, x_2, y_2, \ldots" /> も <InlineMath math="0" /> に収束するので、その像も収束する。<InlineMath math="\{f(x_n)\}" /> と <InlineMath math="\{f(y_n)\}" /> はその部分列なので、同じ極限をもつ（Proposition 3.2-1）。したがって、<InlineMath math="0" /> に収束する任意の数列について <InlineMath math="f(x_n)" /> は共通の値 <InlineMath math="\alpha" /> に収束し、<InlineMath math="\displaystyle \lim_{x \to 0+} f(x) = \alpha" /> である。</p>
                        <p className="mt-2"><InlineMath math="\frac{1}{x}" /> は <InlineMath math="x \to 0+" /> で発散し、<InlineMath math="\sin\frac{1}{x}" /> は <InlineMath math="x \to 0+" /> で極限をもたない（<InlineMath math="x_n" />、<InlineMath math="y_n" /> を問題 5.6 のようにとると値が <InlineMath math="1" /> と <InlineMath math="0" />）。よってどちらも <InlineMath math="(0, 1]" /> 上で一様連続でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
