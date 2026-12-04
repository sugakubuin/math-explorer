import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_4_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>集合 <InlineMath math="A" /> 上の関係について、反射律、対称律、推移律の定義を述べよ。また、整数全体 <InlineMath math="\mathbb{Z}" /> 上の関係 <InlineMath math="a \leq b" /> がそれぞれをみたすかどうかを答えよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="a" /> で <InlineMath math="aRa" /> のとき反射律、<InlineMath math="aRb" /> ならば <InlineMath math="bRa" /> のとき対称律、<InlineMath math="aRb" /> かつ <InlineMath math="bRc" /> ならば <InlineMath math="aRc" /> のとき推移律をみたすという（Definition 3.1-2）。</p>
                        <p className="mt-2"><InlineMath math="\leq" /> は反射律（<InlineMath math="a \leq a" />）と推移律をみたす。<InlineMath math="1 \leq 2" /> だが <InlineMath math="2 \leq 1" /> でないので、対称律はみたさない（Example 3.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>同値関係の定義を述べよ。また、<InlineMath math="\mathbb{Z}" /> 上の関係「<InlineMath math="a \equiv b \pmod 3" />（<InlineMath math="a - b" /> が <InlineMath math="3" /> の倍数）」による同値類と商集合を書け。</p>
                    <ExerciseSolution>
                        <p>反射律、対称律、推移律をみたす関係を同値関係という（Definition 3.2-1）。</p>
                        <p className="mt-2">同値類は 3 つである（Definition 3.3-1）。</p>
                        <BlockMath math="\begin{aligned} [0] &= \{\ldots, -3, 0, 3, 6, \ldots\}, \\ [1] &= \{\ldots, -2, 1, 4, 7, \ldots\}, \\ [2] &= \{\ldots, -1, 2, 5, 8, \ldots\} \end{aligned}" />
                        <p className="mt-2">商集合は <InlineMath math="\mathbb{Z}/{\equiv} = \{[0], [1], [2]\}" /> である（Definition 3.3-2、Example 3.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>集合の同値関係と分割の対応を述べよ。また、<InlineMath math="A = \{1, 2, 3, 4\}" /> の分割 <InlineMath math="\{\{1, 2\}, \{3\}, \{4\}\}" /> に対応する同値関係を、順序対の集合として書け。</p>
                    <ExerciseSolution>
                        <p>集合 <InlineMath math="A" /> 上の同値関係と <InlineMath math="A" /> の分割は一対一に対応する。同値関係からは同値類全体が分割を与え、分割からは「同じブロックに属する」という関係が同値関係を与える（Theorem 3.3-1）。</p>
                        <p className="mt-2">対応する関係は、同じブロックの元どうしの順序対全体である。</p>
                        <BlockMath math="\{(1, 1), (1, 2), (2, 1), (2, 2), (3, 3), (4, 4)\}" />
                        <p className="mt-2">である（Example 3.3-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="\mathbb{R}" /> 上の次の関係について、反射律、対称律、推移律をみたすかを判定し、同値関係かどうかを答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="x \sim y \iff x - y \in \mathbb{Z}" /></p>
                    <p className="mt-2">(2) <InlineMath math="x \sim y \iff |x - y| \leq 1" /></p>
                    <p className="mt-2">(3) <InlineMath math="x \sim y \iff xy > 0" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x - x = 0 \in \mathbb{Z}" />、<InlineMath math="x - y \in \mathbb{Z}" /> ならば <InlineMath math="y - x \in \mathbb{Z}" />、<InlineMath math="x - y, y - z \in \mathbb{Z}" /> ならば和 <InlineMath math="x - z \in \mathbb{Z}" /> である。同値関係である（Example 3.2-1）。</p>
                        <p className="mt-4">(2) 反射律と対称律はみたす。<InlineMath math="0 \sim 1" />、<InlineMath math="1 \sim 2" /> だが <InlineMath math="|0 - 2| = 2 > 1" /> なので、推移律をみたさない。同値関係でない（Example 3.2-2）。</p>
                        <p className="mt-4">(3) 対称律はみたす。<InlineMath math="xy > 0" /> かつ <InlineMath math="yz > 0" /> ならば <InlineMath math="x, y, z" /> は同符号で <InlineMath math="xz > 0" /> なので、推移律もみたす。<InlineMath math="0 \cdot 0 = 0" /> なので反射律をみたさず、同値関係でない。<InlineMath math="\mathbb{R} \setminus \{0\}" /> に制限すれば同値関係になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="\mathbb{R}^2" /> 上の関係を <InlineMath math="(x, y) \sim (x', y') \iff x^2 + y^2 = x'^2 + y'^2" /> で定める。これが同値関係であることを示し、同値類と商集合を説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\phi(x, y) = x^2 + y^2" /> とおくと、<InlineMath math="p \sim q" /> は <InlineMath math="\phi(p) = \phi(q)" /> と同値である。等号は反射律、対称律、推移律をみたすので、<InlineMath math="\sim" /> は同値関係である（Definition 3.2-1）。</p>
                        <p className="mt-2">点 <InlineMath math="(a, b)" /> の同値類は、<InlineMath math="r = \sqrt{a^2 + b^2}" /> として、原点中心で半径 <InlineMath math="r" /> の円である。<InlineMath math="r = 0" /> のときは原点 1 点からなる。<InlineMath math="r \geq 0" /> に半径 <InlineMath math="r" /> の同値類を対応させると、商集合 <InlineMath math="\mathbb{R}^2/{\sim}" /> と <InlineMath math="[0, \infty)" /> の間の全単射が得られる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="\mathbb{Z}" /> 上の同値関係「<InlineMath math="a - b" /> が偶数」を考え、<InlineMath math="\pi: \mathbb{Z} \to \mathbb{Z}/{\sim}" /> を自然な射影とする。</p>
                    <p className="mt-2">(1) <InlineMath math="f(n) = (-1)^n" /> はこの同値関係と両立することを示し、<InlineMath math="f = \bar{f} \circ \pi" /> となる <InlineMath math="\bar{f}" /> を書け。</p>
                    <p className="mt-2">(2) <InlineMath math="g(n) = n" /> は両立しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="a - b" /> が偶数ならば <InlineMath math="a" /> と <InlineMath math="b" /> の偶奇は同じなので、<InlineMath math="(-1)^a = (-1)^b" /> である。Theorem 3.4-1 より、<InlineMath math="\bar{f}([0]) = 1" />、<InlineMath math="\bar{f}([1]) = -1" /> で定まる <InlineMath math="\bar{f}" /> がただ一つ存在し、<InlineMath math="f = \bar{f} \circ \pi" /> である（Definition 3.4-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="0 \sim 2" /> だが <InlineMath math="g(0) = 0 \neq 2 = g(2)" /> なので両立しない。このとき <InlineMath math="\bar{g}([0])" /> を <InlineMath math="0" /> と <InlineMath math="2" /> のどちらにするか決まらず、<InlineMath math="\bar{g}" /> は定義できない（Example 3.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="f: \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x) = x^2" /> の標準分解を具体的に書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \sim x' \iff x^2 = x'^2 \iff x' = \pm x" /> である。同値類は <InlineMath math="\{x, -x\}" /> であり、<InlineMath math="x = 0" /> のときは <InlineMath math="\{0\}" /> である。</p>
                        <p className="mt-2">Theorem 3.4-2 より、<InlineMath math="f" /> は次の合成に分解される。</p>
                        <BlockMath math="\mathbb{R} \xrightarrow{\pi} \mathbb{R}/{\sim} \xrightarrow{\bar{f}} f(\mathbb{R}) = [0, \infty) \xrightarrow{\iota} \mathbb{R}" />
                        <p className="mt-2">ここで <InlineMath math="\pi(x) = \{x, -x\}" /> は全射、<InlineMath math="\bar{f}(\{x, -x\}) = x^2" /> は全単射、<InlineMath math="\iota" /> は包含写像で単射である（Example 3.4-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="R" />、<InlineMath math="S" /> を集合 <InlineMath math="A" /> 上の同値関係とする。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="R \cap S" /> は <InlineMath math="A" /> 上の同値関係である。</p>
                    <p className="mt-2">(2) <InlineMath math="R \cup S" /> は同値関係とは限らない。</p>
                    <ExerciseSolution>
                        <p>関係を <InlineMath math="A \times A" /> の部分集合とみなす（Definition 3.1-1）。</p>
                        <p className="mt-4">(1) 任意の <InlineMath math="a" /> について <InlineMath math="(a, a) \in R" /> かつ <InlineMath math="(a, a) \in S" /> なので、反射律をみたす。<InlineMath math="(a, b) \in R \cap S" /> ならば、<InlineMath math="R" />、<InlineMath math="S" /> の対称律より <InlineMath math="(b, a) \in R \cap S" /> である。<InlineMath math="(a, b), (b, c) \in R \cap S" /> ならば、<InlineMath math="R" />、<InlineMath math="S" /> の推移律より <InlineMath math="(a, c) \in R \cap S" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="A = \mathbb{Z}" /> とし、<InlineMath math="R" /> を「差が <InlineMath math="2" /> の倍数」、<InlineMath math="S" /> を「差が <InlineMath math="3" /> の倍数」とする。<InlineMath math="(0, 2) \in R" />、<InlineMath math="(2, 5) \in S" /> なので、両方とも <InlineMath math="R \cup S" /> に属する。しかし <InlineMath math="5 - 0 = 5" /> は <InlineMath math="2" /> の倍数でも <InlineMath math="3" /> の倍数でもないので <InlineMath math="(0, 5) \notin R \cup S" /> であり、推移律をみたさない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="\mathbb{N} \times \mathbb{N}" /> 上の関係を <InlineMath math="(a, b) \sim (c, d) \iff a + d = b + c" /> で定める。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="\sim" /> は同値関係である。</p>
                    <p className="mt-2">(2) <InlineMath math="\Phi([(a, b)]) = a - b" /> は商集合から <InlineMath math="\mathbb{Z}" /> への写像として定義でき、全単射である。</p>
                    <ExerciseSolution>
                        <p>(1) 反射律：<InlineMath math="a + b = b + a" /> である。対称律：<InlineMath math="a + d = b + c" /> ならば <InlineMath math="c + b = d + a" /> である。推移律：<InlineMath math="a + d = b + c" /> かつ <InlineMath math="c + f = d + e" /> とすると、辺々加えて <InlineMath math="a + d + c + f = b + c + d + e" /> であり、<InlineMath math="c + d" /> を消去して <InlineMath math="a + f = b + e" />、すなわち <InlineMath math="(a, b) \sim (e, f)" /> である。</p>
                        <p className="mt-4">(2) 定義できること：<InlineMath math="(a, b) \sim (c, d)" /> ならば <InlineMath math="a - b = c - d" /> なので、値は代表元によらない（Theorem 3.4-1）。</p>
                        <p className="mt-2">単射：<InlineMath math="a - b = c - d" /> ならば <InlineMath math="a + d = b + c" /> なので、<InlineMath math="[(a, b)] = [(c, d)]" /> である（Proposition 3.3-1）。</p>
                        <p className="mt-2">全射：<InlineMath math="n \geq 0" /> ならば <InlineMath math="\Phi([(n + 1, 1)]) = n" />、<InlineMath math="n < 0" /> ならば <InlineMath math="\Phi([(1, 1 - n)]) = n" /> である。</p>
                        <p className="mt-2">これは自然数から整数を構成する方法である（§3.3 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>集合 <InlineMath math="A" /> 上の関係 <InlineMath math="R" /> が対称律と推移律をみたし、さらに任意の <InlineMath math="a \in A" /> に対して <InlineMath math="aRb" /> となる <InlineMath math="b \in A" /> が存在するとする。<InlineMath math="R" /> は反射律もみたすことを示せ。また、最後の条件を外すと反射律が成り立たない例を挙げよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a \in A" /> を任意にとり、<InlineMath math="aRb" /> となる <InlineMath math="b" /> をとる。対称律より <InlineMath math="bRa" /> である。<InlineMath math="aRb" /> と <InlineMath math="bRa" /> に推移律を適用して <InlineMath math="aRa" /> を得る。よって反射律をみたす（Definition 3.1-2）。</p>
                        <p className="mt-2">例：<InlineMath math="A = \{1, 2\}" />、<InlineMath math="R = \{(1, 1)\}" /> とする。対称律と推移律はみたすが、<InlineMath math="(2, 2) \notin R" /> なので反射律をみたさない。<InlineMath math="2" /> と関係する元が存在しないので、上の議論が使えない（Example 3.1-4）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
