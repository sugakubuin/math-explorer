import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_2_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>関数 <InlineMath math="f" /> が <InlineMath math="x = a" /> で連続であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>次の 3 条件がすべて成り立つとき、<InlineMath math="f" /> は <InlineMath math="x = a" /> で連続であるという（Definition 1.4-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="f(a)" /> が定義されている。</p>
                        <p className="mt-4">(2) 極限 <InlineMath math="\displaystyle \lim_{x \to a} f(x)" /> が存在する。</p>
                        <p className="mt-4">(3) <InlineMath math="\displaystyle \lim_{x \to a} f(x) = f(a)" /> である。</p>
                        <p className="mt-4">(2) だけでは不十分で、極限値が関数値に一致すること (3) まで必要である（§1.4 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>等比数列 <InlineMath math="\{r^n\}" /> の極限を、公比 <InlineMath math="r" /> の値で分類して述べよ。また、次の数列の極限を調べよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\left(-\frac{1}{2}\right)^n" /></p>
                    <p className="mt-2">(2) <InlineMath math="\left(\frac{3}{2}\right)^n" /></p>
                    <p className="mt-2">(3) <InlineMath math="(-1)^n" /></p>
                    <ExerciseSolution>
                        <p>Theorem 1.1-2 より、<InlineMath math="r > 1" /> なら <InlineMath math="+\infty" /> に発散、<InlineMath math="r = 1" /> なら <InlineMath math="1" /> に収束、<InlineMath math="|r| < 1" /> なら <InlineMath math="0" /> に収束、<InlineMath math="r \leq -1" /> なら振動して発散する。</p>
                        <p className="mt-4">(1) <InlineMath math="|-1/2| < 1" /> なので <InlineMath math="0" /> に収束する。</p>
                        <p className="mt-4">(2) <InlineMath math="3/2 > 1" /> なので <InlineMath math="+\infty" /> に発散する。</p>
                        <p className="mt-4">(3) <InlineMath math="r = -1 \leq -1" /> なので、<InlineMath math="-1, 1, -1, \ldots" /> と振動して発散する（Definition 1.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>単調数列と有界数列の定義を述べ、単調有界数列の収束に関する定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="n" /> で <InlineMath math="a_n \leq a_{n+1}" /> となる数列を単調増加、<InlineMath math="a_n \geq a_{n+1}" /> となる数列を単調減少という。すべての <InlineMath math="n" /> で <InlineMath math="a_n \leq M" /> となる定数 <InlineMath math="M" /> があるとき上に有界、<InlineMath math="a_n \geq m" /> となる定数 <InlineMath math="m" /> があるとき下に有界という（Definition 1.2-1）。</p>
                        <p className="mt-2">単調増加かつ上に有界な数列は収束し、単調減少かつ下に有界な数列も収束する（Theorem 1.2-2）。たとえば <InlineMath math="a_n = 1 - 1/n" /> は単調増加で <InlineMath math="a_n \leq 1" /> なので収束し、極限は <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>次の極限を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{n \to \infty} \frac{5n^2 - 3n + 2}{2n^2 + n - 4}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{n \to \infty} \frac{4^n - 3^n}{4^n + 2^n}" /></p>
                    <ExerciseSolution>
                        <p>(1) 分母と分子を <InlineMath math="n^2" /> で割ると</p>
                        <BlockMath math="\frac{5n^2 - 3n + 2}{2n^2 + n - 4} = \frac{5 - 3/n + 2/n^2}{2 + 1/n - 4/n^2}" />
                        <p className="mt-2">である。Theorem 1.1-1 より <InlineMath math="1/n \to 0" />、<InlineMath math="1/n^2 \to 0" /> であり、分母の極限は <InlineMath math="2 \neq 0" /> なので、Proposition 1.1-1 より極限は <InlineMath math="5/2" /> である。これは Corollary 1.1-1 の、次数が等しいときは最高次係数の比になるという結果と一致する。</p>
                        <p className="mt-4">(2) 分母と分子を <InlineMath math="4^n" /> で割ると</p>
                        <BlockMath math="\frac{4^n - 3^n}{4^n + 2^n} = \frac{1 - (3/4)^n}{1 + (1/2)^n}" />
                        <p className="mt-2">である。Theorem 1.1-2 より <InlineMath math="(3/4)^n \to 0" />、<InlineMath math="(1/2)^n \to 0" /> なので、Proposition 1.1-1 より極限は <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>次の極限を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{x \to 3} \frac{x^2 - x - 6}{x - 3}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{x \to 0} \frac{\sin 3x}{\sin 5x}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \lim_{x \to 0} \frac{1 - \cos 2x}{x^2}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x \neq 3" /> では <InlineMath math="\frac{x^2 - x - 6}{x - 3} = \frac{(x - 3)(x + 2)}{x - 3} = x + 2" /> である。極限は <InlineMath math="x \neq 3" /> での値だけで決まるので（Definition 1.3-1）、極限は <InlineMath math="3 + 2 = 5" /> である。</p>
                        <p className="mt-4">(2) 次のように変形する。</p>
                        <BlockMath math="\frac{\sin 3x}{\sin 5x} = \frac{3}{5} \cdot \frac{\sin 3x}{3x} \cdot \frac{5x}{\sin 5x}" />
                        <p className="mt-2">Theorem 1.2-4 より <InlineMath math="\frac{\sin 3x}{3x} \to 1" />、<InlineMath math="\frac{\sin 5x}{5x} \to 1" /> なので、Proposition 1.3-1 より極限は <InlineMath math="3/5" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="u = 2x" /> とおくと <InlineMath math="x \to 0" /> のとき <InlineMath math="u \to 0" /> であり、</p>
                        <BlockMath math="\frac{1 - \cos 2x}{x^2} = 4 \cdot \frac{1 - \cos u}{u^2}" />
                        <p className="mt-2">である。Corollary 1.2-1 より極限は <InlineMath math="4 \cdot \frac{1}{2} = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>次の問いに答えよ。</p>
                    <p className="mt-2">(1) 関数 <InlineMath math="f(x) = \frac{x^2 - 4}{x - 2}" />（<InlineMath math="x \neq 2" />）、<InlineMath math="f(2) = a" /> が <InlineMath math="x = 2" /> で連続となるように、定数 <InlineMath math="a" /> を定めよ。</p>
                    <p className="mt-2">(2) 関数 <InlineMath math="g(x) = \frac{|x - 1|}{x - 1}" /> について、極限 <InlineMath math="\displaystyle \lim_{x \to 1} g(x)" /> が存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x \neq 2" /> では <InlineMath math="f(x) = x + 2" /> なので、<InlineMath math="\displaystyle \lim_{x \to 2} f(x) = 4" /> である。Definition 1.4-1 の (3) より <InlineMath math="a = f(2) = 4" /> であればよい。</p>
                        <p className="mt-4">(2) <InlineMath math="x > 1" /> では <InlineMath math="|x - 1| = x - 1" /> なので <InlineMath math="g(x) = 1" />、<InlineMath math="x < 1" /> では <InlineMath math="|x - 1| = -(x - 1)" /> なので <InlineMath math="g(x) = -1" /> である。よって</p>
                        <BlockMath math="\lim_{x \to 1+} g(x) = 1, \qquad \lim_{x \to 1-} g(x) = -1" />
                        <p className="mt-2">であり、片側極限が一致しない（Definition 1.3-2）。Theorem 1.3-1 より <InlineMath math="\displaystyle \lim_{x \to 1} g(x)" /> は存在しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>はさみうちの原理を用いて、次の極限を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{n \to \infty} \frac{\cos(n\pi)}{n^2 + 1}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{x \to 0} x\sin\frac{1}{x}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="-1 \leq \cos(n\pi) \leq 1" /> なので</p>
                        <BlockMath math="-\frac{1}{n^2 + 1} \leq \frac{\cos(n\pi)}{n^2 + 1} \leq \frac{1}{n^2 + 1}" />
                        <p className="mt-2">である。両端は <InlineMath math="0" /> に収束するので、Theorem 1.1-3 より極限は <InlineMath math="0" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="x \neq 0" /> では <InlineMath math="\left|\sin\frac{1}{x}\right| \leq 1" /> なので</p>
                        <BlockMath math="-|x| \leq x\sin\frac{1}{x} \leq |x|" />
                        <p className="mt-2">である。<InlineMath math="x \to 0" /> のとき両端は <InlineMath math="0" /> に収束するので、Theorem 1.2-1 より極限は <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>方程式 <InlineMath math="x^3 - 4x + 1 = 0" /> は、ちょうど 3 個の実数解をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = x^3 - 4x + 1" /> は多項式なので <InlineMath math="\mathbb{R}" /> 全体で連続である（Proposition 1.4-1）。値を計算すると</p>
                        <BlockMath math="\begin{aligned} f(-3) &= -14, \quad f(-2) = 1, \\ f(0) &= 1, \quad f(1) = -2, \quad f(2) = 1 \end{aligned}" />
                        <p className="mt-2">である。区間 <InlineMath math="[-3, -2]" />、<InlineMath math="[0, 1]" />、<InlineMath math="[1, 2]" /> のそれぞれで、両端の値は異符号であり、<InlineMath math="0" /> はその間にある。中間値の定理（Theorem 1.4-2）より、開区間 <InlineMath math="(-3, -2)" />、<InlineMath math="(0, 1)" />、<InlineMath math="(1, 2)" /> のそれぞれに <InlineMath math="f(\xi) = 0" /> となる <InlineMath math="\xi" /> が存在する。これらの区間は互いに交わらないので、実数解は少なくとも 3 個ある。</p>
                        <p className="mt-2">一方、3 次方程式の実数解は高々 3 個である（解 <InlineMath math="\alpha" /> があれば <InlineMath math="f(x)" /> は <InlineMath math="x - \alpha" /> で割り切れ、残りは 2 次式になる）。よって実数解はちょうど 3 個である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>数列 <InlineMath math="\{a_n\}" /> を <InlineMath math="a_1 = 1" />、<InlineMath math="a_{n+1} = \sqrt{2 + a_n}" /> で定める。<InlineMath math="\{a_n\}" /> は収束し、その極限は <InlineMath math="2" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>上に有界であること：<InlineMath math="a_n < 2" /> を帰納法で示す。<InlineMath math="a_1 = 1 < 2" /> である。<InlineMath math="a_n < 2" /> なら <InlineMath math="a_{n+1} = \sqrt{2 + a_n} < \sqrt{4} = 2" /> である。また帰納法により <InlineMath math="a_n > 0" /> である。</p>
                        <p className="mt-2">単調増加であること：<InlineMath math="a_{n+1} > 0" />、<InlineMath math="a_n > 0" /> であり</p>
                        <BlockMath math="a_{n+1}^2 - a_n^2 = 2 + a_n - a_n^2 = (2 - a_n)(1 + a_n) > 0" />
                        <p className="mt-2">なので、<InlineMath math="a_{n+1} > a_n" /> である。</p>
                        <p className="mt-2">Theorem 1.2-2 より <InlineMath math="\{a_n\}" /> は収束する。極限を <InlineMath math="\alpha" /> とすると、<InlineMath math="a_n \geq a_1 = 1" /> より <InlineMath math="\alpha \geq 1" /> である。<InlineMath math="a_{n+1}^2 = 2 + a_n" /> の両辺の極限をとると、Proposition 1.1-1 より <InlineMath math="\alpha^2 = 2 + \alpha" />、すなわち <InlineMath math="(\alpha - 2)(\alpha + 1) = 0" /> である。<InlineMath math="\alpha \geq 1" /> なので <InlineMath math="\alpha = 2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="f" /> を閉区間 <InlineMath math="[0, 1]" /> 上の連続関数とし、すべての <InlineMath math="x \in [0, 1]" /> で <InlineMath math="0 \leq f(x) \leq 1" /> とする。このとき <InlineMath math="f(c) = c" /> をみたす <InlineMath math="c \in [0, 1]" /> が存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(x) = f(x) - x" /> とおくと、<InlineMath math="g" /> は連続関数の差なので <InlineMath math="[0, 1]" /> 上で連続である（Proposition 1.4-1）。仮定より</p>
                        <BlockMath math="g(0) = f(0) \geq 0, \qquad g(1) = f(1) - 1 \leq 0" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="g(0) = 0" /> なら <InlineMath math="c = 0" />、<InlineMath math="g(1) = 0" /> なら <InlineMath math="c = 1" /> とすればよい。そうでなければ <InlineMath math="g(0) > 0 > g(1)" /> であり、中間値の定理（Theorem 1.4-2）より <InlineMath math="g(c) = 0" /> となる <InlineMath math="c \in (0, 1)" /> が存在する。いずれの場合も <InlineMath math="f(c) = c" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
