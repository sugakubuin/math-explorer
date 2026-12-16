import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_13_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>被覆写像 <InlineMath math="p_4 : S^1 \to S^1" />、<InlineMath math="p_4(z) = z^4" /> について、<InlineMath math="1 \in S^1" /> 上のファイバーを求めよ。また、この被覆の葉の数はいくつか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p_4^{-1}(1) = \{z : z^4 = 1\} = \{1, i, -1, -i\}" /> である。ファイバーは 4 点からなり、<InlineMath math="S^1" /> は連結であるから、すべてのファイバーが 4 点で、4 重被覆である（Proposition 6.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p><InlineMath math="p_3 : S^1 \to S^1" />、<InlineMath math="p_3(z) = z^3" /> について、<InlineMath math="S^1" /> を 1 周する道 <InlineMath math="\gamma(t) = e^{2\pi i t}" /> の、<InlineMath math="1" /> を始点とする持ち上げと、その終点を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\tilde{\gamma}(t) = e^{2\pi i t/3}" /> は、<InlineMath math="p_3(\tilde{\gamma}(t)) = e^{2\pi i t} = \gamma(t)" /> を満たし、<InlineMath math="\tilde{\gamma}(0) = 1" /> であるから、持ち上げである（Theorem 6.2-1）。終点は <InlineMath math="\tilde{\gamma}(1) = e^{2\pi i/3}" /> で、始点と異なるから、閉じたループにならない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>写像 <InlineMath math="p : \mathbb{R} \to [0, \infty)" />、<InlineMath math="p(x) = x^2" /> が、被覆写像でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p" /> は全射連続である。<InlineMath math="p^{-1}(0) = \{0\}" /> は 1 点で、<InlineMath math="p^{-1}(1) = \{\pm 1\}" /> は 2 点である。<InlineMath math="[0, \infty)" /> は連結であるから、被覆写像ならばファイバーの濃度は一定でなければならない（Proposition 6.1-2）。したがって <InlineMath math="p" /> は被覆写像でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="p : E \to X" />、<InlineMath math="p' : E' \to X'" /> が被覆写像ならば、<InlineMath math="p \times p' : E \times E' \to X \times X'" /> も被覆写像であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p \times p'" /> は全射連続である。<InlineMath math="(x, x') \in X \times X'" /> に対し、<InlineMath math="x" /> の均等に被覆される開近傍 <InlineMath math="U" />（葉 <InlineMath math="V_\alpha" />）と、<InlineMath math="x'" /> の均等に被覆される開近傍 <InlineMath math="U'" />（葉 <InlineMath math="V'_\beta" />）をとる。<InlineMath math="U \times U'" /> は開近傍で、</p>
                        <BlockMath math="(p \times p')^{-1}(U \times U') = \bigsqcup_{\alpha, \beta} V_\alpha \times V'_\beta" />
                        <p>である。各 <InlineMath math="V_\alpha \times V'_\beta" /> は開集合で、互いに素である。制限 <InlineMath math="p|_{V_\alpha} \times p'|_{V'_\beta} : V_\alpha \times V'_\beta \to U \times U'" /> は、同相写像の直積であるから同相写像である。したがって <InlineMath math="p \times p'" /> は被覆写像である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="p : E \to X" /> を被覆写像とし、<InlineMath math="X" /> がハウスドルフ空間ならば、<InlineMath math="E" /> もハウスドルフ空間であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e \ne e'" /> とする。<InlineMath math="p(e) \ne p(e')" /> ならば、<InlineMath math="X" /> のハウスドルフ性により、<InlineMath math="p(e), p(e')" /> の互いに素な開近傍 <InlineMath math="U, U'" /> がとれ、<InlineMath math="p^{-1}(U), p^{-1}(U')" /> は互いに素な <InlineMath math="e, e'" /> の開近傍である。</p>
                        <p className="mt-4"><InlineMath math="p(e) = p(e')" /> ならば、均等に被覆される開近傍 <InlineMath math="U" /> をとる。<InlineMath math="e, e'" /> は <InlineMath math="p^{-1}(U)" /> の点で、<InlineMath math="p|_V" /> が単射であるから（<InlineMath math="p(e) = p(e')" /> かつ <InlineMath math="e \ne e'" />）、同じ葉にはない。したがって、異なる葉 <InlineMath math="V, V'" /> に属し、これらは互いに素な開集合である。よって <InlineMath math="E" /> はハウスドルフである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="p_n : S^1 \to S^1" /> について、ファイバー <InlineMath math="p_n^{-1}(1) = \{\zeta^k : 0 \leqq k < n\}" />（<InlineMath math="\zeta = e^{2\pi i/n}" />）への、基本群 <InlineMath math="\pi_1(S^1, 1) = \mathbb{Z}" /> の作用 <InlineMath math="e \cdot m" />（<InlineMath math="e" /> を始点とする持ち上げの終点）を求めよ。</p>
                    <ExerciseSolution>
                        <p>巻き数 <InlineMath math="m" /> のループ <InlineMath math="\gamma(t) = e^{2\pi i m t}" /> の、<InlineMath math="e = \zeta^k = e^{2\pi i k/n}" /> を始点とする持ち上げは、<InlineMath math="\tilde{\gamma}(t) = e^{2\pi i (k + mt)/n}" /> である。実際 <InlineMath math="p_n(\tilde{\gamma}(t)) = e^{2\pi i (k + mt)} = e^{2\pi i m t}" /> で、<InlineMath math="\tilde{\gamma}(0) = \zeta^k" /> である。終点は <InlineMath math="\zeta^{k + m}" /> であるから、<InlineMath math="\zeta^k \cdot m = \zeta^{k + m}" /> である。</p>
                        <p className="mt-4">したがって <InlineMath math="\mathbb{Z}" /> は、ファイバー <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> に、加法で作用する。始点 <InlineMath math="\zeta^0 = 1" /> を固定する <InlineMath math="m" /> は <InlineMath math="n\mathbb{Z}" /> の元で、これは <InlineMath math="p_{n*}\pi_1(S^1) = n\mathbb{Z}" /> に一致する（Theorem 6.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>整数 <InlineMath math="k" /> に対し、<InlineMath math="f_k : S^1 \to S^1" />、<InlineMath math="f_k(z) = z^k" /> について、<InlineMath math="p_2 : S^1 \to S^1" />、<InlineMath math="z \mapsto z^2" /> に関する持ち上げ <InlineMath math="g : S^1 \to S^1" />（<InlineMath math="p_2 \circ g = f_k" />、<InlineMath math="g(1) = 1" />）が存在するための条件を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^1" /> は弧状連結かつ局所弧状連結である。<InlineMath math="(f_k)_*\pi_1(S^1) = k\mathbb{Z}" />、<InlineMath math="(p_2)_*\pi_1(S^1) = 2\mathbb{Z}" /> である（Theorem 3.1-1）。Theorem 6.3-1 により、持ち上げが存在するための必要十分条件は <InlineMath math="k\mathbb{Z} \subset 2\mathbb{Z}" />、すなわち <InlineMath math="k" /> が偶数であることである。<InlineMath math="k = 2l" /> のとき、持ち上げは <InlineMath math="z \mapsto z^l" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="X" /> は単連結かつ局所弧状連結で、<InlineMath math="p : E \to X" /> は、弧状連結な <InlineMath math="E" /> をもつ被覆写像であるとする。このとき、<InlineMath math="p" /> は同相写像であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pi_1(X, x_0) = 1" /> であるから、ファイバーの濃度は、<InlineMath math="p_*\pi_1(E, e_0) \subset \pi_1(X, x_0) = 1" /> の指数で、<InlineMath math="[1 : 1] = 1" /> である（Theorem 6.2-3、<InlineMath math="E" /> は弧状連結）。したがって、すべてのファイバーは 1 点で、<InlineMath math="p" /> は全単射である。</p>
                        <p className="mt-4"><InlineMath math="p" /> は連続で、開写像である（Proposition 6.1-1）から、全単射な連続開写像は同相写像である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="p : E \to X" /> は有限重の被覆写像、<InlineMath math="q : F \to E" /> も有限重の被覆写像とする。このとき、合成 <InlineMath math="p \circ q : F \to X" /> は被覆写像であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p \circ q" /> は全射連続である。<InlineMath math="x \in X" /> とし、<InlineMath math="p" /> に関して均等に被覆される開近傍 <InlineMath math="U" /> をとり、<InlineMath math="p^{-1}(U) = V_1 \sqcup \cdots \sqcup V_n" />（有限個）とする。<InlineMath math="p|_{V_i} : V_i \to U" /> は同相で、<InlineMath math="e_i = (p|_{V_i})^{-1}(x)" /> である。</p>
                        <p className="mt-4"><InlineMath math="q" /> に関して均等に被覆される <InlineMath math="e_i" /> の開近傍 <InlineMath math="W_i" /> を、<InlineMath math="W_i \subset V_i" /> となるようにとる（均等に被覆される開集合の開部分集合は、均等に被覆されるので、小さくとれる）。<InlineMath math="p(W_i)" /> は <InlineMath math="U" /> の開集合（<InlineMath math="p|_{V_i}" /> が同相）で、<InlineMath math="U' = p(W_1) \cap \cdots \cap p(W_n)" /> は <InlineMath math="x" /> の開近傍である。<InlineMath math="W'_i = (p|_{V_i})^{-1}(U') \subset W_i" /> とおくと、<InlineMath math="W'_i \cong U'" /> で、<InlineMath math="W'_i" /> は <InlineMath math="q" /> に関して均等に被覆される。<InlineMath math="\displaystyle q^{-1}(W'_i) = \bigsqcup_j W'_{ij}" />（各 <InlineMath math="W'_{ij} \cong W'_i" />）である。</p>
                        <p className="mt-4">したがって <InlineMath math="\displaystyle (p \circ q)^{-1}(U') = \bigsqcup_{i, j} W'_{ij}" /> で、各 <InlineMath math="W'_{ij}" /> は <InlineMath math="U'" /> と同相で、<InlineMath math="p \circ q" /> が <InlineMath math="U'" /> への同相を与える。よって <InlineMath math="U'" /> は均等に被覆され、<InlineMath math="p \circ q" /> は被覆写像である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="p : E \to X" /> を被覆写像、<InlineMath math="E" /> を弧状連結とし、<InlineMath math="e_0, e_1 \in p^{-1}(x_0)" /> とする。部分群 <InlineMath math="p_*\pi_1(E, e_0)" /> と <InlineMath math="p_*\pi_1(E, e_1)" /> は、<InlineMath math="\pi_1(X, x_0)" /> の中で共役であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\tilde{\gamma}" /> を <InlineMath math="e_0" /> から <InlineMath math="e_1" /> への道とし、<InlineMath math="g = [p \circ \tilde{\gamma}] \in \pi_1(X, x_0)" /> とおく。<InlineMath math="H_i = p_*\pi_1(E, e_i)" /> とする。</p>
                        <p className="mt-4"><InlineMath math="e_1" /> のループ <InlineMath math="\lambda" /> に対し、<InlineMath math="\tilde{\gamma} * \lambda * \bar{\tilde{\gamma}}" /> は <InlineMath math="e_0" /> のループで、<InlineMath math="p" /> による像の類は <InlineMath math="g\,[p \circ \lambda]\,g^{-1}" /> である。したがって <InlineMath math="g H_1 g^{-1} \subset H_0" /> である。逆に、<InlineMath math="e_0" /> のループ <InlineMath math="\mu" /> に対し、<InlineMath math="\bar{\tilde{\gamma}} * \mu * \tilde{\gamma}" /> は <InlineMath math="e_1" /> のループで、像の類は <InlineMath math="g^{-1}[p \circ \mu]\,g" /> であるから、<InlineMath math="g^{-1} H_0 g \subset H_1" />、すなわち <InlineMath math="H_0 \subset g H_1 g^{-1}" /> である。したがって <InlineMath math="H_0 = g H_1 g^{-1}" /> で、2 つの部分群は共役である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
