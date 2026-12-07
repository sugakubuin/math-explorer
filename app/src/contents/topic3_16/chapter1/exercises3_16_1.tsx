import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_16_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>圏を定めるデータと、それらが満たす2つの公理を述べよ。</p>
                    <ExerciseSolution>
                        <p>データは、対象の集まり、対象の組 <InlineMath math="(A, B)" /> ごとの射の集合 <InlineMath math="\mathrm{Hom}(A, B)" />、射の合成、各対象の恒等射 <InlineMath math="\mathrm{id}_A" /> である（Definition 1.1-1）。公理は次の2つである。</p>
                        <p>結合律：<InlineMath math="(h \circ g) \circ f = h \circ (g \circ f)" />。</p>
                        <p>単位律：<InlineMath math="f \colon A \to B" /> について <InlineMath math="\mathrm{id}_B \circ f = f = f \circ \mathrm{id}_A" />。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>圏の射 <InlineMath math="f \colon A \to B" /> がモノ射であること、エピ射であることの定義をそれぞれ述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> がモノ射であるとは、任意の <InlineMath math="g, h \colon X \to A" /> について <InlineMath math="f g = f h" /> ならば <InlineMath math="g = h" /> となることである。<InlineMath math="f" /> がエピ射であるとは、任意の <InlineMath math="g, h \colon B \to Y" /> について <InlineMath math="g f = h f" /> ならば <InlineMath math="g = h" /> となることである（Definition 1.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>順序集合 <InlineMath math="\{0 \leq 1 \leq 2\}" /> の定める圏の射をすべて挙げ、合成の関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>射は、恒等射が3本と、<InlineMath math="a \colon 0 \to 1" />、<InlineMath math="b \colon 1 \to 2" />、<InlineMath math="c \colon 0 \to 2" /> の合わせて6本である（Definition 1.2-2）。<InlineMath math="0 \to 2" /> の射はただ1つなので、<InlineMath math="b \circ a = c" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>集合を対象とし、集合 <InlineMath math="A" /> から <InlineMath math="B" /> への射を関係 <InlineMath math="R \subset A \times B" /> とする。<InlineMath math="R \colon A \to B" /> と <InlineMath math="S \colon B \to C" /> の合成を</p>
                    <BlockMath math="S \circ R = \{(a, c) \mid \exists b\, (aRb \land bSc)\}" />
                    <p>で定めるとき、これは圏になることを示せ。</p>
                    <ExerciseSolution>
                        <p>恒等射を対角集合 <InlineMath math="\Delta_A = \{(a, a) \mid a \in A\}" /> とする。<InlineMath math="(a, b') \in R \circ \Delta_A" /> は、ある <InlineMath math="a'" /> で <InlineMath math="a = a'" /> かつ <InlineMath math="a' R b'" /> となることなので、<InlineMath math="aRb'" /> と同値である。よって <InlineMath math="R \circ \Delta_A = R" /> であり、同様に <InlineMath math="\Delta_B \circ R = R" /> である。</p>
                        <p>結合律：<InlineMath math="T \colon C \to D" /> とする。<InlineMath math="(a, d) \in T \circ (S \circ R)" /> も <InlineMath math="(a, d) \in (T \circ S) \circ R" /> も、「ある <InlineMath math="b \in B" />、<InlineMath math="c \in C" /> で <InlineMath math="aRb" />、<InlineMath math="bSc" />、<InlineMath math="cTd" />」と同値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>モノ射の合成はモノ射であることを示せ。また、<InlineMath math="g \circ f" /> がモノ射ならば <InlineMath math="f" /> はモノ射であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f \colon A \to B" />、<InlineMath math="g \colon B \to C" /> がモノ射で <InlineMath math="g f x = g f y" /> とする。<InlineMath math="g" /> がモノ射なので <InlineMath math="f x = f y" />、<InlineMath math="f" /> がモノ射なので <InlineMath math="x = y" /> である。</p>
                        <p>次に <InlineMath math="g f" /> がモノ射で <InlineMath math="f x = f y" /> とする。両辺に左から <InlineMath math="g" /> を合成して <InlineMath math="g f x = g f y" />、よって <InlineMath math="x = y" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>有限次元とは限らないベクトル空間の圏 <InlineMath math="\mathbf{Vect}_k" /> で、射がモノ射であることと単射であることは同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p>単射な線形写像は、写像として打ち消せるのでモノ射である。逆に <InlineMath math="f \colon V \to W" /> がモノ射とする。<InlineMath math="K = \ker f" /> とし、<InlineMath math="g \colon K \to V" /> を包含写像、<InlineMath math="h \colon K \to V" /> を零写像とすると、<InlineMath math="f g = f h = 0" /> である。よって <InlineMath math="g = h" /> となり、<InlineMath math="K = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="\mathbf{Top}" /> において、全単射な連続写像はモノ射かつエピ射であるが、同型射とは限らないことを、例を挙げて示せ。</p>
                    <ExerciseSolution>
                        <p>全単射な連続写像は、写像として左右から打ち消せるので、モノ射かつエピ射である。<InlineMath math="f \colon [0, 1) \to S^1" /> を <InlineMath math="f(t) = (\cos 2\pi t, \sin 2\pi t)" /> とする。<InlineMath math="f" /> は全単射かつ連続である。<InlineMath math="S^1" /> はコンパクトで <InlineMath math="[0, 1)" /> はコンパクトでないので、両者は同相でない。よって <InlineMath math="f" /> は同型射ではない（Example 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>圏 <InlineMath math="\mathcal{C}" /> の射 <InlineMath math="f \colon A \to B" /> が、任意の対象 <InlineMath math="X" /> について写像 <InlineMath math="\mathrm{Hom}(X, A) \to \mathrm{Hom}(X, B)" />、<InlineMath math="g \mapsto f g" /> が全単射であるという条件を満たすことと、<InlineMath math="f" /> が同型射であることは同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> が同型射ならば、<InlineMath math="h \mapsto f^{-1} h" /> が <InlineMath math="g \mapsto f g" /> の逆写像である。</p>
                        <p>逆に条件を仮定する。<InlineMath math="X = B" /> として全射性を使うと、<InlineMath math="f g = \mathrm{id}_B" /> となる <InlineMath math="g \colon B \to A" /> がある。次に <InlineMath math="X = A" /> とすると、<InlineMath math="f (g f) = (f g) f = f = f \, \mathrm{id}_A" /> である。単射性により <InlineMath math="g f = \mathrm{id}_A" /> となる。よって <InlineMath math="f" /> は同型射である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="\mathbf{Ab}" /> の射 <InlineMath math="f \colon A \to B" /> がエピ射ならば全射であることを示せ。</p>
                    <ExerciseSolution>
                        <p>対偶を示す。<InlineMath math="f" /> が全射でないとすると、商群 <InlineMath math="Q = B / f(A)" /> は <InlineMath math="0" /> でない。<InlineMath math="g \colon B \to Q" /> を自然な射影、<InlineMath math="h \colon B \to Q" /> を零写像とする。<InlineMath math="g" /> は零写像でないので <InlineMath math="g \neq h" /> である。一方 <InlineMath math="g f = 0 = h f" /> である。よって <InlineMath math="f" /> はエピ射でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>圏の対象 <InlineMath math="I" /> から、どの対象へも射がちょうど1つあるとき、<InlineMath math="I" /> を始対象という。次を示せ。<InlineMath math="\mathbf{Set}" /> では、始対象への射をもつ対象は始対象に限るが、<InlineMath math="\mathbf{Set}^{\mathrm{op}}" /> ではそうでない。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{Set}" /> の始対象は空集合だけである。実際、<InlineMath math="X \neq \emptyset" /> ならば、<InlineMath math="2" /> 元集合への写像が2つ以上ある。射 <InlineMath math="A \to \emptyset" /> があるのは <InlineMath math="A = \emptyset" /> のときに限るので、前半が成り立つ。</p>
                        <p><InlineMath math="\mathbf{Set}^{\mathrm{op}}" /> の始対象は、<InlineMath math="\mathbf{Set}" /> でどの集合からの写像もちょうど1つある対象、すなわち1点集合 <InlineMath math="\{\ast\}" /> である。<InlineMath math="\mathbf{Set}^{\mathrm{op}}" /> の射 <InlineMath math="A \to \{\ast\}" /> は、写像 <InlineMath math="\{\ast\} \to A" /> である。これは <InlineMath math="A \neq \emptyset" /> ならば存在する。たとえば <InlineMath math="A = \{0, 1\}" /> は始対象でないが、始対象への射をもつ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
