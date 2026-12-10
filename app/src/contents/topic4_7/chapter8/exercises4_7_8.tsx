import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_7_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>特性類の定義（自然性）を述べ、自明なベクトル束の特性類の、正の次数の成分について答えよ。</p>
                    <ExerciseSolution>
                        <p>特性類は、ベクトル束 <InlineMath math="E" /> にコホモロジー類 <InlineMath math="c(E)" /> を対応させる規則で、<InlineMath math="c(f^*E) = f^*c(E)" /> を満たす（Definition 8.1-1）。自明な束は、1点上の束の定値写像による引き戻しなので、正の次数の成分は <InlineMath math="0" /> である（Proposition 8.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>第1チャーン形式と第2チャーン形式を、曲率形式 <InlineMath math="F" /> で表せ。</p>
                    <ExerciseSolution>
                        <p>次のとおりである（Example 8.3-1）。</p>
                        <BlockMath math="c_1(\nabla) = \frac{i}{2\pi}\mathrm{tr}F, \qquad c_2(\nabla) = \frac{1}{8\pi^2}\big(\mathrm{tr}F^2 - (\mathrm{tr}F)^2\big)" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>ガウス＝ボンネ＝チャーンの定理を述べよ。また、<InlineMath math="m = 1" /> のとき、オイラー形式がどのような形式になるか答えよ。</p>
                    <ExerciseSolution>
                        <p>向き付けられた閉リーマン多様体 <InlineMath math="M^{2m}" /> に対し、<InlineMath math="\displaystyle \int_Me(\nabla) = \chi(M)" /> である（Theorem 8.4-1）。<InlineMath math="m = 1" /> では、<InlineMath math="e(\nabla) = K\,dA/2\pi" />（<InlineMath math="K" /> はガウス曲率）で、ガウス＝ボンネの定理に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p><InlineMath math="S^2" /> 上の直線束 <InlineMath math="L_k" />（変換関数 <InlineMath math="w^k" />）について、<InlineMath math="L_2\otimes L_{-3}" /> の第1チャーン数 <InlineMath math="\displaystyle\int_{S^2}c_1" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L_2\otimes L_{-3} \cong L_{-1}" /> である（Proposition 7.1-3）。Proposition 8.3-2 により <InlineMath math="\int c_1(L_{-1}) = -1" /> である。また、Proposition 8.3-1 (4) の加法性から、<InlineMath math="2 + (-3) = -1" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="S^2" /> 上の複素ベクトル束 <InlineMath math="\gamma\oplus\gamma" /> と <InlineMath math="\gamma\oplus\gamma^*" /> の全チャーン類 <InlineMath math="c" /> を、<InlineMath math="x = c_1(\gamma)" /> を用いて表せ。ただし、<InlineMath math="H^4_{\mathrm{dR}}(S^2) = 0" /> を使ってよい。</p>
                    <ExerciseSolution>
                        <p>Proposition 8.3-1 (2) により、<InlineMath math="c(\gamma\oplus\gamma) = (1+x)^2 = 1 + 2x + x^2" /> で、<InlineMath math="x^2 \in H^4_{\mathrm{dR}}(S^2) = 0" /> なので、<InlineMath math="c(\gamma\oplus\gamma) = 1 + 2x" /> である。<InlineMath math="c_1(\gamma^*) = -x" /> なので、<InlineMath math="c(\gamma\oplus\gamma^*) = (1+x)(1-x) = 1 - x^2 = 1" /> である。前者の <InlineMath math="\int c_1 = -2 \ne 0" /> から、<InlineMath math="\gamma\oplus\gamma" /> は自明でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>種数 <InlineMath math="g = 3" /> の向き付けられた閉曲面に、断面曲率が <InlineMath math="-1" /> の計量が入っているとき、その面積を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m = 1" />、<InlineMath math="\kappa = -1" /> の Corollary 8.4-1 により、<InlineMath math="\chi = \dfrac{2!}{4\pi\cdot1!}\cdot(-1)\cdot\mathrm{vol} = -\dfrac{\mathrm{vol}}{2\pi}" /> である。<InlineMath math="\chi = 2 - 2g = -4" /> なので、<InlineMath math="\mathrm{vol} = 8\pi" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p>単位球面 <InlineMath math="S^4" /> で、オイラー形式 <InlineMath math="e(\nabla)" /> を体積形式の定数倍として表し、<InlineMath math="\displaystyle\int_{S^4}e" /> を求めよ。ただし、<InlineMath math="\mathrm{vol}(S^4) = 8\pi^2/3" /> である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m = 2" />、<InlineMath math="\kappa = 1" /> の Corollary 8.4-1 の係数は <InlineMath math="\dfrac{4!}{(4\pi)^2\cdot2!} = \dfrac{3}{4\pi^2}" /> で、<InlineMath math="e(\nabla) = \dfrac{3}{4\pi^2}\,d\mathrm{vol}" /> である。次を得る。</p>
                        <BlockMath math="\int_{S^4}e = \frac{3}{4\pi^2}\cdot\frac{8\pi^2}{3} = 2 = \chi(S^4)" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p>複素直線束 <InlineMath math="L" /> に、エルミート計量とそれと両立する接続を与え、<InlineMath math="L" /> を、向き付けられた実2次元ベクトル束とみなす。このとき、オイラー形式と第1チャーン形式が等しい、<InlineMath math="e(\nabla) = c_1(\nabla)" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p>単位長さの局所切断 <InlineMath math="u" /> をとる。接続の両立性から、<InlineMath math="\nabla u = u\cdot(i\alpha)" />（<InlineMath math="\alpha" /> は実1次形式）と書ける。複素の標構 <InlineMath math="u" /> に対し、<InlineMath math="A = i\alpha" />、<InlineMath math="F = dA = i\,d\alpha" /> である。</p>
                        <p>実の標構は <InlineMath math="e_1 = u,\ e_2 = iu" /> で、向きと両立する正規直交標構である。<InlineMath math="\nabla e_1 = e_2\,\alpha" />、<InlineMath math="\nabla e_2 = i\nabla u = i\,u\,i\alpha = -e_1\alpha" /> なので、<InlineMath math="A^2{}_1 = \alpha" />、<InlineMath math="A^1{}_2 = -\alpha" /> である。したがって、<InlineMath math="F^1{}_2 = dA^1{}_2 = -d\alpha" /> である。</p>
                        <p><InlineMath math="m = 1" /> のオイラー形式は、次のとおりである。</p>
                        <BlockMath math="e(\nabla) = \frac{F^1{}_2}{2\pi} = -\frac{d\alpha}{2\pi}" />
                        <p>一方、第1チャーン形式は、次のとおりである。</p>
                        <BlockMath math="c_1(\nabla) = \frac{i}{2\pi}F = \frac{i}{2\pi}\,i\,d\alpha = -\frac{d\alpha}{2\pi}" />
                        <p>よって <InlineMath math="e(\nabla) = c_1(\nabla)" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p>複素ベクトル束 <InlineMath math="E \to M" /> が、平坦な接続（<InlineMath math="F = 0" />）をもつならば、<InlineMath math="k \ge 1" /> に対して <InlineMath math="c_k(E) = 0" /> であることを証明せよ。これを使って、<InlineMath math="k \ne 0" /> のとき、<InlineMath math="S^2" /> 上の <InlineMath math="L_k" /> は、平坦な接続をもたないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = 0" /> ならば、全チャーン形式 <InlineMath math="c(\nabla) = \det(I + \tfrac{i}{2\pi}F) = 1" /> で、正の次数の成分は <InlineMath math="0" /> である。Corollary 8.2-1 により、類は接続によらないので、<InlineMath math="c_k(E) = [c_k(\nabla)] = 0" /> である。</p>
                        <p><InlineMath math="k \ne 0" /> のとき、Proposition 8.3-2 により <InlineMath math="\displaystyle \int_{S^2}c_1(L_k) = k \ne 0" /> なので、<InlineMath math="c_1(L_k) \ne 0" /> である。したがって、<InlineMath math="L_k" /> は、平坦な接続をもたない。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p>断面曲率が定数 <InlineMath math="\kappa" /> の、向き付けられた閉リーマン4次元多様体 <InlineMath math="M" /> について、4次の歪対称行列 <InlineMath math="X" /> のパフィアンが <InlineMath math="\mathrm{Pf}(X) = X_{12}X_{34} - X_{13}X_{24} + X_{14}X_{23}" /> であることを使って、次を証明せよ。</p>
                    <BlockMath math="\chi(M) = \frac{3\kappa^2}{4\pi^2}\,\mathrm{vol}(M)" />
                    <ExerciseSolution>
                        <p>定曲率では <InlineMath math="F_{ij} = \kappa\,e^i\wedge e^j" /> である。パフィアンに代入すると、次を得る。</p>
                        <BlockMath math="\mathrm{Pf}(F) = \kappa^2\big(e^1e^2e^3e^4 - e^1e^3e^2e^4 + e^1e^4e^2e^3\big)" />
                        <p>ここで <InlineMath math="e^1e^3e^2e^4 = -e^1e^2e^3e^4" />（<InlineMath math="e^3,e^2" /> の入れ替えが1回）、<InlineMath math="e^1e^4e^2e^3 = e^1e^2e^3e^4" />（<InlineMath math="e^4" /> を2つ右へ送るので、入れ替えが2回）なので、次になる。</p>
                        <BlockMath math="\mathrm{Pf}(F) = 3\kappa^2\,e^1\wedge e^2\wedge e^3\wedge e^4 = 3\kappa^2\,d\mathrm{vol}" />
                        <p>よって、<InlineMath math="e(\nabla) = \dfrac{1}{(2\pi)^2}\mathrm{Pf}(F) = \dfrac{3\kappa^2}{4\pi^2}\,d\mathrm{vol}" /> で、Theorem 8.4-1 により、積分して主張を得る。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
