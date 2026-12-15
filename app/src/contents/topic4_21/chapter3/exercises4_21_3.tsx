import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_21_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>シグマ1完全性の内容を述べよ。</p>
                    <ExerciseSolution>
                        <p>自然数の構造で真である <InlineMath math="\Sigma_1" /> 文は、ロビンソン算術 <InlineMath math="\mathrm{Q}" /> で証明できる（Theorem 3.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p>対角化補題の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>任意の論理式 <InlineMath math="\varphi(y)" /> に対して、次をみたす文 <InlineMath math="\psi" /> がある（Lemma 3.3-1）。</p>
                        <BlockMath math="\mathrm{Q} \vdash \psi \leftrightarrow \varphi(\ulcorner \psi \urcorner)" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p>可導性条件の3つを述べよ。</p>
                    <ExerciseSolution>
                        <p>任意の文 <InlineMath math="\sigma, \tau" /> について次の3つである（Proposition 3.6-1）。</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li><InlineMath math="T \vdash \sigma" /> ならば <InlineMath math="T \vdash \Box \sigma" /></li>
                            <li><InlineMath math="T \vdash \Box (\sigma \to \tau) \to (\Box \sigma \to \Box \tau)" /></li>
                            <li><InlineMath math="T \vdash \Box \sigma \to \Box \Box \sigma" /></li>
                        </ul>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>前置記法の文 <InlineMath math="S0 = 0" /> の記号列を書き、そのゲーデル数を求めよ。</p>
                    <ExerciseSolution>
                        <p>記号列は <InlineMath math="= S 0 0" /> で、番号は <InlineMath math="5, 2, 1, 1" /> である。</p>
                        <BlockMath math="2^5 \cdot 3^2 \cdot 5^1 \cdot 7^1 = 10080" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="\mathrm{Q}" /> で <InlineMath math="\overline{2} + \overline{2} = \overline{4}" /> が証明できることを、公理を使って示せ。</p>
                    <ExerciseSolution>
                        <p>(A4) を2回、(A3) を1回使う。</p>
                        <BlockMath math="\begin{aligned} \overline{2} + SS0 &= S(\overline{2} + S0) \\ &= SS(\overline{2} + 0) \\ &= SS\overline{2} = \overline{4} \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p>ベータ関数で列 <InlineMath math="(2, 1)" /> を表すとき、<InlineMath math="b = 3! = 6" /> として <InlineMath math="\beta(a, 6, 0) = 2" />、<InlineMath math="\beta(a, 6, 1) = 1" /> となる <InlineMath math="a" /> を1つ求めよ。</p>
                    <ExerciseSolution>
                        <p>法は <InlineMath math="1 + 6 = 7" /> と <InlineMath math="1 + 12 = 13" /> である。<InlineMath math="a \equiv 2 \pmod 7" /> かつ <InlineMath math="a \equiv 1 \pmod{13}" /> を解くと <InlineMath math="a = 79" /> がとれる。実際 <InlineMath math="79 = 11 \cdot 7 + 2 = 6 \cdot 13 + 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="\mathrm{Q}" /> を含む無矛盾な再帰的に公理化された理論 <InlineMath math="T" /> とそのゲーデル文 <InlineMath math="G" /> について、<InlineMath math="T + \neg G" /> が無矛盾であることを示せ。</p>
                    <ExerciseSolution>
                        <p>第一不完全性定理（Theorem 3.4-1）により <InlineMath math="T \vdash G" /> ではない。<InlineMath math="T + \neg G" /> が矛盾すれば、演繹定理により <InlineMath math="T \vdash \neg \neg G" />、すなわち <InlineMath math="T \vdash G" /> となるので矛盾する。よって <InlineMath math="T + \neg G" /> は無矛盾である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="\mathrm{Q}" /> の定理の番号の集合は <InlineMath math="m" /> 完全な再帰的可算集合であることを示せ。</p>
                    <ExerciseSolution>
                        <p>定理の番号の集合は、証明を順に列挙できるので再帰的可算である。停止集合 <InlineMath math="K" /> は再帰的可算なので、<InlineMath math="\Sigma_1" /> 式 <InlineMath math="\kappa(x)" /> で定義できる（Theorem 3.2-2）。<InlineMath math="n \in K" /> ならば <InlineMath math="\kappa(\overline{n})" /> は真な <InlineMath math="\Sigma_1" /> 文なので <InlineMath math="\mathrm{Q} \vdash \kappa(\overline{n})" /> である。逆に <InlineMath math="\mathrm{Q} \vdash \kappa(\overline{n})" /> ならば、<InlineMath math="\mathbb{N}" /> は <InlineMath math="\mathrm{Q}" /> のモデルなので <InlineMath math="\kappa(\overline{n})" /> は真で <InlineMath math="n \in K" /> である。<InlineMath math="n \mapsto \# \kappa(\overline{n})" /> は再帰的なので <InlineMath math="K" /> は定理の集合に <InlineMath math="m" /> 簡約される。<InlineMath math="K" /> は <InlineMath math="m" /> 完全だから、定理の集合も <InlineMath math="m" /> 完全である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="T" /> を <InlineMath math="\mathrm{PA}" /> を含む無矛盾な再帰的に公理化された理論とする。<InlineMath math="T' = T + \neg \mathrm{Con}(T)" /> が無矛盾だが <InlineMath math="\omega" /> 無矛盾でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>第二不完全性定理により <InlineMath math="T \vdash \mathrm{Con}(T)" /> ではないので、<InlineMath math="T'" /> は無矛盾である。<InlineMath math="\bot" /> を <InlineMath math="0 = S0" /> とする。<InlineMath math="T'" /> は <InlineMath math="\neg \mathrm{Con}(T)" />、すなわち <InlineMath math="\exists p \, \pi(p, \ulcorner \bot \urcorner)" /> を証明する。一方 <InlineMath math="T" /> は無矛盾なので、どの数 <InlineMath math="n" /> も <InlineMath math="\bot" /> の証明の番号でなく、表現により <InlineMath math="\mathrm{Q} \vdash \neg \pi(\overline{n}, \ulcorner \bot \urcorner)" /> であるから <InlineMath math="T'" /> でも証明できる。これは <InlineMath math="\omega" /> 無矛盾性の定義に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="\mathrm{Q}" /> を含む無矛盾な再帰的に公理化された理論は完全でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>そのような <InlineMath math="T" /> が完全だとする。定理の番号の集合は再帰的可算である。完全で無矛盾なので、文 <InlineMath math="\sigma" /> が定理でないことと <InlineMath math="\neg \sigma" /> が定理であることは同値であり、定理でない文の集合も再帰的可算である。ポストの定理により、定理の集合は決定可能である。これは <InlineMath math="\mathrm{Q}" /> の本質的決定不可能性（Theorem 3.5-1）に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
