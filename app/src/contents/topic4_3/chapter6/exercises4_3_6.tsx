import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_3_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p><InlineMath math="\theta_3(v, \tau)" /> の定義の級数を書き、<InlineMath math="v \to v + \tau" /> の変換則を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q = e^{\pi i\tau}" /> として <InlineMath math="\displaystyle \theta_3(v) = \sum q^{n^2}e^{2n\pi iv}" /> である。また <InlineMath math="\theta_3(v + \tau) = q^{-1}e^{-2\pi iv}\theta_3(v)" /> である（Definition 6.1-1、Theorem 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>4つのテータ関数の零点を、<InlineMath math="\mathbb{Z} + \tau\mathbb{Z}" /> を法として答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\theta_1" /> は <InlineMath math="0" />、<InlineMath math="\theta_2" /> は <InlineMath math="1/2" />、<InlineMath math="\theta_3" /> は <InlineMath math="(1+\tau)/2" />、<InlineMath math="\theta_4" /> は <InlineMath math="\tau/2" /> である（Theorem 6.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>ヤコビの三重積公式を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|q| < 1" />、<InlineMath math="w \ne 0" /> に対して</p>
                        <BlockMath math="\begin{aligned} &\sum q^{n^2}w^n \\ &= \prod_{n \ge 1}(1 - q^{2n})(1 + q^{2n-1}w)(1 + q^{2n-1}/w) \end{aligned}" />
                        <p>が成り立つ（Theorem 6.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="r_2(25)" /> を公式から求め、表し方をすべて挙げよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="25" /> の約数は <InlineMath math="1, 5, 25" /> で、すべて <InlineMath math="4" /> で割って <InlineMath math="1" /> 余る。<InlineMath math="r_2(25) = 4 \cdot 3 = 12" /> である（Corollary 6.4-3）。表し方は <InlineMath math="(\pm5, 0)" />、<InlineMath math="(0, \pm5)" /> の4通りと、<InlineMath math="(\pm3, \pm4)" />、<InlineMath math="(\pm4, \pm3)" /> の8通りである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="r_4(6)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="6" /> の約数で <InlineMath math="4" /> で割れないものは <InlineMath math="1, 2, 3, 6" /> である。和は <InlineMath math="12" /> なので <InlineMath math="r_4(6) = 96" /> である（Theorem 6.5-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="\theta_2^4 = \theta_4^4" /> となる <InlineMath math="\tau" /> の例を、変換公式を使って挙げよ。</p>
                    <ExerciseSolution>
                        <p>Corollary 6.3-1 で <InlineMath math="v = 0" /> とすると <InlineMath math="\theta_2(0, -1/\tau) = \sqrt{-i\tau}\,\theta_4(0, \tau)" /> である。<InlineMath math="\tau = i" /> では <InlineMath math="-1/\tau = i" />、<InlineMath math="\sqrt{-i\tau} = 1" /> なので <InlineMath math="\theta_2 = \theta_4" /> となる。よって <InlineMath math="\tau = i" /> が例である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="\tau = i" /> のとき、<InlineMath math="\theta_3^4" /> を <InlineMath math="\theta_2^4" /> で表せ。</p>
                    <ExerciseSolution>
                        <p>前問のように <InlineMath math="\theta_2^4 = \theta_4^4" /> である。ヤコビの恒等式 <InlineMath math="\theta_3^4 = \theta_2^4 + \theta_4^4" /> より <InlineMath math="\theta_3^4 = 2\theta_2^4" /> である（Corollary 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="\theta_1(v)/\theta_4(v)" /> の2乗が、格子 <InlineMath math="\mathbb{Z} + \tau\mathbb{Z}" /> の楕円関数で位数 <InlineMath math="2" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 6.2-1 より、<InlineMath math="v \to v + 1" /> では <InlineMath math="\theta_1" /> が <InlineMath math="-1" /> 倍、<InlineMath math="\theta_4" /> は不変である。<InlineMath math="v \to v + \tau" /> ではともに <InlineMath math="-\lambda" /> 倍になる。したがって2乗の比は両方の周期で不変な有理型関数である。分母の零点は格子を法として <InlineMath math="\tau/2" /> だけで2位となり、そこで分子は <InlineMath math="0" /> でない（Theorem 6.2-2）。よって位数は <InlineMath math="2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>オイラーの恒等式 <InlineMath math="\displaystyle \prod_{n \ge 1}(1 + q^n)(1 - q^{2n-1}) = 1" />（<InlineMath math="|q| < 1" />）を証明せよ。</p>
                    <ExerciseSolution>
                        <p>積は絶対収束する。<InlineMath math="\displaystyle \prod(1 + q^n)(1 - q^n) = \prod(1 - q^{2n})" /> である。右辺を、<InlineMath math="(1 - q^n)" /> の積の偶数番の因子とみると</p>
                        <BlockMath math="\prod_{n \ge 1}(1 - q^n) = \prod_{n \ge 1}(1 - q^{2n})(1 - q^{2n-1})" />
                        <p>である。2式を合わせると <InlineMath math="\displaystyle \prod(1 + q^n)\prod(1 - q^{2n})(1 - q^{2n-1}) = \prod(1 - q^{2n})" /> となる。<InlineMath math="\displaystyle \prod(1 - q^{2n}) \ne 0" /> で割れば主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素数 <InlineMath math="p" /> は、2つの整数の2乗の和で表せないことを、合同式を使って証明せよ。</p>
                    <ExerciseSolution>
                        <p>整数の2乗を <InlineMath math="4" /> で割った余りは、偶数なら <InlineMath math="0" />、奇数なら <InlineMath math="1" /> である。したがって2乗の和の余りは <InlineMath math="0, 1, 2" /> のいずれかで、<InlineMath math="3" /> にはならない。<InlineMath math="p \equiv 3 \pmod 4" /> は2乗の和にならない。これは <InlineMath math="r_2(p) = 0" /> という公式の結果と一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
