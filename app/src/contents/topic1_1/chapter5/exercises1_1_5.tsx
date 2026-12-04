import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_1_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>正則行列と逆行列の定義を述べよ。また、次の行列のうち正則なものをすべて選べ。</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}, \qquad B = \begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}, \qquad C = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 次正方行列 <InlineMath math="A" /> に対して <InlineMath math="AX = XA = I" /> をみたす <InlineMath math="X" /> が存在するとき、<InlineMath math="A" /> は正則であるといい、<InlineMath math="X" /> を <InlineMath math="A" /> の逆行列といって <InlineMath math="A^{-1}" /> と書く（Definition 5.1-1）。</p>
                        <p className="mt-2">Theorem 5.1-2 より、正則であることは行列式が <InlineMath math="0" /> でないことと同値である。<InlineMath math="\det(A) = 4 - 4 = 0" />、<InlineMath math="\det(B) = 6 - 5 = 1" />、<InlineMath math="\det(C) = 6" /> なので、正則なものは <InlineMath math="B" /> と <InlineMath math="C" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>2 次正方行列の逆行列の公式を述べよ。また、<InlineMath math="A = \begin{pmatrix} 4 & 7 \\ 1 & 2 \end{pmatrix}" /> の逆行列を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}" /> が <InlineMath math="ad - bc \neq 0" /> をみたすとき</p>
                        <BlockMath math="A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}" />
                        <p className="mt-2">である（Proposition 5.2-1）。</p>
                        <p className="mt-2"><InlineMath math="\det(A) = 8 - 7 = 1" /> なので</p>
                        <BlockMath math="A^{-1} = \begin{pmatrix} 2 & -7 \\ -1 & 4 \end{pmatrix}" />
                        <p className="mt-2">である。検算すると <InlineMath math="AA^{-1} = \begin{pmatrix} 8 - 7 & -28 + 28 \\ 2 - 2 & -7 + 8 \end{pmatrix} = I" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>余因子行列の定義と、余因子行列を用いた逆行列の公式を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 次正方行列 <InlineMath math="A" /> の各成分 <InlineMath math="a_{ij}" /> を余因子 <InlineMath math="C_{ij}" /> で置き換えた行列を転置したもの、すなわち <InlineMath math="(i, j)" /> 成分が <InlineMath math="C_{ji}" /> である行列を、<InlineMath math="A" /> の余因子行列といい <InlineMath math="\tilde{A}" /> と書く（Definition 5.2-1）。</p>
                        <p className="mt-2"><InlineMath math="|A| \neq 0" /> のとき</p>
                        <BlockMath math="A^{-1} = \frac{1}{|A|}\tilde{A}" />
                        <p className="mt-2">である（Theorem 5.2-1）。転置をとる（添字が <InlineMath math="C_{ji}" /> となる）点に注意する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>次の行列 <InlineMath math="A" /> が正則でないような実数 <InlineMath math="x" /> の値をすべて求めよ。</p>
                    <BlockMath math="A = \begin{pmatrix} x & 2 \\ 3 & x - 1 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p>Theorem 5.1-2 より、<InlineMath math="A" /> が正則でないことは <InlineMath math="\det(A) = 0" /> と同値である。</p>
                        <BlockMath math="\det(A) = x(x - 1) - 6 = x^2 - x - 6 = (x - 3)(x + 2)" />
                        <p className="mt-2">なので、<InlineMath math="x = 3" /> または <InlineMath math="x = -2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>次の行列 <InlineMath math="A" /> について、行列式、余因子行列、逆行列を求めよ。</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 0 & -1 \\ 2 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p>第 1 行で展開すると</p>
                        <BlockMath math="|A| = 1 \cdot \begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix} - 0 + (-1) \cdot \begin{vmatrix} 2 & 1 \\ 0 & 1 \end{vmatrix} = 1 - 2 = -1" />
                        <p className="mt-2">である。余因子を計算すると（Definition 4.3-1）</p>
                        <BlockMath math="\begin{aligned} C_{11} &= 1, \quad C_{12} = -2, \quad C_{13} = 2, \\ C_{21} &= -1, \quad C_{22} = 1, \quad C_{23} = -1, \\ C_{31} &= 1, \quad C_{32} = -2, \quad C_{33} = 1 \end{aligned}" />
                        <p className="mt-2">である。たとえば <InlineMath math="C_{21} = -\begin{vmatrix} 0 & -1 \\ 1 & 1 \end{vmatrix} = -1" />、<InlineMath math="C_{32} = -\begin{vmatrix} 1 & -1 \\ 2 & 0 \end{vmatrix} = -2" /> である。余因子行列は <InlineMath math="(i, j)" /> 成分が <InlineMath math="C_{ji}" /> なので（Definition 5.2-1）</p>
                        <BlockMath math="\tilde{A} = \begin{pmatrix} 1 & -1 & 1 \\ -2 & 1 & -2 \\ 2 & -1 & 1 \end{pmatrix}, \qquad A^{-1} = \frac{1}{-1}\tilde{A} = \begin{pmatrix} -1 & 1 & -1 \\ 2 & -1 & 2 \\ -2 & 1 & -1 \end{pmatrix}" />
                        <p className="mt-2">である（Theorem 5.2-1）。検算すると、たとえば <InlineMath math="A" /> の第 1 行と <InlineMath math="A^{-1}" /> の第 1 列の積は <InlineMath math="-1 + 0 + 2 = 1" />、第 2 列との積は <InlineMath math="1 + 0 - 1 = 0" /> であり、<InlineMath math="AA^{-1} = I" /> が確かめられる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>次の行列の逆行列を、掃き出し法で求めよ。</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 2 & 1 \\ 1 & 0 & 1 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p><InlineMath math="[A \mid I]" /> に行基本変形を施す（Proposition 5.3-1）。第 3 行から第 1 行を引くと</p>
                        <BlockMath math="\left(\begin{array}{ccc|ccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 0 & 2 & 1 & 0 & 1 & 0 \\ 0 & -1 & 0 & -1 & 0 & 1 \end{array}\right)" />
                        <p className="mt-2">である。第 2 行と第 3 行を入れ替えて新しい第 2 行を <InlineMath math="-1" /> 倍し、第 3 行から第 2 行の <InlineMath math="2" /> 倍を引くと</p>
                        <BlockMath math="\to \left(\begin{array}{ccc|ccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & -2 & 1 & 2 \end{array}\right)" />
                        <p className="mt-2">となる。最後に第 1 行から第 2 行と第 3 行を引くと</p>
                        <BlockMath math="\to \left(\begin{array}{ccc|ccc} 1 & 0 & 0 & 2 & -1 & -1 \\ 0 & 1 & 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & -2 & 1 & 2 \end{array}\right)" />
                        <p className="mt-2">となる。よって</p>
                        <BlockMath math="A^{-1} = \begin{pmatrix} 2 & -1 & -1 \\ 1 & 0 & -1 \\ -2 & 1 & 2 \end{pmatrix}" />
                        <p className="mt-2">である。検算すると、<InlineMath math="A" /> の第 2 行 <InlineMath math="(0, 2, 1)" /> と <InlineMath math="A^{-1}" /> の各列の積は <InlineMath math="0, 1, 0" /> となり、<InlineMath math="AA^{-1} = I" /> の第 2 行に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>次の等式をみたす 2 次正方行列 <InlineMath math="X" /> を求めよ。</p>
                    <BlockMath math="\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} X = \begin{pmatrix} 1 & -1 \\ 0 & 2 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p><InlineMath math="A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}" /> とすると <InlineMath math="\det(A) = 4 - 3 = 1" /> なので、Proposition 5.2-1 より <InlineMath math="A^{-1} = \begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}" /> である。等式の両辺に左から <InlineMath math="A^{-1}" /> を掛けると</p>
                        <BlockMath math="X = A^{-1}\begin{pmatrix} 1 & -1 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 2 & -2 - 6 \\ -1 & 1 + 4 \end{pmatrix} = \begin{pmatrix} 2 & -8 \\ -1 & 5 \end{pmatrix}" />
                        <p className="mt-2">である。右から掛けると <InlineMath math="X" /> を取り出せないので、掛ける向きに注意する。検算すると <InlineMath math="AX = \begin{pmatrix} 4 - 3 & -16 + 15 \\ 2 - 2 & -8 + 10 \end{pmatrix}" /> はもとの右辺に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="n" /> 次正方行列 <InlineMath math="A, B" /> がともに正則ならば、積 <InlineMath math="AB" /> も正則であり、<InlineMath math="(AB)^{-1} = B^{-1}A^{-1}" /> が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X = B^{-1}A^{-1}" /> とおく。行列の積の結合法則（Theorem 2.2-1）より</p>
                        <BlockMath math="(AB)X = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I" />
                        <BlockMath math="X(AB) = B^{-1}(A^{-1}A)B = B^{-1}IB = B^{-1}B = I" />
                        <p className="mt-2">である。よって <InlineMath math="AB" /> は正則であり（Definition 5.1-1）、逆行列の一意性（Theorem 5.1-1）より <InlineMath math="(AB)^{-1} = B^{-1}A^{-1}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="n" /> 次正方行列 <InlineMath math="A" /> が正則であるとき、次を証明せよ。</p>
                    <p className="mt-2">(1) 任意の正の整数 <InlineMath math="k" /> について <InlineMath math="A^k" /> は正則であり、<InlineMath math="(A^k)^{-1} = (A^{-1})^k" /> である。</p>
                    <p className="mt-2">(2) <InlineMath math="{}^tA" /> は正則であり、<InlineMath math="({}^tA)^{-1} = {}^t(A^{-1})" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="k" /> についての帰納法で示す。<InlineMath math="k = 1" /> では、<InlineMath math="A" /> は正則で <InlineMath math="(A^1)^{-1} = A^{-1}" /> である（Definition 5.1-1）。<InlineMath math="k" /> で成り立つとすると、問題 5.8 の結果を <InlineMath math="A^k" /> と <InlineMath math="A" /> に適用して</p>
                        <BlockMath math="\begin{aligned} (A^{k+1})^{-1} &= (A^kA)^{-1} = A^{-1}(A^k)^{-1} \\ &= A^{-1}(A^{-1})^k = (A^{-1})^{k+1} \end{aligned}" />
                        <p className="mt-2">である。よってすべての <InlineMath math="k" /> で成り立つ。</p>
                        <p className="mt-4">(2) Theorem 2.3-1 の <InlineMath math="{}^t(XY) = {}^tY\,{}^tX" /> を使うと</p>
                        <BlockMath math="\begin{aligned} {}^tA\,{}^t(A^{-1}) &= {}^t(A^{-1}A) = {}^tI = I, \\ {}^t(A^{-1})\,{}^tA &= {}^t(AA^{-1}) = I \end{aligned}" />
                        <p className="mt-2">である。よって <InlineMath math="{}^tA" /> は正則で、逆行列の一意性（Theorem 5.1-1）より <InlineMath math="({}^tA)^{-1} = {}^t(A^{-1})" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>正方行列 <InlineMath math="A" /> について、<InlineMath math="A\mathbf{x} = \mathbf{0}" /> となる <InlineMath math="\mathbf{x} \neq \mathbf{0}" /> が存在すれば <InlineMath math="A" /> は正則でないことを証明せよ。さらに、これを用いて次の行列が正則でないことを示せ。</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & -1 & 2 \\ 2 & 1 & 1 \\ 3 & 0 & 3 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> が正則であると仮定すると、<InlineMath math="A\mathbf{x} = \mathbf{0}" /> の両辺に左から <InlineMath math="A^{-1}" /> を掛けて</p>
                        <BlockMath math="\mathbf{x} = I\mathbf{x} = A^{-1}A\mathbf{x} = A^{-1}\mathbf{0} = \mathbf{0}" />
                        <p className="mt-2">となり、<InlineMath math="\mathbf{x} \neq \mathbf{0}" /> に矛盾する。よって <InlineMath math="A" /> は正則でない。</p>
                        <p className="mt-2">与えられた行列について、<InlineMath math="A\mathbf{x} = \mathbf{0}" /> の最初の 2 式 <InlineMath math="x_1 - x_2 + 2x_3 = 0" />、<InlineMath math="2x_1 + x_2 + x_3 = 0" /> を加えると <InlineMath math="3x_1 + 3x_3 = 0" /> なので <InlineMath math="x_1 = -x_3" />、すると <InlineMath math="x_2 = x_1 + 2x_3 = x_3" /> である。<InlineMath math="x_3 = 1" /> として <InlineMath math="\mathbf{x} = \begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix}" /> をとると</p>
                        <BlockMath math="A\mathbf{x} = \begin{pmatrix} -1 - 1 + 2 \\ -2 + 1 + 1 \\ -3 + 0 + 3 \end{pmatrix} = \mathbf{0}" />
                        <p className="mt-2">である。<InlineMath math="\mathbf{x} \neq \mathbf{0}" /> なので、前半の結果より <InlineMath math="A" /> は正則でない。実際、Theorem 5.1-2 と整合して <InlineMath math="|A| = 3 + 3 - 6 = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
