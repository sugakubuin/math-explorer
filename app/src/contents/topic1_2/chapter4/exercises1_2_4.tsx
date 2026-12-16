import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_2_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>無限級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty a_n" /> が収束することの定義を述べよ。また、収束の必要条件を述べ、その逆が成り立たない例を挙げよ。</p>
                    <ExerciseSolution>
                        <p>部分和 <InlineMath math="S_n = a_1 + a_2 + \cdots + a_n" /> の数列 <InlineMath math="\{S_n\}" /> が実数 <InlineMath math="S" /> に収束するとき、級数は収束するといい、<InlineMath math="S" /> をその和という（Definition 4.1-1、Definition 4.1-2）。</p>
                        <p className="mt-2">級数が収束するならば <InlineMath math="\displaystyle \lim_{n \to \infty} a_n = 0" /> である（Theorem 4.1-1）。</p>
                        <p className="mt-2">逆は成り立たない。調和級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{n}" /> は <InlineMath math="\frac{1}{n} \to 0" /> をみたすが、発散する（§4.2 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>初項 <InlineMath math="a" />（<InlineMath math="a \neq 0" />）、公比 <InlineMath math="r" /> の等比級数の収束条件と和を述べよ。また、次の問いに答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \sum_{n=1}^\infty 3\left(-\frac{1}{2}\right)^{n-1}" /> の和を求めよ。</p>
                    <p className="mt-2">(2) 循環小数 <InlineMath math="0.121212\ldots" /> を分数で表せ。</p>
                    <ExerciseSolution>
                        <p>等比級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty ar^{n-1}" /> は、<InlineMath math="|r| < 1" /> のとき収束して和は <InlineMath math="\frac{a}{1 - r}" /> であり、<InlineMath math="|r| \geq 1" /> のとき発散する（Theorem 4.1-2）。</p>
                        <p className="mt-4">(1) <InlineMath math="a = 3" />、<InlineMath math="r = -\frac{1}{2}" /> で <InlineMath math="|r| < 1" /> なので、和は <InlineMath math="\frac{3}{1 + 1/2} = 2" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="0.121212\ldots = \frac{12}{100} + \frac{12}{100^2} + \cdots" /> は、<InlineMath math="a = \frac{12}{100}" />、<InlineMath math="r = \frac{1}{100}" /> の等比級数である。和は</p>
                        <BlockMath math="\frac{12/100}{1 - 1/100} = \frac{12}{99} = \frac{4}{33}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>級数 <InlineMath math="\sum a_n" /> が絶対収束すること、条件収束することの定義を述べよ。また、交代調和級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}" /> はどちらであるかを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sum |a_n|" /> が収束するとき、<InlineMath math="\sum a_n" /> は絶対収束するという。<InlineMath math="\sum a_n" /> は収束するが <InlineMath math="\sum |a_n|" /> は発散するとき、条件収束するという（Definition 4.2-2）。絶対収束する級数は収束する（Proposition 4.2-2）。</p>
                        <p className="mt-2">交代調和級数では <InlineMath math="a_n = \frac{1}{n}" /> が正で単調減少し、<InlineMath math="0" /> に収束するので、ライプニッツの定理（Theorem 4.2-4）より収束する。一方、絶対値をとった級数は調和級数で発散する（§4.2 備考）。よって条件収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>次の級数の収束・発散を判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{n}{2n + 1}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{n^2 + 1}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{2n - 1}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\frac{n}{2n + 1} = \frac{1}{2 + 1/n} \to \frac{1}{2} \neq 0" /> なので、Theorem 4.1-1 の対偶より発散する（§4.1 備考）。</p>
                        <p className="mt-4">(2) <InlineMath math="0 < \frac{1}{n^2 + 1} < \frac{1}{n^2}" /> であり、<InlineMath math="\sum \frac{1}{n^2}" /> は <InlineMath math="p = 2 > 1" /> の <InlineMath math="p" /> 級数なので収束する（§4.2 備考）。比較判定法（Theorem 4.2-1）より収束する。</p>
                        <p className="mt-4">(3) <InlineMath math="2n - 1 < 2n" /> より <InlineMath math="\frac{1}{2n - 1} > \frac{1}{2n} > 0" /> である。<InlineMath math="\sum \frac{1}{2n} = \frac{1}{2}\sum \frac{1}{n}" /> は発散するので、比較判定法（Theorem 4.2-1）より発散する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>次の正項級数の収束・発散を判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{n^2}{3^n}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{n!}{n^n}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \sum_{n=1}^\infty \left(\frac{n}{2n + 1}\right)^n" /></p>
                    <ExerciseSolution>
                        <p>(1) 隣接項の比は</p>
                        <BlockMath math="\frac{a_{n+1}}{a_n} = \frac{(n + 1)^2}{3^{n+1}} \cdot \frac{3^n}{n^2} = \frac{1}{3}\left(1 + \frac{1}{n}\right)^2 \to \frac{1}{3}" />
                        <p className="mt-2">である。<InlineMath math="\frac{1}{3} < 1" /> なので、比判定法（Theorem 4.2-2）より収束する。</p>
                        <p className="mt-4">(2) 隣接項の比は</p>
                        <BlockMath math="\begin{aligned} \frac{a_{n+1}}{a_n} &= \frac{(n + 1)!}{(n + 1)^{n+1}} \cdot \frac{n^n}{n!} \\ &= \left(\frac{n}{n + 1}\right)^n = \frac{1}{(1 + 1/n)^n} \end{aligned}" />
                        <p className="mt-2">である。Definition 1.2-2 より分母は <InlineMath math="e" /> に収束するので、比は <InlineMath math="\frac{1}{e} < 1" /> に収束する。比判定法（Theorem 4.2-2）より収束する。</p>
                        <p className="mt-4">(3) <InlineMath math="\sqrt[n]{a_n} = \frac{n}{2n + 1} \to \frac{1}{2} < 1" /> なので、根判定法（Theorem 4.2-3）より収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>べき級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{(x - 1)^n}{n \cdot 3^n}" /> の収束半径と収束域を求めよ。</p>
                    <ExerciseSolution>
                        <p>係数は <InlineMath math="c_n = \frac{1}{n \cdot 3^n}" /> であり</p>
                        <BlockMath math="\left|\frac{c_{n+1}}{c_n}\right| = \frac{n \cdot 3^n}{(n + 1)3^{n+1}} = \frac{1}{3} \cdot \frac{n}{n + 1} \to \frac{1}{3}" />
                        <p className="mt-2">である。Theorem 4.3-1 より収束半径は <InlineMath math="R = 3" /> であり、<InlineMath math="|x - 1| < 3" />、すなわち <InlineMath math="-2 < x < 4" /> で絶対収束し、<InlineMath math="|x - 1| > 3" /> で発散する。</p>
                        <p className="mt-2">端点を個別に調べる（Definition 4.3-2）。<InlineMath math="x = 4" /> では <InlineMath math="\sum \frac{3^n}{n \cdot 3^n} = \sum \frac{1}{n}" /> となり発散する（§4.2 備考）。<InlineMath math="x = -2" /> では <InlineMath math="\sum \frac{(-1)^n}{n}" /> となり、ライプニッツの定理（Theorem 4.2-4）より収束する。</p>
                        <p className="mt-2">よって収束域は <InlineMath math="[-2, 4)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>マクローリン展開を用いて、次の極限を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{x \to 0} \frac{x - \log(1 + x)}{x^2}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{x \to 0} \frac{e^{-x^2} - 1 + x^2}{x^4}" /></p>
                    <ExerciseSolution>
                        <p>(1) Theorem 4.4-2 より、<InlineMath math="|x| < 1" /> で</p>
                        <BlockMath math="\log(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots" />
                        <p className="mt-2">である。よって</p>
                        <BlockMath math="\frac{x - \log(1 + x)}{x^2} = \frac{1}{2} - \frac{x}{3} + \cdots \to \frac{1}{2}" />
                        <p className="mt-2">である（§4.4 備考）。</p>
                        <p className="mt-4">(2) Theorem 4.4-2 の <InlineMath math="e^t" /> の展開はすべての実数 <InlineMath math="t" /> で成り立つので、<InlineMath math="t = -x^2" /> を代入して</p>
                        <BlockMath math="e^{-x^2} = 1 - x^2 + \frac{x^4}{2} - \frac{x^6}{6} + \cdots" />
                        <p className="mt-2">である。よって</p>
                        <BlockMath math="\frac{e^{-x^2} - 1 + x^2}{x^4} = \frac{1}{2} - \frac{x^2}{6} + \cdots \to \frac{1}{2}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{n(n + 2)}" /> は収束し、その和が <InlineMath math="\frac{3}{4}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>部分分数分解により <InlineMath math="\frac{1}{k(k + 2)} = \frac{1}{2}\left(\frac{1}{k} - \frac{1}{k + 2}\right)" /> である。部分和を計算すると、途中の項が打ち消し合い</p>
                        <BlockMath math="\begin{aligned} S_n &= \frac{1}{2}\sum_{k=1}^n \left(\frac{1}{k} - \frac{1}{k + 2}\right) \\ &= \frac{1}{2}\left(1 + \frac{1}{2} - \frac{1}{n + 1} - \frac{1}{n + 2}\right) \end{aligned}" />
                        <p className="mt-2">となる。<InlineMath math="n \to \infty" /> のとき <InlineMath math="\frac{1}{n + 1} \to 0" />、<InlineMath math="\frac{1}{n + 2} \to 0" /> なので、<InlineMath math="S_n \to \frac{1}{2} \cdot \frac{3}{2} = \frac{3}{4}" /> である。Definition 4.1-2 より、級数は収束して和は <InlineMath math="\frac{3}{4}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="|x| < 1" /> のとき</p>
                    <BlockMath math="\sum_{n=1}^\infty nx^{n-1} = \frac{1}{(1 - x)^2}" />
                    <p className="mt-2">が成り立つことを示せ。さらに、これを用いて <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{n}{2^n} = 2" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>等比級数の和の公式（Theorem 4.1-2）より、<InlineMath math="|x| < 1" /> で</p>
                        <BlockMath math="\frac{1}{1 - x} = \sum_{n=0}^\infty x^n" />
                        <p className="mt-2">である。このべき級数の係数はすべて <InlineMath math="1" /> なので、Theorem 4.3-1 より収束半径は <InlineMath math="R = 1" /> である。Proposition 4.3-1 より、<InlineMath math="|x| < 1" /> で項別微分ができ</p>
                        <BlockMath math="\frac{1}{(1 - x)^2} = \left(\frac{1}{1 - x}\right)' = \sum_{n=1}^\infty nx^{n-1}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="x = \frac{1}{2}" /> を代入すると <InlineMath math="\displaystyle \sum_{n=1}^\infty n\left(\frac{1}{2}\right)^{n-1} = 4" /> である。両辺を <InlineMath math="2" /> で割って <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{n}{2^n} = 2" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>すべての実数 <InlineMath math="x" /> について、次の不等式が成り立つことを示せ。</p>
                    <BlockMath math="\left|\sin x - x + \frac{x^3}{6}\right| \leq \frac{|x|^5}{120}" />
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = \sin x" /> とすると、<InlineMath math="f' = \cos x" />、<InlineMath math="f'' = -\sin x" />、<InlineMath math="f''' = -\cos x" />、<InlineMath math="f^{(4)} = \sin x" />、<InlineMath math="f^{(5)} = \cos x" /> である。<InlineMath math="x = 0" /> での値は <InlineMath math="f(0) = 0" />、<InlineMath math="f'(0) = 1" />、<InlineMath math="f''(0) = 0" />、<InlineMath math="f'''(0) = -1" />、<InlineMath math="f^{(4)}(0) = 0" /> なので、4 次のテイラー多項式（Definition 4.4-1）は</p>
                        <BlockMath math="T_4(x) = x - \frac{x^3}{6}" />
                        <p className="mt-2">である。テイラーの定理（Theorem 4.4-1）を <InlineMath math="a = 0" />、<InlineMath math="n = 4" /> で用いると、<InlineMath math="0" /> と <InlineMath math="x" /> の間のある <InlineMath math="c" /> について</p>
                        <BlockMath math="\sin x - x + \frac{x^3}{6} = R_5(x) = \frac{\cos c}{5!}x^5" />
                        <p className="mt-2">である。<InlineMath math="|\cos c| \leq 1" /> と <InlineMath math="5! = 120" /> より、主張の不等式を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
