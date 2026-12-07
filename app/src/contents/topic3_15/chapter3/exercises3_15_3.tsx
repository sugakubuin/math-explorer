import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_15_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>言語 <InlineMath math="\mathcal{L}" /> の構造とは何かを述べよ。</p>
                    <ExerciseSolution>
                        <p>空でない集合 <InlineMath math="M" />（対象領域）と、各定数記号への <InlineMath math="M" /> の元、各 <InlineMath math="n" /> 項関数記号への写像 <InlineMath math="M^n \to M" />、各 <InlineMath math="n" /> 項述語記号への <InlineMath math="M^n" /> の部分集合の指定の組である（Definition 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="\mathcal{M} \models \forall x\, \varphi[s]" /> の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>対象領域のすべての元 <InlineMath math="a \in M" /> に対して、<InlineMath math="x" /> の値を <InlineMath math="a" /> に変えた割り当て <InlineMath math="s(x \mapsto a)" /> で <InlineMath math="\mathcal{M} \models \varphi[s(x \mapsto a)]" /> が成り立つことである（Definition 3.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>理論 <InlineMath math="T" /> と文 <InlineMath math="\sigma" /> について、<InlineMath math="T \models \sigma" /> の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T" /> のすべてのモデル、すなわち <InlineMath math="T" /> のすべての文を真にする構造で、<InlineMath math="\sigma" /> も真になることである（Definition 3.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>次の3つの構造のうち、文 <InlineMath math="\forall x\, \forall y\, (x < y \to \exists z\, (x < z \land z < y))" /> が真になるものはどれか。<InlineMath math="(\mathbb{Z}, <)" />、<InlineMath math="(\mathbb{Q}, <)" />、<InlineMath math="(\{0\}, \emptyset)" /></p>
                    <ExerciseSolution>
                        <p>この文は稠密性を表す。<InlineMath math="(\mathbb{Q}, <)" /> では <InlineMath math="z = (x + y)/2" /> がとれるので真である。<InlineMath math="(\mathbb{Z}, <)" /> では <InlineMath math="x = 0" />、<InlineMath math="y = 1" /> の間に整数がないので偽である。<InlineMath math="(\{0\}, \emptyset)" /> では <InlineMath math="x < y" /> が常に偽なので、含意は常に真となり、文は真である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="\mathcal{M} = (\mathbb{Z}/6\mathbb{Z}, 0, 1, +, \cdot)" /> で、文 <InlineMath math="\forall x\, (x \neq 0 \to \exists y\, (x \cdot y = 1))" /> の真偽を判定せよ。</p>
                    <ExerciseSolution>
                        <p>偽である。<InlineMath math="x = 2" /> は <InlineMath math="0" /> でないが、<InlineMath math="2y" /> の値は <InlineMath math="0, 2, 4" /> のいずれかであり、<InlineMath math="1" /> にならない。したがって <InlineMath math="x = 2" /> のとき、<InlineMath math="\exists y\, (x \cdot y = 1)" /> は充足されない（Proposition 3.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="(\mathbb{N}, <)" /> と <InlineMath math="(\mathbb{Z}, <)" /> が同型でないことを、一方で真、他方で偽になる文を挙げて示せ。</p>
                    <ExerciseSolution>
                        <p>「最小元がある」を表す文 <InlineMath math="\exists x\, \forall y\, (x = y \lor x < y)" /> を考える。<InlineMath math="(\mathbb{N}, <)" /> では <InlineMath math="x = 0" /> により真、<InlineMath math="(\mathbb{Z}, <)" /> では偽である。同型な構造は同じ文を真にするので（Theorem 3.2-3）、両者は同型でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="\exists x\, (P(x) \to \forall y\, P(y))" /> が妥当式であることを示せ。</p>
                    <ExerciseSolution>
                        <p>任意の構造 <InlineMath math="\mathcal{M}" /> をとる。すべての元が <InlineMath math="P^{\mathcal{M}}" /> に属する場合、<InlineMath math="\forall y\, P(y)" /> は真なので、どの <InlineMath math="x" /> でも含意は真である。属さない元 <InlineMath math="a" /> がある場合、<InlineMath math="x = a" /> とすると前件 <InlineMath math="P(x)" /> が偽なので含意は真である。対象領域は空でないので、いずれの場合も存在が成り立つ。これは「酒場の逆理」として知られる妥当式である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={8}>
                    <p>文 <InlineMath math="\exists x\, P(x) \to \forall x\, \exists y\, R(x, y)" /> を冠頭標準形に直し、さらにスコーレム化せよ。</p>
                    <ExerciseSolution>
                        <p>後件の変数を付け替えて <InlineMath math="\exists z\, P(z) \to \forall x\, \exists y\, R(x, y)" /> とする。前件の <InlineMath math="\exists z" /> は外に出すと <InlineMath math="\forall z" /> になるので、次の冠頭形を得る（Theorem 3.4-1）。</p>
                        <BlockMath math="\forall z\, \forall x\, \exists y\, (P(z) \to R(x, y))" />
                        <p><InlineMath math="y" /> は <InlineMath math="z, x" /> の後にあるので、2変数関数記号 <InlineMath math="f" /> を使ってスコーレム化すると、次のようになる（Definition 3.4-2）。</p>
                        <BlockMath math="\forall z\, \forall x\, (P(z) \to R(x, f(z, x)))" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={9}>
                    <p>任意の論理式 <InlineMath math="\varphi(x, y)" /> に対して、<InlineMath math="\exists y\, \forall x\, \varphi \to \forall x\, \exists y\, \varphi" /> が妥当であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>任意の構造 <InlineMath math="\mathcal{M}" /> と割り当て <InlineMath math="s" /> をとり、<InlineMath math="\exists y\, \forall x\, \varphi" /> が充足されるとする。Proposition 3.2-1 により、ある <InlineMath math="b \in M" /> があって、すべての <InlineMath math="a \in M" /> で <InlineMath math="\varphi" /> は <InlineMath math="s(y \mapsto b)(x \mapsto a)" /> で充足される。</p>
                        <p>任意の <InlineMath math="a \in M" /> をとる。<InlineMath math="y" /> の値として同じ <InlineMath math="b" /> を選べば、<InlineMath math="\varphi" /> は <InlineMath math="s(x \mapsto a)(y \mapsto b)" /> で充足される。<InlineMath math="x" /> と <InlineMath math="y" /> が異なる変数なら、2つの割り当ては同じものである。<InlineMath math="x = y" /> の場合は、<InlineMath math="\exists y\, \forall x\, \varphi" /> も <InlineMath math="\forall x\, \exists y\, \varphi" /> も内側の量化子だけが効くので、それぞれ「すべての <InlineMath math="a" /> で充足」「ある <InlineMath math="a" /> で充足」となり、対象領域が空でないことから含意が成り立つ。よって <InlineMath math="\forall x\, \exists y\, \varphi" /> が充足される。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>有限な言語の有限な構造 <InlineMath math="\mathcal{M}" /> に対して、次の性質をもつ文 <InlineMath math="\sigma" /> が存在することを、言語が2項述語記号 <InlineMath math="R" /> だけの場合に証明せよ。「構造 <InlineMath math="\mathcal{N}" /> について、<InlineMath math="\mathcal{N} \models \sigma" /> と <InlineMath math="\mathcal{N} \cong \mathcal{M}" /> は同値である。」</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M = \{a_1, \dots, a_n\}" />（<InlineMath math="a_i" /> は互いに異なる）とする。次の条件を連言で結んだものを <InlineMath math="\theta(x_1, \dots, x_n)" /> とする。</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li><InlineMath math="i \neq j" /> に対する <InlineMath math="x_i \neq x_j" /></li>
                            <li><InlineMath math="\forall z\, (z = x_1 \lor \dots \lor z = x_n)" /></li>
                            <li><InlineMath math="(a_i, a_j) \in R^{\mathcal{M}}" /> である組には <InlineMath math="R(x_i, x_j)" />、そうでない組には <InlineMath math="\neg R(x_i, x_j)" /></li>
                        </ul>
                        <p><InlineMath math="\sigma = \exists x_1 \cdots \exists x_n\, \theta" /> とする。<InlineMath math="x_i" /> に <InlineMath math="a_i" /> を割り当てれば <InlineMath math="\mathcal{M} \models \sigma" /> なので、<InlineMath math="\mathcal{N} \cong \mathcal{M}" /> ならば <InlineMath math="\mathcal{N} \models \sigma" /> である（Theorem 3.2-3）。</p>
                        <p>逆に <InlineMath math="\mathcal{N} \models \sigma" /> とすると、<InlineMath math="\theta" /> を充足する <InlineMath math="b_1, \dots, b_n \in N" /> がある。第1・第2の条件により、<InlineMath math="h(a_i) = b_i" /> は全単射 <InlineMath math="M \to N" /> である。第3の条件により、<InlineMath math="h" /> は <InlineMath math="R" /> の解釈を保つ。よって <InlineMath math="h" /> は同型写像である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={11}>
                    <p><InlineMath math="\Gamma" /> を論理式の集合、<InlineMath math="\varphi" /> を論理式とし、変数 <InlineMath math="x" /> は <InlineMath math="\Gamma" /> のどの論理式でも自由でないとする。<InlineMath math="\Gamma \models \varphi" /> ならば <InlineMath math="\Gamma \models \forall x\, \varphi" /> であることを証明せよ。また、<InlineMath math="x" /> に関する条件を外すと成り立たない例を挙げて、それが反例であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{M}, s" /> が <InlineMath math="\Gamma" /> を充足するとする。任意の <InlineMath math="a \in M" /> について、<InlineMath math="s(x \mapsto a)" /> は <InlineMath math="\Gamma" /> の各式の自由変数の上で <InlineMath math="s" /> と一致するので、一致の補題（Theorem 3.2-1）により <InlineMath math="\Gamma" /> を充足する。仮定から <InlineMath math="\varphi" /> は <InlineMath math="s(x \mapsto a)" /> で充足される。よって <InlineMath math="\mathcal{M} \models \forall x\, \varphi[s]" /> である。</p>
                        <p>反例は <InlineMath math="\Gamma = \{P(x)\}" />、<InlineMath math="\varphi = P(x)" /> である。<InlineMath math="\Gamma \models \varphi" /> は成り立つ。しかし <InlineMath math="M = \{0, 1\}" />、<InlineMath math="P^{\mathcal{M}} = \{0\}" />、<InlineMath math="s(x) = 0" /> とすると、<InlineMath math="\Gamma" /> は充足されるが <InlineMath math="\forall x\, P(x)" /> は充足されない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={12}>
                    <p>冠頭形の文 <InlineMath math="\sigma" /> とそのスコーレム標準形 <InlineMath math="\sigma^S" /> について、<InlineMath math="\sigma^S \models \sigma" /> が成り立つことを証明せよ。また、<InlineMath math="\sigma \models \sigma^S" /> が成り立たない例を与えよ。</p>
                    <ExerciseSolution>
                        <p>1回の置き換えについて示せば、帰納的に全体が従う。<InlineMath math="\mathcal{M} \models \forall \bar{x}\, \beta[f(\bar{x})/y]" /> とする。任意の <InlineMath math="\bar{a}" /> について、<InlineMath math="b = f^{\mathcal{M}}(\bar{a})" /> をとると、代入の補題より <InlineMath math="\beta" /> は <InlineMath math="\bar{x} = \bar{a}" />、<InlineMath math="y = b" /> で成り立つ。よって <InlineMath math="\mathcal{M} \models \forall \bar{x}\, \exists y\, \beta" /> である。</p>
                        <p>逆の反例は <InlineMath math="\sigma = \exists y\, P(y)" />、<InlineMath math="\sigma^S = P(c)" /> である。対象領域を <InlineMath math="\{0, 1\}" />、<InlineMath math="P" /> を <InlineMath math="\{1\}" />、<InlineMath math="c" /> を <InlineMath math="0" /> と解釈する構造は、<InlineMath math="\sigma" /> を満たすが <InlineMath math="\sigma^S" /> を満たさない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
