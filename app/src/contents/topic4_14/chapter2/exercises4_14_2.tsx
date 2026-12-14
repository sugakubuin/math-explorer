import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_14_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p><InlineMath math="V = K^2" />（<InlineMath math="K" /> の標数は <InlineMath math="2" /> でない）上の二次形式 <InlineMath math="q(x) = x_1 x_2" /> について、付随する双線形形式 <InlineMath math="B" /> を求め、直交基底を1組与えよ。</p>
                    <ExerciseSolution>
                        <p>定義から</p>
                        <BlockMath math="B(x, y) = \frac{x_1 y_2 + x_2 y_1}{2}" />
                        <p className="mt-2">である。<InlineMath math="u = (1, 1)" />、<InlineMath math="v = (1, -1)" /> とすると <InlineMath math="B(u, v) = 0" /> で、<InlineMath math="q(u) = 1" />、<InlineMath math="q(v) = -1" /> である。よって <InlineMath math="u, v" /> は直交基底である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="\dim V = 4" /> のとき、<InlineMath math="\mathrm{Cl}(V, q)" /> の次元と偶部分 <InlineMath math="\mathrm{Cl}^0" /> の次元を求めよ。これらは <InlineMath math="q" /> に依存するか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\dim \mathrm{Cl}(V, q) = 2^4 = 16" />、<InlineMath math="\dim \mathrm{Cl}^0 = 2^3 = 8" /> である。直交基底の順序付きの積が基底になるので、<InlineMath math="q" /> が退化していても次元は変わらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="e_1, e_2" /> は <InlineMath math="q(e_1) = q(e_2) = 1" /> を満たす直交するベクトルとする。<InlineMath math="\mathrm{Cl}(V, q)" /> の中で <InlineMath math="(e_1 + e_2)^2" /> を計算し、<InlineMath math="e_1 + e_2" /> の逆元を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e_1 e_2 + e_2 e_1 = 0" /> だから</p>
                        <BlockMath math="(e_1 + e_2)^2 = e_1^2 + e_2^2 = 2" />
                        <p className="mt-2">である。したがって <InlineMath math="(e_1 + e_2)^{-1} = (e_1 + e_2)/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="\mathrm{Cl}_{0,2} \cong \mathbb{H}" />（<InlineMath math="e_1^2 = e_2^2 = -1" />）の中で、<InlineMath math="h = (1 + e_1)(1 + e_2)" /> を基底で表し、<InlineMath math="h^{-1}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>展開して <InlineMath math="h = 1 + e_1 + e_2 + e_1 e_2" /> である。<InlineMath math="i = e_1" />、<InlineMath math="j = e_2" />、<InlineMath math="k = e_1 e_2" /> とすると <InlineMath math="h = 1 + i + j + k" /> で、大きさの2乗は <InlineMath math="4" /> である。四元数の共役を使うと</p>
                        <BlockMath math="h^{-1} = \frac{1 - e_1 - e_2 - e_1 e_2}{4}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="e_1, e_2, e_3" /> を直交基底とし、<InlineMath math="a_i = q(e_i)" /> とおく。<InlineMath math="\omega = e_1 e_2 e_3" /> について <InlineMath math="\omega^2" /> を求め、<InlineMath math="\omega" /> がすべての <InlineMath math="e_i" /> と可換であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>2番目の <InlineMath math="e_1" /> を、<InlineMath math="e_3, e_2" /> を越えて前へ移すと、符号は2回変わるので</p>
                        <BlockMath math="\omega^2 = e_1^2 \, e_2 e_3 e_2 e_3 = -a_1 a_2 a_3" />
                        <p className="mt-2">である。<InlineMath math="\omega e_1" /> では、右端の <InlineMath math="e_1" /> を左端へ移すときに <InlineMath math="e_3, e_2" /> と2回反可換になるので、<InlineMath math="e_1 \omega" /> に等しい。<InlineMath math="e_2" />、<InlineMath math="e_3" /> についても、ほかの2つのベクトルと反可換になる回数が合わせて偶数なので同様である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="n = \dim V = 4" /> のとき、フィルトレーションの <InlineMath math="F_2" /> の基底と次元を述べよ。また <InlineMath math="\mathrm{gr}\, \mathrm{Cl}(V, q)" /> の中で、<InlineMath math="e_1" /> の類の2乗はどうなるか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_2" /> の基底は <InlineMath math="e_I" />（<InlineMath math="|I| \leq 2" />）で、次元は <InlineMath math="1 + 4 + 6 = 11" /> である。<InlineMath math="e_1^2 = q(e_1)" /> は <InlineMath math="F_0 \subset F_1" /> に入るので、<InlineMath math="F_2 / F_1" /> での類は <InlineMath math="0" /> である。これは <InlineMath math="\mathrm{gr}\, \mathrm{Cl}(V, q) \cong \Lambda(V)" /> の <InlineMath math="e_1 \wedge e_1 = 0" /> に対応する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p>分類の結果を使って、<InlineMath math="\mathrm{Cl}_{0,4}" />、<InlineMath math="\mathrm{Cl}_{6,0}" />、<InlineMath math="\mathrm{Cl}_5(\mathbb{C})" /> がそれぞれどの代数に同型かを答え、次元を確かめよ。</p>
                    <ExerciseSolution>
                        <p>表から <InlineMath math="\mathrm{Cl}_{0,4} \cong M_2(\mathbb{H})" />、<InlineMath math="\mathrm{Cl}_{6,0} \cong M_4(\mathbb{H})" /> である。複素の場合は <InlineMath math="\mathrm{Cl}_5(\mathbb{C}) \cong M_4(\mathbb{C}) \times M_4(\mathbb{C})" /> である。次元はそれぞれ <InlineMath math="4 \cdot 4 = 16" />、<InlineMath math="16 \cdot 4 = 64" />、<InlineMath math="2 \cdot 16 = 32" /> で、<InlineMath math="2^4" />、<InlineMath math="2^6" />、<InlineMath math="2^5" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="V = K e_1 \oplus K e_2" />（<InlineMath math="K" /> の標数は <InlineMath math="2" /> でない）に <InlineMath math="q(x_1 e_1 + x_2 e_2) = x_1^2" /> を入れる。<InlineMath math="\mathrm{Cl}(V, q)" /> の <InlineMath math="e_2" /> が生成する両側イデアル <InlineMath math="N" /> は、<InlineMath math="N^2 = 0" /> を満たす2次元の部分空間であること、および <InlineMath math="\mathrm{Cl}(V, q)/N \cong K[x]/(x^2 - 1)" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e_1, e_2" /> は直交し、<InlineMath math="e_1^2 = 1" />、<InlineMath math="e_2^2 = 0" />、<InlineMath math="e_1 e_2 = -e_2 e_1" /> である。基底は <InlineMath math="1, e_1, e_2, e_1 e_2" /> である。</p>
                        <p className="mt-2"><InlineMath math="U = K e_2 + K e_1 e_2" /> とする。<InlineMath math="e_1 e_2" /> と <InlineMath math="e_2 e_1 = -e_1 e_2" /> は <InlineMath math="U" /> に入り、<InlineMath math="e_1 (e_1 e_2) = e_2" />、<InlineMath math="(e_1 e_2) e_1 = -e_2" />、<InlineMath math="e_2 (e_1 e_2) = 0" /> なので、<InlineMath math="U" /> は両側イデアルである。<InlineMath math="e_2" /> を含むので <InlineMath math="N \subset U" /> であり、<InlineMath math="e_2, e_1 e_2 \in N" /> だから <InlineMath math="N = U" /> である。</p>
                        <p className="mt-2"><InlineMath math="e_2^2 = 0" />、<InlineMath math="e_2 e_1 e_2 = 0" />、<InlineMath math="e_1 e_2 e_2 = 0" />、<InlineMath math="e_1 e_2 e_1 e_2 = 0" /> なので <InlineMath math="N^2 = 0" /> である。剰余環は <InlineMath math="1, e_1" /> の類を基底とし、<InlineMath math="e_1^2 = 1" /> を満たすから、<InlineMath math="K[x]/(x^2 - 1)" /> に同型である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="\mathrm{Cl}_{0,n+1}" /> の偶部分が <InlineMath math="\mathrm{Cl}_{0,n}" /> に代数同型であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Cl}_{0,n+1}" /> の直交基底を <InlineMath math="e_1, \ldots, e_{n+1}" />（<InlineMath math="e_i^2 = -1" />）とする。<InlineMath math="\mathrm{Cl}_{0,n}" /> の生成元 <InlineMath math="f_i" />（<InlineMath math="i \leq n" />）に対し、<InlineMath math="f_i \mapsto e_i e_{n+1}" /> と定める。</p>
                        <BlockMath math="(e_i e_{n+1})^2 = -e_i^2 e_{n+1}^2 = -1" />
                        <p className="mt-2">であり、<InlineMath math="i \neq j" /> なら <InlineMath math="(e_i e_{n+1})(e_j e_{n+1}) = e_i e_j" /> なので、像は互いに反可換である。よって普遍性から代数準同型 <InlineMath math="\mathrm{Cl}_{0,n} \to \mathrm{Cl}^0_{0,n+1}" /> が得られる。</p>
                        <p className="mt-2">像は <InlineMath math="e_i e_{n+1}" /> と <InlineMath math="e_i e_j = (e_i e_{n+1})(e_j e_{n+1})" /> を含み、偶部分はこれらで生成されるので全射である。両辺の次元はともに <InlineMath math="2^n" /> だから同型である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="(V, q)" /> は非退化で <InlineMath math="\dim V = n" /> が偶数とする（<InlineMath math="K" /> の標数は <InlineMath math="2" /> でない）。<InlineMath math="\mathrm{Cl}(V, q)" /> の中心は <InlineMath math="K" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>直交基底 <InlineMath math="e_1, \ldots, e_n" /> をとる。非退化なので各 <InlineMath math="e_i" /> は可逆である。<InlineMath math="\displaystyle x = \sum_I c_I e_I" /> が中心に入るとする。</p>
                        <p className="mt-2">反可換性から <InlineMath math="e_i e_I e_i^{-1} = \pm e_I" /> であり、符号は、<InlineMath math="i \notin I" /> のとき <InlineMath math="(-1)^{|I|}" />、<InlineMath math="i \in I" /> のとき <InlineMath math="(-1)^{|I| - 1}" /> である。<InlineMath math="x = e_i x e_i^{-1}" /> と基底の一次独立性から、符号が <InlineMath math="-1" /> となる <InlineMath math="i" /> がある <InlineMath math="I" /> については <InlineMath math="c_I = 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="I \neq \emptyset" /> とする。<InlineMath math="|I|" /> が奇数なら、<InlineMath math="n" /> が偶数なので <InlineMath math="I \neq \{1, \ldots, n\}" /> であり、<InlineMath math="i \notin I" /> をとれば符号は <InlineMath math="-1" /> である。<InlineMath math="|I|" /> が偶数なら <InlineMath math="i \in I" /> をとれば符号は <InlineMath math="-1" /> である。よって <InlineMath math="x = c_{\emptyset} \in K" /> である。<InlineMath math="K" /> が中心に含まれるのは明らかである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
