import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_5_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p>集合 <InlineMath math="X" /> 上の距離関数が満たすべき3つの公理を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 9.1-1 より、写像 <InlineMath math="d: X \times X \to \mathbb{R}" /> が距離関数であるとは、任意の <InlineMath math="x, y, z \in X" /> について次が成り立つことをいう。</p>
                        <p className="mt-2">(1) 正値性：<InlineMath math="d(x, y) \geq 0" /> であり、<InlineMath math="d(x, y) = 0 \iff x = y" />。</p>
                        <p className="mt-2">(2) 対称性：<InlineMath math="d(x, y) = d(y, x)" />。</p>
                        <p className="mt-2">(3) 三角不等式：<InlineMath math="d(x, z) \leq d(x, y) + d(y, z)" />。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p>距離空間 <InlineMath math="(X, d)" /> の開球と、距離から定まる距離位相（開集合の定義）を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 9.1-2 より、点 <InlineMath math="a \in X" /> と <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="B(a; \varepsilon) = \{ x \in X \mid d(x, a) < \varepsilon \}" /> を <InlineMath math="a" /> を中心とする半径 <InlineMath math="\varepsilon" /> の開球という。</p>
                        <p className="mt-2">部分集合 <InlineMath math="U \subset X" /> が開集合であるとは、任意の <InlineMath math="a \in U" /> に対して <InlineMath math="B(a; \varepsilon) \subset U" /> をみたす <InlineMath math="\varepsilon > 0" /> が存在することをいう。この開集合全体が距離位相 <InlineMath math="\mathcal{O}_d" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p>距離空間の間の等長写像、および距離空間の全有界性の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 9.3-1 より、写像 <InlineMath math="f: X \to Y" /> が等長写像であるとは、任意の <InlineMath math="x, x' \in X" /> に対して <InlineMath math="d_Y(f(x), f(x')) = d_X(x, x')" /> が成り立つことをいう。</p>
                        <p className="mt-2">Definition 9.5-1 より、距離空間 <InlineMath math="X" /> が全有界であるとは、任意の <InlineMath math="\varepsilon > 0" /> に対して、半径 <InlineMath math="\varepsilon" /> の有限個の開球で <InlineMath math="X" /> を覆えることをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p><InlineMath math="\mathbb{R}^2" /> 上の距離 <InlineMath math="d_1(x, y) = |x_1 - y_1| + |x_2 - y_2|" />、<InlineMath math="d_2(x, y) = \sqrt{(x_1 - y_1)^2 + (x_2 - y_2)^2}" />、<InlineMath math="d_\infty(x, y) = \max\{|x_1 - y_1|, |x_2 - y_2|\}" /> は、すべて同じ距離位相を定めることを示せ。（Proposition 9.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a = |x_1 - y_1|" />、<InlineMath math="b = |x_2 - y_2|" /> とおくと、<InlineMath math="d_\infty = \max\{a, b\}" />、<InlineMath math="d_1 = a + b" />、<InlineMath math="d_2 = \sqrt{a^2 + b^2}" /> である。</p>
                        <p className="mt-2">不等式 <InlineMath math="\max\{a, b\} \leq a + b \leq 2 \max\{a, b\}" /> より、<InlineMath math="d_\infty \leq d_1 \leq 2 d_\infty" /> が成り立つ。また、<InlineMath math="\max\{a, b\}^2 \leq a^2 + b^2 \leq 2 \max\{a, b\}^2" /> より、<InlineMath math="d_\infty \leq d_2 \leq \sqrt{2}\, d_\infty" /> が成り立つ。</p>
                        <p className="mt-2">よって Proposition 9.1-2 より、<InlineMath math="d_1" /> と <InlineMath math="d_\infty" />、<InlineMath math="d_2" /> と <InlineMath math="d_\infty" /> はそれぞれ同じ距離位相を定める。したがって3つの距離は同じ距離位相を定める。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p>集合 <InlineMath math="X" /> 上の離散距離（<InlineMath math="x \neq y" /> のとき <InlineMath math="d(x, y) = 1" />、<InlineMath math="d(x, x) = 0" />）が定める距離位相は、離散位相であることを示せ。また、<InlineMath math="B(a; \varepsilon)" /> を <InlineMath math="\varepsilon" /> の値によって場合分けして求めよ。</p>
                    <ExerciseSolution>
                        <p>開球は、<InlineMath math="0 < \varepsilon \leq 1" /> のとき <InlineMath math="B(a; \varepsilon) = \{a\}" />（<InlineMath math="x \neq a" /> ならば <InlineMath math="d(x, a) = 1 \geq \varepsilon" />）、<InlineMath math="\varepsilon > 1" /> のとき <InlineMath math="B(a; \varepsilon) = X" /> である。</p>
                        <p className="mt-2">よって、任意の <InlineMath math="a \in X" /> について <InlineMath math="B(a; 1/2) = \{a\}" /> が成り立ち、1点集合 <InlineMath math="\{a\}" /> は開集合である（Proposition 9.1-1 (2)：開球は開集合）。任意の部分集合は1点集合の和集合なので開集合となり、距離位相は離散位相である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p>点列を用いて、次を示せ。（Proposition 9.2-1）</p>
                    <p>(1) <InlineMath math="\sqrt{2}" /> は <InlineMath math="\mathbb{R}" /> において <InlineMath math="\mathbb{Q}" /> の閉包に属する。</p>
                    <p>(2) <InlineMath math="f(x) = 1\ (x \in \mathbb{Q})" />、<InlineMath math="f(x) = 0\ (x \notin \mathbb{Q})" /> で定まる <InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> は、有理数 <InlineMath math="a" /> において連続でない。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="a_n" /> を <InlineMath math="\sqrt{2}" /> の小数第 <InlineMath math="n" /> 位までの切り捨てとすると、<InlineMath math="a_n \in \mathbb{Q}" /> であり <InlineMath math="|a_n - \sqrt{2}| < 10^{-n}" /> であるから <InlineMath math="a_n \to \sqrt{2}" /> である。Proposition 9.2-1 (1) より、<InlineMath math="\sqrt{2} \in \overline{\mathbb{Q}}" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="a \in \mathbb{Q}" /> とし、<InlineMath math="x_n = a + \sqrt{2}/n" /> とおく。<InlineMath math="x_n" /> は無理数である（有理数であるとすると、<InlineMath math="\sqrt{2} = n(x_n - a)" /> が有理数になってしまう）。また <InlineMath math="x_n \to a" /> である。しかし <InlineMath math="f(x_n) = 0" /> であり、<InlineMath math="f(a) = 1" /> には収束しない。Proposition 9.2-1 (2) より、<InlineMath math="f" /> は <InlineMath math="a" /> で連続でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p>(1) 閉区間 <InlineMath math="[0, 1]" /> は全有界であることを示せ。</p>
                    <p>(2) 実数直線 <InlineMath math="\mathbb{R}" /> は全有界でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="N > 1/\varepsilon" /> となる自然数 <InlineMath math="N" /> をとる。<InlineMath math="x \in [0, 1]" /> に対し、<InlineMath math="|x - k/N| \leq 1/(2N)" /> となる <InlineMath math="k \in \{0, 1, \dots, N\}" /> がある。<InlineMath math="1/(2N) < \varepsilon" /> であるから、<InlineMath math="[0, 1] \subset \bigcup_{k=0}^{N} B(k/N; \varepsilon)" /> となり、有限個の開球で覆える。よって全有界である（Definition 9.5-1）。</p>
                        <p className="mt-4">(2) 有限個の開球 <InlineMath math="B(c_1; 1/2), \dots, B(c_m; 1/2)" /> が <InlineMath math="\mathbb{R}" /> を覆うと仮定する。<InlineMath math="x = \max_i c_i + 1" /> とおくと、すべての <InlineMath math="i" /> について <InlineMath math="|x - c_i| \geq 1 > 1/2" /> であるから、<InlineMath math="x" /> はどの球にも含まれない。これは矛盾である。よって <InlineMath math="\mathbb{R}" /> は半径 <InlineMath math="1/2" /> の有限個の開球で覆えず、全有界でない（Definition 9.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={8}>
                    <p>等長写像 <InlineMath math="f: X \to Y" /> は単射であり、一様連続であること、さらに全単射ならば同相写像であることを証明せよ。（Proposition 9.3-1）</p>
                    <ExerciseSolution>
                        <p>単射：<InlineMath math="f(x) = f(x')" /> とすると、<InlineMath math="d_X(x, x') = d_Y(f(x), f(x')) = 0" /> であるから、距離の公理（Definition 9.1-1 (1)）より <InlineMath math="x = x'" /> である。</p>
                        <p className="mt-2">一様連続：<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="\delta = \varepsilon" /> とすると、<InlineMath math="d_X(x, x') < \delta" /> ならば <InlineMath math="d_Y(f(x), f(x')) = d_X(x, x') < \varepsilon" /> である。<InlineMath math="\delta" /> は <InlineMath math="x" /> によらないので <InlineMath math="f" /> は一様連続であり、特に Theorem 9.2-1 より連続である。</p>
                        <p className="mt-2">全単射の場合：逆写像 <InlineMath math="f^{-1}: Y \to X" /> も等長写像である。実際、<InlineMath math="y = f(x)" />、<InlineMath math="y' = f(x')" /> とすると、<InlineMath math="d_X(f^{-1}(y), f^{-1}(y')) = d_X(x, x') = d_Y(y, y')" /> である。したがって <InlineMath math="f^{-1}" /> も連続であり、<InlineMath math="f" /> は連続な全単射で逆写像も連続なので同相写像である（Definition 4.1-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p>距離空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A" /> と点 <InlineMath math="x \in X" /> について、<InlineMath math="x \in \overline{A}" /> であることは、<InlineMath math="A" /> の点列 <InlineMath math="\{a_n\}" /> で <InlineMath math="x" /> に収束するものが存在することと同値であることを証明せよ。（Proposition 9.2-1 (1)）</p>
                    <ExerciseSolution>
                        <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="x \in \overline{A}" /> とする。各 <InlineMath math="n \in \mathbb{N}" /> について、開球 <InlineMath math="B(x; 1/n)" /> は <InlineMath math="x" /> を含む開集合（Proposition 9.1-1 (2)）なので、Proposition 2.2-2 (1) より <InlineMath math="B(x; 1/n) \cap A \neq \emptyset" /> である。そこで <InlineMath math="a_n \in B(x; 1/n) \cap A" /> を選ぶ。このとき <InlineMath math="d(a_n, x) < 1/n \to 0" /> であるから、<InlineMath math="a_n \to x" /> である。</p>
                        <p className="mt-2">(<InlineMath math="\Leftarrow" />) <InlineMath math="a_n \in A" /> が <InlineMath math="a_n \to x" /> をみたすとする。<InlineMath math="x" /> を含む任意の開集合 <InlineMath math="U" /> をとると、<InlineMath math="B(x; \varepsilon) \subset U" /> をみたす <InlineMath math="\varepsilon > 0" /> があり、収束の定義より、ある <InlineMath math="n" /> について <InlineMath math="a_n \in B(x; \varepsilon) \subset U" /> である。よって <InlineMath math="U \cap A \neq \emptyset" /> であり、Proposition 2.2-2 (1) より <InlineMath math="x \in \overline{A}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p>孤立点（<InlineMath math="\{x\}" /> が開集合となる点 <InlineMath math="x" />）をもたない空でない完備距離空間は、非可算集合であることを証明せよ。（Theorem 9.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> を孤立点をもたない空でない完備距離空間とし、<InlineMath math="X" /> が可算であると仮定して矛盾を導く。<InlineMath math="X" /> は空でなく、孤立点をもたないので有限集合ではない（有限の距離空間は離散位相をもち、すべての点が孤立点となるため）。したがって <InlineMath math="X = \{x_1, x_2, \dots\}" /> と番号づけられる。</p>
                        <p className="mt-2">距離空間はハウスドルフ空間であるから（Proposition 9.2-2）、1点集合 <InlineMath math="\{x_n\}" /> は閉集合である（Proposition 6.1-1）。したがって <InlineMath math="\overline{\{x_n\}} = \{x_n\}" /> である。<InlineMath math="x_n" /> は孤立点でないので <InlineMath math="\{x_n\}" /> は開集合でなく、その内部は <InlineMath math="\mathrm{Int}(\{x_n\}) = \emptyset" /> である。よって <InlineMath math="\{x_n\}" /> は疎集合である（Definition 9.4-1 (1)）。</p>
                        <p className="mt-2">このとき <InlineMath math="X = \bigcup_{n} \{x_n\}" /> は可算個の疎集合の和集合であるから、<InlineMath math="X" /> は第一類集合である。これは、空でない完備距離空間が第二類集合であるというベールのカテゴリー定理（Theorem 9.4-1）に矛盾する。したがって <InlineMath math="X" /> は非可算である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
