import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_15_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>分出公理図式の内容を述べ、素朴な内包の原理 <InlineMath math="\{z \mid \varphi(z)\}" /> との違いを説明せよ。</p>
                    <ExerciseSolution>
                        <p>任意の論理式 <InlineMath math="\varphi" /> と集合 <InlineMath math="a" /> に対して、<InlineMath math="\{z \in a \mid \varphi(z)\}" /> が存在する（Axiom 7.1-3）。素朴な原理は無制限に集合を作るのに対し、分出公理は既にある集合 <InlineMath math="a" /> の部分集合だけを作る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>選択公理、ツォルンの補題、整列定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>選択公理：空でない集合の族には選択関数がある（Axiom 7.2-1）。ツォルンの補題：空でない半順序集合でどの鎖も上界をもつものは、極大元をもつ。整列定理：どの集合にも整列順序が定義できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>文 <InlineMath math="\sigma" /> が理論 <InlineMath math="T" /> から独立であることの定義を述べよ。また、ZF が無矛盾なとき、ZF から独立な命題の例を一つ挙げよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T" /> から <InlineMath math="\sigma" /> も <InlineMath math="\neg\sigma" /> も証明できないことである。例は選択公理である（Theorem 7.3-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="\emptyset" /> から対の公理などを使って作った <InlineMath math="a = \{\emptyset, \{\emptyset\}\}" /> について、<InlineMath math="\displaystyle \bigcup a" /> と <InlineMath math="\mathcal{P}(a)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a" /> の元の元は <InlineMath math="\emptyset" /> だけ（<InlineMath math="\emptyset" /> は元をもたず、<InlineMath math="\{\emptyset\}" /> の元は <InlineMath math="\emptyset" />）なので、<InlineMath math="\displaystyle \bigcup a = \{\emptyset\}" /> である。部分集合は4個で、次のようになる。</p>
                        <BlockMath math="\begin{aligned} \mathcal{P}(a) = \{ & \emptyset,\ \{\emptyset\}, \\ & \{\{\emptyset\}\},\ \{\emptyset, \{\emptyset\}\} \} \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>順序対を <InlineMath math="\{a, \{b\}\}" /> と定義すると、「<InlineMath math="(a, b) = (c, d)" /> ならば <InlineMath math="a = c" /> かつ <InlineMath math="b = d" />」が成り立たないことを、反例で示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a = \{0\}" />、<InlineMath math="b = 1" />、<InlineMath math="c = \{1\}" />、<InlineMath math="d = 0" /> とする（<InlineMath math="0, 1" /> は相異なる集合）。このとき左の対は <InlineMath math="\{\{0\}, \{1\}\}" />、右の対は <InlineMath math="\{\{1\}, \{0\}\}" /> であり、等しい。しかし <InlineMath math="a \neq c" /> である。クラトフスキの定義（Definition 7.1-1）ではこのようなことは起こらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="\mathbb{N}" /> の空でない部分集合全体の族には、AC を使わずに選択関数が定義できることを示せ。また、<InlineMath math="\mathbb{R}" /> の空でない部分集合全体の場合に、同じ方法が使えない理由を述べよ。</p>
                    <ExerciseSolution>
                        <p>自然数の空でない部分集合は最小元をもつので、<InlineMath math="f(A) = \min A" /> が選択関数になる。<InlineMath math="\mathbb{R}" /> の通常の順序は整列順序でなく、たとえば開区間 <InlineMath math="(0, 1)" /> は最小元をもたない。したがって最小元をとる規則は定義できない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>任意の全射 <InlineMath math="f \colon X \to Y" /> には、<InlineMath math="f \circ g = \mathrm{id}_Y" /> となる <InlineMath math="g \colon Y \to X" /> があることを、AC を使って示せ。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="y \in Y" /> について、逆像 <InlineMath math="A_y = f^{-1}(\{y\})" /> は全射性により空でない。AC（Axiom 7.2-1）を族 <InlineMath math="\{A_y\}_{y \in Y}" /> に適用して、<InlineMath math="g(y) \in A_y" /> となる <InlineMath math="g" /> をとる。このとき <InlineMath math="f(g(y)) = y" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>上の主張「すべての全射は右逆写像をもつ」から選択公理が従うことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>空でない集合の族 <InlineMath math="\{A_i\}_{i \in I}" /> をとる。次の集合と写像を考える。</p>
                        <BlockMath math="\begin{aligned} X &= \{ (i, a) \mid i \in I,\ a \in A_i \}, \\ f &\colon X \to I, \quad f(i, a) = i \end{aligned}" />
                        <p>各 <InlineMath math="A_i" /> は空でないので <InlineMath math="f" /> は全射である。仮定により右逆写像 <InlineMath math="g \colon I \to X" /> がある。<InlineMath math="g(i)" /> の第1成分は <InlineMath math="i" /> なので、<InlineMath math="g(i) = (i, h(i))" /> と書け、<InlineMath math="h(i) \in A_i" /> である。<InlineMath math="h" /> は選択関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p>正則性公理を使って、集合の無限下降列 <InlineMath math="x_0 \ni x_1 \ni x_2 \ni \cdots" /> は存在しないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>そのような列があるとする。すなわち、<InlineMath math="\omega" /> を定義域とし <InlineMath math="x_{n+1} \in x_n" /> を満たす写像がある。置換公理（Axiom 7.1-5）により、その値の全体 <InlineMath math="x = \{x_n \mid n \in \omega\}" /> は集合で、空でない。</p>
                        <p>正則性公理（Axiom 7.1-6）により、<InlineMath math="x" /> の元 <InlineMath math="y" /> で <InlineMath math="y \cap x = \emptyset" /> となるものがある。<InlineMath math="y = x_n" /> とすると、<InlineMath math="x_{n+1} \in x_n = y" /> かつ <InlineMath math="x_{n+1} \in x" /> なので、<InlineMath math="y \cap x" /> は空でない。矛盾である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>ツォルンの補題を使って、次を証明せよ。半順序 <InlineMath math="\leq" /> をもつ任意の集合 <InlineMath math="X" /> には、<InlineMath math="\leq" /> を含む全順序（<InlineMath math="x \leq y" /> ならば <InlineMath math="x \preceq y" /> となる全順序 <InlineMath math="\preceq" />）が存在する。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\leq" /> を含む <InlineMath math="X" /> 上の半順序の全体を、関係としての包含で順序づける。これは <InlineMath math="\leq" /> を含むので空でない。鎖の合併は、反射的・推移的・反対称的である。各条件に関わる組は有限個で、鎖の一つの要素に含まれるからである。ツォルンの補題により、極大な半順序 <InlineMath math="\preceq" /> がある。</p>
                        <p><InlineMath math="\preceq" /> が全順序でないとし、比較できない <InlineMath math="a, b" /> をとる。次の関係を定める。</p>
                        <BlockMath math="\begin{aligned} x \preceq' y \iff\ & x \preceq y \ \text{または} \\ & (x \preceq a \ \text{かつ}\ b \preceq y) \end{aligned}" />
                        <p><InlineMath math="\preceq'" /> は反射的である。推移性は場合分けで確かめられる。反対称性が破れるには <InlineMath math="b \preceq a" /> が必要になるが、これは比較不能性に反する。<InlineMath math="a \preceq' b" /> なので <InlineMath math="\preceq'" /> は真に大きく、極大性に反する。よって <InlineMath math="\preceq" /> は全順序である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
