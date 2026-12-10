import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_2_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>基本因子 <InlineMath math="E_p(z)" /> の定義と、<InlineMath math="|z| \le 1" /> での評価を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E_p(z) = (1-z)\exp(z + z^2/2 + \cdots + z^p/p)" /> で、<InlineMath math="|1 - E_p(z)| \le |z|^{p+1}" /> が成り立つ（Definition 7.2-1、Lemma 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>整関数の位数の定義を述べ、<InlineMath math="e^{z^3}" /> の位数を答えよ。</p>
                    <ExerciseSolution>
                        <BlockMath math="\rho = \limsup_{r\to\infty}\frac{\log\log M(r)}{\log r}" />
                        <p>である（Definition 7.5-2）。<InlineMath math="e^{z^3}" /> では <InlineMath math="M(r) = e^{r^3}" /> なので位数は <InlineMath math="3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>ハダマールの因数分解定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>位数 <InlineMath math="\rho < \infty" /> の整関数 <InlineMath math="f \ne 0" /> は、原点の零点の位数 <InlineMath math="m" />、零点の標準積 <InlineMath math="P" />、次数 <InlineMath math="\rho" /> 以下の多項式 <InlineMath math="Q" /> を用いて <InlineMath math="f = z^m e^{Q}P" /> と表される（Theorem 7.6-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p>無限積 <InlineMath math="\displaystyle \prod_{n=1}^\infty\left(1 - \frac{1}{(n+1)^2}\right)" /> の値を、部分積を計算して求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k = n+1" /> とすると因子は <InlineMath math="(k-1)(k+1)/k^2" /> である。<InlineMath math="k = 2" /> から <InlineMath math="M" /> までの積は</p>
                        <BlockMath math="\prod_{k=2}^M\frac{(k-1)(k+1)}{k^2} = \frac{M+1}{2M}" />
                        <p>となり、極限は <InlineMath math="1/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="\cos\pi z" /> の無限積表示を、<InlineMath math="\sin 2\pi z = 2\sin\pi z\cos\pi z" /> を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 7.4-2 より</p>
                        <BlockMath math="\sin 2\pi z = 2\pi z\prod_{n=1}^\infty\left(1 - \frac{4z^2}{n^2}\right)" />
                        <p>である。偶数の <InlineMath math="n = 2m" /> の因子は <InlineMath math="1 - z^2/m^2" /> で、<InlineMath math="\sin\pi z" /> の積を作る。残る奇数の因子が</p>
                        <BlockMath math="\cos\pi z = \prod_{m=1}^\infty\left(1 - \frac{4z^2}{(2m-1)^2}\right)" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="f(z) = (z-1)(z-2)" /> に対し、イェンセンの公式を用いて円周 <InlineMath math="|z| = 3" /> 上の <InlineMath math="\log|f|" /> の平均を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\log|f(0)| = \log 2" />、零点の項は <InlineMath math="\log(3/1) + \log(3/2) = \log(9/2)" /> である。Theorem 7.5-1 より平均は <InlineMath math="\log 2 + \log(9/2) = \log 9" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="\Gamma(5/2)" /> の値と、<InlineMath math="z = -2" /> における <InlineMath math="\Gamma" /> の留数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Gamma(5/2) = (3/2)(1/2)\Gamma(1/2) = 3\sqrt\pi/4" /> である。留数は Example 7.7-2 より <InlineMath math="(-1)^2/2! = 1/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>位数が <InlineMath math="1" /> より小さい整関数 <InlineMath math="f" /> が <InlineMath math="f(0) = 1" /> を満たし零点をもたないならば、<InlineMath math="f = 1" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>ハダマールの定理（Theorem 7.6-1）で、零点がないので標準積は <InlineMath math="1" />、<InlineMath math="m = 0" /> であり、<InlineMath math="f = e^{Q}" /> となる。<InlineMath math="Q" /> は次数 <InlineMath math="\rho < 1" /> 以下の多項式だから定数である。<InlineMath math="f(0) = 1" /> より <InlineMath math="f = 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="\displaystyle \sum|a_n| < \infty" /> ならば、<InlineMath math="\displaystyle F(z) = \prod(1 + a_n z)" /> は整関数で、任意の <InlineMath math="\varepsilon > 0" /> に対し定数 <InlineMath math="C" /> があって <InlineMath math="|F(z)| \le Ce^{\varepsilon|z|}" /> となることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|z| \le r" /> で <InlineMath math="\displaystyle \sum|a_nz| \le r\sum|a_n|" /> だから、Theorem 7.1-3 より <InlineMath math="F" /> は整関数である。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="\displaystyle \sum_{n>N}|a_n| < \varepsilon/2" /> となる <InlineMath math="N" /> をとる。<InlineMath math="1 + x \le e^x" /> より</p>
                        <BlockMath math="|F(z)| \le \prod_{n\le N}(1 + |a_n||z|)\cdot e^{\varepsilon|z|/2}" />
                        <p>である。有限積は多項式なので、ある <InlineMath math="C" /> で <InlineMath math="Ce^{\varepsilon|z|/2}" /> 以下となる。両者を合わせて結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>単位円板の有界な正則関数 <InlineMath math="f \ne 0" /> の零点 <InlineMath math="a_n" /> は <InlineMath math="\displaystyle \sum(1 - |a_n|) < \infty" /> を満たすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>原点の零点は <InlineMath math="z^m" /> で割る（有界性は保たれる）ので <InlineMath math="f(0) \ne 0" />、<InlineMath math="|f| \le M" /> とする。<InlineMath math="r < 1" /> にイェンセンの公式（Theorem 7.5-1）を使うと</p>
                        <BlockMath math="\sum_{|a_n|<r}\log\frac{r}{|a_n|} \le \log M - \log|f(0)|" />
                        <p>である。任意の有限個の零点を固定して <InlineMath math="r \to 1" /> とすると、<InlineMath math="\displaystyle \sum\log(1/|a_n|)" /> の有限部分和が右辺以下となる。<InlineMath math="\log(1/x) \ge 1 - x" />（<InlineMath math="0 < x \le 1" />）より <InlineMath math="\displaystyle \sum(1-|a_n|) < \infty" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
