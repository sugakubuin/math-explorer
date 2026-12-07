import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_16_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> が満たすべき条件を述べよ。また、反変関手の場合は条件がどう変わるか述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F" /> は対象を対象に、射 <InlineMath math="f \colon A \to B" /> を <InlineMath math="F f \colon FA \to FB" /> に送り、<InlineMath math="F(g f) = F g\, F f" /> と <InlineMath math="F(\mathrm{id}_A) = \mathrm{id}_{FA}" /> を満たす（Definition 2.1-1）。反変関手では <InlineMath math="F f \colon FB \to FA" /> となり、合成の条件が <InlineMath math="F(g f) = F f\, F g" /> に変わる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>関手が忠実であること、充満であること、本質的全射であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>忠実とは、すべての <InlineMath math="A, B" /> で <InlineMath math="F_{A, B} \colon \mathrm{Hom}(A, B) \to \mathrm{Hom}(FA, FB)" /> が単射であること、充満とは全射であることである（Definition 2.3-1）。本質的全射とは、行き先の任意の対象 <InlineMath math="D" /> に対し <InlineMath math="FA \cong D" /> となる <InlineMath math="A" /> があることである（Definition 2.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="\mathbf{Set}" /> で、対象 <InlineMath math="A = \{0, 1\}" /> の共変 hom 関手は、集合 <InlineMath math="X" /> をどのような集合に送るか。また、写像 <InlineMath math="f \colon X \to Y" /> はどう移るか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Hom}(\{0, 1\}, X)" /> の元は、<InlineMath math="(x_0, x_1) = (u(0), u(1))" /> で決まるので、直積 <InlineMath math="X \times X" /> と同一視できる。<InlineMath math="f" /> は <InlineMath math="u \mapsto f u" /> に移るので、この同一視のもとで <InlineMath math="(x_0, x_1) \mapsto (f(x_0), f(x_1))" /> となる（Definition 2.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>集合 <InlineMath math="X" /> にべき集合を、写像 <InlineMath math="f \colon X \to Y" /> に像をとる写像 <InlineMath math="S \mapsto f(S)" /> を対応させると、共変関手になることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S \subset X" /> について <InlineMath math="\mathrm{id}_X(S) = S" /> である。また <InlineMath math="g \colon Y \to Z" /> について、<InlineMath math="z \in (g f)(S)" /> は「ある <InlineMath math="x \in S" /> で <InlineMath math="z = g(f(x))" />」と同値であり、これは <InlineMath math="z \in g(f(S))" /> と同値である。よって合成と恒等射を保つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>群 <InlineMath math="G, H" /> について、<InlineMath math="G^{\mathrm{ab}} \not\cong H^{\mathrm{ab}}" /> ならば <InlineMath math="G \not\cong H" /> であることを、関手の性質から説明せよ。また、これを用いて <InlineMath math="\mathbb{Z} \times \mathbb{Z}" /> と3次対称群 <InlineMath math="S_3" /> が同型でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>アーベル化は関手なので同型を保つ（Proposition 2.1-1、Example 2.2-3）。対偶をとれば前半が従う。<InlineMath math="\mathbb{Z} \times \mathbb{Z}" /> はアーベル群なので、アーベル化は自分自身で、無限群である。<InlineMath math="S_3" /> の交換子部分群は <InlineMath math="A_3" /> なので、<InlineMath math="S_3^{\mathrm{ab}} \cong \mathbb{Z}/2" /> である。よって同型でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>2つの忠実な関手の合成は忠実であり、2つの充満忠実な関手の合成は充満忠実であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(GF)_{A, B}" /> は、合成写像 <InlineMath math="G_{FA, FB} \circ F_{A, B}" /> である。単射の合成は単射なので、忠実な関手の合成は忠実である。全単射の合成は全単射なので、充満忠実な関手の合成は充満忠実である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>モノイド準同型 <InlineMath math="\varphi \colon M \to N" /> を関手 <InlineMath math="\mathbf{B}M \to \mathbf{B}N" /> とみなすとき、忠実、充満、本質的全射であることはそれぞれ何を意味するか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{B}M" /> の対象は1つで、<InlineMath math="F_{\ast, \ast}" /> は <InlineMath math="\varphi" /> そのものである。よって忠実は <InlineMath math="\varphi" /> が単射、充満は <InlineMath math="\varphi" /> が全射を意味する。<InlineMath math="\mathbf{B}N" /> の対象も1つなので、本質的全射性は常に成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>忠実な関手はモノ射を反映することを示せ。すなわち、<InlineMath math="F" /> が忠実で <InlineMath math="F f" /> がモノ射ならば、<InlineMath math="f" /> はモノ射である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f g = f h" /> とする。<InlineMath math="F" /> を適用すると <InlineMath math="F f\, F g = F f\, F h" /> である。<InlineMath math="F f" /> がモノ射なので <InlineMath math="F g = F h" /> である。<InlineMath math="F" /> は忠実なので <InlineMath math="g = h" /> を得る。よって <InlineMath math="f" /> はモノ射である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>前順序集合 <InlineMath math="P, Q" /> の間の単調写像 <InlineMath math="\varphi" /> を関手とみなす。<InlineMath math="\varphi" /> が充満忠実であるための必要十分条件は、<InlineMath math="\varphi(a) \leq \varphi(b)" /> ならば <InlineMath math="a \leq b" /> が成り立つことであると示せ。また、このとき <InlineMath math="P" /> が順序集合（反対称律を満たす）ならば <InlineMath math="\varphi" /> は単射であることを示せ。</p>
                    <ExerciseSolution>
                        <p>射の集合は高々1元なので、<InlineMath math="F_{a, b}" /> は常に単射である。全単射となるのは、行き先に射があるとき始めにも射があること、すなわち <InlineMath math="\varphi(a) \leq \varphi(b) \implies a \leq b" /> が成り立つときである。</p>
                        <p><InlineMath math="\varphi(a) = \varphi(b)" /> とすると、<InlineMath math="\varphi(a) \leq \varphi(b)" /> かつ <InlineMath math="\varphi(b) \leq \varphi(a)" /> である。条件により <InlineMath math="a \leq b" /> かつ <InlineMath math="b \leq a" /> となり、反対称律から <InlineMath math="a = b" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="G \colon \mathcal{D} \to \mathcal{C}" /> を関手とし、<InlineMath math="\eta \colon A \to G R" /> と <InlineMath math="\eta' \colon A \to G R'" /> がともに <InlineMath math="A" /> から <InlineMath math="G" /> への普遍射であるとする。<InlineMath math="G(u) \eta = \eta'" /> を満たす同型射 <InlineMath math="u \colon R \to R'" /> がただ1つ存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\eta" /> の普遍性により、<InlineMath math="G(u) \eta = \eta'" /> となる <InlineMath math="u \colon R \to R'" /> がただ1つある。<InlineMath math="\eta'" /> の普遍性により、<InlineMath math="G(v) \eta' = \eta" /> となる <InlineMath math="v \colon R' \to R" /> がある。このとき <InlineMath math="G(v u) \eta = G(v) \eta' = \eta" /> である。一方 <InlineMath math="G(\mathrm{id}_R) \eta = \eta" /> でもあるので、<InlineMath math="\eta" /> の普遍性の一意性により <InlineMath math="v u = \mathrm{id}_R" /> である。同様に <InlineMath math="u v = \mathrm{id}_{R'}" /> である。よって <InlineMath math="u" /> は同型射であり、一意性はすでに示した。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
