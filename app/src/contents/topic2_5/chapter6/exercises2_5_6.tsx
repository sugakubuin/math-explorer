import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_5_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>位相空間が <InlineMath math="T_1" /> 空間であること、およびハウスドルフ空間（<InlineMath math="T_2" /> 空間）であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 6.1-2 より、<InlineMath math="X" /> が <InlineMath math="T_1" /> 空間であるとは、任意の相異なる2点 <InlineMath math="x, y" /> に対し、<InlineMath math="x \in U,\ y \notin U" /> をみたす開集合 <InlineMath math="U" /> と、<InlineMath math="y \in V,\ x \notin V" /> をみたす開集合 <InlineMath math="V" /> が存在することをいう。</p>
                        <p className="mt-2">Definition 6.2-1 より、<InlineMath math="X" /> がハウスドルフ空間であるとは、任意の相異なる2点 <InlineMath math="x, y" /> に対し、<InlineMath math="x \in U,\ y \in V" /> かつ <InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> が存在することをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>位相空間が正則空間であること、および正規空間であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 6.3-1 より、<InlineMath math="X" /> が正則空間であるとは、閉集合 <InlineMath math="F" /> と <InlineMath math="x \notin F" /> に対し、<InlineMath math="x \in U,\ F \subset V" /> かつ <InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> が存在することをいう。</p>
                        <p className="mt-2">Definition 6.4-1 より、<InlineMath math="X" /> が正規空間であるとは、互いに交わらない閉集合 <InlineMath math="F_1, F_2" /> に対し、<InlineMath math="F_1 \subset U,\ F_2 \subset V" /> かつ <InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> が存在することをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>(1) <InlineMath math="T_0, T_1, T_2, T_3, T_{3.5}, T_4" /> の間の含意関係を述べよ。</p>
                    <p>(2) ウリゾーンの補題の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>(1) Corollary 6.4-1 より、次の含意が成り立つ。</p>
                        <p className="mt-2 ml-4"><InlineMath math="T_4 \implies T_{3.5} \implies T_3 \implies T_2 \implies T_1 \implies T_0" /></p>
                        <p className="mt-2">(2) Lemma 6.4-1 より、<InlineMath math="X" /> が正規空間で、<InlineMath math="F_1, F_2" /> が互いに交わらない閉集合ならば、連続関数 <InlineMath math="f: X \to [0, 1]" /> で <InlineMath math="f(F_1) \subset \{0\}" />、<InlineMath math="f(F_2) \subset \{1\}" /> をみたすものが存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="X = \{a, b, c\}" /> に位相 <InlineMath math="\mathcal{O} = \{\emptyset, \{a\}, \{a, b\}, X\}" /> を入れる。<InlineMath math="X" /> は <InlineMath math="T_0" /> 空間であるが <InlineMath math="T_1" /> 空間でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T_0" /> であること（Definition 6.1-1）：相異なる2点の組を調べる。<InlineMath math="a, b" /> については、開集合 <InlineMath math="\{a\}" /> が <InlineMath math="a" /> を含み <InlineMath math="b" /> を含まない。<InlineMath math="a, c" /> についても、<InlineMath math="\{a\}" /> が <InlineMath math="a" /> を含み <InlineMath math="c" /> を含まない。<InlineMath math="b, c" /> については、<InlineMath math="\{a, b\}" /> が <InlineMath math="b" /> を含み <InlineMath math="c" /> を含まない。よって <InlineMath math="X" /> は <InlineMath math="T_0" /> である。</p>
                        <p className="mt-2"><InlineMath math="T_1" /> でないこと（Definition 6.1-2）：2点 <InlineMath math="a, b" /> について、<InlineMath math="b" /> を含み <InlineMath math="a" /> を含まない開集合が必要であるが、<InlineMath math="b" /> を含む開集合は <InlineMath math="\{a, b\}" /> と <InlineMath math="X" /> のみで、どちらも <InlineMath math="a" /> を含む。よって <InlineMath math="X" /> は <InlineMath math="T_1" /> でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>無限集合 <InlineMath math="X" /> に有限補位相を入れた空間は <InlineMath math="T_1" /> 空間であるが、ハウスドルフ空間でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T_1" /> であること：任意の <InlineMath math="x \in X" /> について、<InlineMath math="X \setminus \{x\}" /> の補集合 <InlineMath math="\{x\}" /> は有限であるから、<InlineMath math="X \setminus \{x\}" /> は開集合であり、<InlineMath math="\{x\}" /> は閉集合である。よって Proposition 6.1-1 より <InlineMath math="X" /> は <InlineMath math="T_1" /> である。</p>
                        <p className="mt-2">ハウスドルフでないこと：空でない開集合 <InlineMath math="U, V" /> をとると、<InlineMath math="X \setminus U" /> と <InlineMath math="X \setminus V" /> は有限集合であり、<InlineMath math="X \setminus (U \cap V) = (X \setminus U) \cup (X \setminus V)" /> も有限である。<InlineMath math="X" /> は無限集合なので <InlineMath math="U \cap V \neq \emptyset" /> である。したがって、空でない2つの開集合は必ず交わり、相異なる2点を互いに素な開集合で分離することはできない。よって <InlineMath math="X" /> はハウスドルフでない（Example 6.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>連続写像 <InlineMath math="f, g: \mathbb{R} \to \mathbb{R}" />（通常の位相）が、すべての有理数 <InlineMath math="q \in \mathbb{Q}" /> で <InlineMath math="f(q) = g(q)" /> をみたすならば、<InlineMath math="f = g" /> であることを示せ。（Proposition 6.2-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{R}" /> はハウスドルフ空間である（異なる2点 <InlineMath math="x < y" /> に対し、<InlineMath math="r = (y - x)/2" /> として開区間 <InlineMath math="(x - r, x + r)" /> と <InlineMath math="(y - r, y + r)" /> は交わらない）。Proposition 6.2-3 より、<InlineMath math="E = \{ x \mid f(x) = g(x) \}" /> は <InlineMath math="\mathbb{R}" /> の閉集合である。</p>
                        <p className="mt-2"><InlineMath math="\mathbb{Q} \subset E" /> であり、<InlineMath math="\mathbb{Q}" /> は <InlineMath math="\mathbb{R}" /> で稠密なので、<InlineMath math="\mathbb{R} = \overline{\mathbb{Q}} \subset \overline{E} = E" /> である（Definition 2.3-1）。よって <InlineMath math="E = \mathbb{R}" />、すなわち <InlineMath math="f = g" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>位相空間 <InlineMath math="X" /> が <InlineMath math="T_1" /> 空間であることと、任意の1点集合 <InlineMath math="\{x\}" /> が閉集合であることは同値であることを示せ。（Proposition 6.1-1）</p>
                    <ExerciseSolution>
                        <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="X" /> を <InlineMath math="T_1" /> とし、<InlineMath math="x \in X" /> を固定する。各 <InlineMath math="y \neq x" /> に対し、<InlineMath math="y \in V_y,\ x \notin V_y" /> をみたす開集合 <InlineMath math="V_y" /> がある（Definition 6.1-2）。このとき <InlineMath math="X \setminus \{x\} = \bigcup_{y \neq x} V_y" /> であるから、<InlineMath math="X \setminus \{x\}" /> は開集合であり、<InlineMath math="\{x\}" /> は閉集合である。</p>
                        <p className="mt-2">(<InlineMath math="\Leftarrow" />) すべての1点集合が閉集合であるとする。相異なる <InlineMath math="x, y" /> に対し、<InlineMath math="U = X \setminus \{y\}" /> は開集合で <InlineMath math="x \in U,\ y \notin U" /> をみたし、<InlineMath math="V = X \setminus \{x\}" /> は開集合で <InlineMath math="y \in V,\ x \notin V" /> をみたす。よって <InlineMath math="X" /> は <InlineMath math="T_1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>ハウスドルフ空間 <InlineMath math="X" /> において、収束する点列の極限はただ一つであることを証明せよ。（Theorem 6.2-1）</p>
                    <ExerciseSolution>
                        <p>点列 <InlineMath math="x_n" /> が <InlineMath math="x" /> と <InlineMath math="y" /> の両方に収束し、<InlineMath math="x \neq y" /> であると仮定する。<InlineMath math="X" /> はハウスドルフなので、<InlineMath math="x \in U,\ y \in V" /> かつ <InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> がある（Definition 6.2-1）。</p>
                        <p className="mt-2"><InlineMath math="x_n \to x" /> より、ある <InlineMath math="N_1" /> が存在して <InlineMath math="n > N_1" /> ならば <InlineMath math="x_n \in U" /> である。同様に、<InlineMath math="x_n \to y" /> より、ある <InlineMath math="N_2" /> が存在して <InlineMath math="n > N_2" /> ならば <InlineMath math="x_n \in V" /> である。<InlineMath math="n > \max\{N_1, N_2\}" /> をとると、<InlineMath math="x_n \in U \cap V = \emptyset" /> となり矛盾する。したがって <InlineMath math="x = y" /> であり、極限は一意である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>位相空間 <InlineMath math="X" /> がハウスドルフ空間であることと、対角集合 <InlineMath math="\Delta = \{ (x, x) \mid x \in X \}" /> が積空間 <InlineMath math="X \times X" /> の閉集合であることは同値であることを証明せよ。（Proposition 6.2-2）</p>
                    <ExerciseSolution>
                        <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="(x, y) \notin \Delta" /> とすると <InlineMath math="x \neq y" /> である。ハウスドルフ性より、<InlineMath math="x \in U,\ y \in V" /> かつ <InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> がある。<InlineMath math="U \times V" /> は <InlineMath math="(x, y)" /> を含む <InlineMath math="X \times X" /> の開集合であり（Proposition 5.2-1）、<InlineMath math="(a, a) \in U \times V" /> とすると <InlineMath math="a \in U \cap V = \emptyset" /> となり矛盾するので、<InlineMath math="(U \times V) \cap \Delta = \emptyset" /> である。よって <InlineMath math="X \times X \setminus \Delta" /> の各点は開近傍をもち、補集合は開集合であるから、<InlineMath math="\Delta" /> は閉集合である。</p>
                        <p className="mt-2">(<InlineMath math="\Leftarrow" />) <InlineMath math="\Delta" /> が閉集合であるとし、<InlineMath math="x \neq y" /> をとる。<InlineMath math="(x, y) \in X \times X \setminus \Delta" /> は開集合であるから、積位相の開基 <InlineMath math="U \times V" />（Proposition 5.2-1）で <InlineMath math="(x, y) \in U \times V \subset X \times X \setminus \Delta" /> をみたすものがある。このとき <InlineMath math="x \in U,\ y \in V" /> であり、<InlineMath math="a \in U \cap V" /> があれば <InlineMath math="(a, a) \in (U \times V) \cap \Delta" /> となり矛盾するので、<InlineMath math="U \cap V = \emptyset" /> である。よって <InlineMath math="X" /> はハウスドルフである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>距離空間 <InlineMath math="(X, d)" /> は正規空間であることを証明せよ。ただし、<InlineMath math="X" /> の位相は距離から定まる位相とし、閉集合 <InlineMath math="F \neq \emptyset" /> に対して <InlineMath math="d(x, F) = \inf_{a \in F} d(x, a)" /> と定める。（Definition 6.4-1）</p>
                    <ExerciseSolution>
                        <p>準備：(a) <InlineMath math="x \mapsto d(x, F)" /> は連続である。実際、<InlineMath math="a \in F" /> に対し <InlineMath math="d(x, a) \leq d(x, y) + d(y, a)" /> であるから、<InlineMath math="d(x, F) \leq d(x, y) + d(y, F)" /> であり、対称性より <InlineMath math="|d(x, F) - d(y, F)| \leq d(x, y)" /> である。(b) <InlineMath math="F" /> が閉集合で <InlineMath math="x \notin F" /> ならば、<InlineMath math="d(x, F) > 0" /> である。実際、<InlineMath math="X \setminus F" /> は開集合であるから、<InlineMath math="B(x; \varepsilon) \subset X \setminus F" /> となる <InlineMath math="\varepsilon > 0" /> があり、すべての <InlineMath math="a \in F" /> に対して <InlineMath math="d(x, a) \geq \varepsilon" /> となる。</p>
                        <p className="mt-2"><InlineMath math="F_1, F_2" /> を互いに交わらない閉集合とする。どちらかが空集合のときは、<InlineMath math="U = X" />（または <InlineMath math="\emptyset" />）などとして自明に分離できる。以下、<InlineMath math="F_1, F_2" /> を空でないとし、</p>
                        <p className="mt-2 ml-4"><InlineMath math="U = \{ x \in X \mid d(x, F_1) < d(x, F_2) \}" />、<InlineMath math="V = \{ x \in X \mid d(x, F_2) < d(x, F_1) \}" /></p>
                        <p>とおく。(a) より <InlineMath math="x \mapsto d(x, F_2) - d(x, F_1)" /> は連続であるから、<InlineMath math="U" /> と <InlineMath math="V" /> は開集合である（Corollary 3.2-1）。また、<InlineMath math="U \cap V = \emptyset" /> は、2 つの定義の不等式が同時には成り立たないことから従う。<InlineMath math="x \in F_1" /> ならば、<InlineMath math="d(x, F_1) = 0" /> であり、<InlineMath math="F_2" /> は閉集合で <InlineMath math="x \notin F_2" /> なので (b) より <InlineMath math="d(x, F_2) > 0" /> となり、<InlineMath math="x \in U" /> である。よって <InlineMath math="F_1 \subset U" />、同様に <InlineMath math="F_2 \subset V" /> である。</p>
                        <p className="mt-2">以上より、<InlineMath math="X" /> は正規空間である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
