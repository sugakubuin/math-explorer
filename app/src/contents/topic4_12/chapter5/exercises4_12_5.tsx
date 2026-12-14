import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_12_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="3" /> 進付値 <InlineMath math="v_3" /> について、<InlineMath math="v_3 (18/5)" />、<InlineMath math="v_3 (5/27)" />、<InlineMath math="v_3 (18/5 + 9)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="18/5 = 3^2 \cdot 2/5" /> より <InlineMath math="v_3 = 2" /> である。<InlineMath math="5/27" /> は <InlineMath math="v_3 = -3" /> である。<InlineMath math="18/5 + 9 = 63/5 = 3^2 \cdot 7/5" /> より <InlineMath math="v_3 = 2" /> で、<InlineMath math="\min(2, 2)" /> 以上である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={2}>
                    <p>環 <InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> で、元 <InlineMath math="2" /> が既約だが素元でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>ノルム <InlineMath math="N(a + b \sqrt{-5}) = a^2 + 5 b^2" /> は積を保つ。<InlineMath math="2 = \alpha \beta" /> なら <InlineMath math="N(\alpha) N(\beta) = 4" /> で、<InlineMath math="N(\alpha) = 2" /> の解はないので一方は単元である。よって <InlineMath math="2" /> は既約である。<InlineMath math="2" /> は <InlineMath math="(1 + \sqrt{-5})(1 - \sqrt{-5}) = 6" /> を割るが、どちらの因子も割らないので素元でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="k[x]" /> の極大イデアル <InlineMath math="(x - 1)" /> での局所化が DVR であることを確かめ、一意化元と <InlineMath math="v(x^2 - 1)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>局所化の極大イデアルは <InlineMath math="x - 1" /> で生成されるので DVR で、一意化元は <InlineMath math="x - 1" /> である。<InlineMath math="x^2 - 1 = (x - 1)(x + 1)" /> で <InlineMath math="x + 1" /> は単元（<InlineMath math="2 \neq 0" /> のとき）なので、<InlineMath math="v = 1" /> である。<InlineMath math="k" /> の標数が <InlineMath math="2" /> なら <InlineMath math="x^2 - 1 = (x - 1)^2" /> で <InlineMath math="v = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p>付値環の有限生成イデアルは単項であることを示せ。</p>
                    <ExerciseSolution>
                        <p>生成元を <InlineMath math="a_1, \ldots, a_n" /> とする。付値環のイデアルは包含関係で全順序なので（Proposition 5.1-1）、<InlineMath math="(a_1), \ldots, (a_n)" /> の中に最大のものがある。それを <InlineMath math="(a_i)" /> とすると、すべての <InlineMath math="a_j" /> を含むので、イデアルは <InlineMath math="(a_i)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={5}>
                    <p>デデキント環の <InlineMath math="0" /> でないイデアル <InlineMath math="I \subset J" /> に対して、<InlineMath math="I = J L" /> となるイデアル <InlineMath math="L" /> があることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L = J^{-1} I" /> とする。<InlineMath math="I \subset J" /> より <InlineMath math="L \subset J^{-1} J = A" /> なので、<InlineMath math="L" /> はイデアルである。<InlineMath math="J L = J J^{-1} I = I" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="A = \mathbb{Z}[\sqrt{-5}]" /> のイデアル <InlineMath math="\mathfrak{p} = (2, 1 + \sqrt{-5})" /> について、<InlineMath math="\mathfrak{p}^2 = (2)" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathfrak{p}^2" /> は <InlineMath math="4" />、<InlineMath math="2 (1 + \sqrt{-5})" />、<InlineMath math="(1 + \sqrt{-5})^2 = -4 + 2 \sqrt{-5}" /> で生成され、すべて <InlineMath math="(2)" /> に入る。逆に次の計算から <InlineMath math="2 \in \mathfrak{p}^2" /> である。</p>
                        <BlockMath math="2 (1 + \sqrt{-5}) - (1 + \sqrt{-5})^2 = 6" />
                        <p className="mt-2"><InlineMath math="6 - 4 = 2" /> なので <InlineMath math="(2) \subset \mathfrak{p}^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={7}>
                    <p>素イデアルが有限個のデデキント環は、単項イデアル整域であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0" /> でない素イデアルを <InlineMath math="\mathfrak{p}_1, \ldots, \mathfrak{p}_r" /> とする。<InlineMath math="a \in \mathfrak{p}_1 \setminus \mathfrak{p}_1^2" /> をとり、中国剰余定理で <InlineMath math="b \equiv a \pmod{\mathfrak{p}_1^2}" />、<InlineMath math="b \equiv 1 \pmod{\mathfrak{p}_j}" />（<InlineMath math="j \neq 1" />）となる <InlineMath math="b" /> をとる。<InlineMath math="(b)" /> の素イデアル分解には <InlineMath math="\mathfrak{p}_1" /> が 1 回だけ現れ、他は現れないので <InlineMath math="(b) = \mathfrak{p}_1" /> である。すべての素イデアルが単項なので、素イデアル分解によりすべてのイデアルが単項である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>デデキント環の任意のイデアルは、2 個の元で生成されることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I \neq 0" />、<InlineMath math="0 \neq a \in I" /> とし、<InlineMath math="\displaystyle (a) = \prod \mathfrak{p}_i^{n_i}" />、<InlineMath math="\displaystyle I = \prod \mathfrak{p}_i^{m_i}" />（<InlineMath math="0 \leq m_i \leq n_i" />）と分解する。<InlineMath math="b_i \in \mathfrak{p}_i^{m_i} \setminus \mathfrak{p}_i^{m_i + 1}" /> をとり、中国剰余定理で <InlineMath math="b \equiv b_i \pmod{\mathfrak{p}_i^{m_i + 1}}" /> となる <InlineMath math="b" /> を選ぶ。<InlineMath math="\mathfrak{p}_i" /> で局所化すると <InlineMath math="(a, b)" /> は <InlineMath math="\mathfrak{p}_i^{m_i}" /> になり、他の極大イデアルでは <InlineMath math="a" /> が単元で全体になる。これは <InlineMath math="I" /> の局所化に一致するので、<InlineMath math="I = (a, b)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={9}>
                    <p>体でないネーター付値環は DVR であることを示せ。</p>
                    <ExerciseSolution>
                        <p>付値環 <InlineMath math="V" /> は局所整域である。極大イデアル <InlineMath math="\mathfrak{m}" /> は有限生成なので、付値環のイデアルが全順序であることから単項である。<InlineMath math="V" /> は体でないネーター局所整域で <InlineMath math="\mathfrak{m}" /> が単項なので、Theorem 5.2-1 により DVR である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="V" /> を体 <InlineMath math="K" /> の付値環、<InlineMath math="W" /> を <InlineMath math="V \subset W \subset K" /> となる部分環とする。<InlineMath math="\mathfrak{p} = \mathfrak{m}_W \cap V" /> とおくと、<InlineMath math="W = V_{\mathfrak{p}}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W" /> は <InlineMath math="V" /> を含むので付値環で、局所環である。<InlineMath math="s \in V \setminus \mathfrak{p}" /> は <InlineMath math="\mathfrak{m}_W" /> に入らないので <InlineMath math="W" /> の単元で、<InlineMath math="V_{\mathfrak{p}} \subset W" /> である。逆に <InlineMath math="x \in W" /> とする。<InlineMath math="x \in V" /> ならよい。<InlineMath math="x \notin V" /> なら <InlineMath math="x^{-1} \in V" /> で、<InlineMath math="x \in W" /> より <InlineMath math="x^{-1}" /> は <InlineMath math="W" /> の単元だから <InlineMath math="x^{-1} \notin \mathfrak{p}" /> である。よって <InlineMath math="x = 1/x^{-1} \in V_{\mathfrak{p}}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
