import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_3_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>ワイエルシュトラスの M 判定法を述べよ。また、<InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{\sin nx}{n^2}" /> が <InlineMath math="\mathbb{R}" /> 上で一様収束することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I" /> 上の関数項級数 <InlineMath math="\sum u_n(x)" /> について、すべての <InlineMath math="n" /> と <InlineMath math="x \in I" /> で <InlineMath math="|u_n(x)| \leq M_n" /> となる定数 <InlineMath math="M_n" /> があり、<InlineMath math="\sum M_n" /> が収束するならば、<InlineMath math="\sum u_n" /> は <InlineMath math="I" /> 上で一様かつ絶対収束する（Theorem 8.1-1）。</p>
                        <p className="mt-2"><InlineMath math="\left|\frac{\sin nx}{n^2}\right| \leq \frac{1}{n^2}" /> であり、<InlineMath math="\sum \frac{1}{n^2}" /> は収束するので、<InlineMath math="\mathbb{R}" /> 上で一様収束する（Example 8.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>べき級数 <InlineMath math="\sum a_nx^n" /> の収束半径を与えるコーシー＝アダマールの公式を述べよ。また、次のべき級数の収束半径を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{x^n}{n}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \sum_{n=0}^\infty \frac{x^n}{n!}" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle L = \limsup_{n \to \infty}\sqrt[n]{|a_n|}" /> とおくと、収束半径は <InlineMath math="R = \frac{1}{L}" /> である。ただし <InlineMath math="L = 0" /> のとき <InlineMath math="R = \infty" />、<InlineMath math="L = \infty" /> のとき <InlineMath math="R = 0" /> とする（Theorem 8.2-2）。</p>
                        <p className="mt-4">(1) <InlineMath math="\left|\frac{a_n}{a_{n+1}}\right| = \frac{n + 1}{n} \to 1" /> なので、Proposition 8.2-1 より <InlineMath math="R = 1" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\left|\frac{a_n}{a_{n+1}}\right| = n + 1 \to \infty" /> なので、<InlineMath math="R = \infty" /> である（Example 8.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>ワイエルシュトラスの近似定理を述べよ。また、<InlineMath math="[0, 1]" /> 上の関数 <InlineMath math="f" /> のベルンシュタイン多項式の定義を書き、<InlineMath math="f(x) = x" /> のとき <InlineMath math="B_n(f; x) = x" /> となることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>有界閉区間 <InlineMath math="[a, b]" /> 上の任意の連続関数 <InlineMath math="f" /> と任意の <InlineMath math="\varepsilon > 0" /> に対して、すべての <InlineMath math="x \in [a, b]" /> で <InlineMath math="|f(x) - P(x)| < \varepsilon" /> となる多項式 <InlineMath math="P" /> が存在する（Theorem 8.4-1）。</p>
                        <p className="mt-2">ベルンシュタイン多項式は</p>
                        <BlockMath math="B_n(f; x) = \sum_{k=0}^n f\left(\frac{k}{n}\right)\binom{n}{k}x^k(1 - x)^{n-k}" />
                        <p className="mt-2">である（Definition 8.4-1）。<InlineMath math="f(x) = x" /> のとき <InlineMath math="f\left(\frac{k}{n}\right) = \frac{k}{n}" /> なので、Lemma 8.4-1 の 2 番目の恒等式より <InlineMath math="B_n(f; x) = x" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p>べき級数 <InlineMath math="\displaystyle \sum_{n=0}^\infty \frac{2^n}{n + 1}x^n" /> の収束半径を求め、収束する <InlineMath math="x" /> の範囲を端点も含めて決定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\left|\frac{a_n}{a_{n+1}}\right| = \frac{2^n}{n + 1} \cdot \frac{n + 2}{2^{n+1}} = \frac{n + 2}{2(n + 1)} \to \frac{1}{2}" /> なので、<InlineMath math="R = \frac{1}{2}" /> である（Proposition 8.2-1）。</p>
                        <p className="mt-2"><InlineMath math="x = \frac{1}{2}" /> では <InlineMath math="\sum \frac{1}{n + 1}" /> となり、調和級数なので発散する。<InlineMath math="x = -\frac{1}{2}" /> では <InlineMath math="\sum \frac{(-1)^n}{n + 1}" /> となり、ライプニッツの定理（Theorem 3.5-4）より収束する。</p>
                        <p className="mt-2">よって収束する範囲は <InlineMath math="\left[-\frac{1}{2}, \frac{1}{2}\right)" /> である（Example 8.2-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="|x| < 1" /> について <InlineMath math="\displaystyle \sum_{n=1}^\infty nx^n = \frac{x}{(1 - x)^2}" /> であることを、項別微分を用いて示せ。また、<InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{n}{2^n}" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|x| < 1" /> で <InlineMath math="\displaystyle \frac{1}{1 - x} = \sum_{n=0}^\infty x^n" /> であり、収束半径は <InlineMath math="1" /> である。収束半径の内部では項別微分できる（Theorem 8.3-2）ので</p>
                        <BlockMath math="\frac{1}{(1 - x)^2} = \sum_{n=1}^\infty nx^{n-1}" />
                        <p className="mt-2">である。両辺に <InlineMath math="x" /> を掛けて主張を得る。</p>
                        <p className="mt-2"><InlineMath math="x = \frac{1}{2}" /> を代入すると <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{n}{2^n} = \frac{1/2}{1/4} = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p><InlineMath math="|x| < 1" /> について <InlineMath math="\displaystyle \ln(1 + x) = \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}x^n" /> であることを項別積分で示せ。さらに、アーベルの定理を用いて <InlineMath math="1 - \frac{1}{2} + \frac{1}{3} - \cdots = \ln 2" /> を導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|t| < 1" /> で <InlineMath math="\displaystyle \frac{1}{1 + t} = \sum_{n=0}^\infty (-1)^nt^n" /> である。<InlineMath math="|x| < 1" /> について <InlineMath math="0" /> から <InlineMath math="x" /> まで項別積分すると（Theorem 8.3-2）</p>
                        <BlockMath math="\begin{aligned} \ln(1 + x) &= \sum_{n=0}^\infty \frac{(-1)^n}{n + 1}x^{n+1} \\ &= \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}x^n \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">右辺の級数は <InlineMath math="x = 1" /> でライプニッツの定理（Theorem 3.5-4）により収束する。アーベルの定理（Theorem 8.2-3）より</p>
                        <BlockMath math="\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} = \lim_{x \to 1-}\ln(1 + x) = \ln 2" />
                        <p className="mt-2">である。最後の等号は <InlineMath math="\ln" /> の連続性による（Example 8.2-5）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="f(x) = x^2" /> のベルンシュタイン多項式が</p>
                    <BlockMath math="B_n(f; x) = x^2 + \frac{x(1 - x)}{n}" />
                    <p className="mt-2">であることを示せ。また、<InlineMath math="[0, 1]" /> 上での誤差 <InlineMath math="|B_n(f; x) - x^2|" /> の最大値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q_k(x) = \binom{n}{k}x^k(1 - x)^{n-k}" /> とおく。<InlineMath math="\left(\frac{k}{n}\right)^2 = \left(\frac{k}{n} - x\right)^2 + 2x \cdot \frac{k}{n} - x^2" /> なので、Lemma 8.4-1 の 3 つの恒等式より</p>
                        <BlockMath math="\begin{aligned} B_n(f; x) &= \sum_{k=0}^n \left(\frac{k}{n}\right)^2q_k(x) \\ &= \frac{x(1 - x)}{n} + 2x \cdot x - x^2 \cdot 1 \\ &= x^2 + \frac{x(1 - x)}{n} \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">誤差は <InlineMath math="\frac{x(1 - x)}{n}" /> で、<InlineMath math="x(1 - x)" /> は <InlineMath math="x = \frac{1}{2}" /> で最大値 <InlineMath math="\frac{1}{4}" /> をとるので、誤差の最大値は <InlineMath math="\frac{1}{4n}" /> である（Example 8.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p>級数 <InlineMath math="\displaystyle S(x) = \sum_{n=1}^\infty \frac{x^n}{n^2}" /> は <InlineMath math="[-1, 1]" /> 上で一様収束し、<InlineMath math="S" /> は <InlineMath math="[-1, 1]" /> 上で連続であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in [-1, 1]" /> について <InlineMath math="\left|\frac{x^n}{n^2}\right| \leq \frac{1}{n^2}" /> であり、<InlineMath math="\sum \frac{1}{n^2}" /> は収束する（Example 3.5-5）。M 判定法（Theorem 8.1-1）より、<InlineMath math="[-1, 1]" /> 上で一様収束する。</p>
                        <p className="mt-2">各項 <InlineMath math="\frac{x^n}{n^2}" /> は連続なので、Proposition 8.1-1 の (1) より和 <InlineMath math="S" /> は <InlineMath math="[-1, 1]" /> 上で連続である。収束半径は <InlineMath math="1" /> であり、この級数は収束区間の端点の両端点まで連続である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="\displaystyle E(x) = \sum_{n=0}^\infty \frac{x^n}{n!}" /> とおく。<InlineMath math="E" /> はすべての実数で定義され、<InlineMath math="E(x) = e^x" /> であることを示せ。ただし、<InlineMath math="\mathbb{R}" /> 上で <InlineMath math="f' = f" />、<InlineMath math="f(0) = 1" /> をみたす微分可能な関数は <InlineMath math="e^x" /> に限ることを用いてよい（問題 6.8）。</p>
                    <ExerciseSolution>
                        <p>係数の比は <InlineMath math="\left|\frac{a_n}{a_{n+1}}\right| = n + 1 \to \infty" /> なので、収束半径は <InlineMath math="\infty" /> である（Proposition 8.2-1）。よって <InlineMath math="E" /> はすべての実数で定義される。</p>
                        <p className="mt-2">収束半径の内部では項別微分できる（Theorem 8.3-2）ので</p>
                        <BlockMath math="\begin{aligned} E'(x) &= \sum_{n=1}^\infty \frac{nx^{n-1}}{n!} \\ &= \sum_{n=1}^\infty \frac{x^{n-1}}{(n - 1)!} \\ &= \sum_{m=0}^\infty \frac{x^m}{m!} = E(x) \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="E(0) = 1" /> なので、問題 6.8 より <InlineMath math="E(x) = e^x" /> である（Example 8.3-3）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p>べき級数 <InlineMath math="\displaystyle \sum_{n=0}^\infty a_nx^n" /> と、項別微分した級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty na_nx^{n-1}" /> の収束半径は等しいことを、コーシー＝アダマールの公式を用いて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sum na_nx^{n-1}" /> と <InlineMath math="\sum na_nx^n" /> は、<InlineMath math="x \neq 0" /> で <InlineMath math="x" /> 倍の違いしかないので、収束半径は等しい。よって <InlineMath math="\limsup \sqrt[n]{n|a_n|} = \limsup \sqrt[n]{|a_n|}" /> を示せばよい（Theorem 8.2-2）。</p>
                        <p className="mt-2"><InlineMath math="c_n = \sqrt[n]{n} \to 1" /> を示す。<InlineMath math="c_n = 1 + h_n" />（<InlineMath math="h_n \geq 0" />）とおくと、<InlineMath math="n \geq 2" /> で二項展開より <InlineMath math="n = (1 + h_n)^n \geq \frac{n(n - 1)}{2}h_n^2" /> なので <InlineMath math="h_n \leq \sqrt{\frac{2}{n - 1}} \to 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="b_n = \sqrt[n]{|a_n|}" /> とおく。<InlineMath math="\varepsilon > 0" /> に対して、ある番号以降で <InlineMath math="1 \leq c_n < 1 + \varepsilon" /> なので <InlineMath math="b_n \leq c_nb_n \leq (1 + \varepsilon)b_n" /> である。上極限をとると（Definition 3.4-1）</p>
                        <BlockMath math="\limsup b_n \leq \limsup c_nb_n \leq (1 + \varepsilon)\limsup b_n" />
                        <p className="mt-2">である（上極限が <InlineMath math="\infty" /> の場合も同じ不等式が成り立つ）。<InlineMath math="\varepsilon" /> は任意なので、両者の上極限は等しい。したがって、コーシー＝アダマールの公式（Theorem 8.2-2）より収束半径も等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
