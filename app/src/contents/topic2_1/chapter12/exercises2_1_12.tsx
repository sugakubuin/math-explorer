import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter12() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="12" number={1}>
                    <p>二次形式の定義を述べよ。また、<InlineMath math="q(x, y) = 3x^2 + 4xy - y^2" /> を <InlineMath math="\boldsymbol{x}^TA\boldsymbol{x}" />（<InlineMath math="A" /> は実対称行列）の形で表せ。</p>
                    <ExerciseSolution>
                        <p>すべての項の次数が <InlineMath math="2" /> である多項式を二次形式という（Definition 12.1-1）。任意の二次形式は実対称行列 <InlineMath math="A" /> を用いて <InlineMath math="\boldsymbol{x}^TA\boldsymbol{x}" /> と表され、その <InlineMath math="A" /> は一意である（Proposition 12.1-1、Proposition 12.1-2）。</p>
                        <p className="mt-2">交差項 <InlineMath math="4xy" /> を <InlineMath math="2xy + 2yx" /> と半分ずつ非対角成分に割り振ると</p>
                        <BlockMath math="q(x, y) = \begin{pmatrix} x & y \end{pmatrix}\begin{pmatrix} 3 & 2 \\ 2 & -1 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}" />
                        <p className="mt-2">である（Example 12.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={2}>
                    <p>実対称行列が正定値、半正定値、負定値、不定であることの定義を述べ、固有値による判定法を述べよ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="\boldsymbol{x} \neq \boldsymbol{0}" /> について <InlineMath math="\boldsymbol{x}^TA\boldsymbol{x} > 0" /> のとき正定値、<InlineMath math="\geq 0" /> のとき半正定値、<InlineMath math="< 0" /> のとき負定値という。正の値も負の値もとるとき不定という（Definition 12.2-1）。</p>
                        <p className="mt-2">固有値で判定すると、正定値はすべての固有値が正、半正定値はすべて <InlineMath math="0" /> 以上、負定値はすべて負、不定は正の固有値と負の固有値がともに存在することと同値である（Theorem 12.2-1）。たとえば <InlineMath math="\mathrm{diag}(2, 3)" /> は正定値、<InlineMath math="\mathrm{diag}(1, 0)" /> は半正定値、<InlineMath math="\mathrm{diag}(1, -1)" /> は不定である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={3}>
                    <p>シルベスターの判定法を述べよ。また、<InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> が正定値であることを、この判定法で確かめよ。</p>
                    <ExerciseSolution>
                        <p>実対称行列 <InlineMath math="A" /> の第 <InlineMath math="k" /> 次首座小行列式を <InlineMath math="D_k" /> とする。<InlineMath math="A" /> が正定値であるための必要十分条件は、すべての <InlineMath math="k" /> について <InlineMath math="D_k > 0" /> であることである（Theorem 12.2-2）。</p>
                        <p className="mt-2"><InlineMath math="D_1 = 2 > 0" />、<InlineMath math="D_2 = 4 - 1 = 3 > 0" /> なので、<InlineMath math="A" /> は正定値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="12" number={4}>
                    <p>二次形式 <InlineMath math="q(x, y) = x^2 + 4xy + y^2" /> の定値性を判定せよ。また、<InlineMath math="q" /> が正の値と負の値をとる点を一つずつ挙げよ。</p>
                    <ExerciseSolution>
                        <p>対称行列は <InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}" /> で、<InlineMath math="\Phi_A(t) = (t - 3)(t + 1)" /> より固有値は <InlineMath math="3" /> と <InlineMath math="-1" /> である。正の固有値と負の固有値があるので、Theorem 12.2-1 より不定である。</p>
                        <p className="mt-2"><InlineMath math="q(1, 1) = 1 + 4 + 1 = 6 > 0" />、<InlineMath math="q(1, -1) = 1 - 4 + 1 = -2 < 0" /> である（Example 12.2-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={5}>
                    <p>次の問いに答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="A = \begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}" /> が正定値であることを、シルベスターの判定法で示せ。</p>
                    <p className="mt-2">(2) <InlineMath math="\begin{pmatrix} 1 & a \\ a & 4 \end{pmatrix}" /> が正定値となる実数 <InlineMath math="a" /> の範囲を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) 首座小行列式は</p>
                        <BlockMath math="\begin{aligned} D_1 &= 2, \quad D_2 = 4 - 1 = 3, \\ D_3 &= 2(4 - 1) - (-1)(-2 - 0) \\ &= 6 - 2 = 4 \end{aligned}" />
                        <p className="mt-2">であり、すべて正なので正定値である（Theorem 12.2-2）。</p>
                        <p className="mt-4">(2) <InlineMath math="D_1 = 1 > 0" /> は常に成り立つ。<InlineMath math="D_2 = 4 - a^2 > 0" /> より <InlineMath math="-2 < a < 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={6}>
                    <p>二次形式 <InlineMath math="q(x, y) = 5x^2 + 4xy + 2y^2" /> を、直交変換によって標準形に直せ。また、単位円 <InlineMath math="x^2 + y^2 = 1" /> 上での <InlineMath math="q" /> の最大値と最小値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = \begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}" /> の特性多項式は <InlineMath math="(t - 5)(t - 2) - 4 = (t - 1)(t - 6)" /> である。固有値 <InlineMath math="6" /> の固有ベクトルは <InlineMath math="(A - 6I)\boldsymbol{x} = \boldsymbol{0}" /> より <InlineMath math="(2, 1)^T" />、固有値 <InlineMath math="1" /> の固有ベクトルは <InlineMath math="(1, -2)^T" /> である。</p>
                        <p className="mt-2"><InlineMath math="Q = \frac{1}{\sqrt{5}}\begin{pmatrix} 2 & 1 \\ 1 & -2 \end{pmatrix}" /> として <InlineMath math="\boldsymbol{x} = Q\boldsymbol{y}" /> とおくと、Theorem 12.3-1 より</p>
                        <BlockMath math="q = 6y_1^2 + y_2^2" />
                        <p className="mt-2">である。<InlineMath math="Q" /> は直交行列なので <InlineMath math="\|\boldsymbol{y}\| = \|\boldsymbol{x}\|" /> である。単位円上では最大値は <InlineMath math="6" />（<InlineMath math="\boldsymbol{x} = \pm\frac{1}{\sqrt{5}}(2, 1)" />）、最小値は <InlineMath math="1" />（<InlineMath math="\boldsymbol{x} = \pm\frac{1}{\sqrt{5}}(1, -2)" />）である（Proposition 12.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={7}>
                    <p>次の二次形式の符号数 <InlineMath math="(p, n_-, z)" /> を求め、定値性を答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="q_1(x, y) = 2xy" /></p>
                    <p className="mt-2">(2) <InlineMath math="q_2(x, y, z) = x^2 + 2xy + y^2 + z^2" /></p>
                    <ExerciseSolution>
                        <p>(1) 対称行列は <InlineMath math="\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" /> で、固有値は <InlineMath math="1" /> と <InlineMath math="-1" /> である。符号数は <InlineMath math="(1, 1, 0)" /> であり（Definition 12.4-1）、不定である（Proposition 12.4-1）。</p>
                        <p className="mt-4">(2) 対称行列は <InlineMath math="\begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}" /> である。左上の <InlineMath math="2 \times 2" /> ブロックの固有値は <InlineMath math="2" /> と <InlineMath math="0" />、右下は <InlineMath math="1" /> なので、固有値は <InlineMath math="2, 1, 0" /> である。符号数は <InlineMath math="(2, 0, 1)" /> で、半正定値であるが正定値ではない。実際 <InlineMath math="q_2 = (x + y)^2 + z^2" /> であり、<InlineMath math="(1, -1, 0)" /> で <InlineMath math="0" /> になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="12" number={8}>
                    <p>実対称行列 <InlineMath math="A" /> が正定値ならば、<InlineMath math="A" /> は正則であり、<InlineMath math="A^{-1}" /> も正定値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> の固有値はすべて正である（Theorem 12.2-1）。<InlineMath math="\det A" /> は固有値の積なので（Proposition 5.3-1）<InlineMath math="\det A > 0" /> であり、<InlineMath math="A" /> は正則である。</p>
                        <p className="mt-2"><InlineMath math="A^{-1}" /> は対称である。実際、<InlineMath math="AA^{-1} = I" /> の転置をとると <InlineMath math="(A^{-1})^TA = I" /> なので <InlineMath math="(A^{-1})^T = A^{-1}" /> である。スペクトル定理（Theorem 11.3-1）より <InlineMath math="A = QDQ^T" /> と書くと、<InlineMath math="A^{-1} = QD^{-1}Q^T" /> であり（Proposition 11.3-1）、<InlineMath math="A^{-1}" /> の固有値は <InlineMath math="A" /> の固有値の逆数で、すべて正である。Theorem 12.2-1 より <InlineMath math="A^{-1}" /> は正定値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={9}>
                    <p><InlineMath math="B" /> を任意の <InlineMath math="m \times n" /> 実行列とする。<InlineMath math="B^TB" /> は半正定値であることを示せ。さらに、<InlineMath math="B^TB" /> が正定値であるための必要十分条件は、<InlineMath math="B" /> の列ベクトルが線形独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(B^TB)^T = B^TB" /> なので対称である。任意の <InlineMath math="\boldsymbol{x} \in \mathbb{R}^n" /> について</p>
                        <BlockMath math="\boldsymbol{x}^TB^TB\boldsymbol{x} = (B\boldsymbol{x})^T(B\boldsymbol{x}) = \|B\boldsymbol{x}\|^2 \geq 0" />
                        <p className="mt-2">なので、<InlineMath math="B^TB" /> は半正定値である（Definition 12.2-1）。</p>
                        <p className="mt-2">正定値であることは、<InlineMath math="\boldsymbol{x} \neq \boldsymbol{0}" /> のとき <InlineMath math="\|B\boldsymbol{x}\|^2 > 0" />、すなわち <InlineMath math="B\boldsymbol{x} = \boldsymbol{0}" /> となる <InlineMath math="\boldsymbol{x}" /> が <InlineMath math="\boldsymbol{0}" /> だけであることと同値である。これは <InlineMath math="\mathrm{Ker}(B) = \{\boldsymbol{0}\}" /> であり、Theorem 2.2-1 より <InlineMath math="B" /> の列ベクトルが線形独立であることと同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={10}>
                    <p><InlineMath math="A" />、<InlineMath math="B" /> を <InlineMath math="n" /> 次の正定値実対称行列とする。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="A + B" /> は正定値である。</p>
                    <p className="mt-2">(2) <InlineMath math="A" /> の対角成分 <InlineMath math="a_{ii}" /> はすべて正である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="A + B" /> は対称である。<InlineMath math="\boldsymbol{x} \neq \boldsymbol{0}" /> について、<InlineMath math="\boldsymbol{x}^TA\boldsymbol{x} > 0" /> と <InlineMath math="\boldsymbol{x}^TB\boldsymbol{x} > 0" /> より</p>
                        <BlockMath math="\boldsymbol{x}^T(A + B)\boldsymbol{x} = \boldsymbol{x}^TA\boldsymbol{x} + \boldsymbol{x}^TB\boldsymbol{x} > 0" />
                        <p className="mt-2">である。Definition 12.2-1 より <InlineMath math="A + B" /> は正定値である。</p>
                        <p className="mt-4">(2) 標準基底ベクトル <InlineMath math="\boldsymbol{e}_i \neq \boldsymbol{0}" /> について、<InlineMath math="\boldsymbol{e}_i^TA\boldsymbol{e}_i = a_{ii}" /> である。<InlineMath math="A" /> は正定値なので <InlineMath math="a_{ii} > 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
