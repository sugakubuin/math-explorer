import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_21_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>再帰的可算集合の定義を述べ、それと同値な条件を1つ挙げよ。</p>
                    <ExerciseSolution>
                        <p>ある部分再帰関数の定義域であること。同値な条件の例は、原始再帰的述語 <InlineMath math="R" /> により <InlineMath math="x \in A \iff \exists s \, R(x, s)" /> と書けることである（Theorem 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p>ライスの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>指数集合（同じ関数を計算する番号を区別しない集合）<InlineMath math="A" /> が、空でも <InlineMath math="\mathbb{N}" /> 全体でもなければ、<InlineMath math="A" /> は再帰的でない（Theorem 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="\Sigma_2" /> 集合の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>再帰的な述語 <InlineMath math="R" /> により、次の形で表せる集合である。</p>
                        <BlockMath math="x \in A \iff \exists y_1 \, \forall y_2 \, R(x, y_1, y_2)" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="A = \{ e : \varphi_e(0) \downarrow \}" /> は再帰的可算だが再帰的でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e \in A \iff \exists s \, T_1(e, 0, s)" /> なので <InlineMath math="A" /> は再帰的可算である。<InlineMath math="A" /> は指数集合で、<InlineMath math="0" /> で停止する関数の番号は属し、どこでも定義されない関数の番号は属さないので、空でも全体でもない。ライスの定理により再帰的でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="E = \{ e : W_e = \emptyset \}" /> は再帰的可算でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>補集合 <InlineMath math="\{ e : W_e \neq \emptyset \}" /> は再帰的可算である（Example 2.2-4）。<InlineMath math="E" /> は非自明な指数集合なので再帰的でない。<InlineMath math="E" /> も再帰的可算だとすると、ポストの定理により <InlineMath math="E" /> は再帰的になる。よって <InlineMath math="E" /> は再帰的可算でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="A \leq_m B" /> ならば補集合について <InlineMath math="\overline{A} \leq_m \overline{B}" /> であることを示し、<InlineMath math="K \leq_m \overline{K}" /> でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>簡約の関数 <InlineMath math="f" /> について <InlineMath math="x \in A \iff f(x) \in B" /> だから、両辺を否定すれば同じ <InlineMath math="f" /> が <InlineMath math="\overline{A} \leq_m \overline{B}" /> を与える。<InlineMath math="K \leq_m \overline{K}" /> とすると <InlineMath math="\overline{K} \leq_m K" /> となる。<InlineMath math="K" /> は再帰的可算なので <InlineMath math="\overline{K}" /> も再帰的可算になり、ポストの定理により <InlineMath math="K" /> が再帰的となって矛盾する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="\{ e : W_e \text{ has at least two elements} \}" /> が <InlineMath math="\Sigma_1" /> 集合であることを示せ。</p>
                    <ExerciseSolution>
                        <p>所属は次の条件と同値である。</p>
                        <BlockMath math="\exists x, y, s, t \, (x \neq y \land T_1(e, x, s) \land T_1(e, y, t))" />
                        <p className="mt-2">カッコ内は原始再帰的で、存在量化子は組をとって1つにまとめられるので <InlineMath math="\Sigma_1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="A = \{ x : \varphi_x(x) = 0 \}" /> と <InlineMath math="B = \{ x : \varphi_x(x) = 1 \}" /> は互いに素な再帰的可算集合だが、<InlineMath math="A \subseteq C" /> かつ <InlineMath math="C \cap B = \emptyset" /> をみたす再帰的集合 <InlineMath math="C" /> は存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>2つの集合が互いに素で再帰的可算であることは、定義から明らかに従う（<InlineMath math="\varphi_x(x)" /> を実行し、値が <InlineMath math="0" /> または <InlineMath math="1" /> なら受理する）。そのような <InlineMath math="C" /> があるとする。<InlineMath math="x \in C" /> なら <InlineMath math="1" />、そうでなければ <InlineMath math="0" /> をとる全域の再帰関数の番号を <InlineMath math="e" /> とする。<InlineMath math="e \in C" /> なら <InlineMath math="\varphi_e(e) = 1" /> なので <InlineMath math="e \in B" /> となり、<InlineMath math="C \cap B = \emptyset" /> に反する。<InlineMath math="e \notin C" /> なら <InlineMath math="\varphi_e(e) = 0" /> なので <InlineMath math="e \in A \subseteq C" /> となり矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="W_e = \{ e, e + 1 \}" /> となる番号 <InlineMath math="e" /> があることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y = x" /> または <InlineMath math="y = x + 1" /> のとき <InlineMath math="0" />、それ以外で定義されない2変数の部分関数は部分再帰的である。パラメータ定理により、その第2引数 <InlineMath math="y" /> についての番号を返す原始再帰関数 <InlineMath math="f" /> があり、<InlineMath math="W_{f(x)} = \{ x, x + 1 \}" /> となる。再帰定理により <InlineMath math="\varphi_e = \varphi_{f(e)}" /> となる <InlineMath math="e" /> があり、<InlineMath math="W_e = W_{f(e)} = \{ e, e + 1 \}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="\mathrm{Fin} = \{ e : W_e \text{ is finite} \}" /> は <InlineMath math="\Sigma_2" /> の中で <InlineMath math="m" /> 完全であることを示せ。</p>
                    <ExerciseSolution>
                        <p>Example 2.6-1 により <InlineMath math="\mathrm{Fin} \in \Sigma_2" /> である。<InlineMath math="A \in \Sigma_2" /> を <InlineMath math="x \in A \iff \exists y \, \forall z \, R(x, y, z)" /> と書く。<InlineMath math="n" /> を入力とし、すべての <InlineMath math="y \leq n" /> について <InlineMath math="\neg R(x, y, z)" /> となる <InlineMath math="z" /> を順に探し、全部見つかれば停止する手順を考える。パラメータ定理により、その番号 <InlineMath math="r(x)" /> は <InlineMath math="x" /> の再帰関数である。<InlineMath math="x \in A" /> なら、ある <InlineMath math="y_0" /> で <InlineMath math="R(x, y_0, z)" /> がすべての <InlineMath math="z" /> で成り立つので、<InlineMath math="n \geq y_0" /> では停止せず <InlineMath math="W_{r(x)}" /> は有限である。<InlineMath math="x \notin A" /> なら、どの <InlineMath math="y" /> にも反例の <InlineMath math="z" /> があるので、すべての <InlineMath math="n" /> で停止し <InlineMath math="W_{r(x)}" /> は無限である。よって <InlineMath math="A \leq_m \mathrm{Fin}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
