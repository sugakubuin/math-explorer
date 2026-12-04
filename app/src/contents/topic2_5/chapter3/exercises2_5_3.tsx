import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_5_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>位相空間の間の写像 <InlineMath math="f: X \to Y" /> が連続であることの定義を述べよ。また、閉集合を用いた同値な条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 3.1-1 より、<InlineMath math="f" /> が連続であるとは、<InlineMath math="Y" /> の任意の開集合 <InlineMath math="V" /> に対して、逆像 <InlineMath math="f^{-1}(V)" /> が <InlineMath math="X" /> の開集合であることをいう。</p>
                        <p className="mt-2">Theorem 3.2-1 (2) より、これは <InlineMath math="Y" /> の任意の閉集合 <InlineMath math="F" /> に対して <InlineMath math="f^{-1}(F)" /> が <InlineMath math="X" /> の閉集合であることと同値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>写像 <InlineMath math="f: X \to Y" /> が点 <InlineMath math="x \in X" /> において連続であることの定義を、近傍を用いて述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 3.1-2 より、<InlineMath math="f(x)" /> の任意の近傍 <InlineMath math="V" /> に対して、<InlineMath math="f(U) \subset V" /> をみたす <InlineMath math="x" /> の近傍 <InlineMath math="U" /> が存在するとき、<InlineMath math="f" /> は <InlineMath math="x" /> において連続であるという。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>写像の族 <InlineMath math="\{f_\alpha: X \to Y_\alpha\}_{\alpha \in \Lambda}" /> による初期位相と、写像の族 <InlineMath math="\{g_\alpha: X_\alpha \to Y\}_{\alpha \in \Lambda}" /> による終位相の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 3.4-1 より、初期位相とは、<InlineMath math="X" /> 上の位相のうちすべての <InlineMath math="f_\alpha" /> を連続にするものの中で最も粗い（最小の）位相である。</p>
                        <p className="mt-2">Definition 3.4-2 より、終位相とは、<InlineMath math="Y" /> 上の位相のうちすべての <InlineMath math="g_\alpha" /> を連続にするものの中で最も細かい（最大の）位相である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>次の写像の連続性を判定せよ。</p>
                    <p>(1) 通常の位相をもつ <InlineMath math="\mathbb{R}" /> の写像 <InlineMath math="f(x) = 0\ (x < 0)" />、<InlineMath math="f(x) = 1\ (x \geq 0)" />。</p>
                    <p>(2) 離散位相をもつ空間 <InlineMath math="X" /> から、任意の位相空間 <InlineMath math="Y" /> への任意の写像。</p>
                    <p>(3) 任意の位相空間 <InlineMath math="X" /> から、密着位相をもつ空間 <InlineMath math="Y" /> への任意の写像。</p>
                    <ExerciseSolution>
                        <p>(1) 連続でない。<InlineMath math="V = (1/2, 3/2)" /> は開集合であり、<InlineMath math="f^{-1}(V) = [0, \infty)" /> である。<InlineMath math="0 \in [0, \infty)" /> を含む開区間は負の数を含むので <InlineMath math="[0, \infty)" /> に含まれず、<InlineMath math="[0, \infty)" /> は開集合でない。よって Definition 3.1-1 を満たさない。</p>
                        <p className="mt-4">(2) 連続である。離散位相ではすべての部分集合が開集合であるから、<InlineMath math="Y" /> の任意の開集合 <InlineMath math="V" /> に対して <InlineMath math="f^{-1}(V)" /> は <InlineMath math="X" /> の開集合である。</p>
                        <p className="mt-4">(3) 連続である。<InlineMath math="Y" /> の開集合は <InlineMath math="\emptyset" /> と <InlineMath math="Y" /> のみであり、<InlineMath math="f^{-1}(\emptyset) = \emptyset" />、<InlineMath math="f^{-1}(Y) = X" /> はともに <InlineMath math="X" /> の開集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>通常の位相をもつ <InlineMath math="\mathbb{R}" /> について、<InlineMath math="f(x) = x^2" /> が連続であることを、開区間の逆像を調べることで示せ。（Proposition 3.1-1）</p>
                    <ExerciseSolution>
                        <p>開区間全体は通常の位相の開基であるから、Proposition 3.1-1 (1) より、任意の開区間 <InlineMath math="(a, b)" /> の逆像が開集合であることを示せばよい。<InlineMath math="f^{-1}((a, b)) = \{ x \mid a < x^2 < b \}" /> を場合分けして求める。</p>
                        <p className="mt-2"><InlineMath math="b \leq 0" /> のとき、<InlineMath math="x^2 \geq 0 \geq b" /> なので <InlineMath math="f^{-1}((a, b)) = \emptyset" /> である。</p>
                        <p className="mt-2"><InlineMath math="a < 0 < b" /> のとき、条件は <InlineMath math="x^2 < b" />、すなわち <InlineMath math="f^{-1}((a, b)) = (-\sqrt{b}, \sqrt{b})" /> である。</p>
                        <p className="mt-2"><InlineMath math="0 \leq a < b" /> のとき、条件は <InlineMath math="\sqrt{a} < |x| < \sqrt{b}" /> であり、<InlineMath math="f^{-1}((a, b)) = (-\sqrt{b}, -\sqrt{a}) \cup (\sqrt{a}, \sqrt{b})" /> である。</p>
                        <p className="mt-2">いずれの場合も開区間の和集合（または空集合）なので開集合である。よって <InlineMath math="f" /> は連続である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="\mathcal{O}_{\mathrm{std}}" /> を <InlineMath math="\mathbb{R}" /> の通常の位相、<InlineMath math="\mathcal{O}_S" /> をゾルゲンフライ位相（<InlineMath math="[a, b)" /> を開基とする位相）とする。恒等写像 <InlineMath math="\mathrm{id}: (\mathbb{R}, \mathcal{O}_S) \to (\mathbb{R}, \mathcal{O}_{\mathrm{std}})" /> と、<InlineMath math="\mathrm{id}: (\mathbb{R}, \mathcal{O}_{\mathrm{std}}) \to (\mathbb{R}, \mathcal{O}_S)" /> の連続性をそれぞれ判定せよ。ただし <InlineMath math="\mathcal{O}_{\mathrm{std}} \subsetneq \mathcal{O}_S" /> であることは用いてよい。</p>
                    <ExerciseSolution>
                        <p>Proposition 3.1-2 より、恒等写像 <InlineMath math="\mathrm{id}: (X, \mathcal{O}_1) \to (X, \mathcal{O}_2)" /> が連続であることは、<InlineMath math="\mathcal{O}_2 \subset \mathcal{O}_1" /> と同値である。</p>
                        <p className="mt-2"><InlineMath math="\mathrm{id}: (\mathbb{R}, \mathcal{O}_S) \to (\mathbb{R}, \mathcal{O}_{\mathrm{std}})" /> は、<InlineMath math="\mathcal{O}_{\mathrm{std}} \subset \mathcal{O}_S" /> であるから連続である。</p>
                        <p className="mt-2"><InlineMath math="\mathrm{id}: (\mathbb{R}, \mathcal{O}_{\mathrm{std}}) \to (\mathbb{R}, \mathcal{O}_S)" /> は、<InlineMath math="\mathcal{O}_S \subset \mathcal{O}_{\mathrm{std}}" /> が成り立たないので連続でない。実際、<InlineMath math="[0, 1) \in \mathcal{O}_S" /> であるが、その逆像 <InlineMath math="[0, 1)" /> は通常の位相の開集合でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="f(x) = x\ (x \geq 0)" />、<InlineMath math="f(x) = -x\ (x \leq 0)" /> で定まる写像 <InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> が連続であることを、貼り合わせ補題を用いて示せ。また、<InlineMath math="F_1 = (-\infty, 0)" />、<InlineMath math="F_2 = [0, \infty)" /> 上で <InlineMath math="g = 0,\ 1" /> とおいた <InlineMath math="g: \mathbb{R} \to \mathbb{R}" /> が連続でないことから、貼り合わせ補題で「閉集合」の仮定が必要であることを説明せよ。（Lemma 3.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_1 = (-\infty, 0]" />、<InlineMath math="F_2 = [0, \infty)" /> はともに閉集合であり、<InlineMath math="\mathbb{R} = F_1 \cup F_2" /> である。<InlineMath math="f_1(x) = -x" />（<InlineMath math="F_1" /> 上）と <InlineMath math="f_2(x) = x" />（<InlineMath math="F_2" /> 上）はそれぞれ連続であり、共通部分 <InlineMath math="F_1 \cap F_2 = \{0\}" /> では <InlineMath math="f_1(0) = f_2(0) = 0" /> で一致する。したがって Lemma 3.3-1 より、<InlineMath math="f" /> は連続である。</p>
                        <p className="mt-2">後半：<InlineMath math="g" /> は <InlineMath math="F_1" /> 上で定数 <InlineMath math="0" />、<InlineMath math="F_2" /> 上で定数 <InlineMath math="1" /> であり、それぞれの上では連続で、<InlineMath math="F_1 \cap F_2 = \emptyset" /> なので貼り合わせの条件も満たす。しかし <InlineMath math="g" /> は問題 4 (1) の写像と一致し、連続でない。<InlineMath math="\mathbb{R} = F_1 \cup F_2" /> と覆えるが、<InlineMath math="F_1 = (-\infty, 0)" /> は閉集合でないので、Lemma 3.3-1 の仮定が満たされない。これは「閉集合」の仮定が外せないことを示している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>位相空間の間の写像 <InlineMath math="f: X \to Y" /> について、次の3条件が同値であることを証明せよ。（Theorem 3.2-1）</p>
                    <p>(1) <InlineMath math="f" /> は連続である。</p>
                    <p>(2) <InlineMath math="Y" /> の任意の閉集合 <InlineMath math="F" /> に対し、<InlineMath math="f^{-1}(F)" /> は <InlineMath math="X" /> の閉集合である。</p>
                    <p>(3) 任意の部分集合 <InlineMath math="A \subset X" /> に対し、<InlineMath math="f(\overline{A}) \subset \overline{f(A)}" /> が成り立つ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\Leftrightarrow" /> (2)：<InlineMath math="f^{-1}(Y \setminus F) = X \setminus f^{-1}(F)" /> であり、閉集合は開集合の補集合であるから、(1) と (2) は互いに言い換えられる。</p>
                        <p className="mt-2">(1) <InlineMath math="\Rightarrow" /> (3)：<InlineMath math="x \in \overline{A}" /> とし、<InlineMath math="f(x)" /> を含む任意の開集合 <InlineMath math="V" /> をとる。(1) より <InlineMath math="f^{-1}(V)" /> は <InlineMath math="x" /> を含む開集合であるから、Proposition 2.2-2 (1) より <InlineMath math="f^{-1}(V) \cap A \neq \emptyset" /> である。点 <InlineMath math="a" /> をこの共通部分からとると、<InlineMath math="f(a) \in V \cap f(A)" /> であるから <InlineMath math="V \cap f(A) \neq \emptyset" /> である。<InlineMath math="V" /> は任意なので、Proposition 2.2-2 (1) より <InlineMath math="f(x) \in \overline{f(A)}" /> である。</p>
                        <p className="mt-2">(3) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="F" /> を <InlineMath math="Y" /> の閉集合とし、<InlineMath math="A = f^{-1}(F)" /> とおく。(3) より <InlineMath math="f(\overline{A}) \subset \overline{f(A)} \subset \overline{F} = F" /> である（<InlineMath math="f(A) \subset F" /> と <InlineMath math="F" /> が閉集合であることによる）。したがって <InlineMath math="\overline{A} \subset f^{-1}(F) = A" /> であり、<InlineMath math="\overline{A} = A" /> となる。よって <InlineMath math="A = f^{-1}(F)" /> は閉集合である（Proposition 2.2-1）。</p>
                        <p className="mt-2">以上より (1) <InlineMath math="\Leftrightarrow" /> (2)、(1) <InlineMath math="\Rightarrow" /> (3) <InlineMath math="\Rightarrow" /> (2) <InlineMath math="\Rightarrow" /> (1) が成り立ち、3条件は同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="X" /> に写像族 <InlineMath math="\{f_\alpha: X \to Y_\alpha\}_{\alpha \in \Lambda}" /> による初期位相が入っているとする。位相空間 <InlineMath math="Z" /> からの写像 <InlineMath math="g: Z \to X" /> が連続であることは、すべての <InlineMath math="\alpha" /> について <InlineMath math="f_\alpha \circ g: Z \to Y_\alpha" /> が連続であることと同値であることを証明せよ。（Theorem 3.4-1）</p>
                    <ExerciseSolution>
                        <p>(<InlineMath math="\Rightarrow" />) 初期位相の定義（Definition 3.4-1）より、各 <InlineMath math="f_\alpha" /> は連続である。<InlineMath math="g" /> が連続ならば、合成写像の連続性（Proposition 3.3-1）より <InlineMath math="f_\alpha \circ g" /> は連続である。</p>
                        <p className="mt-2">(<InlineMath math="\Leftarrow" />) すべての <InlineMath math="f_\alpha \circ g" /> が連続であるとする。Proposition 3.4-1 より、初期位相は <InlineMath math="\mathcal{S} = \{ f_\alpha^{-1}(U) \mid \alpha \in \Lambda,\ U \in \mathcal{O}_\alpha \}" /> を準開基とする位相である。<InlineMath math="S = f_\alpha^{-1}(U) \in \mathcal{S}" /> に対し、</p>
                        <p className="mt-2 ml-4"><InlineMath math="g^{-1}(S) = g^{-1}(f_\alpha^{-1}(U)) = (f_\alpha \circ g)^{-1}(U)" /></p>
                        <p>は、<InlineMath math="f_\alpha \circ g" /> の連続性より <InlineMath math="Z" /> の開集合である。したがって、準開基による連続性の判定（Proposition 3.1-1 (2)）より、<InlineMath math="g" /> は連続である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="Y" /> に写像族 <InlineMath math="\{f_\alpha: X_\alpha \to Y\}_{\alpha \in \Lambda}" /> による終位相が入っているとする。位相空間 <InlineMath math="Z" /> への写像 <InlineMath math="h: Y \to Z" /> が連続であることは、すべての <InlineMath math="\alpha" /> について <InlineMath math="h \circ f_\alpha: X_\alpha \to Z" /> が連続であることと同値であることを証明せよ。（Theorem 3.4-2）</p>
                    <ExerciseSolution>
                        <p>(<InlineMath math="\Rightarrow" />) 終位相の定義（Definition 3.4-2）より各 <InlineMath math="f_\alpha" /> は連続であるから、<InlineMath math="h" /> が連続ならば、合成写像の連続性（Proposition 3.3-1）より <InlineMath math="h \circ f_\alpha" /> は連続である。</p>
                        <p className="mt-2">(<InlineMath math="\Leftarrow" />) すべての <InlineMath math="h \circ f_\alpha" /> が連続であるとする。<InlineMath math="W" /> を <InlineMath math="Z" /> の開集合とする。各 <InlineMath math="\alpha" /> について</p>
                        <p className="mt-2 ml-4"><InlineMath math="f_\alpha^{-1}(h^{-1}(W)) = (h \circ f_\alpha)^{-1}(W)" /></p>
                        <p>は <InlineMath math="X_\alpha" /> の開集合である。Proposition 3.4-2 より、終位相は「すべての <InlineMath math="\alpha" /> について <InlineMath math="f_\alpha^{-1}(V)" /> が開集合となる <InlineMath math="V \subset Y" /> 全体」であるから、<InlineMath math="h^{-1}(W)" /> は <InlineMath math="Y" /> の開集合である。<InlineMath math="W" /> は任意であるから、<InlineMath math="h" /> は連続である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
