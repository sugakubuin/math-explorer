import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_1_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>2 次正方行列の行列式の定義を述べよ。また、次の行列式を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\begin{vmatrix} 4 & 3 \\ 2 & 5 \end{vmatrix}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\begin{vmatrix} 6 & 2 \\ 9 & 3 \end{vmatrix}" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}" /> の行列式は <InlineMath math="\det(A) = ad - bc" /> である（Definition 4.1-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="4 \cdot 5 - 3 \cdot 2 = 14" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="6 \cdot 3 - 2 \cdot 9 = 0" /> である。2 本の列ベクトル <InlineMath math="(6, 9)" />、<InlineMath math="(2, 3)" /> は平行なので、張る平行四辺形の面積は <InlineMath math="0" /> であり（Theorem 4.1-1）、これと整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="n" /> 次正方行列 <InlineMath math="A" /> の <InlineMath math="(i, j)" /> 余因子の定義を述べよ。また、<InlineMath math="A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 10 \end{pmatrix}" /> の <InlineMath math="(1, 2)" /> 余因子 <InlineMath math="C_{12}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> から第 <InlineMath math="i" /> 行と第 <InlineMath math="j" /> 列を取り除いた <InlineMath math="(n - 1)" /> 次正方行列の行列式を <InlineMath math="|M_{ij}|" /> とするとき、<InlineMath math="C_{ij} = (-1)^{i+j}|M_{ij}|" /> を <InlineMath math="(i, j)" /> 余因子という（Definition 4.3-1）。</p>
                        <p className="mt-2">第 1 行と第 2 列を取り除くと</p>
                        <BlockMath math="|M_{12}| = \begin{vmatrix} 4 & 6 \\ 7 & 10 \end{vmatrix} = 40 - 42 = -2" />
                        <p className="mt-2">なので、<InlineMath math="C_{12} = (-1)^{1+2} \cdot (-2) = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>上三角行列の行列式について成り立つ性質を述べよ。また、それを用いて <InlineMath math="\begin{vmatrix} 1 & 2 & 3 \\ 0 & 4 & 5 \\ 0 & 0 & 6 \end{vmatrix}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>対角行列、上三角行列、下三角行列の行列式は、対角成分の積に等しい（Theorem 4.5-3）。</p>
                        <p className="mt-2">与えられた行列は上三角行列なので、行列式は <InlineMath math="1 \cdot 4 \cdot 6 = 24" /> である。第 1 列で余因子展開しても <InlineMath math="1 \cdot \begin{vmatrix} 4 & 5 \\ 0 & 6 \end{vmatrix} = 24" /> となり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>次の行列式をサラスの方法で求め、第 1 行に沿った余因子展開でも計算して一致することを確かめよ。</p>
                    <BlockMath math="\begin{vmatrix} 2 & 1 & 0 \\ 3 & -1 & 2 \\ 1 & 0 & 4 \end{vmatrix}" />
                    <ExerciseSolution>
                        <p>サラスの方法（Definition 4.2-1）では、プラスの項が</p>
                        <BlockMath math="\begin{aligned} 2 \cdot (-1) \cdot 4 + 1 \cdot 2 \cdot 1 + 0 \cdot 3 \cdot 0 &= -8 + 2 + 0 \\ &= -6 \end{aligned}" />
                        <p className="mt-2">マイナスの項が</p>
                        <BlockMath math="0 \cdot (-1) \cdot 1 + 1 \cdot 3 \cdot 4 + 2 \cdot 2 \cdot 0 = 0 + 12 + 0 = 12" />
                        <p className="mt-2">なので、行列式は <InlineMath math="-6 - 12 = -18" /> である。</p>
                        <p className="mt-2">第 1 行で展開すると（Theorem 4.3-1）</p>
                        <BlockMath math="2\begin{vmatrix} -1 & 2 \\ 0 & 4 \end{vmatrix} - 1\begin{vmatrix} 3 & 2 \\ 1 & 4 \end{vmatrix} + 0 = 2 \cdot (-4) - 1 \cdot 10 = -18" />
                        <p className="mt-2">であり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>次の行列式を、第 1 列に沿った余因子展開で求めよ。</p>
                    <BlockMath math="\begin{vmatrix} 1 & 0 & 2 \\ -1 & 3 & 4 \\ 2 & 1 & 0 \end{vmatrix}" />
                    <ExerciseSolution>
                        <p>第 1 列の余因子は</p>
                        <BlockMath math="C_{11} = \begin{vmatrix} 3 & 4 \\ 1 & 0 \end{vmatrix} = -4, \qquad C_{21} = -\begin{vmatrix} 0 & 2 \\ 1 & 0 \end{vmatrix} = 2, \qquad C_{31} = \begin{vmatrix} 0 & 2 \\ 3 & 4 \end{vmatrix} = -6" />
                        <p className="mt-2">である（Definition 4.3-1）。Theorem 4.3-1 より</p>
                        <BlockMath math="\begin{aligned} 1 \cdot (-4) + (-1) \cdot 2 + 2 \cdot (-6) &= -4 - 2 - 12 \\ &= -18 \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>次の連立方程式をクラメルの公式で解け。</p>
                    <BlockMath math="\begin{cases} 3x + y = 5 \\ x - 2y = -3 \end{cases}" />
                    <ExerciseSolution>
                        <p>係数行列の行列式は</p>
                        <BlockMath math="|A| = \begin{vmatrix} 3 & 1 \\ 1 & -2 \end{vmatrix} = -6 - 1 = -7 \neq 0" />
                        <p className="mt-2">なので、Theorem 4.6-1 が使える。第 1 列、第 2 列を定数項で置き換えた行列式は</p>
                        <BlockMath math="|A_1| = \begin{vmatrix} 5 & 1 \\ -3 & -2 \end{vmatrix} = -10 + 3 = -7, \qquad |A_2| = \begin{vmatrix} 3 & 5 \\ 1 & -3 \end{vmatrix} = -9 - 5 = -14" />
                        <p className="mt-2">なので、<InlineMath math="x = |A_1|/|A| = 1" />、<InlineMath math="y = |A_2|/|A| = 2" /> である。検算すると <InlineMath math="3 + 2 = 5" />、<InlineMath math="1 - 4 = -3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>平面上の 3 点 <InlineMath math="\mathrm{A}(1, 1)" />、<InlineMath math="\mathrm{B}(4, 2)" />、<InlineMath math="\mathrm{C}(2, 5)" /> を頂点とする三角形の面積を、行列式を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\overrightarrow{\mathrm{AB}} = \begin{pmatrix} 3 \\ 1 \end{pmatrix}" />、<InlineMath math="\overrightarrow{\mathrm{AC}} = \begin{pmatrix} 1 \\ 4 \end{pmatrix}" /> が張る平行四辺形の面積は、Theorem 4.1-1 より</p>
                        <BlockMath math="\left|\det\begin{pmatrix} 3 & 1 \\ 1 & 4 \end{pmatrix}\right| = |12 - 1| = 11" />
                        <p className="mt-2">である。三角形の面積はその半分なので <InlineMath math="11/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={8}>
                    <p>5文字の置換 <InlineMath math="\sigma" /> が、値の並びで <InlineMath math="31524" /> と表されている。<InlineMath math="\sigma" /> の転倒の個数と符号を求めよ。</p>
                    <ExerciseSolution>
                        <p>並び <InlineMath math="3, 1, 5, 2, 4" /> で、左の数が右の数より大きい組を数える。<InlineMath math="(3,1)" />、<InlineMath math="(3,2)" />、<InlineMath math="(5,2)" />、<InlineMath math="(5,4)" /> の4組である。</p>
                        <p>Definition 4.4-2 より <InlineMath math="\mathrm{sgn}(\sigma) = (-1)^4 = 1" /> であり、<InlineMath math="\sigma" /> は偶置換である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="A" /> を <InlineMath math="n" /> 次正方行列、<InlineMath math="k" /> を実数とするとき、<InlineMath math="\det(kA) = k^n\det(A)" /> が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="kA" /> は、<InlineMath math="A" /> の第 1 行から第 <InlineMath math="n" /> 行までをすべて <InlineMath math="k" /> 倍した行列である。Theorem 4.5-2 より、ある 1 行を <InlineMath math="k" /> 倍すると行列式は <InlineMath math="k" /> 倍になる。<InlineMath math="A" /> から始めて第 1 行、第 2 行、…、第 <InlineMath math="n" /> 行を順に <InlineMath math="k" /> 倍していくと、各段階で行列式が <InlineMath math="k" /> 倍されるので、<InlineMath math="n" /> 回の操作の後には</p>
                        <BlockMath math="\det(kA) = k \cdot k \cdots k \cdot \det(A) = k^n\det(A)" />
                        <p className="mt-2">となる。とくに <InlineMath math="\det(-A) = (-1)^n\det(A)" /> であり、<InlineMath math="n" /> が奇数なら <InlineMath math="\det(-A) = -\det(A)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="n" /> 次正方行列 <InlineMath math="A" /> について、次を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="A^2 = A" /> ならば、<InlineMath math="\det(A) = 0" /> または <InlineMath math="\det(A) = 1" /> である。</p>
                    <p className="mt-2">(2) <InlineMath math="{}^tA\,A = I" /> ならば、<InlineMath math="\det(A) = 1" /> または <InlineMath math="\det(A) = -1" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) Theorem 4.5-4 より <InlineMath math="\det(A^2) = \det(A)\det(A)" /> なので、<InlineMath math="A^2 = A" /> から <InlineMath math="\det(A)^2 = \det(A)" />、すなわち <InlineMath math="\det(A)(\det(A) - 1) = 0" /> である。よって <InlineMath math="\det(A) = 0" /> または <InlineMath math="1" /> である。</p>
                        <p className="mt-4">(2) Theorem 4.5-4 と Theorem 4.5-1 より</p>
                        <BlockMath math="\det({}^tA\,A) = \det({}^tA)\det(A) = \det(A)^2" />
                        <p className="mt-2">である。一方 <InlineMath math="\det(I) = 1" />（Theorem 4.5-3）なので <InlineMath math="\det(A)^2 = 1" /> であり、<InlineMath math="\det(A) = \pm 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={11}>
                    <p>実数 <InlineMath math="a, b, c" /> について、次の等式（ヴァンデルモンドの行列式）を証明せよ。</p>
                    <BlockMath math="\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = (b - a)(c - a)(c - b)" />
                    <ExerciseSolution>
                        <p>ある行に他の行の定数倍を加えても行列式は変わらず（Theorem 4.5-2）、転置しても行列式は変わらない（Theorem 4.5-1）ので、列についても同じ操作で行列式は変わらない。第 2 列と第 3 列からそれぞれ第 1 列を引くと</p>
                        <BlockMath math="\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = \begin{vmatrix} 1 & 0 & 0 \\ a & b - a & c - a \\ a^2 & b^2 - a^2 & c^2 - a^2 \end{vmatrix}" />
                        <p className="mt-2">である。第 1 行で余因子展開すると（Theorem 4.3-1）</p>
                        <BlockMath math="\begin{aligned} &= (b - a)(c^2 - a^2) - (c - a)(b^2 - a^2) \\ &= (b - a)(c - a)\bigl((c + a) - (b + a)\bigr) \\ &= (b - a)(c - a)(c - b) \end{aligned}" />
                        <p className="mt-2">である。とくに <InlineMath math="a, b, c" /> が相異なるとき、この行列式は <InlineMath math="0" /> でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={12}>
                    <p><InlineMath math="n \geq 2" /> とする。<InlineMath math="n" /> 文字の偶置換と奇置換は、同じ個数 <InlineMath math="n!/2" /> だけ存在することを証明せよ。</p>
                    <ExerciseSolution>
                        <p>互換 <InlineMath math="\tau = (1\; 2)" /> をとり、写像 <InlineMath math="\sigma \mapsto \sigma \circ \tau" /> を考える。<InlineMath math="\tau \circ \tau" /> は恒等置換なので、この写像を2回行うと元に戻る。よって <InlineMath math="S_n" /> から <InlineMath math="S_n" /> への全単射である。</p>
                        <p>Lemma 4.4-1 より、この写像は偶置換を奇置換に、奇置換を偶置換に移す。したがって偶置換の全体と奇置換の全体の間に全単射がある。2つを合わせた個数は <InlineMath math="n!" /> なので、それぞれ <InlineMath math="n!/2" /> 個である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
