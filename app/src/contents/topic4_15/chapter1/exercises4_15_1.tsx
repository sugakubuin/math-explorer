import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_15_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>位数4の巡回群の生成元 <InlineMath math="r" /> を、次の行列に移す。</p>
                    <BlockMath math="\rho(r) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" />
                    <p className="mt-2">これが表現を定めることを確かめ、<InlineMath math="\rho(r^2)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>直接計算すると</p>
                        <BlockMath math="\rho(r)^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}" />
                        <p className="mt-2">であり、<InlineMath math="\rho(r)^4" /> は単位行列である。よって <InlineMath math="\rho(r^k) = \rho(r)^k" /> は矛盾なく定まり、準同型になる。<InlineMath math="\rho(r^2)" /> は単位行列の <InlineMath math="-1" /> 倍である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p>3次対称群の置換表現 <InlineMath math="\mathbb{C}^3" />（<InlineMath math="\sigma e_i = e_{\sigma(i)}" />）で、<InlineMath math="\sigma = (1\,2\,3)" /> の表現行列を求め、<InlineMath math="\sigma" /> で不変なベクトルをすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma e_1 = e_2" />、<InlineMath math="\sigma e_2 = e_3" />、<InlineMath math="\sigma e_3 = e_1" /> だから</p>
                        <BlockMath math="\rho(\sigma) = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}" />
                        <p className="mt-2">である。不変なベクトルは3つの座標が等しいものだから、<InlineMath math="\mathbb{C} (1,1,1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p>位数6の巡回群と3次対称群のそれぞれについて、1次の表現をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>巡回群では、生成元の行き先は1の6乗根であればよいので、6個ある。3次対称群の1次の表現は、交換子部分群 <InlineMath math="A_3" /> で自明だから、位数2の剰余群の表現である。よって自明表現と符号表現の2個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>位数3の巡回群 <InlineMath math="C_3 = \langle r \rangle" /> の正則表現を、1次の表現の直和に分解せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega" /> を1の原始3乗根とし</p>
                        <BlockMath math="v_j = e + \omega^{-j} r + \omega^{-2j} r^2" />
                        <p className="mt-2">（<InlineMath math="j = 0, 1, 2" />）とおく。このとき <InlineMath math="r v_j = \omega^{j} v_j" /> である。固有値が相異なるので <InlineMath math="v_0, v_1, v_2" /> は一次独立で、正則表現は3つの直線 <InlineMath math="\mathbb{C} v_j" /> の直和である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p>位数2の群の生成元を次の行列で表す。</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix}" />
                    <p className="mt-2">標準内積を平均して不変内積を作り、直線 <InlineMath math="\mathbb{C} e_1" /> の不変な直交補空間を求めよ。（Theorem 1.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^2" /> は単位行列である。内積 <InlineMath math="(v, w) + (Av, Aw)" /> は不変で、その行列は</p>
                        <BlockMath math="I + A^{T} A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="e_1" /> と直交する条件は <InlineMath math="2x + y = 0" /> だから、補空間は <InlineMath math="\mathbb{C}(1, -2)" /> である。実際 <InlineMath math="A (1,-2)^{T} = -(1,-2)^{T}" /> で不変である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p>四元数群 <InlineMath math="Q_8" /> の元 <InlineMath math="i, j" /> を次の行列に移す2次の表現を考える。</p>
                    <BlockMath math="\begin{pmatrix} \sqrt{-1} & 0 \\ 0 & -\sqrt{-1} \end{pmatrix}, \quad \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" />
                    <p className="mt-2">この表現が既約であることを示し、中心の元 <InlineMath math="-1" /> の作用を求めよ。</p>
                    <ExerciseSolution>
                        <p>不変な直線があれば、2つの行列の共通の固有ベクトルが張る。<InlineMath math="i" /> の固有ベクトルは座標軸方向だけであり、<InlineMath math="j" /> は座標軸を入れ替えるので、共通の固有ベクトルはない。よって既約である。<InlineMath math="-1 = i^2" /> は、単位行列の <InlineMath math="-1" /> 倍として作用する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p>2次元の表現 <InlineMath math="V" /> で、元 <InlineMath math="g" /> が固有値 <InlineMath math="a, b" /> の固有ベクトル <InlineMath math="v, w" /> をもつとする。<InlineMath math="S^2 V" /> と <InlineMath math="\Lambda^2 V" /> への <InlineMath math="g" /> の固有値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^2 V" /> の基底は <InlineMath math="vv, vw, ww" /> で、固有値は <InlineMath math="a^2, ab, b^2" /> である。<InlineMath math="\Lambda^2 V" /> の基底は <InlineMath math="v \wedge w" /> で、固有値は <InlineMath math="ab" /> である。合わせると <InlineMath math="V \otimes V" /> の固有値 <InlineMath math="a^2, ab, ab, b^2" /> になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>有限群 <InlineMath math="G" /> の複素数体上の既約表現がすべて1次ならば、<InlineMath math="G" /> は可換であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>正則表現は既約表現の直和に分解する（Corollary 1.3-1）。仮定から各成分は1次なので、ある基底に関してすべての <InlineMath math="\rho(g)" /> が対角行列になる。対角行列は互いに可換だから <InlineMath math="\rho(gh) = \rho(hg)" /> である。正則表現は <InlineMath math="g e = g" /> より忠実なので、<InlineMath math="gh = hg" /> である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p>有限可換群 <InlineMath math="G" /> が忠実な既約表現をもつことと、<InlineMath math="G" /> が巡回群であることが同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>忠実な既約表現 <InlineMath math="\rho" /> があるとする。<InlineMath math="G" /> は可換だから <InlineMath math="\rho" /> は1次で（Corollary 1.2-1）、<InlineMath math="G" /> は <InlineMath math="\mathbb{C}^{\times}" /> の部分群と同型である。その位数を <InlineMath math="n" /> とすると、すべての元は <InlineMath math="z^n = 1" /> を満たす。この方程式の解はちょうど <InlineMath math="n" /> 個だから、部分群は1の <InlineMath math="n" /> 乗根の全体と一致し、巡回群である。</p>
                        <p className="mt-2">逆に <InlineMath math="G = \langle r \rangle" /> が位数 <InlineMath math="n" /> ならば、<InlineMath math="r" /> を1の原始 <InlineMath math="n" /> 乗根に移す1次の表現は忠実で、既約である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p>有限群 <InlineMath math="G" /> が忠実な既約表現をもつならば、<InlineMath math="G" /> の中心は巡回群であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\rho" /> を忠実な既約表現とし、<InlineMath math="z" /> を中心の元とする。<InlineMath math="\rho(z)" /> はすべての <InlineMath math="\rho(g)" /> と可換な絡作用素だから、シューアの補題によりスカラーである（Theorem 1.2-1）。よって <InlineMath math="z" /> にスカラーを対応させる写像は、中心から <InlineMath math="\mathbb{C}^{\times}" /> への単射準同型である。<InlineMath math="\mathbb{C}^{\times}" /> の有限部分群は、位数を <InlineMath math="n" /> とすると1の <InlineMath math="n" /> 乗根の全体だから巡回群である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
