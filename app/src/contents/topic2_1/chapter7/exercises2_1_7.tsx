import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>ジョルダン細胞とジョルダン標準形の定義を述べ、ジョルダン標準形の存在定理を述べよ。また、固有値 <InlineMath math="2" /> の 3 次ジョルダン細胞 <InlineMath math="J_3(2)" /> を書け。</p>
                    <ExerciseSolution>
                        <p>対角成分がすべて <InlineMath math="\lambda" />、そのすぐ上の成分がすべて <InlineMath math="1" />、他の成分が <InlineMath math="0" /> である <InlineMath math="k" /> 次正方行列をジョルダン細胞 <InlineMath math="J_k(\lambda)" /> という（Definition 7.2-1）。ジョルダン細胞を対角線上に並べたブロック対角行列をジョルダン標準形という（Definition 7.2-2）。複素正方行列 <InlineMath math="A" /> には、<InlineMath math="P^{-1}AP" /> がジョルダン標準形となる正則行列 <InlineMath math="P" /> が存在し、標準形は細胞の並べ方を除いて一意である（Theorem 7.2-1）。</p>
                        <BlockMath math="J_3(2) = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>最小多項式の定義を述べ、ケーリー＝ハミルトンの定理を述べよ。また、<InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}" /> について <InlineMath math="\Phi_A(A) = O" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m(A) = O" /> をみたす多項式のうち、次数が最小で最高次係数が <InlineMath math="1" /> のものを最小多項式 <InlineMath math="\mu_A(t)" /> という（Definition 7.3-1）。ケーリー＝ハミルトンの定理は、任意の正方行列 <InlineMath math="A" /> について <InlineMath math="\Phi_A(A) = O" /> が成り立つという主張である（Theorem 7.3-1）。</p>
                        <p className="mt-2"><InlineMath math="\Phi_A(t) = t^2 - 5t - 2" /> である。<InlineMath math="A^2 = \begin{pmatrix} 7 & 10 \\ 15 & 22 \end{pmatrix}" /> なので</p>
                        <BlockMath math="A^2 - 5A - 2I = \begin{pmatrix} 7 - 5 - 2 & 10 - 10 \\ 15 - 15 & 22 - 20 - 2 \end{pmatrix} = O" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>広義固有空間の定義を述べ、その次元について成り立つ定理を述べよ。また、<InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}" /> の固有値 <InlineMath math="2" /> に対する固有空間と広義固有空間を求めよ。</p>
                    <ExerciseSolution>
                        <p>固有値 <InlineMath math="\lambda" /> に対し、<InlineMath math="\mathrm{Ker}(A - \lambda I)^k" /> を <InlineMath math="k = 1, 2, \ldots" /> と増やしていったときの和集合（増大列が止まったところ）を広義固有空間 <InlineMath math="\widetilde{W}(\lambda)" /> という（Definition 7.1-1）。その次元は <InlineMath math="\lambda" /> の代数的重複度に等しく、全空間は広義固有空間の直和に分解される（Theorem 7.1-1）。</p>
                        <p className="mt-2"><InlineMath math="A - 2I = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" /> の核は <InlineMath math="\mathrm{Span}\{\boldsymbol{e}_1\}" /> で、これが固有空間である。<InlineMath math="(A - 2I)^2 = O" /> なので、広義固有空間は <InlineMath math="\mathbb{C}^2" /> 全体であり、次元 <InlineMath math="2" /> は代数的重複度に一致する（Example 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 3 & 1 \\ -1 & 1 \end{pmatrix}" /> のジョルダン標準形 <InlineMath math="J" /> と、<InlineMath math="P^{-1}AP = J" /> となる正則行列 <InlineMath math="P" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi_A(t) = (t - 3)(t - 1) + 1 = (t - 2)^2" /> なので、固有値は <InlineMath math="2" /> だけである。<InlineMath math="A - 2I = \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix} \neq O" /> の階数は <InlineMath math="1" /> なので、幾何的重複度は <InlineMath math="1" /> であり、<InlineMath math="J = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}" /> である。</p>
                        <p className="mt-2"><InlineMath math="(A - 2I)\boldsymbol{p}_2 \neq \boldsymbol{0}" /> となる <InlineMath math="\boldsymbol{p}_2 = (1, 0)^T" /> をとり、<InlineMath math="\boldsymbol{p}_1 = (A - 2I)\boldsymbol{p}_2 = (1, -1)^T" /> とおく（Definition 7.4-1、Example 7.4-2）。<InlineMath math="P = \begin{pmatrix} 1 & 1 \\ -1 & 0 \end{pmatrix}" /> とすると</p>
                        <BlockMath math="\begin{aligned} A\boldsymbol{p}_1 &= (2, -2)^T = 2\boldsymbol{p}_1, \\ A\boldsymbol{p}_2 &= (3, -1)^T = \boldsymbol{p}_1 + 2\boldsymbol{p}_2 \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="AP = PJ" />、すなわち <InlineMath math="P^{-1}AP = J" /> が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>次の行列の最小多項式を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="A = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}" /></p>
                    <p className="mt-2">(2) <InlineMath math="B = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}" /></p>
                    <ExerciseSolution>
                        <p>どちらも特性多項式は <InlineMath math="(t - 2)^2(t - 3)" /> である。最小多項式はこれを割り切り（Theorem 7.3-1、Proposition 7.3-1）、各固有値を根にもつので、<InlineMath math="(t - 2)(t - 3)" /> か <InlineMath math="(t - 2)^2(t - 3)" /> である。</p>
                        <p className="mt-4">(1) <InlineMath math="(A - 2I)(A - 3I) = \mathrm{diag}(0, 0, 1)\,\mathrm{diag}(-1, -1, 0) = O" /> なので、<InlineMath math="\mu_A(t) = (t - 2)(t - 3)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="(B - 2I)(B - 3I) = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} -1 & 1 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & -1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} \neq O" /> なので、<InlineMath math="\mu_B(t) = (t - 2)^2(t - 3)" /> である。これは <InlineMath math="B" /> が固有値 <InlineMath math="2" /> のサイズ <InlineMath math="2" /> の細胞をもつことと合っている（Proposition 7.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>4 次正方行列 <InlineMath math="A" /> の特性多項式が <InlineMath math="(t - 1)^4" />、最小多項式が <InlineMath math="(t - 1)^2" /> であるとする。次のそれぞれの場合に、<InlineMath math="A" /> のジョルダン標準形を細胞のサイズで答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\dim \mathrm{Ker}(A - I) = 3" /></p>
                    <p className="mt-2">(2) <InlineMath math="\dim \mathrm{Ker}(A - I) = 2" /></p>
                    <ExerciseSolution>
                        <p>細胞の個数は固有空間の次元（幾何的重複度）に等しく、最大の細胞のサイズは最小多項式の指数 <InlineMath math="2" /> に等しい（Proposition 7.3-2、§7.3 備考）。サイズの合計は <InlineMath math="4" /> である。</p>
                        <p className="mt-4">(1) 細胞は 3 個で、最大サイズは <InlineMath math="2" /> なので、サイズは <InlineMath math="2, 1, 1" /> である。</p>
                        <p className="mt-4">(2) 細胞は 2 個で、最大サイズは <InlineMath math="2" /> なので、サイズは <InlineMath math="2, 2" /> である。</p>
                        <p className="mt-4">(1) と (2) は特性多項式も最小多項式も同じだが、標準形は異なる（Example 7.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>ジョルダン細胞 <InlineMath math="J = \begin{pmatrix} \lambda & 1 \\ 0 & \lambda \end{pmatrix}" /> について <InlineMath math="J^n = \begin{pmatrix} \lambda^n & n\lambda^{n-1} \\ 0 & \lambda^n \end{pmatrix}" /> であることを確かめよ。さらに、問題 7.4 の <InlineMath math="A = \begin{pmatrix} 3 & 1 \\ -1 & 1 \end{pmatrix}" /> について <InlineMath math="A^n" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="J^n" /> の式を <InlineMath math="n" /> についての帰納法で確かめる。<InlineMath math="n = 1" /> では成り立つ。<InlineMath math="n" /> で成り立つとすると</p>
                        <BlockMath math="J^{n+1} = \begin{pmatrix} \lambda^n & n\lambda^{n-1} \\ 0 & \lambda^n \end{pmatrix}\begin{pmatrix} \lambda & 1 \\ 0 & \lambda \end{pmatrix} = \begin{pmatrix} \lambda^{n+1} & \lambda^n + n\lambda^n \\ 0 & \lambda^{n+1} \end{pmatrix}" />
                        <p className="mt-2">であり、<InlineMath math="n + 1" /> でも成り立つ。</p>
                        <p className="mt-2">問題 7.4 より <InlineMath math="A = PJP^{-1}" />、<InlineMath math="P = \begin{pmatrix} 1 & 1 \\ -1 & 0 \end{pmatrix}" />、<InlineMath math="\lambda = 2" /> である。<InlineMath math="\det P = 1" /> より <InlineMath math="P^{-1} = \begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}" /> なので（Example 7.4-4）</p>
                        <BlockMath math="A^n = PJ^nP^{-1} = \begin{pmatrix} 2^n + n2^{n-1} & n2^{n-1} \\ -n2^{n-1} & 2^n - n2^{n-1} \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="n = 1" /> とすると <InlineMath math="A" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>2 次正方行列 <InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}" /> について、直接計算によってケーリー＝ハミルトンの定理 <InlineMath math="\Phi_A(A) = O" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi_A(t) = \det(tI - A) = (t - a)(t - d) - bc = t^2 - (a + d)t + (ad - bc)" /> である。</p>
                        <BlockMath math="A^2 = \begin{pmatrix} a^2 + bc & ab + bd \\ ca + dc & bc + d^2 \end{pmatrix}, \qquad (a + d)A = \begin{pmatrix} a^2 + ad & ab + bd \\ ac + dc & ad + d^2 \end{pmatrix}" />
                        <p className="mt-2">なので</p>
                        <BlockMath math="A^2 - (a + d)A = \begin{pmatrix} bc - ad & 0 \\ 0 & bc - ad \end{pmatrix} = -(ad - bc)I" />
                        <p className="mt-2">である。よって <InlineMath math="\Phi_A(A) = A^2 - (a + d)A + (ad - bc)I = O" /> である（Theorem 7.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p>複素正方行列 <InlineMath math="A" /> が対角化可能であるための必要十分条件は、最小多項式 <InlineMath math="\mu_A(t)" /> が重根をもたないことであることを、ジョルダン標準形を用いて示せ。さらに、<InlineMath math="A^2 = A" /> をみたす行列は対角化可能であることを示せ。</p>
                    <ExerciseSolution>
                        <p>Theorem 7.2-1 より、<InlineMath math="A" /> のジョルダン標準形 <InlineMath math="J = P^{-1}AP" /> がとれる。<InlineMath math="A" /> と相似な対角行列は、サイズ <InlineMath math="1" /> の細胞だけからなるジョルダン標準形であり、標準形の一意性から、<InlineMath math="A" /> が対角化可能であることは <InlineMath math="J" /> の細胞がすべてサイズ <InlineMath math="1" /> であることと同値である（§7.2 備考）。</p>
                        <p className="mt-2">Proposition 7.3-2 より、<InlineMath math="\mu_A(t)" /> の因子 <InlineMath math="(t - \lambda)^m" /> の指数 <InlineMath math="m" /> は、固有値 <InlineMath math="\lambda" /> の最大の細胞のサイズに等しい。よって、すべての細胞がサイズ <InlineMath math="1" /> であることは、<InlineMath math="\mu_A(t)" /> のすべての指数が <InlineMath math="1" />、すなわち重根をもたないことと同値である。</p>
                        <p className="mt-2"><InlineMath math="A^2 = A" /> のとき、<InlineMath math="m(t) = t(t - 1)" /> は <InlineMath math="m(A) = O" /> をみたすので、Proposition 7.3-1 より <InlineMath math="\mu_A(t)" /> は <InlineMath math="t(t - 1)" /> を割り切る。よって <InlineMath math="\mu_A(t)" /> は <InlineMath math="t" />、<InlineMath math="t - 1" />、<InlineMath math="t(t - 1)" /> のいずれかで、重根をもたない。前半より <InlineMath math="A" /> は対角化可能である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="k" /> 次ジョルダン細胞 <InlineMath math="J = J_k(\lambda)" /> の最小多項式は <InlineMath math="(t - \lambda)^k" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N = J - \lambda I" /> とおくと、<InlineMath math="N" /> は対角線のすぐ上だけが <InlineMath math="1" /> の行列で、標準基底について <InlineMath math="N\boldsymbol{e}_1 = \boldsymbol{0}" />、<InlineMath math="N\boldsymbol{e}_j = \boldsymbol{e}_{j-1}" />（<InlineMath math="2 \leq j \leq k" />）である。繰り返すと、<InlineMath math="N^m\boldsymbol{e}_j" /> は <InlineMath math="j > m" /> なら <InlineMath math="\boldsymbol{e}_{j-m}" />、<InlineMath math="j \leq m" /> なら <InlineMath math="\boldsymbol{0}" /> である。</p>
                        <p className="mt-2">よって <InlineMath math="N^k\boldsymbol{e}_j = \boldsymbol{0}" />（すべての <InlineMath math="j" />）なので <InlineMath math="N^k = O" /> であり、<InlineMath math="N^{k-1}\boldsymbol{e}_k = \boldsymbol{e}_1 \neq \boldsymbol{0}" /> なので <InlineMath math="N^{k-1} \neq O" /> である。</p>
                        <p className="mt-2"><InlineMath math="(t - \lambda)^k" /> に <InlineMath math="J" /> を代入すると <InlineMath math="N^k = O" /> なので、Proposition 7.3-1 より <InlineMath math="\mu_J(t)" /> は <InlineMath math="(t - \lambda)^k" /> を割り切り、<InlineMath math="\mu_J(t) = (t - \lambda)^m" />（<InlineMath math="1 \leq m \leq k" />）と書ける。<InlineMath math="m < k" /> なら <InlineMath math="\mu_J(J) = N^m" /> であり、<InlineMath math="N^{k-1} = N^{k-1-m}N^m = O" /> となって矛盾する。よって <InlineMath math="m = k" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
