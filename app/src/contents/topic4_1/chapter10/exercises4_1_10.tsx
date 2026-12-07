import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter10() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="10" number={1}>
                    <p>有界作用素のスペクトル、点スペクトル、レゾルベントの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T - \lambda I" /> が有界な逆をもたない <InlineMath math="\lambda" /> の全体がスペクトル、そのうち <InlineMath math="T - \lambda I" /> が単射でないもの（固有値）が点スペクトルである。可逆な <InlineMath math="\lambda" /> に対する <InlineMath math="(T - \lambda I)^{-1}" /> がレゾルベントである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={2}>
                    <p>スペクトル半径公式を述べ、正規作用素の場合の値を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle r(T) = \lim\|T^n\|^{1/n}" /> である。ヒルベルト空間の正規作用素では <InlineMath math="r(T) = \|T\|" /> である（Theorem 10.2-2、Corollary 10.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={3}>
                    <p>対称作用素と自己共役作用素の違いを述べよ。</p>
                    <ExerciseSolution>
                        <p>稠密に定義された <InlineMath math="T" /> が <InlineMath math="T \subset T^\ast" /> を満たせば対称、<InlineMath math="T = T^\ast" />（定義域も一致）ならば自己共役である。自己共役なら対称だが、逆は一般に成り立たない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="10" number={4}>
                    <p><InlineMath math="\ell^2" /> の対角作用素 <InlineMath math="Tx = ((1 - 1/n)x_n)" /> のスペクトルを求め、点スペクトルとそれ以外に分けよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="1 - 1/n" />（<InlineMath math="n \ge 1" />）は固有値である。スペクトルは閉集合なので極限 <InlineMath math="1" /> を含む。それ以外の <InlineMath math="\lambda" /> では <InlineMath math="|1 - 1/n - \lambda|" /> が下から正の数でおさえられ可逆である。<InlineMath math="1" /> は固有値でなく、<InlineMath math="T - 1" /> の値域は稠密だが全射でないので連続スペクトルである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={5}>
                    <p><InlineMath math="A = \bigl(\begin{smallmatrix}2 & 1\\ 1 & 2\end{smallmatrix}\bigr)" /> のスペクトル分解を求め、<InlineMath math="\sqrt{A}" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p>固有値は <InlineMath math="3, 1" />、固有射影は <InlineMath math="P_3 = \frac12\bigl(\begin{smallmatrix}1&1\\1&1\end{smallmatrix}\bigr)" />、<InlineMath math="P_1 = \frac12\bigl(\begin{smallmatrix}1&-1\\-1&1\end{smallmatrix}\bigr)" /> で、<InlineMath math="A = 3P_3 + P_1" /> である。<InlineMath math="\sqrt{A} = \sqrt{3}P_3 + P_1" /> となり、対角成分は <InlineMath math="(\sqrt{3}+1)/2" />、非対角成分は <InlineMath math="(\sqrt{3}-1)/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={6}>
                    <p><InlineMath math="L^2(0,1)" /> の <InlineMath math="(Af)(t) = t^2f(t)" /> について、<InlineMath math="x = 1" />（定数関数）に関するスペクトル測度の密度を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \langle g(A)1, 1\rangle = \int_0^1 g(t^2)\,dt" /> である。<InlineMath math="\lambda = t^2" /> と置換すると <InlineMath math="\displaystyle \int_0^1 g(\lambda)\,\frac{d\lambda}{2\sqrt{\lambda}}" /> となるので、密度は <InlineMath math="1/(2\sqrt{\lambda})" />（<InlineMath math="0 < \lambda \le 1" />）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={7}>
                    <p><InlineMath math="L^2(0,\infty)" /> で <InlineMath math="Tu = -u''" />、<InlineMath math="D(T) = C_c^\infty(0,\infty)" /> とする。不足指数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="-w'' = iw" /> の解は <InlineMath math="e^{\pm kx}" />（<InlineMath math="k^2 = -i" />、<InlineMath math="k = e^{-i\pi/4}" />）である。<InlineMath math="L^2(0,\infty)" /> に属するのは <InlineMath math="\mathrm{Re}\,k > 0" /> の <InlineMath math="e^{-kx}" /> だけで1次元である。<InlineMath math="-w'' = -iw" /> も同様に1次元である。よって不足指数は <InlineMath math="(1,1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="10" number={8}>
                    <p>複素バナッハ空間の有界作用素 <InlineMath math="S, T" /> が可換ならば、<InlineMath math="r(ST) \le r(S)\,r(T)" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>可換性より <InlineMath math="(ST)^n = S^nT^n" /> なので <InlineMath math="\|(ST)^n\|^{1/n} \le \|S^n\|^{1/n}\|T^n\|^{1/n}" /> である。<InlineMath math="n \to \infty" /> とすると、スペクトル半径公式より左辺は <InlineMath math="r(ST)" />、右辺は <InlineMath math="r(S)r(T)" /> に収束する（Theorem 10.2-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={9}>
                    <p>有界な正作用素 <InlineMath math="A" /> の正の平方根はただ1つであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B = \sqrt{A}" /> を関数計算で定めたものとし、<InlineMath math="C \ge 0" />、<InlineMath math="C^2 = A" /> とする。<InlineMath math="C" /> は <InlineMath math="A = C^2" /> と可換である。<InlineMath math="\sigma(C) \subset [0,\infty)" /> で、<InlineMath math="g(t) = t^2" /> に対し <InlineMath math="A = g(C)" /> である。多項式 <InlineMath math="p_n" /> が <InlineMath math="\sqrt{\cdot}" /> を <InlineMath math="\sigma(A) = g(\sigma(C))" /> 上で一様近似するとき、<InlineMath math="p_n(A) = (p_n\circ g)(C)" /> であり、左辺は <InlineMath math="B" /> に収束する。<InlineMath math="p_n(t^2) \to t" /> は <InlineMath math="\sigma(C)" /> 上で一様なので、右辺は <InlineMath math="C" /> に収束する。よって <InlineMath math="B = C" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={10}>
                    <p><InlineMath math="T" /> を自己共役作用素とする。<InlineMath math="T" /> の射影値測度を <InlineMath math="E" /> とする。<InlineMath math="E" /> が <InlineMath math="[c,\infty)" /> に集中することは、すべての <InlineMath math="x \in D(T)" /> で <InlineMath math="\langle Tx,x\rangle \ge c\|x\|^2" /> となることと同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p>射影値測度 <InlineMath math="E" /> が <InlineMath math="[c,\infty)" /> に集中すれば、<InlineMath math="x \in D(T)" /> に対し <InlineMath math="\langle Tx,x\rangle = \int\lambda\,d\mu_x \ge c\int d\mu_x = c\|x\|^2" /> である。逆に不等式が成り立つとし、<InlineMath math="E((-\infty, c)) \ne 0" /> と仮定する。可算加法性より、ある有界区間 <InlineMath math="B = [-N, c - 1/N]" /> で <InlineMath math="E(B) \ne 0" /> となる。単位ベクトル <InlineMath math="x \in \mathrm{Ran}\,E(B)" /> は <InlineMath math="D(T)" /> に属し、<InlineMath math="\displaystyle \langle Tx,x\rangle = \int_B\lambda\,d\mu_x \le c - 1/N < c" /> となって矛盾する。よって <InlineMath math="E" /> は <InlineMath math="[c,\infty)" /> に集中する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
