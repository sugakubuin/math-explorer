import { BlockMath, InlineMath } from 'react-katex';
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
                    <p>距離空間の間の等長写像の定義を述べよ。また、距離空間において可分であることと同値になる、可算性に関する条件を2つ述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 9.3-1 より、写像 <InlineMath math="f: X \to Y" /> が等長写像であるとは、任意の <InlineMath math="x, x' \in X" /> に対して <InlineMath math="d_Y(f(x), f(x')) = d_X(x, x')" /> が成り立つことをいう。</p>
                        <p className="mt-2">Theorem 9.4-1 より、距離空間 <InlineMath math="X" /> について、可分であることは、第2可算公理を満たすこと、およびリンデレーフ空間である（任意の開被覆が可算部分被覆をもつ）ことと同値である。</p>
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
                    <p>次を示せ。</p>
                    <p>(1) 非可算集合 <InlineMath math="X" /> に離散距離（<InlineMath math="x \neq y" /> のとき <InlineMath math="d(x, y) = 1" />、<InlineMath math="d(x, x) = 0" />）を入れた距離空間は、可分でなく、第2可算公理も満たさない。</p>
                    <p>(2) <InlineMath math="\mathbb{R}" /> の部分空間 <InlineMath math="\mathbb{R} \setminus \mathbb{Q}" /> において、<InlineMath math="D = \{ q + \sqrt{2} \mid q \in \mathbb{Q} \}" /> は可算な稠密部分集合である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="B(x; 1/2) = \{x\}" /> であるから、各1点集合は開集合である。<InlineMath math="D" /> を稠密部分集合とすると、<InlineMath math="D" /> は空でない開集合 <InlineMath math="\{x\}" /> と交わるので（Proposition 2.3-1）、すべての <InlineMath math="x \in X" /> について <InlineMath math="x \in D" /> である。よって <InlineMath math="D = X" /> は非可算であり、<InlineMath math="X" /> は可分でない（Definition 2.3-2）。第2可算公理を満たすと仮定すると、Theorem 2.6-1 より可分となり矛盾するので、第2可算公理も満たさない。</p>
                        <p className="mt-4">(2) <InlineMath math="D" /> は <InlineMath math="\mathbb{Q}" /> と全単射で対応するから可算である。<InlineMath math="q + \sqrt{2}" /> が有理数 <InlineMath math="r" /> ならば <InlineMath math="\sqrt{2} = r - q" /> が有理数となり矛盾するので、<InlineMath math="D \subset \mathbb{R} \setminus \mathbb{Q}" /> である。無理数 <InlineMath math="x" /> と <InlineMath math="\varepsilon > 0" /> をとる。<InlineMath math="\mathbb{Q}" /> は <InlineMath math="\mathbb{R}" /> で稠密であるから、<InlineMath math="|q - (x - \sqrt{2})| < \varepsilon" /> をみたす有理数 <InlineMath math="q" /> がある。このとき <InlineMath math="|(q + \sqrt{2}) - x| < \varepsilon" /> であり、<InlineMath math="\mathbb{R} \setminus \mathbb{Q}" /> の開球 <InlineMath math="B(x; \varepsilon)" /> は <InlineMath math="D" /> と交わる。よって <InlineMath math="D" /> は稠密である（Example 9.4-3）。</p>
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
                    <p>可分な距離空間 <InlineMath math="(X, d)" /> は第2可算公理を満たすことを証明せよ。さらに、可分な距離空間の任意の部分空間は可分であることを示せ。（Theorem 9.4-1、Corollary 9.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> を <InlineMath math="X" /> の可算な稠密部分集合とし、<InlineMath math="\mathcal{B} = \{ B(a; 1/n) \mid a \in D,\ n \geq 1 \}" /> とおく。<InlineMath math="\mathcal{B}" /> は可算集合 <InlineMath math="D \times \mathbb{N}" /> で添字づけられるので可算である。</p>
                        <p className="mt-2"><InlineMath math="\mathcal{B}" /> が開基であることを示す。<InlineMath math="U" /> を開集合、<InlineMath math="x \in U" /> とすると、<InlineMath math="B(x; \varepsilon) \subset U" /> をみたす <InlineMath math="\varepsilon > 0" /> がある（Definition 9.1-2）。<InlineMath math="2/n < \varepsilon" /> となる <InlineMath math="n" /> をとる。<InlineMath math="D" /> は稠密であるから、開集合 <InlineMath math="B(x; 1/n)" /> は <InlineMath math="D" /> の点 <InlineMath math="a" /> を含む（Proposition 2.3-1）。このとき <InlineMath math="d(a, x) < 1/n" /> より <InlineMath math="x \in B(a; 1/n)" /> であり、<InlineMath math="y \in B(a; 1/n)" /> ならば</p>
                        <BlockMath math="d(x, y) \le d(x, a) + d(a, y) < \frac{2}{n} < \varepsilon" />
                        <p>であるから <InlineMath math="B(a; 1/n) \subset B(x; \varepsilon) \subset U" /> である。よって <InlineMath math="U" /> の各点 <InlineMath math="x" /> について <InlineMath math="x \in B \subset U" /> をみたす <InlineMath math="B \in \mathcal{B}" /> があり、<InlineMath math="\mathcal{B}" /> は可算開基である。</p>
                        <p className="mt-2">部分空間 <InlineMath math="A \subset X" /> について、<InlineMath math="\{ B \cap A \mid B \in \mathcal{B} \}" /> は <InlineMath math="A" /> の相対位相の可算開基であるから、<InlineMath math="A" /> は第2可算公理を満たす（Proposition 5.1-5 (3)）。第2可算空間は可分であるから（Theorem 2.6-1）、<InlineMath math="A" /> は可分である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
