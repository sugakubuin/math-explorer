import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_11_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>ベクトル空間 <InlineMath math="V" /> の基底 <InlineMath math="v_1, \ldots, v_n" /> の双対基底の定義を述べよ。また <InlineMath math="\mathbb{R}^2" /> の基底 <InlineMath math="v_1 = (1, 2)" />、<InlineMath math="v_2 = (1, 3)" /> の双対基底 <InlineMath math="v^1, v^2" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v^i(v_j) = \delta^i_j" />（<InlineMath math="1 \leq i, j \leq n" />）を満たす線形形式 <InlineMath math="v^1, \ldots, v^n \in V^*" /> を双対基底という（Definition 1.1-2）。</p>
                        <p className="mt-4"><InlineMath math="v^1(x, y) = ax + by" /> とおくと、<InlineMath math="v^1(v_1) = a + 2b = 1" />、<InlineMath math="v^1(v_2) = a + 3b = 0" /> より <InlineMath math="b = -1" />、<InlineMath math="a = 3" /> である。同様に <InlineMath math="v^2(x, y) = cx + dy" /> とおくと、<InlineMath math="c + 2d = 0" />、<InlineMath math="c + 3d = 1" /> より <InlineMath math="d = 1" />、<InlineMath math="c = -2" /> である。よって</p>
                        <BlockMath math="v^1(x, y) = 3x - y, \qquad v^2(x, y) = -2x + y" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>二重双対空間 <InlineMath math="V^{**}" /> と評価写像 <InlineMath math="\iota_V : V \to V^{**}" /> の定義を述べよ。また <InlineMath math="v = (2, -1) \in \mathbb{R}^2" /> について、<InlineMath math="\iota_V(v)" /> の <InlineMath math="3e^1 + e^2" /> での値を求めよ。ここで <InlineMath math="e^1, e^2" /> は標準基底の双対基底である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V^{**} = (V^*)^*" /> であり、<InlineMath math="v \in V" /> に対し <InlineMath math="\mathrm{ev}_v(\varphi) = \varphi(v)" />（<InlineMath math="\varphi \in V^*" />）で定まる <InlineMath math="\mathrm{ev}_v \in V^{**}" /> を対応させる写像 <InlineMath math="\iota_V(v) = \mathrm{ev}_v" /> を評価写像という（Definition 1.2-1）。</p>
                        <p className="mt-4">定義より</p>
                        <BlockMath math="\begin{aligned} \mathrm{ev}_v(3e^1 + e^2) &= 3e^1(v) + e^2(v) \\ &= 3 \cdot 2 + (-1) = 5 \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>線形写像 <InlineMath math="f : V \to W" /> の双対写像 <InlineMath math="f^*" /> の定義を述べよ。また <InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}^2" />、<InlineMath math="f(x, y) = (x + y, 2x - y)" /> について、<InlineMath math="f^*(e^1 - e^2)" /> を <InlineMath math="e^1, e^2" /> の一次結合で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^* : W^* \to V^*" /> は <InlineMath math="f^*(\psi) = \psi \circ f" /> で定まる線形写像である（Definition 1.3-1）。</p>
                        <p className="mt-4"><InlineMath math="\psi = e^1 - e^2" /> とすると</p>
                        <BlockMath math="\begin{aligned} (f^*\psi)(x, y) &= (x + y) - (2x - y) \\ &= -x + 2y \end{aligned}" />
                        <p>なので、<InlineMath math="f^*(e^1 - e^2) = -e^1 + 2e^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="\mathbb{R}^2" /> の基底 <InlineMath math="v_1 = (1, 2)" />、<InlineMath math="v_2 = (1, 3)" /> の双対基底 <InlineMath math="v^1(x, y) = 3x - y" />、<InlineMath math="v^2(x, y) = -2x + y" />（問題 1.1）を用いて、線形形式 <InlineMath math="\varphi(x, y) = 2x + 5y" /> を <InlineMath math="v^1, v^2" /> の一次結合で表せ。また、得られた式の右辺を計算して <InlineMath math="\varphi" /> に戻ることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 1.1-1 より <InlineMath math="v^1, v^2" /> は <InlineMath math="(\mathbb{R}^2)^*" /> の基底で、係数は基底ベクトルでの値で与えられる：<InlineMath math="\varphi = \varphi(v_1) v^1 + \varphi(v_2) v^2" />。実際、右辺を <InlineMath math="v_j" /> で評価すると <InlineMath math="\varphi(v_j)" /> になる。</p>
                        <BlockMath math="\varphi(v_1) = 2 + 10 = 12, \qquad \varphi(v_2) = 2 + 15 = 17" />
                        <p>なので <InlineMath math="\varphi = 12v^1 + 17v^2" /> である。検算すると</p>
                        <BlockMath math="\begin{aligned} &12(3x - y) + 17(-2x + y) \\ &\quad = 36x - 12y - 34x + 17y = 2x + 5y \end{aligned}" />
                        <p>となり、<InlineMath math="\varphi" /> に戻る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\mathbb{R}^2" /> の新しい基底を <InlineMath math="e'_1 = e_1 + e_2" />、<InlineMath math="e'_2 = e_1 + 2e_2" /> とする。</p>
                    <p className="mt-2">(1) 双対基底 <InlineMath math="e'^1, e'^2" /> を <InlineMath math="e^1, e^2" /> の一次結合で表せ。</p>
                    <p className="mt-2">(2) <InlineMath math="v = (3, 5)" /> と <InlineMath math="\varphi = e^1 + e^2" /> の新しい基底に関する成分を求め、<InlineMath math="\varphi(v)" /> がどちらの成分で計算しても同じ値になることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) 変換行列は <InlineMath math="P = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}" />（<InlineMath math="\det P = 1" />）で、<InlineMath math="Q = P^{-1} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}" /> である。Proposition 1.1-1 の <InlineMath math="\displaystyle e'^i = \sum_j Q^i{}_j e^j" /> より</p>
                        <BlockMath math="e'^1 = 2e^1 - e^2, \qquad e'^2 = -e^1 + e^2" />
                        <p>である。検算：<InlineMath math="e'^1(e'_1) = 2 - 1 = 1" />、<InlineMath math="e'^1(e'_2) = 2 - 2 = 0" />、<InlineMath math="e'^2(e'_1) = 0" />、<InlineMath math="e'^2(e'_2) = -1 + 2 = 1" />。</p>
                        <p className="mt-4">(2) Proposition 1.1-1 より、ベクトルの成分は <InlineMath math="Q" /> で、線形形式の成分は <InlineMath math="P" /> で変わる。</p>
                        <BlockMath math="\begin{aligned} v' &= Q \begin{pmatrix} 3 \\ 5 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}, \\ (\varphi'_1, \varphi'_2) &= (1, 1) P = (2, 3) \end{aligned}" />
                        <p>である（実際 <InlineMath math="e'_1 + 2e'_2 = (3, 5)" />、<InlineMath math="\varphi(e'_1) = 2" />、<InlineMath math="\varphi(e'_2) = 3" />）。<InlineMath math="\varphi(v)" /> は、元の成分では <InlineMath math="1 \cdot 3 + 1 \cdot 5 = 8" />、新しい成分では <InlineMath math="2 \cdot 1 + 3 \cdot 2 = 8" /> で一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="\mathbb{R}^3" /> の部分空間 <InlineMath math="U" /> を <InlineMath math="(1, 1, 0)" /> と <InlineMath math="(0, 1, 1)" /> で張られる部分空間とする。零化空間 <InlineMath math="U^0 = \{\varphi \in (\mathbb{R}^3)^* \mid \varphi(u) = 0 \ (u \in U)\}" /> の基底を求め、<InlineMath math="\dim U + \dim U^0 = 3" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi = ae^1 + be^2 + ce^3" /> とする。<InlineMath math="\varphi" /> は線形なので、<InlineMath math="\varphi \in U^0" /> は生成元で <InlineMath math="0" /> になることと同値であり（Definition 1.3-2）、</p>
                        <BlockMath math="a + b = 0, \qquad b + c = 0" />
                        <p>となる。よって <InlineMath math="(a, b, c) = t(1, -1, 1)" /> で、<InlineMath math="U^0" /> の基底は <InlineMath math="e^1 - e^2 + e^3" /> である。<InlineMath math="(1, 1, 0)" /> と <InlineMath math="(0, 1, 1)" /> は一次独立なので <InlineMath math="\dim U = 2" /> であり、<InlineMath math="\dim U + \dim U^0 = 2 + 1 = 3" /> となって Proposition 1.3-2 と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="f : \mathbb{R}^3 \to \mathbb{R}^2" /> を <InlineMath math="f(x, y, z) = (x + 2y + 3z,\ 2x + 4y + 6z)" /> とする。<InlineMath math="\ker f^*" /> と <InlineMath math="\mathrm{rank}\, f^*" /> を求め、<InlineMath math="\ker f^* = (\mathrm{Im}\, f)^0" /> と <InlineMath math="\mathrm{rank}\, f^* = \mathrm{rank}\, f" /> が成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>表現行列は <InlineMath math="A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \end{pmatrix}" /> である。<InlineMath math="\mathbb{R}^2" /> の双対基底を <InlineMath math="f^1, f^2" /> とすると、Theorem 1.3-1 より <InlineMath math="\psi = af^1 + bf^2" /> の像の成分は</p>
                        <BlockMath math="A^{\mathsf{T}} \begin{pmatrix} a \\ b \end{pmatrix} = (a + 2b) \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}" />
                        <p>である。よって <InlineMath math="\ker f^* = \{af^1 + bf^2 \mid a + 2b = 0\}" /> は <InlineMath math="-2f^1 + f^2" /> で張られ、<InlineMath math="\mathrm{Im}\, f^*" /> は <InlineMath math="e^1 + 2e^2 + 3e^3" /> で張られるので <InlineMath math="\mathrm{rank}\, f^* = 1" /> である。</p>
                        <p className="mt-4">一方 <InlineMath math="f(x, y, z) = (x + 2y + 3z)(1, 2)" /> なので <InlineMath math="\mathrm{Im}\, f" /> は <InlineMath math="(1, 2)" /> で張られ、<InlineMath math="\mathrm{rank}\, f = 1" /> である。<InlineMath math="(\mathrm{Im}\, f)^0" /> は <InlineMath math="\psi(1, 2) = a + 2b = 0" /> で定まり、<InlineMath math="\ker f^*" /> と一致する。以上は Theorem 1.3-2 の主張の通りである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="V" /> を有限次元ベクトル空間とし、<InlineMath math="\varphi, \varphi_1, \ldots, \varphi_k \in V^*" /> とする。<InlineMath math="\varphi" /> が <InlineMath math="\varphi_1, \ldots, \varphi_k" /> の一次結合であるための必要十分条件は</p>
                    <BlockMath math="\ker \varphi_1 \cap \cdots \cap \ker \varphi_k \subset \ker \varphi" />
                    <p>であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>必要性：<InlineMath math="\displaystyle \varphi = \sum_i c_i \varphi_i" /> なら、すべての <InlineMath math="\varphi_i" /> が <InlineMath math="0" /> になる <InlineMath math="v" /> で <InlineMath math="\varphi(v) = 0" /> である。</p>
                        <p className="mt-4">十分性：線形写像 <InlineMath math="F : V \to K^k" />、<InlineMath math="F(v) = (\varphi_1(v), \ldots, \varphi_k(v))" /> を考えると、<InlineMath math="\displaystyle \ker F = \bigcap_i \ker \varphi_i \subset \ker \varphi" /> である。<InlineMath math="\mathrm{Im}\, F" /> 上の写像 <InlineMath math="g_0 : \mathrm{Im}\, F \to K" /> を <InlineMath math="g_0(F(v)) = \varphi(v)" /> で定める。<InlineMath math="F(v) = F(v')" /> なら <InlineMath math="v - v' \in \ker F \subset \ker \varphi" /> なので <InlineMath math="\varphi(v) = \varphi(v')" /> であり、<InlineMath math="g_0" /> は well-defined である。<InlineMath math="F" /> と <InlineMath math="\varphi" /> の線形性から <InlineMath math="g_0" /> は線形である。</p>
                        <p className="mt-4"><InlineMath math="\mathrm{Im}\, F" /> の基底を <InlineMath math="K^k" /> の基底に延長し、延長した基底ベクトルでは <InlineMath math="0" /> と定めることで、<InlineMath math="g_0" /> を線形形式 <InlineMath math="g : K^k \to K" /> に拡張できる。<InlineMath math="K^k" /> 上の線形形式は <InlineMath math="\displaystyle g(y) = \sum_i c_i y_i" /> の形なので、すべての <InlineMath math="v" /> について</p>
                        <BlockMath math="\varphi(v) = g(F(v)) = \sum_{i = 1}^{k} c_i \varphi_i(v)" />
                        <p>となり、<InlineMath math="\displaystyle \varphi = \sum_i c_i \varphi_i" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="V" /> を有限次元ベクトル空間、<InlineMath math="U" /> をその部分空間とし、<InlineMath math="\iota_V : V \to V^{**}" />、<InlineMath math="\iota_V(v)(\varphi) = \varphi(v)" /> を評価写像とする。<InlineMath math="U^0 \subset V^*" /> の零化空間を <InlineMath math="(U^0)^0 \subset V^{**}" /> とするとき、</p>
                    <BlockMath math="\iota_V(U) = (U^0)^0" />
                    <p>が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>包含 <InlineMath math="\iota_V(U) \subset (U^0)^0" />：<InlineMath math="u \in U" />、<InlineMath math="\varphi \in U^0" /> について <InlineMath math="\iota_V(u)(\varphi) = \varphi(u) = 0" /> なので、<InlineMath math="\iota_V(u)" /> は <InlineMath math="U^0" /> を零化する。</p>
                        <p className="mt-4">次元の比較：<InlineMath math="n = \dim V" /> とする。Proposition 1.3-2 を <InlineMath math="V" /> の部分空間 <InlineMath math="U" /> と、<InlineMath math="V^*" /> の部分空間 <InlineMath math="U^0" /> に適用し、<InlineMath math="\dim V^* = n" />（Theorem 1.1-1）を使うと</p>
                        <BlockMath math="\begin{aligned} \dim (U^0)^0 &= n - \dim U^0 \\ &= n - (n - \dim U) = \dim U \end{aligned}" />
                        <p>である。<InlineMath math="\iota_V" /> は単射（Proposition 1.2-1）なので <InlineMath math="\dim \iota_V(U) = \dim U" /> である。部分空間 <InlineMath math="\iota_V(U) \subset (U^0)^0" /> の次元が等しいので、両者は一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="V, W" /> を有限次元ベクトル空間、<InlineMath math="f : V \to W" /> を線形写像とする。次を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="f" /> が全射であることと、<InlineMath math="f^*" /> が単射であることは同値である。</p>
                    <p className="mt-2">(2) <InlineMath math="f" /> が単射であることと、<InlineMath math="f^*" /> が全射であることは同値である。</p>
                    <ExerciseSolution>
                        <p>(1) Theorem 1.3-2 より <InlineMath math="\ker f^* = (\mathrm{Im}\, f)^0" /> であり、Proposition 1.3-2 より <InlineMath math="\dim (\mathrm{Im}\, f)^0 = \dim W - \mathrm{rank}\, f" /> である。したがって</p>
                        <BlockMath math="\begin{aligned} f^* \text{ が単射} &\iff (\mathrm{Im}\, f)^0 = 0 \\ &\iff \mathrm{rank}\, f = \dim W \\ &\iff f \text{ が全射} \end{aligned}" />
                        <p className="mt-4">(2) 次元定理より、<InlineMath math="f" /> が単射であることは <InlineMath math="\mathrm{rank}\, f = \dim V" /> と同値である。Theorem 1.3-2 より <InlineMath math="\mathrm{rank}\, f^* = \mathrm{rank}\, f" />、Theorem 1.1-1 より <InlineMath math="\dim V^* = \dim V" /> なので</p>
                        <BlockMath math="\begin{aligned} f \text{ が単射} &\iff \mathrm{rank}\, f^* = \dim V^* \\ &\iff f^* \text{ が全射} \end{aligned}" />
                        <p>である（<InlineMath math="f^*" /> の終域は <InlineMath math="V^*" />）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
