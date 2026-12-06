import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_5_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>集合 <InlineMath math="X" /> の部分集合族 <InlineMath math="\mathcal{O}" /> が <InlineMath math="X" /> 上の位相（開集合系）であるために満たすべき3つの条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 1.1-1 より、次の3条件を満たす必要がある。</p>
                        <p className="mt-2">(1) <InlineMath math="\emptyset \in \mathcal{O}" /> かつ <InlineMath math="X \in \mathcal{O}" />。</p>
                        <p className="mt-2">(2) <InlineMath math="\mathcal{O}" /> の任意個の元の和集合は、再び <InlineMath math="\mathcal{O}" /> の元である。すなわち、<InlineMath math="\{U_\lambda\}_{\lambda \in \Lambda} \subset \mathcal{O}" /> ならば <InlineMath math="\displaystyle \bigcup_{\lambda \in \Lambda} U_\lambda \in \mathcal{O}" /> である。</p>
                        <p className="mt-2">(3) <InlineMath math="\mathcal{O}" /> の有限個の元の共通部分は、再び <InlineMath math="\mathcal{O}" /> の元である。すなわち、<InlineMath math="U, V \in \mathcal{O}" /> ならば <InlineMath math="U \cap V \in \mathcal{O}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>集合 <InlineMath math="X" /> 上の離散位相、密着位相、有限補位相の定義をそれぞれ述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 1.2-1、Definition 1.2-2、Definition 1.2-4 より、次のとおりである。</p>
                        <p className="mt-2">離散位相：<InlineMath math="X" /> のべき集合 <InlineMath math="\mathcal{P}(X)" /> 全体を開集合系とする位相。すべての部分集合が開集合である。</p>
                        <p className="mt-2">密着位相：<InlineMath math="\{\emptyset, X\}" /> を開集合系とする位相。</p>
                        <p className="mt-2">有限補位相：補集合が有限集合であるような部分集合と空集合を開集合とする位相。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>位相空間 <InlineMath math="(X, \mathcal{O})" /> の開基、および準開基の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 1.3-1 より、<InlineMath math="\mathcal{B} \subset \mathcal{O}" /> が開基であるとは、任意の開集合 <InlineMath math="U \in \mathcal{O}" /> が <InlineMath math="\mathcal{B}" /> の元の和集合として表せることをいう。</p>
                        <p className="mt-2">Definition 1.4-1 より、<InlineMath math="\mathcal{S} \subset \mathcal{O}" /> が準開基であるとは、<InlineMath math="\mathcal{S}" /> の元の有限個の共通部分の全体が、<InlineMath math="\mathcal{O}" /> の開基となることをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="X = \{a, b, c\}" /> 上の次の族 <InlineMath math="\mathcal{O}_1, \mathcal{O}_2, \mathcal{O}_3" /> のうち、位相となるものを選べ。位相とならないものについては、その理由を述べよ。</p>
                    <p>(1) <InlineMath math="\mathcal{O}_1 = \{ \emptyset, \{a\}, \{b\}, X \}" /></p>
                    <p>(2) <InlineMath math="\mathcal{O}_2 = \{ \emptyset, \{a\}, \{b\}, \{a, b\}, X \}" /></p>
                    <p>(3) <InlineMath math="\mathcal{O}_3 = \{ \emptyset, \{a, b\}, \{b, c\}, X \}" /></p>
                    <ExerciseSolution>
                        <p>(1) 位相ではない。<InlineMath math="\{a\}, \{b\} \in \mathcal{O}_1" /> であるが、和集合 <InlineMath math="\{a\} \cup \{b\} = \{a, b\}" /> が <InlineMath math="\mathcal{O}_1" /> に属さず、合併に関する条件（Definition 1.1-1 (2)）を満たさない（Example 1.1-2 参照）。</p>
                        <p className="mt-4">(2) 位相である。<InlineMath math="\emptyset, X \in \mathcal{O}_2" /> である。異なる2つの元の組について和集合と共通部分を調べると、<InlineMath math="\{a\} \cup \{b\} = \{a, b\}" />、<InlineMath math="\{a\} \cap \{b\} = \emptyset" />、<InlineMath math="\{a\} \cup \{a, b\} = \{a, b\}" />、<InlineMath math="\{a\} \cap \{a, b\} = \{a\}" />、<InlineMath math="\{b\} \cup \{a, b\} = \{a, b\}" />、<InlineMath math="\{b\} \cap \{a, b\} = \{b\}" /> であり、<InlineMath math="\emptyset" /> や <InlineMath math="X" /> との和集合・共通部分は自明に <InlineMath math="\mathcal{O}_2" /> に属する。有限族なので、任意個の和集合も2個ずつの和集合の繰り返しで得られ、再び <InlineMath math="\mathcal{O}_2" /> に属する。</p>
                        <p className="mt-4">(3) 位相ではない。<InlineMath math="\{a, b\}, \{b, c\} \in \mathcal{O}_3" /> であるが、共通部分 <InlineMath math="\{a, b\} \cap \{b, c\} = \{b\}" /> が <InlineMath math="\mathcal{O}_3" /> に属さず、共通部分に関する条件（Definition 1.1-1 (3)）を満たさない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\mathbb{R}" /> 上の通常の位相 <InlineMath math="\mathcal{O}_{\mathrm{std}}" />、離散位相 <InlineMath math="\mathcal{O}_{\mathrm{dis}}" />、密着位相 <InlineMath math="\mathcal{O}_{\mathrm{ind}}" /> の間の強弱を比較し、等号が成り立たないことも示せ。</p>
                    <ExerciseSolution>
                        <p>Definition 1.1-3 より、<InlineMath math="\mathcal{O}_{\mathrm{ind}} \subset \mathcal{O}_{\mathrm{std}} \subset \mathcal{O}_{\mathrm{dis}}" /> を示す。</p>
                        <p className="mt-2">離散位相はすべての部分集合を開集合とするので、<InlineMath math="\mathcal{O}_{\mathrm{std}} \subset \mathcal{O}_{\mathrm{dis}}" /> である。また、<InlineMath math="\emptyset" /> と <InlineMath math="\mathbb{R}" /> は通常の位相の開集合（空集合は空個の開区間の和集合、<InlineMath math="\displaystyle \mathbb{R} = \bigcup_{n} (-n, n)" />）なので、<InlineMath math="\mathcal{O}_{\mathrm{ind}} \subset \mathcal{O}_{\mathrm{std}}" /> である。</p>
                        <p className="mt-2">等号が成り立たないことを示す。開区間 <InlineMath math="(0, 1)" /> は <InlineMath math="\mathcal{O}_{\mathrm{std}}" /> に属するが、<InlineMath math="\emptyset" /> でも <InlineMath math="\mathbb{R}" /> でもないので <InlineMath math="\mathcal{O}_{\mathrm{ind}}" /> に属さない。また、<InlineMath math="\{0\}" /> は <InlineMath math="\mathcal{O}_{\mathrm{dis}}" /> に属するが、<InlineMath math="0" /> を含む開区間で <InlineMath math="\{0\}" /> に含まれるものは存在しないので、<InlineMath math="\{0\}" /> は開区間の和集合として表せず、<InlineMath math="\mathcal{O}_{\mathrm{std}}" /> に属さない。</p>
                        <p className="mt-2">したがって、<InlineMath math="\mathcal{O}_{\mathrm{ind}} \subsetneq \mathcal{O}_{\mathrm{std}} \subsetneq \mathcal{O}_{\mathrm{dis}}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>無限集合 <InlineMath math="X" /> に有限補位相を入れる。<InlineMath math="X" /> の有限部分集合は閉集合であることを示せ。また、無限部分集合で閉集合であるものは <InlineMath math="X" /> のみであることを示せ。</p>
                    <ExerciseSolution>
                        <p>Definition 1.1-2 より、閉集合とは開集合の補集合である。有限補位相の開集合は、空集合または補集合が有限集合であるもの（Definition 1.2-4）である。</p>
                        <p className="mt-2">前半：<InlineMath math="F \subset X" /> を有限集合とする。<InlineMath math="X \setminus F" /> の補集合は <InlineMath math="F" /> で有限であるから、<InlineMath math="X \setminus F" /> は開集合である。よって <InlineMath math="F" /> は閉集合である。</p>
                        <p className="mt-2">後半：<InlineMath math="A" /> を閉集合とすると、<InlineMath math="X \setminus A" /> は開集合であるから、空集合であるか、補集合 <InlineMath math="A" /> が有限集合である。<InlineMath math="A" /> が無限集合ならば後者はありえないので、<InlineMath math="X \setminus A = \emptyset" />、すなわち <InlineMath math="A = X" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>端点が有理数である開区間の族 <InlineMath math="\mathcal{B} = \{ (a, b) \mid a, b \in \mathbb{Q},\ a < b \}" /> は、<InlineMath math="\mathbb{R}" /> の通常の位相の開基であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{B}" /> の元は開区間なので、通常の位相（Definition 1.2-3）の開集合である。</p>
                        <p className="mt-2">任意の開集合 <InlineMath math="U" /> をとる。Definition 1.2-3 より、<InlineMath math="U" /> は開区間の和集合であるから、各開区間 <InlineMath math="(\alpha, \beta) \subset U" /> が <InlineMath math="\mathcal{B}" /> の元の和集合であることを示せばよい。</p>
                        <p className="mt-2"><InlineMath math="x \in (\alpha, \beta)" /> とする。有理数の稠密性（任意の2つの異なる実数の間に有理数がある）により、<InlineMath math="\alpha < a < x < b < \beta" /> をみたす有理数 <InlineMath math="a, b" /> が存在する。このとき <InlineMath math="x \in (a, b) \subset (\alpha, \beta)" /> かつ <InlineMath math="(a, b) \in \mathcal{B}" /> である。したがって、</p>
                        <p className="mt-2 ml-4"><InlineMath math="(\alpha, \beta) = \bigcup \{ B \in \mathcal{B} \mid B \subset (\alpha, \beta) \}" /></p>
                        <p>が成り立つ。以上より、任意の開集合は <InlineMath math="\mathcal{B}" /> の元の和集合として表され、<InlineMath math="\mathcal{B}" /> は開基である（Definition 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>位相空間 <InlineMath math="(X, \mathcal{O})" /> の開基 <InlineMath math="\mathcal{B}" /> は、次の2条件を満たすことを証明せよ。（Theorem 1.3-1）</p>
                    <p>(1) <InlineMath math="\bigcup \mathcal{B} = X" />、すなわち各 <InlineMath math="x \in X" /> に対し <InlineMath math="x \in B" /> となる <InlineMath math="B \in \mathcal{B}" /> が存在する。</p>
                    <p>(2) <InlineMath math="B_1, B_2 \in \mathcal{B}" /> かつ <InlineMath math="x \in B_1 \cap B_2" /> ならば、<InlineMath math="x \in B_3 \subset B_1 \cap B_2" /> となる <InlineMath math="B_3 \in \mathcal{B}" /> が存在する。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="X \in \mathcal{O}" /> であり、<InlineMath math="\mathcal{B}" /> は開基なので（Definition 1.3-1）、<InlineMath math="X" /> は <InlineMath math="\mathcal{B}" /> の元の和集合として表される。よって、任意の <InlineMath math="x \in X" /> は、ある <InlineMath math="B \in \mathcal{B}" /> に含まれる。</p>
                        <p className="mt-4">(2) <InlineMath math="B_1, B_2 \in \mathcal{B} \subset \mathcal{O}" /> であるから、位相の公理（Definition 1.1-1 (3)）より <InlineMath math="B_1 \cap B_2 \in \mathcal{O}" /> である。<InlineMath math="\mathcal{B}" /> は開基であるから、<InlineMath math="B_1 \cap B_2" /> は <InlineMath math="\mathcal{B}" /> の元の和集合 <InlineMath math="\displaystyle \bigcup_{\lambda} B_\lambda" /> として表される。<InlineMath math="x \in B_1 \cap B_2" /> であるから、ある <InlineMath math="\lambda" /> について <InlineMath math="x \in B_\lambda" /> であり、<InlineMath math="B_3 = B_\lambda" /> とおくと <InlineMath math="x \in B_3 \subset B_1 \cap B_2" /> が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="\mathbb{R}" /> の部分集合族 <InlineMath math="\mathcal{S} = \{ (-\infty, a) \mid a \in \mathbb{R} \} \cup \{ (b, \infty) \mid b \in \mathbb{R} \}" /> を準開基とする位相（<InlineMath math="\mathcal{S}" /> を含む最小の位相）は、通常の位相に一致することを証明せよ。（Theorem 1.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{O}_{\mathcal{S}}" /> を <InlineMath math="\mathcal{S}" /> から生成される位相、<InlineMath math="\mathcal{O}_{\mathrm{std}}" /> を通常の位相とする。</p>
                        <p className="mt-2"><InlineMath math="\mathcal{O}_{\mathcal{S}} \subset \mathcal{O}_{\mathrm{std}}" />：<InlineMath math="\displaystyle (b, \infty) = \bigcup_{n \in \mathbb{N}} (b, b + n)" />、<InlineMath math="\displaystyle (-\infty, a) = \bigcup_{n \in \mathbb{N}} (a - n, a)" /> であるから、<InlineMath math="\mathcal{S} \subset \mathcal{O}_{\mathrm{std}}" /> である。<InlineMath math="\mathcal{O}_{\mathcal{S}}" /> は <InlineMath math="\mathcal{S}" /> を含む最小の位相であるから、<InlineMath math="\mathcal{O}_{\mathcal{S}} \subset \mathcal{O}_{\mathrm{std}}" /> である（Theorem 1.4-1）。</p>
                        <p className="mt-2"><InlineMath math="\mathcal{O}_{\mathrm{std}} \subset \mathcal{O}_{\mathcal{S}}" />：開区間 <InlineMath math="(b, a)" /> は、<InlineMath math="(b, a) = (-\infty, a) \cap (b, \infty)" /> と表され、位相 <InlineMath math="\mathcal{O}_{\mathcal{S}}" /> の2つの元の共通部分なので <InlineMath math="\mathcal{O}_{\mathcal{S}}" /> に属する（<InlineMath math="b \geq a" /> のときは空集合である）。通常の位相の開集合は開区間の和集合であるから（Definition 1.2-3）、<InlineMath math="\mathcal{O}_{\mathcal{S}}" /> に属する。</p>
                        <p className="mt-2">以上より <InlineMath math="\mathcal{O}_{\mathcal{S}} = \mathcal{O}_{\mathrm{std}}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>半開区間の族 <InlineMath math="\mathcal{B} = \{ [a, b) \mid a, b \in \mathbb{R},\ a < b \}" /> は <InlineMath math="\mathbb{R}" /> 上のある位相の開基になることを示せ。さらに、その位相（ゾルゲンフライ位相）は通常の位相より真に細かいことを証明せよ。（Theorem 1.3-1、Proposition 1.3-1）</p>
                    <ExerciseSolution>
                        <p>開基になること：Theorem 1.3-1 の2条件を確かめる。</p>
                        <p className="mt-2">(1) <InlineMath math="\displaystyle \mathbb{R} = \bigcup_{n \in \mathbb{Z}} [n, n + 1)" /> であるから、各点は <InlineMath math="\mathcal{B}" /> のある元に含まれる。</p>
                        <p className="mt-2">(2) <InlineMath math="[a, b) \cap [c, d)" /> は、空でないとき <InlineMath math="[\max\{a, c\}, \min\{b, d\})" /> であり、<InlineMath math="\mathcal{B}" /> の元である。よって、共通部分に含まれる点 <InlineMath math="x" /> に対し、<InlineMath math="B_3" /> としてこの共通部分自身をとれる。</p>
                        <p className="mt-2">したがって Proposition 1.3-1 より、<InlineMath math="\mathcal{B}" /> を開基とする位相 <InlineMath math="\mathcal{O}_S" /> が存在する。</p>
                        <p className="mt-4">通常の位相より細かいこと：開区間 <InlineMath math="(a, b)" /> に対し、</p>
                        <p className="mt-2 ml-4"><InlineMath math="\displaystyle (a, b) = \bigcup_{n > 1/(b - a)} [a + 1/n,\ b)" /></p>
                        <p>が成り立つ。実際、右辺の各 <InlineMath math="[a + 1/n, b)" /> は <InlineMath math="(a, b)" /> に含まれ、<InlineMath math="x \in (a, b)" /> に対して <InlineMath math="1/n < x - a" /> となる <InlineMath math="n" /> をとれば <InlineMath math="x \in [a + 1/n, b)" /> である。よって <InlineMath math="(a, b) \in \mathcal{O}_S" /> であり、通常の位相の開集合（開区間の和集合）はすべて <InlineMath math="\mathcal{O}_S" /> の開集合である。</p>
                        <p className="mt-2">真に細かいこと：<InlineMath math="[0, 1) \in \mathcal{O}_S" /> であるが、<InlineMath math="0 \in [0, 1)" /> を含む開区間で <InlineMath math="[0, 1)" /> に含まれるものは存在しないので、<InlineMath math="[0, 1)" /> は通常の位相の開集合でない。したがって、ゾルゲンフライ位相は通常の位相より真に細かい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
