import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter11() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="11" number={1}>
                    <p>実対称行列の固有値と固有ベクトルについて成り立つ 2 つの定理を述べよ。また、<InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> でそれを確かめよ。</p>
                    <ExerciseSolution>
                        <p>実対称行列の固有値はすべて実数である（Theorem 11.1-1）。また、異なる固有値に属する固有ベクトルは互いに直交する（Theorem 11.2-1）。</p>
                        <p className="mt-2"><InlineMath math="\Phi_A(t) = (t - 2)^2 - 1 = (t - 1)(t - 3)" /> なので、固有値は実数 <InlineMath math="1" />、<InlineMath math="3" /> である。固有ベクトルとして <InlineMath math="\lambda = 3" /> に <InlineMath math="(1, 1)^T" />、<InlineMath math="\lambda = 1" /> に <InlineMath math="(1, -1)^T" /> がとれ、内積は <InlineMath math="1 - 1 = 0" /> なので直交する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={2}>
                    <p>実対称行列のスペクトル定理（直交対角化）を述べよ。また、<InlineMath math="B = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}" /> は対角化可能であるが、直交行列では対角化できないことを説明せよ。</p>
                    <ExerciseSolution>
                        <p>実正方行列 <InlineMath math="A" /> について、直交行列 <InlineMath math="Q" /> で <InlineMath math="Q^TAQ" /> が対角行列になることと、<InlineMath math="A" /> が対称行列であることは同値である。このとき対角成分は <InlineMath math="A" /> の固有値である（Theorem 11.3-1）。</p>
                        <p className="mt-2"><InlineMath math="B" /> の固有値は相異なる <InlineMath math="1" />、<InlineMath math="2" /> なので、<InlineMath math="B" /> は対角化可能である（Corollary 6.1-1）。しかし <InlineMath math="B^T \neq B" /> なので、Theorem 11.3-1 より直交行列では対角化できない。実際、固有ベクトル <InlineMath math="(1, 0)^T" /> と <InlineMath math="(1, 1)^T" /> は直交していない（Example 11.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={3}>
                    <p>複素正方行列がユニタリ行列で対角化できるための必要十分条件を述べよ。また、エルミート行列、ユニタリ行列、歪エルミート行列の固有値の性質を述べよ。</p>
                    <ExerciseSolution>
                        <p>複素正方行列 <InlineMath math="A" /> がユニタリ対角化可能であるための必要十分条件は、<InlineMath math="A" /> が正規行列（<InlineMath math="AA^* = A^*A" />）であることである（Theorem 11.4-1）。</p>
                        <p className="mt-2">エルミート行列の固有値は実数、ユニタリ行列の固有値は絶対値 <InlineMath math="1" />、歪エルミート行列の固有値は純虚数（<InlineMath math="0" /> を含む）である（Corollary 11.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="11" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}" /> を直交行列 <InlineMath math="Q" /> で対角化せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi_A(t) = (t - 1)^2 - 4 = (t - 3)(t + 1)" /> なので、固有値は <InlineMath math="3" /> と <InlineMath math="-1" /> である。固有ベクトル <InlineMath math="(1, 1)^T" />、<InlineMath math="(1, -1)^T" /> を正規化して並べると（Theorem 11.3-1、Example 11.3-1）</p>
                        <BlockMath math="Q = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad Q^TAQ = \begin{pmatrix} 3 & 0 \\ 0 & -1 \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="Q" /> の列は正規直交なので、<InlineMath math="Q" /> は直交行列である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={5}>
                    <p><InlineMath math="A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}" /> を直交行列 <InlineMath math="Q" /> で対角化せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A(1, 1, 1)^T = 4(1, 1, 1)^T" /> である。また <InlineMath math="x + y + z = 0" /> をみたす <InlineMath math="\boldsymbol{x}" /> については、<InlineMath math="A\boldsymbol{x}" /> の各成分が <InlineMath math="x_i + (x + y + z) = x_i" /> となるので <InlineMath math="A\boldsymbol{x} = \boldsymbol{x}" /> である。よって固有値は <InlineMath math="4" />（重複度 <InlineMath math="1" />）と <InlineMath math="1" />（重複度 <InlineMath math="2" />）で、<InlineMath math="W(1) = \{x + y + z = 0\}" /> である。</p>
                        <p className="mt-2"><InlineMath math="W(1)" /> の基底 <InlineMath math="(1, -1, 0)^T" />、<InlineMath math="(1, 1, -2)^T" /> はすでに直交しているので、正規化するだけでよい（Proposition 11.2-1、Example 11.3-2）。<InlineMath math="W(4)" /> は <InlineMath math="W(1)" /> と直交している（Theorem 11.2-1）。</p>
                        <BlockMath math="Q = \begin{pmatrix} 1/\sqrt{3} & 1/\sqrt{2} & 1/\sqrt{6} \\ 1/\sqrt{3} & -1/\sqrt{2} & 1/\sqrt{6} \\ 1/\sqrt{3} & 0 & -2/\sqrt{6} \end{pmatrix}, \qquad Q^TAQ = \begin{pmatrix} 4 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={6}>
                    <p>問題 11.4 の <InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}" /> について、正の整数 <InlineMath math="k" /> に対する <InlineMath math="A^k" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>問題 11.4 より <InlineMath math="A = QDQ^T" />、<InlineMath math="D = \mathrm{diag}(3, -1)" /> である。Proposition 11.3-1 より</p>
                        <BlockMath math="A^k = QD^kQ^T = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 3^k & 0 \\ 0 & (-1)^k \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 3^k + (-1)^k & 3^k - (-1)^k \\ 3^k - (-1)^k & 3^k + (-1)^k \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="k = 1" /> とすると <InlineMath math="A" /> に一致する。直交行列では <InlineMath math="Q^{-1} = Q^T" /> なので、逆行列の計算が要らない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={7}>
                    <p>正規行列 <InlineMath math="A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" /> をユニタリ行列 <InlineMath math="U" /> で対角化せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^TA = AA^T = I" /> なので <InlineMath math="A" /> は正規である。固有値は <InlineMath math="\pm i" /> であり、固有ベクトルとして <InlineMath math="\lambda = i" /> に <InlineMath math="(1, -i)^T" />、<InlineMath math="\lambda = -i" /> に <InlineMath math="(1, i)^T" /> がとれる。標準内積 <InlineMath math="\langle \boldsymbol{x}, \boldsymbol{y} \rangle = \sum x_k\overline{y_k}" /> で</p>
                        <BlockMath math="\begin{aligned} \langle (1, -i), (1, i) \rangle &= 1 + (-i)\overline{i} \\ &= 1 + (-i)(-i) = 0 \end{aligned}" />
                        <p className="mt-2">なので直交しており、ノルムはともに <InlineMath math="\sqrt{2}" /> である。よって</p>
                        <BlockMath math="U = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ -i & i \end{pmatrix}, \qquad U^*AU = \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix}" />
                        <p className="mt-2">である（Theorem 11.4-1、Example 11.4-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="11" number={8}>
                    <p>2次形式 <InlineMath math="2x^2 + 2xy + 2y^2" /> の、条件 <InlineMath math="x^2 + y^2 = 1" /> のもとでの最大値と最小値を求めよ。</p>
                    <ExerciseSolution>
                        <p>対応する実対称行列は、対角成分が <InlineMath math="2" />、非対角成分が <InlineMath math="1" /> の行列である。固有値は <InlineMath math="3, 1" /> である。</p>
                        <p>条件 <InlineMath math="x^2 + y^2 = 1" /> のもとで2次形式の値はレイリー商に等しい。Theorem 11.5-1 より、最大値は <InlineMath math="3" />（<InlineMath math="x = y = 1/\sqrt{2}" />）、最小値は <InlineMath math="1" />（<InlineMath math="x = -y = 1/\sqrt{2}" />）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="11" number={9}>
                    <p><InlineMath math="A = (a_{ij})" /> を <InlineMath math="n" /> 次実対称行列とし、固有値を重複度を込めて <InlineMath math="\lambda_1, \ldots, \lambda_n" /> とする。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \sum_{i,j} a_{ij}^2 = \sum_{i=1}^n \lambda_i^2" /></p>
                    <p className="mt-2">(2) <InlineMath math="A^2 = O" /> ならば <InlineMath math="A = O" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) スペクトル定理（Theorem 11.3-1）より <InlineMath math="A = QDQ^T" />、<InlineMath math="D = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)" /> と書ける。<InlineMath math="A^2 = QD^2Q^T" /> であり（Proposition 11.3-1）、トレースの性質 <InlineMath math="\mathrm{tr}(XY) = \mathrm{tr}(YX)" /> と <InlineMath math="Q^TQ = I" /> より</p>
                        <BlockMath math="\mathrm{tr}(A^2) = \mathrm{tr}(QD^2Q^T) = \mathrm{tr}(D^2Q^TQ) = \sum_{i=1}^n \lambda_i^2" />
                        <p className="mt-2">である。一方、<InlineMath math="A^T = A" /> より <InlineMath math="\displaystyle \mathrm{tr}(A^2) = \mathrm{tr}(A^TA) = \sum_{i,j} a_{ij}^2" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="A^2 = O" /> ならば <InlineMath math="\mathrm{tr}(A^2) = 0" /> なので、(1) より <InlineMath math="\displaystyle \sum_{i,j} a_{ij}^2 = 0" /> である。各項は <InlineMath math="0" /> 以上なので、すべての <InlineMath math="a_{ij}" /> は <InlineMath math="0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={10}>
                    <p><InlineMath math="A" /> を歪エルミート行列（<InlineMath math="A^* = -A" />）とする。<InlineMath math="A" /> の固有値は純虚数（実部が <InlineMath math="0" />）であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A\boldsymbol{x} = \lambda\boldsymbol{x}" />、<InlineMath math="\boldsymbol{x} \neq \boldsymbol{0}" /> とする。<InlineMath math="\mathbb{C}^n" /> の標準内積は第 1 引数について線形、第 2 引数について共役線形である。随伴の定義と <InlineMath math="A^* = -A" /> より</p>
                        <BlockMath math="\begin{aligned} \lambda\langle \boldsymbol{x}, \boldsymbol{x} \rangle &= \langle A\boldsymbol{x}, \boldsymbol{x} \rangle = \langle \boldsymbol{x}, A^*\boldsymbol{x} \rangle \\ &= \langle \boldsymbol{x}, -\lambda\boldsymbol{x} \rangle = -\overline{\lambda}\langle \boldsymbol{x}, \boldsymbol{x} \rangle \end{aligned}" />
                        <p className="mt-2">である（Definition 10.1-1）。<InlineMath math="\langle \boldsymbol{x}, \boldsymbol{x} \rangle > 0" /> なので <InlineMath math="\lambda = -\overline{\lambda}" /> であり、<InlineMath math="\lambda = a + bi" /> と書くと <InlineMath math="a + bi = -a + bi" />、すなわち <InlineMath math="a = 0" /> である（Corollary 11.4-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={11}>
                    <p><InlineMath math="A" /> を実対称行列とし、その固有値はすべて <InlineMath math="1" /> または <InlineMath math="-1" /> であるとする。このとき <InlineMath math="A" /> は直交行列であり、<InlineMath math="A^2 = I" /> をみたすことを示せ。</p>
                    <ExerciseSolution>
                        <p>スペクトル定理（Theorem 11.3-1）より、直交行列 <InlineMath math="Q" /> と対角行列 <InlineMath math="D" /> で <InlineMath math="A = QDQ^T" /> と書ける。<InlineMath math="D" /> の対角成分は <InlineMath math="\pm 1" /> なので <InlineMath math="D^2 = I" /> である。Proposition 11.3-1 より</p>
                        <BlockMath math="A^2 = QD^2Q^T = QQ^T = I" />
                        <p className="mt-2">である。<InlineMath math="A^T = A" /> なので <InlineMath math="A^TA = A^2 = I" /> であり、<InlineMath math="A" /> は直交行列である。</p>
                        <p className="mt-2">このような <InlineMath math="A" /> は、固有値 <InlineMath math="1" /> の固有空間を固定し、それと直交する固有値 <InlineMath math="-1" /> の固有空間を反転する鏡映である（§11.3 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="11" number={12}>
                    <p><InlineMath math="A, B" /> を <InlineMath math="n" /> 次エルミート行列とし、<InlineMath math="B - A" /> が半正定値であるとする。固有値を大きい順に並べるとき、すべての <InlineMath math="k" /> で <InlineMath math="\lambda_k(A) \leq \lambda_k(B)" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E = B - A" /> は半正定値なので、すべての <InlineMath math="\mathbf{x} \neq \mathbf{0}" /> で <InlineMath math="R_E(\mathbf{x}) \geq 0" /> である。よって <InlineMath math="R_B(\mathbf{x}) = R_A(\mathbf{x}) + R_E(\mathbf{x}) \geq R_A(\mathbf{x})" /> となる。</p>
                        <p>したがって任意の <InlineMath math="k" /> 次元部分空間 <InlineMath math="S" /> で、<InlineMath math="R_B" /> の最小値は <InlineMath math="R_A" /> の最小値以上である。<InlineMath math="S" /> についての最大値をとると、Theorem 11.5-2 より <InlineMath math="\lambda_k(B) \geq \lambda_k(A)" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
