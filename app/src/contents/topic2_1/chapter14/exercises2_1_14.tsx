import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter14() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="14" number={1}>
                    <p><InlineMath math="m \times n" /> 実行列 <InlineMath math="A" /> の特異値の定義を述べよ。また、<InlineMath math="A = \begin{pmatrix} 3 & 0 \\ 0 & -2 \end{pmatrix}" /> の特異値を求め、固有値と比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^TA" /> は半正定値対称行列なので、その固有値は <InlineMath math="\lambda_1 \geq \cdots \geq \lambda_n \geq 0" /> である。<InlineMath math="\sigma_i = \sqrt{\lambda_i}" /> を <InlineMath math="A" /> の特異値という（Definition 14.1-1）。</p>
                        <p className="mt-2"><InlineMath math="A^TA = \mathrm{diag}(9, 4)" /> なので、特異値は <InlineMath math="3" /> と <InlineMath math="2" /> である。一方、<InlineMath math="A" /> の固有値は <InlineMath math="3" /> と <InlineMath math="-2" /> であり、特異値は固有値の絶対値になっている。一般には特異値と固有値は一致しない（Example 14.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="14" number={2}>
                    <p>特異値分解の定義と存在定理を述べよ。また、行列の階数と特異値の関係を述べ、<InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}" /> で確かめよ。</p>
                    <ExerciseSolution>
                        <p>直交行列 <InlineMath math="U" />（<InlineMath math="m \times m" />）、<InlineMath math="V" />（<InlineMath math="n \times n" />）と、対角成分に特異値が並び他が <InlineMath math="0" /> の <InlineMath math="m \times n" /> 行列 <InlineMath math="\Sigma" /> による分解 <InlineMath math="A = U\Sigma V^T" /> を特異値分解という（Definition 14.1-2）。任意の実行列は特異値分解をもつ（Theorem 14.1-1）。<InlineMath math="A" /> の階数は非零の特異値の個数に等しい（Proposition 14.1-1）。</p>
                        <p className="mt-2"><InlineMath math="A^TA = \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}" /> の固有値は <InlineMath math="4" /> と <InlineMath math="0" /> なので、特異値は <InlineMath math="2" /> と <InlineMath math="0" /> である。非零の特異値は 1 個で、<InlineMath math="\mathrm{rank}\,A = 1" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="14" number={3}>
                    <p>フロベニウスノルムの定義を述べ、特異値との関係を述べよ。また、<InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}" /> で確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \|A\|_F = \sqrt{\sum_{i,j} a_{ij}^2}" /> をフロベニウスノルムという（Definition 14.3-1）。<InlineMath math="\displaystyle \|A\|_F^2 = \sum_i \sigma_i^2" /> が成り立つ（Proposition 14.3-1）。</p>
                        <p className="mt-2"><InlineMath math="\|A\|_F^2 = 1 + 4 + 4 + 1 = 10" /> である。<InlineMath math="A" /> は対称で固有値は <InlineMath math="3" />、<InlineMath math="-1" /> なので、<InlineMath math="A^TA = A^2" /> の固有値は <InlineMath math="9" />、<InlineMath math="1" /> であり、特異値は <InlineMath math="3" />、<InlineMath math="1" /> である。<InlineMath math="9 + 1 = 10" /> が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="14" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 0 \\ 1 & 1 \end{pmatrix}" /> の特異値分解を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^TA = \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}" /> の固有値は <InlineMath math="4" />、<InlineMath math="0" /> で、正規化した固有ベクトルは <InlineMath math="\boldsymbol{v}_1 = \frac{1}{\sqrt{2}}(1, 1)^T" />、<InlineMath math="\boldsymbol{v}_2 = \frac{1}{\sqrt{2}}(1, -1)^T" /> である。特異値は <InlineMath math="\sigma_1 = 2" />、<InlineMath math="\sigma_2 = 0" /> である（Definition 14.1-1）。</p>
                        <p className="mt-2"><InlineMath math="\boldsymbol{u}_1 = \frac{1}{\sigma_1}A\boldsymbol{v}_1 = \frac{1}{2\sqrt{2}}(2, 0, 2)^T = \frac{1}{\sqrt{2}}(1, 0, 1)^T" /> である。これを <InlineMath math="\mathbb{R}^3" /> の正規直交基底に拡張して（Corollary 9.3-1）、<InlineMath math="\boldsymbol{u}_2 = (0, 1, 0)^T" />、<InlineMath math="\boldsymbol{u}_3 = \frac{1}{\sqrt{2}}(1, 0, -1)^T" /> とする。</p>
                        <BlockMath math="U = \begin{pmatrix} 1/\sqrt{2} & 0 & 1/\sqrt{2} \\ 0 & 1 & 0 \\ 1/\sqrt{2} & 0 & -1/\sqrt{2} \end{pmatrix}, \quad \Sigma = \begin{pmatrix} 2 & 0 \\ 0 & 0 \\ 0 & 0 \end{pmatrix}, \quad V = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" />
                        <p className="mt-2">である。実際 <InlineMath math="U\Sigma V^T = 2\boldsymbol{u}_1\boldsymbol{v}_1^T = A" /> である（Example 14.1-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="14" number={5}>
                    <p><InlineMath math="A = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}" /> の特異値を求めよ。また、<InlineMath math="\|\boldsymbol{x}\| = 1" /> のときの <InlineMath math="\|A\boldsymbol{x}\|" /> の最大値と、特異値の積 <InlineMath math="\sigma_1\sigma_2" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^TA = \begin{pmatrix} 5 & 1 \\ 1 & 1 \end{pmatrix}" /> の特性多項式は <InlineMath math="t^2 - 6t + 4" /> なので、固有値は <InlineMath math="3 \pm \sqrt{5}" /> である。<InlineMath math="\left(\frac{\sqrt{5} \pm 1}{\sqrt{2}}\right)^2 = \frac{6 \pm 2\sqrt{5}}{2} = 3 \pm \sqrt{5}" /> なので、特異値は</p>
                        <BlockMath math="\sigma_1 = \frac{\sqrt{5} + 1}{\sqrt{2}}, \qquad \sigma_2 = \frac{\sqrt{5} - 1}{\sqrt{2}}" />
                        <p className="mt-2">である（Proposition 14.2-1）。</p>
                        <p className="mt-2"><InlineMath math="\|A\boldsymbol{x}\|" /> の最大値は最大の特異値 <InlineMath math="\sigma_1" /> である（Proposition 14.2-2）。また <InlineMath math="\sigma_1\sigma_2 = \frac{5 - 1}{2} = 2" /> であり、これは <InlineMath math="|\det A| = 2" /> に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="14" number={6}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}" /> の特異値分解を求め、フロベニウスノルムの意味で最良の階数 1 近似 <InlineMath math="A_1" /> を求めよ。また、誤差 <InlineMath math="\|A - A_1\|_F" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>問題 14.3 より特異値は <InlineMath math="\sigma_1 = 3" />、<InlineMath math="\sigma_2 = 1" /> である。<InlineMath math="\boldsymbol{v}_1 = \frac{1}{\sqrt{2}}(1, 1)^T" />、<InlineMath math="\boldsymbol{v}_2 = \frac{1}{\sqrt{2}}(1, -1)^T" /> とすると、<InlineMath math="\boldsymbol{u}_i = \frac{1}{\sigma_i}A\boldsymbol{v}_i" /> より <InlineMath math="\boldsymbol{u}_1 = \frac{1}{\sqrt{2}}(1, 1)^T" />、<InlineMath math="\boldsymbol{u}_2 = \frac{1}{\sqrt{2}}(-1, 1)^T" /> である。よって <InlineMath math="A = 3\boldsymbol{u}_1\boldsymbol{v}_1^T + \boldsymbol{u}_2\boldsymbol{v}_2^T" /> である。</p>
                        <p className="mt-2">エッカート＝ヤングの定理（Theorem 14.3-1）より、最良の階数 1 近似は最初の項で</p>
                        <BlockMath math="A_1 = 3\boldsymbol{u}_1\boldsymbol{v}_1^T = \frac{3}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="A - A_1 = \frac{1}{2}\begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}" /> なので、<InlineMath math="\|A - A_1\|_F = \sqrt{4 \cdot \frac{1}{4}} = 1 = \sigma_2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="14" number={7}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 \\ 2 \end{pmatrix}" /> の擬逆行列 <InlineMath math="A^+" /> を求めよ。また、<InlineMath math="A x \approx \begin{pmatrix} 1 \\ 1 \end{pmatrix}" /> の最小二乗解を <InlineMath math="A^+" /> を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^TA = 5" /> なので、特異値は <InlineMath math="\sigma_1 = \sqrt{5}" />、右特異ベクトルは <InlineMath math="v_1 = 1" />、左特異ベクトルは <InlineMath math="\boldsymbol{u}_1 = \frac{1}{\sqrt{5}}(1, 2)^T" /> である。Definition 14.4-1 より</p>
                        <BlockMath math="A^+ = v_1\sigma_1^{-1}\boldsymbol{u}_1^T = \frac{1}{5}\begin{pmatrix} 1 & 2 \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="A^+A = 1" /> なので <InlineMath math="AA^+A = A" /> などの 4 条件が成り立つ（Proposition 14.4-1）。</p>
                        <p className="mt-2">Proposition 14.4-2 より、最小二乗解は <InlineMath math="x = A^+(1, 1)^T = \frac{1 + 2}{5} = \frac{3}{5}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="14" number={8}>
                    <p><InlineMath math="A" /> を <InlineMath math="m \times n" /> 実行列、<InlineMath math="P" /> を <InlineMath math="m" /> 次直交行列、<InlineMath math="Q" /> を <InlineMath math="n" /> 次直交行列とする。<InlineMath math="PAQ" /> の特異値は <InlineMath math="A" /> の特異値と一致することを示せ。特に、直交行列の特異値はすべて <InlineMath math="1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B = PAQ" /> とおくと、<InlineMath math="P^TP = I" /> より</p>
                        <BlockMath math="B^TB = Q^TA^TP^TPAQ = Q^T(A^TA)Q = Q^{-1}(A^TA)Q" />
                        <p className="mt-2">である。よって <InlineMath math="B^TB" /> と <InlineMath math="A^TA" /> は相似であり、固有値は重複度を込めて一致する（問題 5.9、Definition 3.5-1）。特異値はこれらの固有値の非負平方根なので（Definition 14.1-1）、<InlineMath math="B" /> と <InlineMath math="A" /> の特異値は一致する。</p>
                        <p className="mt-2">直交行列 <InlineMath math="Q" /> は <InlineMath math="Q = IIQ" /> と見ると、<InlineMath math="I" /> の特異値と一致する。<InlineMath math="I^TI = I" /> の固有値はすべて <InlineMath math="1" /> なので、<InlineMath math="Q" /> の特異値はすべて <InlineMath math="1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="14" number={9}>
                    <p><InlineMath math="A" /> を <InlineMath math="n" /> 次実正方行列とし、その特異値を <InlineMath math="\sigma_1, \ldots, \sigma_n" /> とする。<InlineMath math="|\det A| = \sigma_1\sigma_2\cdots\sigma_n" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^TA" /> の固有値は <InlineMath math="\sigma_1^2, \ldots, \sigma_n^2" /> である（Definition 14.1-1）。行列式は固有値の積なので（Proposition 5.3-1）</p>
                        <BlockMath math="\det(A^TA) = \sigma_1^2\sigma_2^2\cdots\sigma_n^2" />
                        <p className="mt-2">である。一方、行列式の乗法性と <InlineMath math="\det(A^T) = \det A" /> より <InlineMath math="\det(A^TA) = (\det A)^2" /> である。両辺の非負平方根をとると、<InlineMath math="\sigma_i \geq 0" /> より <InlineMath math="|\det A| = \sigma_1\cdots\sigma_n" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="14" number={10}>
                    <p><InlineMath math="A" /> を正則な <InlineMath math="n" /> 次実正方行列とし、<InlineMath math="S = \sqrt{A^TA}" />、<InlineMath math="Q = AS^{-1}" /> とおく。<InlineMath math="S" /> は正則であり、<InlineMath math="Q" /> は直交行列であることを示せ。これにより極分解 <InlineMath math="A = QS" /> が得られる。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> は正則なので、<InlineMath math="B = A" /> として問題 12.9 を用いると、<InlineMath math="A^TA" /> は正定値である。その固有値はすべて正なので、<InlineMath math="S = \sqrt{A^TA}" /> の固有値（その平方根）もすべて正である（Theorem 13.4-1）。よって <InlineMath math="\det S > 0" /> であり、<InlineMath math="S" /> は正則である（Proposition 14.5-1）。</p>
                        <p className="mt-2"><InlineMath math="S" /> は対称なので <InlineMath math="(S^{-1})^T = S^{-1}" /> であり、<InlineMath math="S^2 = A^TA" /> を用いると</p>
                        <BlockMath math="Q^TQ = (S^{-1})^TA^TAS^{-1} = S^{-1}S^2S^{-1} = I" />
                        <p className="mt-2">である。<InlineMath math="Q" /> は正方行列なので直交行列であり、<InlineMath math="A = QS" /> が成り立つ（Theorem 14.5-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
