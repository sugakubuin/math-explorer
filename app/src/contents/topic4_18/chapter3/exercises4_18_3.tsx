import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_18_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>無限分解可能分布の定義を述べ、正規分布、ポアソン分布、区間の一様分布のうち、無限分解可能なものを答えよ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="n" /> に対して、独立同分布な <InlineMath math="n" /> 個の和と同じ分布になることである（Definition 3.1-1）。正規分布とポアソン分布は無限分解可能である。一様分布は有界で定数でないので、無限分解可能でない（Proposition 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p>次の分布のレヴィの三つ組 <InlineMath math="(\gamma, \sigma^2, \nu)" /> を答えよ。打ち切りは <InlineMath math="|x| \leq 1" /> とする。</p>
                    <p className="mt-2">(1) 平均 <InlineMath math="2" />、分散 <InlineMath math="3" /> の正規分布。</p>
                    <p className="mt-2">(2) 平均 <InlineMath math="5" /> のポアソン分布。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="(2, 3, 0)" /> である。</p>
                        <p className="mt-2">(2) <InlineMath math="\nu = 5 \delta_1" /> とすると積分は <InlineMath math="5 (e^{it} - 1 - it)" /> だから、<InlineMath math="(5, 0, 5 \delta_1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p>指数 <InlineMath math="3/2" /> の狭義安定分布で、<InlineMath math="n = 8" /> のときの倍率 <InlineMath math="a_8" /> を求めよ。また標準コーシー分布の安定指数を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a_n = n^{1/\alpha}" /> だから <InlineMath math="a_8 = 8^{2/3} = 4" /> である（Theorem 3.3-1）。標準コーシー分布は <InlineMath math="a_n = n" /> なので、指数は <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>形状 <InlineMath math="r > 0" />、率 <InlineMath math="\lambda > 0" /> のガンマ分布が無限分解可能であることを、特性関数を使って示せ。</p>
                    <ExerciseSolution>
                        <p>特性関数は <InlineMath math="(1 - it/\lambda)^{-r}" /> である。任意の <InlineMath math="n" /> で、<InlineMath math="(1 - it/\lambda)^{-r/n}" /> は形状 <InlineMath math="r/n" />、率 <InlineMath math="\lambda" /> のガンマ分布の特性関数で、その <InlineMath math="n" /> 乗が元の特性関数になる。よって無限分解可能である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="X" />、<InlineMath math="Y" /> が独立で無限分解可能ならば、定数 <InlineMath math="a" />、<InlineMath math="b" />、<InlineMath math="c" /> について <InlineMath math="aX + bY + c" /> も無限分解可能であることを示せ。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="n" /> で、<InlineMath math="X" /> と <InlineMath math="Y" /> はそれぞれ独立同分布な <InlineMath math="X_{ni}" />、<InlineMath math="Y_{ni}" /> の和と同じ分布をもつ。全体が独立になるようにとると、<InlineMath math="Z_{ni} = a X_{ni} + b Y_{ni} + c/n" /> は独立同分布で、その和は <InlineMath math="aX + bY + c" /> と同じ分布をもつ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="0 < \alpha < 2" /> とし、<InlineMath math="\nu(dx) = |x|^{-1-\alpha} dx" />、<InlineMath math="\gamma = 0" />、<InlineMath math="\sigma^2 = 0" /> とする。<InlineMath math="\psi(t) = -c |t|^{\alpha}" />（<InlineMath math="c > 0" />）となることを示せ。</p>
                    <ExerciseSolution>
                        <p>被積分関数の虚部は奇関数なので消え</p>
                        <BlockMath math="\psi(t) = 2 \int_0^{\infty} \frac{\cos tx - 1}{x^{1+\alpha}} \, dx" />
                        <p className="mt-2">となる。<InlineMath math="t \neq 0" /> で <InlineMath math="y = |t| x" /> と置換すると <InlineMath math="\psi(t) = |t|^{\alpha} \psi(1)" /> である。<InlineMath math="\cos y - 1 \leq 0" /> で恒等的には <InlineMath math="0" /> でないから、<InlineMath math="\psi(1) < 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="X" /> の分布が対称で、<InlineMath math="x \geq 1" /> で <InlineMath math="P(|X| > x) = x^{-3/2}" /> とする。独立な和 <InlineMath math="S_n" /> の正規化定数と、極限の分布の指数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n P(|X| > a_n) = 1" /> より <InlineMath math="a_n = n^{2/3}" /> である。対称性より中心化は不要である。<InlineMath math="S_n / n^{2/3}" /> は、指数 <InlineMath math="3/2" /> の対称安定分布に分布収束する（Theorem 3.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="\varphi" /> を無限分解可能分布の特性関数、<InlineMath math="\psi = \log \varphi" /> とする。任意の <InlineMath math="t_0 > 0" /> について、<InlineMath math="e^{t_0 \psi}" /> も無限分解可能分布の特性関数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi_n = e^{\psi/n}" /> は特性関数である。<InlineMath math="\exp(t_0 n (\varphi_n - 1))" /> は、率 <InlineMath math="t_0 n" /> の複合ポアソン分布の特性関数である。<InlineMath math="n (e^{\psi/n} - 1) \to \psi" /> だから、これは <InlineMath math="e^{t_0 \psi}" /> に収束する。極限は連続なので、レヴィの連続性定理より <InlineMath math="e^{t_0 \psi}" /> は特性関数である。</p>
                        <p className="mt-2">複合ポアソン分布の弱極限だから、無限分解可能である（Theorem 3.1-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="X" /> が指数 <InlineMath math="\alpha < 2" /> の安定分布に従うとき、<InlineMath math="0 < p < \alpha" /> で <InlineMath math="E|X|^p < \infty" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X'" /> を独立な複製とする。<InlineMath math="X - X'" /> の特性関数は <InlineMath math="|\varphi|^2 = e^{-c|t|^{\alpha}}" /> である（Theorem 3.3-1）。対称安定分布の裾の評価より <InlineMath math="E|X - X'|^p < \infty" /> である（Proposition 3.3-1）。</p>
                        <p className="mt-2">フビニの定理より、ある実数 <InlineMath math="y" /> で <InlineMath math="E|X - y|^p < \infty" /> となる。<InlineMath math="|X|^p \leq 2^p (|X - y|^p + |y|^p)" /> だから、結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="\alpha > 2" /> のとき、<InlineMath math="e^{-|t|^{\alpha}}" /> はどの確率分布の特性関数でもないことを示せ。</p>
                    <ExerciseSolution>
                        <p>ある <InlineMath math="X" /> の特性関数とする。<InlineMath math="\varphi" /> は実数値だから <InlineMath math="1 - \varphi(t) = E[1 - \cos tX]" /> である。<InlineMath math="\alpha > 2" /> より <InlineMath math="(1 - \varphi(t))/t^2 \to 0" /> となる。</p>
                        <p className="mt-2">一方 <InlineMath math="(1 - \cos tX)/t^2 \to X^2/2" /> なので、ファトゥの補題より <InlineMath math="E[X^2]/2 \leq 0" /> である。よって <InlineMath math="X = 0" /> a.s. で <InlineMath math="\varphi = 1" /> となり、<InlineMath math="t \neq 0" /> で <InlineMath math="e^{-|t|^{\alpha}} < 1" /> であることに反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
