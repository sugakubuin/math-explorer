import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_13_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>被覆写像 <InlineMath math="p_5 : S^1 \to S^1" />、<InlineMath math="z \mapsto z^5" /> の被覆変換群を求めよ。</p>
                    <ExerciseSolution>
                        <p>回転 <InlineMath math="\rho_k(z) = e^{2\pi i k/5}z" />（<InlineMath math="k = 0, \ldots, 4" />）は、<InlineMath math="p_5 \circ \rho_k = p_5" /> を満たす被覆変換である。ファイバー <InlineMath math="p_5^{-1}(1)" /> の 5 点は、<InlineMath math="\rho_k(1)" /> として得られ、被覆変換は 1 点での値で決まるから（Proposition 7.1-1）、<InlineMath math="\mathrm{Deck}(p_5) = \{\rho_0, \ldots, \rho_4\} \cong \mathbb{Z}/5\mathbb{Z}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>トーラス <InlineMath math="T^2" /> の普遍被覆空間と、その被覆変換群を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{R}^2 \to T^2" />、<InlineMath math="(s, t) \mapsto (e^{2\pi i s}, e^{2\pi i t})" /> が普遍被覆である（Example 7.2-1）。<InlineMath math="\pi_1(T^2) \cong \mathbb{Z}^2" /> であるから、被覆変換群は <InlineMath math="\mathbb{Z}^2" />（平行移動 <InlineMath math="(s, t) \mapsto (s + m, t + n)" />）である（Example 7.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="S^1" /> の弧状連結な被覆空間をすべて挙げよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pi_1(S^1) = \mathbb{Z}" /> の部分群は <InlineMath math="n\mathbb{Z}" />（<InlineMath math="n \geqq 0" />）である。Theorem 7.3-1 により、<InlineMath math="n = 0" /> は <InlineMath math="\mathbb{R} \to S^1" /> に、<InlineMath math="n \geqq 1" /> は <InlineMath math="p_n : S^1 \to S^1" /> に対応し、これらが（基点つきで同型を除いて）すべてである（Example 7.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="\mathbb{R}P^2" /> の弧状連結な被覆空間を、同型を除いてすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pi_1(\mathbb{R}P^2) \cong \mathbb{Z}/2\mathbb{Z}" /> の部分群は、<InlineMath math="1" /> と全体の 2 つである。Theorem 7.3-1 により、基点つきの弧状連結な被覆空間は、2 つの同型類をもつ。部分群 <InlineMath math="1" /> には 2 重被覆 <InlineMath math="S^2 \to \mathbb{R}P^2" />（<InlineMath math="S^2" /> は単連結）が、全体には恒等写像が対応する。したがって、弧状連結な被覆空間は、<InlineMath math="S^2 \to \mathbb{R}P^2" /> と恒等写像の 2 つである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>被覆写像 <InlineMath math="q : T^2 \to T^2" />、<InlineMath math="q(z, w) = (z^2, w)" /> の葉の数と、被覆変換群を求め、<InlineMath math="q_*\pi_1(T^2) \subset \mathbb{Z}^2" /> を決定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q = p_2 \times \mathrm{id}" /> は、被覆写像 <InlineMath math="p_2" /> と恒等写像の直積であるから、被覆写像である。<InlineMath math="q^{-1}(1, 1) = \{(\pm 1, 1)\}" /> で、2 重被覆である。</p>
                        <p className="mt-4"><InlineMath math="\pi_1(T^2) = \mathbb{Z}^2" /> で、<InlineMath math="q_*(m, n) = (2m, n)" /> であるから、<InlineMath math="H = q_*\pi_1(T^2) = 2\mathbb{Z} \times \mathbb{Z}" /> で、指数は <InlineMath math="2" /> である。<InlineMath math="\mathbb{Z}^2" /> は可換であるから <InlineMath math="H" /> は正規で、<InlineMath math="\mathrm{Deck}(q) \cong \mathbb{Z}^2/H \cong \mathbb{Z}/2\mathbb{Z}" /> である（Theorem 7.1-2）。実際、<InlineMath math="(z, w) \mapsto (-z, w)" /> が非自明な被覆変換である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="p : S^n \to \mathbb{R}P^n" />（<InlineMath math="n \geqq 2" />）について、<InlineMath math="e_1 = -e_0" /> を満たす <InlineMath math="e_0, e_1 \in S^n" /> に対し、<InlineMath math="e_0" /> を <InlineMath math="e_1" /> に送る被覆変換が存在することを、次の2通りで示せ。(a) <InlineMath math="E" /> が弧状連結かつ局所弧状連結である被覆写像 <InlineMath math="p : E \to X" /> と <InlineMath math="e_0, e_1 \in p^{-1}(x_0)" /> について、<InlineMath math="e_0" /> を <InlineMath math="e_1" /> に送る被覆変換が存在するための必要十分条件は <InlineMath math="p_*\pi_1(E, e_0) = p_*\pi_1(E, e_1)" /> である、という判定法を使う（Theorem 7.1-1）。(b) 被覆変換を具体的に構成する。</p>
                    <ExerciseSolution>
                        <p>条件の確認：<InlineMath math="S^n" />（<InlineMath math="n\ge2" />）は弧状連結かつ局所弧状連結で、単連結であるから、<InlineMath math="p_*\pi_1(S^n, e_0) = p_*\pi_1(S^n, e_1) = 1" /> で、一致する。したがって存在する。</p>
                        <p className="mt-4">具体的な構成：<InlineMath math="\varphi(x) = -x" /> は、同相写像で、<InlineMath math="p(-x) = p(x)" /> であるから被覆変換で、<InlineMath math="\varphi(e_0) = -e_0 = e_1" /> を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>被覆写像 <InlineMath math="p : E \to X" /> において、<InlineMath math="E" /> は弧状連結、<InlineMath math="\pi_1(X, x_0)" /> は可換群であるとする。<InlineMath math="p" /> は正規被覆であることを示せ。</p>
                    <ExerciseSolution>
                        <p>可換群の部分群は、すべて正規部分群であるから、<InlineMath math="H = p_*\pi_1(E, e_0)" /> は <InlineMath math="\pi_1(X, x_0)" /> の正規部分群である。Theorem 7.1-2 により、<InlineMath math="p" /> は正規被覆である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="p : E \to X" /> を、弧状連結な <InlineMath math="E" /> をもつ被覆写像とする。被覆変換群の位数が、被覆の葉の数以下であることを証明せよ。また、等号が成り立つための条件を、<InlineMath math="p" /> の性質として述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e_0 \in E" />、<InlineMath math="x_0 = p(e_0)" /> とし、<InlineMath math="\Lambda : \mathrm{Deck}(p) \to p^{-1}(x_0)" />、<InlineMath math="\varphi \mapsto \varphi(e_0)" /> を考える。<InlineMath math="p(\varphi(e_0)) = p(e_0) = x_0" /> であるから、これはファイバーへの写像で、Proposition 7.1-1 により単射である。したがって <InlineMath math="|\mathrm{Deck}(p)| \leqq |p^{-1}(x_0)|" /> で、右辺は葉の数である。</p>
                        <p className="mt-4">等号は、<InlineMath math="\Lambda" /> が全射、すなわち、<InlineMath math="e_0" /> をファイバーの任意の点に送る被覆変換が存在することと同値である。これは、<InlineMath math="p" /> が正規被覆であることの定義である（Definition 7.1-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="p : \tilde{X} \to X" /> が、普遍被覆（<InlineMath math="\tilde{X}" /> は単連結）ならば、<InlineMath math="X" /> は半局所単連結であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in X" /> とし、<InlineMath math="p" /> に関して均等に被覆される開近傍 <InlineMath math="U" /> と、<InlineMath math="x" /> 上の点 <InlineMath math="\tilde{x}" /> を含む葉 <InlineMath math="V" /> をとる。<InlineMath math="p|_V : V \to U" /> は同相である。</p>
                        <p className="mt-4"><InlineMath math="\gamma" /> を <InlineMath math="U" /> の中の <InlineMath math="x" /> のループとする。<InlineMath math="\tilde{\gamma} = (p|_V)^{-1} \circ \gamma" /> は、<InlineMath math="\tilde{X}" /> の <InlineMath math="\tilde{x}" /> のループで、<InlineMath math="p \circ \tilde{\gamma} = \gamma" /> である。<InlineMath math="\tilde{X}" /> は単連結であるから、<InlineMath math="\tilde{\gamma} \simeq_p c_{\tilde{x}}" /> で、<InlineMath math="p" /> を合成して <InlineMath math="\gamma \simeq_p c_x" />（<InlineMath math="X" /> の中で）を得る。したがって、<InlineMath math="\pi_1(U, x) \to \pi_1(X, x)" /> は自明で、<InlineMath math="X" /> は半局所単連結である（Definition 7.2-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="m, n \geqq 1" /> とする。連続写像 <InlineMath math="q : S^1 \to S^1" /> で <InlineMath math="p_m \circ q = p_n" />、<InlineMath math="q(1) = 1" /> を満たすものが存在するための必要十分条件は、<InlineMath math="m" /> が <InlineMath math="n" /> を割り切ることであることを証明せよ。ただし <InlineMath math="p_k(z) = z^k" /> とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^1" /> は弧状連結かつ局所弧状連結で、<InlineMath math="p_m" /> は被覆写像である。<InlineMath math="(p_n)_*\pi_1(S^1) = n\mathbb{Z}" />、<InlineMath math="(p_m)_*\pi_1(S^1) = m\mathbb{Z}" /> であるから（Example 7.3-2）、Theorem 6.3-1 により、<InlineMath math="p_n" /> の <InlineMath math="p_m" /> に関する持ち上げ <InlineMath math="q" />（<InlineMath math="q(1) = 1" />）が存在するための必要十分条件は <InlineMath math="n\mathbb{Z} \subset m\mathbb{Z}" /> である。</p>
                        <p className="mt-4"><InlineMath math="n\mathbb{Z} \subset m\mathbb{Z}" /> は <InlineMath math="n \in m\mathbb{Z}" />、すなわち <InlineMath math="m \mid n" /> と同値である。このとき <InlineMath math="n = ml" /> として、<InlineMath math="q(z) = z^l" /> は条件を満たし、持ち上げの一意性（Theorem 6.3-1）により、これが唯一の <InlineMath math="q" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
