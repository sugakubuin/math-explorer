import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_2_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>モノドロミー定理の主張を、仮定を含めて述べよ。</p>
                    <ExerciseSolution>
                        <p>領域 <InlineMath math="D" /> の点 <InlineMath math="a" /> の関数要素が、<InlineMath math="a" /> を始点とする <InlineMath math="D" /> 内のすべての曲線に沿って解析接続できるとする。<InlineMath math="D" /> 内で端点を固定してホモトピックな2つの曲線に沿う接続は、終点の近傍で一致する（Theorem 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>被覆写像の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>連続な全射 <InlineMath math="p : \widetilde{X} \to X" /> で、各点 <InlineMath math="x \in X" /> が開近傍 <InlineMath math="U" /> をもち、<InlineMath math="p^{-1}(U)" /> が互いに交わらない開集合の和で、その各々が <InlineMath math="p" /> により <InlineMath math="U" /> に同相に写るものである（Definition 2.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>点 <InlineMath math="a" /> における正則関数の芽とは何かを述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a" /> の近傍で定義された正則関数を、<InlineMath math="a" /> のある近傍で一致するとき同値とみなした同値類である（Definition 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="D = \mathbb{C} \setminus \{0\}" /> の正の向きの単位円を <InlineMath math="\sigma" /> とする。<InlineMath math="1" /> の近くの <InlineMath math="z^{1/4}" /> の分枝 <InlineMath math="g_0" />（<InlineMath math="g_0(1) = 1" />）に対し、<InlineMath math="\sigma" /> を6周接続した結果の <InlineMath math="1" /> での値を求めよ。</p>
                    <ExerciseSolution>
                        <p>1周で値は <InlineMath math="e^{2\pi i/4} = i" /> 倍になる（Example 2.1-3 と同様）。6周では <InlineMath math="i^6 = -1" /> 倍なので、値は <InlineMath math="-1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="f(z) = z^2 + 1" /> の平方根が一価な正則関数として定まる単連結領域の例を1つ挙げ、理由を述べよ。</p>
                    <ExerciseSolution>
                        <p>上半平面から虚軸の <InlineMath math="\{iy : y \ge 1\}" /> を除いた領域、あるいは単位円板 <InlineMath math="\mathbb{D}" /> がある。<InlineMath math="\mathbb{D}" /> では <InlineMath math="z^2 + 1" /> の零点 <InlineMath math="\pm i" /> が含まれないので <InlineMath math="f" /> は零点をもたず、<InlineMath math="\mathbb{D}" /> は単連結だから Corollary 2.1-2 より平方根が存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="p(z) = z^3" /> を <InlineMath math="\mathbb{C} \setminus \{0\}" /> から自身への写像と見る。被覆変換をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>被覆変換 <InlineMath math="\varphi" /> は <InlineMath math="\varphi(z)^3 = z^3" /> を満たす。<InlineMath math="\varphi(z)/z" /> は1の3乗根に値をとる連続関数で、定義域が連結だから定数である。よって</p>
                        <BlockMath math="\varphi(z) = \omega^k z \qquad (k = 0, 1, 2)" />
                        <p>である（<InlineMath math="\omega = e^{2\pi i/3}" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="\sqrt{z}" /> のリーマン面の成分 <InlineMath math="X" /> で、<InlineMath math="F" /> が単射であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> の点は、点 <InlineMath math="a \ne 0" /> における芽 <InlineMath math="g" /> で <InlineMath math="g(z)^2 = z" /> を満たすものである。<InlineMath math="F([g]_a) = b" /> ならば <InlineMath math="a = b^2" /> で、<InlineMath math="a" /> における平方根の芽は値 <InlineMath math="b" /> で一意に定まる。よって <InlineMath math="F" /> は単射で、像は <InlineMath math="\mathbb{C} \setminus \{0\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="D" /> を単連結領域、<InlineMath math="u" /> を <InlineMath math="D" /> 上の実数値調和関数とする。<InlineMath math="u" /> を実部にもつ正則関数が <InlineMath math="D" /> 全体で存在することを、モノドロミー定理の系を用いて証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u" /> は調和なので、<InlineMath math="\phi = u_x - iu_y" /> はコーシー＝リーマンの方程式を満たし正則である。<InlineMath math="a \in D" /> の近くで <InlineMath math="\phi" /> の原始関数 <InlineMath math="f" /> で <InlineMath math="f(a) = u(a)" /> となるものをとる。<InlineMath math="D" /> の各点の円板には <InlineMath math="\phi" /> の原始関数があり、定数を調整してつなげられるので、<InlineMath math="f" /> はすべての曲線に沿って接続できる。Corollary 2.1-1 より <InlineMath math="F \in \mathcal{O}(D)" /> が得られる。<InlineMath math="(\mathrm{Re}\,F)_x = \mathrm{Re}\,\phi = u_x" />、<InlineMath math="(\mathrm{Re}\,F)_y = -\mathrm{Im}\,\phi = u_y" /> で、<InlineMath math="a" /> で一致するから <InlineMath math="\mathrm{Re}\,F = u" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>整関数 <InlineMath math="f" /> が零点をもたず、すべての <InlineMath math="z" /> で <InlineMath math="f(z+1) = f(z)" /> を満たすとする。<InlineMath math="f = e^g" /> となる整関数 <InlineMath math="g" /> は、ある整数 <InlineMath math="m" /> に対して <InlineMath math="g(z+1) = g(z) + 2\pi im" /> を満たすことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{C}" /> は単連結だから Corollary 2.1-2 より <InlineMath math="f = e^g" /> となる整関数 <InlineMath math="g" /> がある。周期性より</p>
                        <BlockMath math="e^{g(z+1) - g(z)} = \frac{f(z+1)}{f(z)} = 1" />
                        <p>である。<InlineMath math="g(z+1) - g(z)" /> は離散集合 <InlineMath math="2\pi i\mathbb{Z}" /> に値をとる連続関数で、<InlineMath math="\mathbb{C}" /> は連結だから定数 <InlineMath math="2\pi im" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>被覆写像 <InlineMath math="p : \widetilde{X} \to X" /> の被覆変換が、<InlineMath math="\widetilde{X}" /> が連結のとき1点で固定点をもてば恒等写像であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi(x_1) = x_1" /> とし、<InlineMath math="E = \{x : \varphi(x) = x\}" /> とする。<InlineMath math="\widetilde{X}" /> の道 <InlineMath math="\alpha" /> で <InlineMath math="x_1" /> から任意の点 <InlineMath math="x" /> へ向かうもの（被覆空間は局所弧状連結とする）をとる。<InlineMath math="\alpha" /> と <InlineMath math="\varphi \circ \alpha" /> はともに <InlineMath math="p \circ \alpha" /> の持ち上げで、始点は <InlineMath math="x_1" /> である。Theorem 2.2-1 の一意性より両者は一致し、終点を比べて <InlineMath math="\varphi(x) = x" /> を得る。よって <InlineMath math="\varphi" /> は恒等写像である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
