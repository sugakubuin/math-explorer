import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_15_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>一階の言語の項の定義を述べよ。また、定数記号 <InlineMath math="0" />、1項関数記号 <InlineMath math="S" />、2項関数記号 <InlineMath math="+" /> をもつ言語で、閉項の例を2つ挙げよ。</p>
                    <ExerciseSolution>
                        <p>変数と定数記号は項であり、<InlineMath math="f" /> が <InlineMath math="n" /> 項関数記号で <InlineMath math="t_1, \dots, t_n" /> が項ならば <InlineMath math="f(t_1, \dots, t_n)" /> は項である（Definition 2.1-2）。閉項の例は <InlineMath math="S(0)" /> と <InlineMath math="S(0) + S(S(0))" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="\varphi" /> を <InlineMath math="\forall x\, (R(x, y) \to \exists y\, R(y, z)) \to R(x, x)" /> とする。<InlineMath math="\mathrm{FV}(\varphi)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>前半 <InlineMath math="\forall x\, (R(x, y) \to \exists y\, R(y, z))" /> では、<InlineMath math="\exists y\, R(y, z)" /> の自由変数は <InlineMath math="z" /> だけである。よって含意の内側の自由変数は <InlineMath math="\{x, y, z\}" /> で、<InlineMath math="\forall x" /> により <InlineMath math="\{y, z\}" /> となる。後半 <InlineMath math="R(x, x)" /> の自由変数は <InlineMath math="x" /> である。したがって次を得る（Definition 2.3-1）。</p>
                        <BlockMath math="\mathrm{FV}(\varphi) = \{x, y, z\}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>文と理論の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>自由変数をもたない論理式を文という（Definition 2.4-1）。同じ言語の文の集合を理論といい、その要素を公理という（Definition 2.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>順序の言語 <InlineMath math="\{<\}" /> で、次の主張を表す論理式を書け。</p>
                    <p>(1) 「<InlineMath math="x" /> は最小の元である」</p>
                    <p>(2) 「<InlineMath math="y" /> は <InlineMath math="x" /> の直後の元である」</p>
                    <p>(3) 「どの元にも直後の元がある」</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\forall z\, (x = z \lor x < z)" /> である。</p>
                        <p>(2) <InlineMath math="y" /> は <InlineMath math="x" /> より大きく、間に元がないことを述べる。</p>
                        <BlockMath math="x < y \land \neg\exists z\, (x < z \land z < y)" />
                        <p>(3) (2) の論理式を <InlineMath math="\psi(x, y)" /> とすると、文 <InlineMath math="\forall x\, \exists y\, \psi(x, y)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="\varphi(x)" /> を <InlineMath math="\forall y\, (x \cdot y = y \cdot x)" /> とする。次の項が <InlineMath math="\varphi" /> の <InlineMath math="x" /> に代入可能かを判定し、可能なら代入の結果を書け。(1) <InlineMath math="z \cdot z" />　(2) <InlineMath math="y^{-1}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="z" /> は <InlineMath math="\varphi" /> の中で量化されていないので代入可能である（Proposition 2.3-1 (2)）。結果は <InlineMath math="\forall y\, ((z \cdot z) \cdot y = y \cdot (z \cdot z))" /> である。</p>
                        <p>(2) <InlineMath math="x" /> の自由出現は <InlineMath math="\forall y" /> のスコープ内にあり、項 <InlineMath math="y^{-1}" /> は <InlineMath math="y" /> を含むので、代入可能でない（Definition 2.3-3）。束縛変数を <InlineMath math="w" /> に付け替えた <InlineMath math="\forall w\, (x \cdot w = w \cdot x)" /> には代入できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>群の言語で、「位数がちょうど2の元が少なくとも1つ存在する」を表す文を書け。</p>
                    <ExerciseSolution>
                        <p>位数が2とは、<InlineMath math="x \neq e" /> かつ <InlineMath math="x \cdot x = e" /> であることである。したがって次の文でよい。</p>
                        <BlockMath math="\exists x\, (x \neq e \land x \cdot x = e)" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>「元がちょうど2個ある」ことを表す文を書け。</p>
                    <ExerciseSolution>
                        <p>異なる2元があり、どの元もそのどちらかに一致することを述べる。</p>
                        <BlockMath math="\begin{aligned} \exists x\, \exists y\, \bigl(& x \neq y \\ &\land \forall z\, (z = x \lor z = y)\bigr) \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>1項関数記号と定数記号からなる言語の任意の項 <InlineMath math="t" /> には、変数または定数記号がちょうど1個現れることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>項の帰納法（Proposition 2.1-1）で示す。<InlineMath math="t" /> が変数または定数記号の場合、現れるのはそれ自身の1個である。<InlineMath math="t = f(s)" />（<InlineMath math="f" /> は1項関数記号）の場合、帰納法の仮定により <InlineMath math="s" /> には変数または定数記号がちょうど1個現れる。<InlineMath math="t" /> は <InlineMath math="s" /> に関数記号と括弧を付けただけなので、その個数は変わらない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>変数 <InlineMath math="y" /> が論理式 <InlineMath math="\varphi" /> に（束縛・自由を問わず）一度も現れないとする。<InlineMath math="\psi = \varphi[y/x]" /> とおくと、<InlineMath math="x" /> は <InlineMath math="\psi" /> の <InlineMath math="y" /> に代入可能であり、<InlineMath math="\psi[x/y] = \varphi" /> となることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y" /> は <InlineMath math="\varphi" /> に現れないので、<InlineMath math="y" /> は <InlineMath math="\varphi" /> の <InlineMath math="x" /> に代入可能である（Proposition 2.3-1 (2)）。<InlineMath math="\psi" /> における <InlineMath math="y" /> の出現は、ちょうど <InlineMath math="\varphi" /> における <InlineMath math="x" /> の自由出現の位置にある。しかもこれらは、代入可能性によりすべて自由出現である。</p>
                        <p><InlineMath math="x" /> の自由出現があった位置は、<InlineMath math="\forall x" /> のスコープの外である。よって <InlineMath math="\psi" /> の <InlineMath math="y" /> の位置に <InlineMath math="x" /> を代入しても、<InlineMath math="x" /> は束縛されない。すなわち <InlineMath math="x" /> は <InlineMath math="\psi" /> の <InlineMath math="y" /> に代入可能である。</p>
                        <p><InlineMath math="\psi[x/y]" /> は、<InlineMath math="\psi" /> の <InlineMath math="y" /> の自由出現、すなわち上の位置をすべて <InlineMath math="x" /> に戻したものである。他の記号は変化していないので、<InlineMath math="\psi[x/y] = \varphi" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>可算な言語の理論は高々可算個の公理しかもたないが、可算な言語の理論全体は非可算個あることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>可算な言語の文は、論理式の一部なので高々可算個である（Proposition 2.2-1）。理論は文の集合なので、その要素は高々可算個である。</p>
                        <p>一方、文 <InlineMath math="\lambda_n" />（異なる元が少なくとも <InlineMath math="n" /> 個ある、Example 2.4-4）は <InlineMath math="n \geq 2" /> ごとに異なる文なので、文全体は可算無限集合である。理論全体は文全体のべき集合であり、カントールの定理により可算無限集合のべき集合は非可算である（2-4 素朴集合論）。よって理論全体は非可算である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
