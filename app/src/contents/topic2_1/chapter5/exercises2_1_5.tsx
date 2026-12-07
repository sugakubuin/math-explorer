import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>正方行列 <InlineMath math="A" /> の固有値と固有ベクトルの定義を述べよ。また、<InlineMath math="\boldsymbol{v} = (1, 1)^T" /> が <InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> の固有ベクトルであることを確かめ、対応する固有値を答えよ。</p>
                    <ExerciseSolution>
                        <p>零ベクトルでない <InlineMath math="\boldsymbol{v}" /> とスカラー <InlineMath math="\lambda" /> が <InlineMath math="A\boldsymbol{v} = \lambda\boldsymbol{v}" /> をみたすとき、<InlineMath math="\lambda" /> を固有値、<InlineMath math="\boldsymbol{v}" /> を <InlineMath math="\lambda" /> に属する固有ベクトルという（Definition 5.1-1）。<InlineMath math="\boldsymbol{v} = \boldsymbol{0}" /> を許すと、すべての <InlineMath math="\lambda" /> について <InlineMath math="A\boldsymbol{0} = \lambda\boldsymbol{0}" /> となり固有値が意味を失うので、零ベクトルは除外する（§5.1 備考）。</p>
                        <p className="mt-2"><InlineMath math="A\boldsymbol{v} = (3, 3)^T = 3\boldsymbol{v}" /> なので、<InlineMath math="\boldsymbol{v}" /> は固有値 <InlineMath math="3" /> に属する固有ベクトルである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>特性多項式の定義と、固有値であるための必要十分条件を述べよ。また、<InlineMath math="A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}" /> の固有値を求め、その和と積をトレース・行列式と比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 次正方行列 <InlineMath math="A" /> の特性多項式は <InlineMath math="\Phi_A(t) = \det(tI - A)" /> である（Definition 5.2-1）。<InlineMath math="\lambda" /> が <InlineMath math="A" /> の固有値であるための必要十分条件は <InlineMath math="\Phi_A(\lambda) = 0" /> である（Theorem 5.2-1）。</p>
                        <BlockMath math="\begin{aligned} \Phi_A(t) &= (t - 4)(t - 3) - 2 \\ &= t^2 - 7t + 10 = (t - 2)(t - 5) \end{aligned}" />
                        <p className="mt-2">なので、固有値は <InlineMath math="2" /> と <InlineMath math="5" /> である。和は <InlineMath math="7 = \mathrm{tr}\,A" />、積は <InlineMath math="10 = \det A" /> であり、Proposition 5.3-1 と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>固有値の代数的重複度と幾何的重複度の定義を述べ、両者の関係を述べよ。また、<InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}" /> の固有値 <InlineMath math="2" /> について、それぞれの重複度を求めよ。</p>
                    <ExerciseSolution>
                        <p>代数的重複度は特性多項式の根としての重複度、幾何的重複度は固有空間 <InlineMath math="W(\lambda)" /> の次元である（Definition 5.4-2）。任意の固有値について、<InlineMath math="1 \leq" /> 幾何的重複度 <InlineMath math="\leq" /> 代数的重複度 が成り立つ（Proposition 5.4-2）。</p>
                        <p className="mt-2"><InlineMath math="\Phi_A(t) = (t - 2)^2" /> なので、代数的重複度は <InlineMath math="2" /> である。<InlineMath math="A - 2I = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" /> より、<InlineMath math="W(2) = \{(x, 0)^T\} = \mathrm{Span}\{(1, 0)^T\}" /> で、幾何的重複度は <InlineMath math="1" /> である（Example 5.4-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}" /> の固有値と、それぞれに属する固有ベクトルを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi_A(t) = (t - 1)^2 - 4 = (t - 3)(t + 1)" /> なので、固有値は <InlineMath math="3" /> と <InlineMath math="-1" /> である（Theorem 5.2-1）。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 3" />：<InlineMath math="(A - 3I)\boldsymbol{x} = \boldsymbol{0}" /> は <InlineMath math="-2x + 2y = 0" /> なので、固有ベクトルは <InlineMath math="c(1, 1)^T" />（<InlineMath math="c \neq 0" />）である。</p>
                        <p className="mt-2"><InlineMath math="\lambda = -1" />：<InlineMath math="(A + I)\boldsymbol{x} = \boldsymbol{0}" /> は <InlineMath math="2x + 2y = 0" /> なので、固有ベクトルは <InlineMath math="c(1, -1)^T" />（<InlineMath math="c \neq 0" />）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="A = \begin{pmatrix} 2 & 0 & 0 \\ 1 & 3 & 0 \\ 0 & 1 & 1 \end{pmatrix}" /> の固有値と、それぞれに属する固有ベクトルを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> は下三角行列なので、固有値は対角成分 <InlineMath math="2, 3, 1" /> である（Proposition 5.3-2）。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 1" />：<InlineMath math="(A - I)\boldsymbol{x} = \boldsymbol{0}" /> は <InlineMath math="x = 0" />、<InlineMath math="x + 2y = 0" /> なので <InlineMath math="x = y = 0" /> であり、固有ベクトルは <InlineMath math="c(0, 0, 1)^T" /> である。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 2" />：<InlineMath math="(A - 2I)\boldsymbol{x} = \boldsymbol{0}" /> は <InlineMath math="x + y = 0" />、<InlineMath math="y - z = 0" /> なので、固有ベクトルは <InlineMath math="c(-1, 1, 1)^T" /> である。実際 <InlineMath math="A(-1, 1, 1)^T = (-2, 2, 2)^T" /> である。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 3" />：<InlineMath math="(A - 3I)\boldsymbol{x} = \boldsymbol{0}" /> は <InlineMath math="-x = 0" />、<InlineMath math="x = 0" />、<InlineMath math="y - 2z = 0" /> なので、固有ベクトルは <InlineMath math="c(0, 2, 1)^T" /> である。実際 <InlineMath math="A(0, 2, 1)^T = (0, 6, 3)^T" /> である。</p>
                        <p className="mt-2">いずれも <InlineMath math="c \neq 0" /> とする。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}" /> の各固有値について、固有空間を求め、代数的重複度と幾何的重複度を比べよ。</p>
                    <ExerciseSolution>
                        <p>上三角行列なので <InlineMath math="\Phi_A(t) = (t - 1)^2(t - 2)" /> であり、固有値 <InlineMath math="1" /> の代数的重複度は <InlineMath math="2" />、固有値 <InlineMath math="2" /> の代数的重複度は <InlineMath math="1" /> である（Definition 5.4-2）。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 1" />：<InlineMath math="A - I = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}" /> より <InlineMath math="y = 0" />、<InlineMath math="z = 0" /> なので、<InlineMath math="W(1) = \mathrm{Span}\{(1, 0, 0)^T\}" /> で、幾何的重複度は <InlineMath math="1" /> である。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 2" />：<InlineMath math="A - 2I = \begin{pmatrix} -1 & 1 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix}" /> より <InlineMath math="x = y = 0" /> なので、<InlineMath math="W(2) = \mathrm{Span}\{(0, 0, 1)^T\}" /> で、幾何的重複度は <InlineMath math="1" /> である。</p>
                        <p className="mt-2">固有値 <InlineMath math="1" /> では幾何的重複度 <InlineMath math="1" /> が代数的重複度 <InlineMath math="2" /> より小さい（Proposition 5.4-2、§5.4 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" /> の固有値と固有ベクトルを、複素数の範囲で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi_R(t) = t^2 + 1" /> なので、固有値は <InlineMath math="i" /> と <InlineMath math="-i" /> であり、実数の固有値はない（Example 5.3-5）。</p>
                        <p className="mt-2"><InlineMath math="\lambda = i" />：<InlineMath math="(R - iI)\boldsymbol{x} = \boldsymbol{0}" /> の第 1 行は <InlineMath math="-ix - y = 0" /> なので <InlineMath math="y = -ix" /> であり、固有ベクトルは <InlineMath math="c(1, -i)^T" /> である。</p>
                        <p className="mt-2"><InlineMath math="\lambda = -i" />：同様に <InlineMath math="ix - y = 0" /> より <InlineMath math="y = ix" /> であり、固有ベクトルは <InlineMath math="c(1, i)^T" /> である。</p>
                        <p className="mt-2">いずれも <InlineMath math="c \neq 0" /> とする。実行列の複素固有値は共役な組で現れ、固有ベクトルも互いに共役になる（§5.3 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="5" number={8}>
                    <p>次の行列のゲルシュゴリン円板を求め、<InlineMath math="A" /> が正則であることを示せ。</p>
                    <BlockMath math="A = \begin{pmatrix} 4 & 1 & 1 \\ 0 & -3 & 1 \\ 1 & 1 & 5 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p>Definition 5.6-1 より、円板は中心 <InlineMath math="4" /> 半径 <InlineMath math="2" />、中心 <InlineMath math="-3" /> 半径 <InlineMath math="1" />、中心 <InlineMath math="5" /> 半径 <InlineMath math="2" /> の3つである。</p>
                        <p>どの円板も原点を含まないので、<InlineMath math="A" /> は狭義対角優位である。Corollary 5.6-1 より <InlineMath math="A" /> は正則である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="A" /> を正則な正方行列とし、<InlineMath math="\lambda" /> を <InlineMath math="A" /> の固有値とする。このとき <InlineMath math="\lambda \neq 0" /> であり、<InlineMath math="\frac{1}{\lambda}" /> は <InlineMath math="A^{-1}" /> の固有値であることを示せ。また、正の整数 <InlineMath math="k" /> について <InlineMath math="\lambda^k" /> は <InlineMath math="A^k" /> の固有値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{v} \neq \boldsymbol{0}" /> を <InlineMath math="\lambda" /> に属する固有ベクトルとする（Definition 5.1-1）。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 0" /> とすると <InlineMath math="A\boldsymbol{v} = \boldsymbol{0}" /> であり、両辺に左から <InlineMath math="A^{-1}" /> を掛けると <InlineMath math="\boldsymbol{v} = \boldsymbol{0}" /> となって矛盾する。よって <InlineMath math="\lambda \neq 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="A\boldsymbol{v} = \lambda\boldsymbol{v}" /> に左から <InlineMath math="A^{-1}" /> を掛けると <InlineMath math="\boldsymbol{v} = \lambda A^{-1}\boldsymbol{v}" /> であり、<InlineMath math="A^{-1}\boldsymbol{v} = \frac{1}{\lambda}\boldsymbol{v}" /> である。<InlineMath math="\boldsymbol{v} \neq \boldsymbol{0}" /> なので、<InlineMath math="\frac{1}{\lambda}" /> は <InlineMath math="A^{-1}" /> の固有値である。</p>
                        <p className="mt-2"><InlineMath math="A^k\boldsymbol{v} = \lambda^k\boldsymbol{v}" /> を帰納法で示す。<InlineMath math="k = 1" /> では成り立つ。<InlineMath math="k" /> で成り立てば <InlineMath math="A^{k+1}\boldsymbol{v} = A(\lambda^k\boldsymbol{v}) = \lambda^k A\boldsymbol{v} = \lambda^{k+1}\boldsymbol{v}" /> である。よって <InlineMath math="\lambda^k" /> は <InlineMath math="A^k" /> の固有値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>相似な正方行列 <InlineMath math="A" /> と <InlineMath math="B = P^{-1}AP" /> は、同じ特性多項式をもつことを示せ。さらに、両者の固有値は重複度を込めて一致することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="tI = P^{-1}(tI)P" /> なので</p>
                        <BlockMath math="tI - B = P^{-1}(tI)P - P^{-1}AP = P^{-1}(tI - A)P" />
                        <p className="mt-2">である。行列式の乗法性と <InlineMath math="\det(P^{-1}) = \frac{1}{\det P}" /> より</p>
                        <BlockMath math="\begin{aligned} \Phi_B(t) &= \det(P^{-1})\det(tI - A)\det P \\ &= \det(tI - A) = \Phi_A(t) \end{aligned}" />
                        <p className="mt-2">である（Definition 5.2-1）。</p>
                        <p className="mt-2">固有値は特性多項式の根であり（Theorem 5.2-1）、代数的重複度は根の重複度である（Definition 5.4-2）。特性多項式が一致するので、固有値は重複度を込めて一致する（Definition 3.5-1、Proposition 3.5-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={11}>
                    <p>正方行列 <InlineMath math="A" /> について、次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="A^2 = A" /> ならば、<InlineMath math="A" /> の固有値は <InlineMath math="0" /> または <InlineMath math="1" /> である。</p>
                    <p className="mt-2">(2) ある正の整数 <InlineMath math="m" /> について <InlineMath math="A^m = O" /> ならば、<InlineMath math="A" /> の固有値は <InlineMath math="0" /> だけである。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda" /> を <InlineMath math="A" /> の固有値、<InlineMath math="\boldsymbol{v} \neq \boldsymbol{0}" /> をその固有ベクトルとする。問題 5.9 と同様の帰納法により、正の整数 <InlineMath math="k" /> について <InlineMath math="A^k\boldsymbol{v} = \lambda^k\boldsymbol{v}" /> である（Definition 5.1-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="A^2\boldsymbol{v} = A\boldsymbol{v}" /> より <InlineMath math="\lambda^2\boldsymbol{v} = \lambda\boldsymbol{v}" />、すなわち <InlineMath math="(\lambda^2 - \lambda)\boldsymbol{v} = \boldsymbol{0}" /> である。<InlineMath math="\boldsymbol{v} \neq \boldsymbol{0}" /> なので <InlineMath math="\lambda(\lambda - 1) = 0" /> であり、<InlineMath math="\lambda = 0" /> または <InlineMath math="\lambda = 1" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="A^m\boldsymbol{v} = \boldsymbol{0}" /> より <InlineMath math="\lambda^m\boldsymbol{v} = \boldsymbol{0}" /> である。<InlineMath math="\boldsymbol{v} \neq \boldsymbol{0}" /> なので <InlineMath math="\lambda^m = 0" /> であり、<InlineMath math="\lambda = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="5" number={12}>
                    <p><InlineMath math="n" /> 次複素行列 <InlineMath math="A" /> の各行の成分の絶対値の和が <InlineMath math="1" /> 以下であるとする。このとき、<InlineMath math="A" /> のすべての固有値 <InlineMath math="\lambda" /> は <InlineMath math="|\lambda| \leq 1" /> を満たすことを示せ。</p>
                    <ExerciseSolution>
                        <p>Theorem 5.6-1 より、<InlineMath math="\lambda" /> はある円板 <InlineMath math="D_i" /> に含まれ、<InlineMath math="|\lambda - a_{ii}| \leq R_i" /> が成り立つ。三角不等式により次を得る。</p>
                        <BlockMath math="|\lambda| \leq |a_{ii}| + R_i = \sum_{j = 1}^{n} |a_{ij}| \leq 1" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
