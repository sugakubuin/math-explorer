import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_4_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="A = \{1, \{2\}, \{1, 2\}\}" /> とする。次の各主張の真偽を答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="1 \in A" /></p>
                    <p className="mt-2">(2) <InlineMath math="\{1\} \subset A" /></p>
                    <p className="mt-2">(3) <InlineMath math="\{2\} \in A" /></p>
                    <p className="mt-2">(4) <InlineMath math="\{2\} \subset A" /></p>
                    <p className="mt-2">(5) <InlineMath math="\emptyset \subset A" /></p>
                    <p className="mt-2">(6) <InlineMath math="\{1, 2\} \subset A" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> の元は <InlineMath math="1" />、<InlineMath math="\{2\}" />、<InlineMath math="\{1, 2\}" /> の 3 つである。元であること（<InlineMath math="\in" />）と部分集合であること（<InlineMath math="\subset" />）を区別する（§1.1 備考）。</p>
                        <p className="mt-4">(1) 真。<InlineMath math="1" /> は <InlineMath math="A" /> の元である。</p>
                        <p className="mt-4">(2) 真。<InlineMath math="\{1\}" /> の唯一の元 <InlineMath math="1" /> が <InlineMath math="A" /> に属する（Definition 1.1-3）。</p>
                        <p className="mt-4">(3) 真。<InlineMath math="\{2\}" /> は <InlineMath math="A" /> の元である。</p>
                        <p className="mt-4">(4) 偽。<InlineMath math="\{2\}" /> の元 <InlineMath math="2" /> は <InlineMath math="A" /> の元でない。</p>
                        <p className="mt-4">(5) 真。空集合はどの集合の部分集合でもある（Example 1.1-4）。</p>
                        <p className="mt-4">(6) 偽。<InlineMath math="\{1, 2\}" /> は <InlineMath math="A" /> の元ではあるが、その元 <InlineMath math="2" /> が <InlineMath math="A" /> に属さないので、部分集合ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>全体集合を <InlineMath math="U = \{1, 2, 3, 4, 5, 6\}" />、<InlineMath math="A = \{1, 2, 3, 4\}" />、<InlineMath math="B = \{3, 4, 5\}" /> とする。<InlineMath math="A \cup B" />、<InlineMath math="A \cap B" />、<InlineMath math="A \setminus B" />、<InlineMath math="A^c" /> を求めよ。また、<InlineMath math="(A \cup B)^c = A^c \cap B^c" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p>Definition 1.2-1 より</p>
                        <BlockMath math="\begin{aligned} A \cup B &= \{1, 2, 3, 4, 5\}, \\ A \cap B &= \{3, 4\}, \quad A \setminus B = \{1, 2\}, \\ A^c &= \{5, 6\} \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="(A \cup B)^c = \{6\}" /> である。<InlineMath math="B^c = \{1, 2, 6\}" /> なので <InlineMath math="A^c \cap B^c = \{5, 6\} \cap \{1, 2, 6\} = \{6\}" /> であり、両者は一致する（Theorem 1.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p><InlineMath math="X = \{a, b, c\}" /> のべき集合 <InlineMath math="\mathcal{P}(X)" /> の元をすべて書き、その個数を答えよ。また、<InlineMath math="A = \{1, 2\}" />、<InlineMath math="B = \{x, y\}" /> の直積 <InlineMath math="A \times B" /> を書け。</p>
                    <ExerciseSolution>
                        <BlockMath math="\begin{aligned} \mathcal{P}(X) = \{&\emptyset, \{a\}, \{b\}, \{c\}, \\ &\{a, b\}, \{a, c\}, \{b, c\}, \{a, b, c\}\} \end{aligned}" />
                        <p className="mt-2">であり、元の個数は <InlineMath math="2^3 = 8" /> である（Proposition 1.3-1）。べき集合は <InlineMath math="P(X)" />、<InlineMath math="\mathfrak{P}(X)" />、<InlineMath math="2^X" /> とも書く（Definition 1.3-1）。</p>
                        <p className="mt-2"><InlineMath math="A \times B = \{(1, x), (1, y), (2, x), (2, y)\}" /> である（Definition 1.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>任意の集合 <InlineMath math="A, B, C" /> について</p>
                    <BlockMath math="A \setminus (B \cup C) = (A \setminus B) \cap (A \setminus C)" />
                    <p className="mt-2">が成り立つことを、元の帰属を追って示せ。</p>
                    <ExerciseSolution>
                        <p>各元について、左辺に属することと右辺に属することが同値であることを示す（Proposition 1.1-2）。</p>
                        <BlockMath math="x \in A \setminus (B \cup C) \iff x \in A \text{ and } x \notin B \text{ and } x \notin C" />
                        <p className="mt-2">である。<InlineMath math="x \notin B \cup C" /> は「<InlineMath math="x \notin B" /> かつ <InlineMath math="x \notin C" />」と同値だからである。右辺は「<InlineMath math="x \in A" /> かつ <InlineMath math="x \notin B" />」かつ「<InlineMath math="x \in A" /> かつ <InlineMath math="x \notin C" />」であり、これは <InlineMath math="(A \setminus B) \cap (A \setminus C)" /> に属することと同値である。各段階が同値変形なので、両辺は等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>次の集合を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \bigcup_{n=1}^\infty \left[\frac{1}{n}, 2\right]" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \bigcap_{n=1}^\infty \left(-\frac{1}{n}, \frac{1}{n}\right)" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \bigcap_{n=1}^\infty \left(0, \frac{1}{n}\right)" /></p>
                    <ExerciseSolution>
                        <p>Definition 1.2-2 に従う。</p>
                        <p className="mt-4">(1) <InlineMath math="(0, 2]" /> である。各 <InlineMath math="\left[\frac{1}{n}, 2\right]" /> は <InlineMath math="(0, 2]" /> に含まれる。逆に <InlineMath math="0 < x \leq 2" /> ならば、<InlineMath math="\frac{1}{n} \leq x" /> となる <InlineMath math="n" /> があり、<InlineMath math="x \in \left[\frac{1}{n}, 2\right]" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\{0\}" /> である。<InlineMath math="0" /> はすべての区間に属する。<InlineMath math="x \neq 0" /> ならば <InlineMath math="\frac{1}{n} \leq |x|" /> となる <InlineMath math="n" /> があり、<InlineMath math="x" /> はその区間に属さない。</p>
                        <p className="mt-4">(3) <InlineMath math="\emptyset" /> である。<InlineMath math="x \leq 0" /> はどの区間にも属さず、<InlineMath math="x > 0" /> は <InlineMath math="\frac{1}{n} \leq x" /> となる <InlineMath math="n" /> の区間に属さない（Example 1.2-5）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>次を示せ。</p>
                    <p className="mt-2">(1) 任意の集合 <InlineMath math="A, B, C" /> について <InlineMath math="A \times (B \cap C) = (A \times B) \cap (A \times C)" /> である。</p>
                    <p className="mt-2">(2) <InlineMath math="(A \times B) \cup (C \times D) = (A \cup C) \times (B \cup D)" /> は一般には成り立たない。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="(a, x) \in A \times (B \cap C)" /> は「<InlineMath math="a \in A" /> かつ <InlineMath math="x \in B" /> かつ <InlineMath math="x \in C" />」と同値である。これは「<InlineMath math="(a, x) \in A \times B" /> かつ <InlineMath math="(a, x) \in A \times C" />」と同値なので、両辺は等しい（Proposition 1.3-2）。</p>
                        <p className="mt-4">(2) <InlineMath math="A = B = \{1\}" />、<InlineMath math="C = D = \{2\}" /> とすると、左辺は <InlineMath math="\{(1, 1), (2, 2)\}" /> である。右辺は <InlineMath math="\{1, 2\} \times \{1, 2\}" /> で、<InlineMath math="(1, 2)" /> を含むので左辺と異なる（Example 1.3-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="A = \{\emptyset, \{\emptyset\}\}" /> とし、<InlineMath math="R_A = \{x \in A \mid x \notin x\}" /> とおく。<InlineMath math="R_A" /> を求め、<InlineMath math="R_A \notin A" /> であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\emptyset \notin \emptyset" /> である（空集合は元をもたない）。<InlineMath math="\{\emptyset\}" /> の唯一の元は <InlineMath math="\emptyset" /> で、<InlineMath math="\{\emptyset\} \neq \emptyset" /> なので <InlineMath math="\{\emptyset\} \notin \{\emptyset\}" /> である。よって <InlineMath math="A" /> のどちらの元も条件をみたし、<InlineMath math="R_A = A" /> である。</p>
                        <p className="mt-2"><InlineMath math="A" /> の元は <InlineMath math="\emptyset" />（元が 0 個）と <InlineMath math="\{\emptyset\}" />（元が 1 個）であり、元を 2 個もつ <InlineMath math="R_A" /> はどちらとも等しくない。よって <InlineMath math="R_A \notin A" /> であり、Proposition 1.5-1 と合っている（Example 1.5-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={8}>
                    <p>正の整数 <InlineMath math="n" /> に対し、<InlineMath math="A_n" /> を <InlineMath math="n" /> の倍数である整数の全体とする。<InlineMath math="\displaystyle \limsup A_n" /> と <InlineMath math="\displaystyle \liminf A_n" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>整数 <InlineMath math="x \neq 0" /> は、絶対値が <InlineMath math="|x|" /> より大きい <InlineMath math="n" /> の倍数ではないので、有限個の <InlineMath math="A_n" /> にしか属さない。<InlineMath math="0" /> はすべての <InlineMath math="A_n" /> に属する。</p>
                        <p>Proposition 1.4-1 より、<InlineMath math="\displaystyle \limsup A_n = \liminf A_n = \{ 0 \}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={9}>
                    <p>任意の集合 <InlineMath math="A, B" /> について、次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="A \subset B" /> であることと、<InlineMath math="\mathcal{P}(A) \subset \mathcal{P}(B)" /> であることは同値である。</p>
                    <p className="mt-2">(2) <InlineMath math="\mathcal{P}(A) \cap \mathcal{P}(B) = \mathcal{P}(A \cap B)" /> である。</p>
                    <p className="mt-2">(3) <InlineMath math="\mathcal{P}(A) \cup \mathcal{P}(B) \subset \mathcal{P}(A \cup B)" /> であり、等号は一般には成り立たない。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="A \subset B" /> とする。<InlineMath math="S \in \mathcal{P}(A)" /> ならば <InlineMath math="S \subset A \subset B" /> なので <InlineMath math="S \in \mathcal{P}(B)" /> である。逆に <InlineMath math="\mathcal{P}(A) \subset \mathcal{P}(B)" /> とすると、<InlineMath math="A \in \mathcal{P}(A)" /> なので <InlineMath math="A \in \mathcal{P}(B)" />、すなわち <InlineMath math="A \subset B" /> である（Definition 1.3-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="S \in \mathcal{P}(A) \cap \mathcal{P}(B)" /> は「<InlineMath math="S \subset A" /> かつ <InlineMath math="S \subset B" />」と同値であり、これは <InlineMath math="S \subset A \cap B" /> と同値である。</p>
                        <p className="mt-4">(3) <InlineMath math="S \subset A" /> または <InlineMath math="S \subset B" /> ならば <InlineMath math="S \subset A \cup B" /> なので、包含が成り立つ。<InlineMath math="A = \{1\}" />、<InlineMath math="B = \{2\}" /> とすると、<InlineMath math="\{1, 2\} \in \mathcal{P}(A \cup B)" /> だが、<InlineMath math="\{1, 2\}" /> は <InlineMath math="\mathcal{P}(A)" /> にも <InlineMath math="\mathcal{P}(B)" /> にも属さない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>集合 <InlineMath math="A, B" /> の対称差を <InlineMath math="A \triangle B = (A \setminus B) \cup (B \setminus A)" /> と定める。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="A \triangle B = (A \cup B) \setminus (A \cap B)" /></p>
                    <p className="mt-2">(2) <InlineMath math="(A \triangle B) \triangle C = A \triangle (B \triangle C)" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x \in A \triangle B" /> は「<InlineMath math="x" /> が <InlineMath math="A" />、<InlineMath math="B" /> のちょうど一方に属する」ことと同値である。これは「少なくとも一方に属し、かつ両方には属さない」こと、すなわち <InlineMath math="x \in (A \cup B) \setminus (A \cap B)" /> と同値である（Proposition 1.1-2）。</p>
                        <p className="mt-4">(2) (1) より、<InlineMath math="x \in A \triangle B" /> であることは、<InlineMath math="A, B" /> のうち <InlineMath math="x" /> が属するものの個数が奇数（<InlineMath math="1" />）であることと同値である。</p>
                        <p className="mt-2"><InlineMath math="x" /> が <InlineMath math="A, B, C" /> のうち属するものの個数を <InlineMath math="k" /> とする。<InlineMath math="x \in (A \triangle B) \triangle C" /> は「<InlineMath math="x \in A \triangle B" /> と <InlineMath math="x \in C" /> のちょうど一方が成り立つ」ことであり、<InlineMath math="A, B" /> について属する個数の奇偶と <InlineMath math="C" /> に属するかどうかを合わせて、<InlineMath math="k" /> が奇数であることと同値である。同様に、<InlineMath math="x \in A \triangle (B \triangle C)" /> も <InlineMath math="k" /> が奇数であることと同値である。よって両辺は等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={11}>
                    <p>正則性公理（任意の空でない集合 <InlineMath math="X" /> は、<InlineMath math="X" /> と共通の元をもたない元 <InlineMath math="y \in X" /> をもつ）を仮定する。<InlineMath math="x \in y" /> かつ <InlineMath math="y \in x" /> となる集合 <InlineMath math="x, y" /> は存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in y" /> かつ <InlineMath math="y \in x" /> と仮定し、<InlineMath math="X = \{x, y\}" /> を考える。対の公理（Axiom 1.5-3）より <InlineMath math="X" /> は集合で、空でない。</p>
                        <p className="mt-2">正則性公理（Axiom 1.5-7）より、<InlineMath math="X" /> の元で <InlineMath math="X" /> と共通の元をもたないものがある。しかし、<InlineMath math="x" /> については <InlineMath math="y \in x" /> かつ <InlineMath math="y \in X" /> なので <InlineMath math="x \cap X \neq \emptyset" /> である。<InlineMath math="y" /> については <InlineMath math="x \in y" /> かつ <InlineMath math="x \in X" /> なので <InlineMath math="y \cap X \neq \emptyset" /> である。どちらの元も条件をみたさず、矛盾する。</p>
                        <p className="mt-2"><InlineMath math="x = y" /> の場合は <InlineMath math="x \in x" /> となり、これも Proposition 1.6-1 に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={12}>
                    <p>集合列 <InlineMath math="(A_n)" />、<InlineMath math="(B_n)" /> に対して次の等式を証明せよ。</p>
                    <BlockMath math="\begin{aligned} &\limsup (A_n \cup B_n) \\ &\quad = \limsup A_n \cup \limsup B_n \end{aligned}" />
                    <ExerciseSolution>
                        <p>Proposition 1.4-1 (1) を使う。<InlineMath math="x" /> が左辺に属するとは、<InlineMath math="x \in A_n \cup B_n" /> となる <InlineMath math="n" /> が無限に多いことである。そのような <InlineMath math="n" /> の集合は、<InlineMath math="x \in A_n" /> となる <InlineMath math="n" /> の集合と、<InlineMath math="x \in B_n" /> となる <InlineMath math="n" /> の集合の和集合である。</p>
                        <p>2つの集合の和集合が無限集合であることは、少なくとも一方が無限集合であることと同値である。よって <InlineMath math="x" /> が左辺に属することと右辺に属することは同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
