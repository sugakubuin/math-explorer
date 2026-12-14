import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_13_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>標数が <InlineMath math="2" /> でない代数閉体上の <InlineMath math="\mathbb{P}^1" /> で、<InlineMath math="f = (t^2 - 1)/t^3" /> の主除数を求め、次数が <InlineMath math="0" /> であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>零点は <InlineMath math="t = \pm 1" />（位数 <InlineMath math="1" /> ずつ）、極は <InlineMath math="t = 0" />（位数 <InlineMath math="3" />）である。<InlineMath math="s = 1/t" /> とすると <InlineMath math="f = s (1 - s^2)" /> なので、<InlineMath math="\infty" /> で位数 <InlineMath math="1" /> の零点をもつ。よって次の通りで、次数は <InlineMath math="1 + 1 + 1 - 3 = 0" /> である。</p>
                        <BlockMath math="\begin{aligned} \mathrm{div}(f) &= [1] + [-1] \\ &\quad + [\infty] - 3 [0] \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={2}>
                    <p>代数閉体上の曲線 <InlineMath math="y = x^3" /> と直線 <InlineMath math="y = 0" /> の原点での局所交点数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{O}/(y - x^3, y) \cong k[x]_{(x)}/(x^3)" /> の次元は <InlineMath math="3" /> なので、交点数は <InlineMath math="3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={3}>
                    <p>非特異射影曲線 <InlineMath math="\mathbb{P}^1" /> の種数が <InlineMath math="0" /> であることを使い、次数 <InlineMath math="d \geq -1" /> の除数 <InlineMath math="D" /> の <InlineMath math="\ell(D)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g = 0" /> なので、<InlineMath math="\deg D > 2 g - 2 = -2" /> なら <InlineMath math="\ell(D) = \deg D + 1 - g" /> である。よって <InlineMath math="\ell(D) = d + 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p>円錐曲線 <InlineMath math="Y Z = X^2" /> と直線 <InlineMath math="Y = 0" /> の交点と交点数を求め、ベズーの定理を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y = 0" /> なら <InlineMath math="X^2 = 0" /> なので、交点は <InlineMath math="(0 : 0 : 1)" /> の 1 点である。<InlineMath math="Z = 1" /> とすると <InlineMath math="\mathcal{O}/(y - x^2, y) \cong k[x]_{(x)}/(x^2)" /> で交点数は <InlineMath math="2" /> である。次数の積 <InlineMath math="2 \cdot 1 = 2" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={5}>
                    <p>標数が <InlineMath math="d" /> を割らない代数閉体上のフェルマー曲線 <InlineMath math="X^d + Y^d + Z^d = 0" />（<InlineMath math="d \geq 1" />）が非特異であることを示せ。</p>
                    <ExerciseSolution>
                        <p>偏微分は <InlineMath math="(d X^{d-1}, d Y^{d-1}, d Z^{d-1})" /> で、<InlineMath math="d \neq 0" /> である。<InlineMath math="d \geq 2" /> でこれらがすべて <InlineMath math="0" /> なら <InlineMath math="X = Y = Z = 0" /> となり、射影平面の点がない。<InlineMath math="d = 1" /> では定数 <InlineMath math="1" /> なので <InlineMath math="0" /> でない。よって偏微分の組はどの点でも <InlineMath math="0" /> でない。</p>
                        <p className="mt-2">また定義式 <InlineMath math="F" /> は既約である。<InlineMath math="F = G H" />（<InlineMath math="G" />、<InlineMath math="H" /> は定数でない）なら、ベズーの定理より <InlineMath math="V(G)" /> と <InlineMath math="V(H)" /> は交点をもち（共通因子があるときは明らか）、そこで <InlineMath math="F" /> の偏微分がすべて <InlineMath math="0" /> になるからである。したがって非特異な曲線である（Theorem 5.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={6}>
                    <p>標数が <InlineMath math="2" /> でない代数閉体上の楕円曲線 <InlineMath math="y^2 = x^3 - x" /> の射影閉包で、<InlineMath math="x" /> と <InlineMath math="y" /> の主除数を求めよ。</p>
                    <ExerciseSolution>
                        <p>無限遠点を <InlineMath math="O" /> とし、<InlineMath math="P_0 = (0, 0)" />、<InlineMath math="P_1 = (1, 0)" />、<InlineMath math="P_{-1} = (-1, 0)" /> とする。<InlineMath math="x" /> は <InlineMath math="O" /> で位数 <InlineMath math="-2" />、零点は <InlineMath math="P_0" /> だけなので、次数公式より <InlineMath math="\mathrm{div}(x) = 2 P_0 - 2 O" /> である。<InlineMath math="y" /> は <InlineMath math="O" /> で位数 <InlineMath math="-3" /> で、零点は 3 点 <InlineMath math="P_0, P_1, P_{-1}" /> である。次数が <InlineMath math="3" /> なので各点の位数は <InlineMath math="1" /> で、次の通りである。</p>
                        <BlockMath math="\begin{aligned} \mathrm{div}(y) &= P_0 + P_1 \\ &\quad + P_{-1} - 3 O \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={7}>
                    <p>種数 <InlineMath math="1" /> の非特異射影曲線の任意の点 <InlineMath math="P" /> について、<InlineMath math="\ell(P) = 1" /> であることを示し、<InlineMath math="P" /> にだけ 1 位の極をもつ関数がないことを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g = 1" /> では <InlineMath math="\deg P = 1 > 2 g - 2 = 0" /> なので、<InlineMath math="\ell(P) = 1 + 1 - 1 = 1" /> である。定数は <InlineMath math="L(P)" /> に入るので、<InlineMath math="L(P) = k" /> である。よって <InlineMath math="P" /> にだけ 1 位の極をもつ関数はない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>代数閉体上の斉次多項式 <InlineMath math="F" />（次数 <InlineMath math="\geq 1" />）で、<InlineMath math="V(F) \subset \mathbb{P}^2" /> のどの点でも偏微分の組が <InlineMath math="0" /> でないならば、<InlineMath math="F" /> は既約であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = G H" />（<InlineMath math="G" />、<InlineMath math="H" /> は次数 <InlineMath math="1" /> 以上の斉次式）とする。<InlineMath math="V(G) \cap V(H)" /> が空でないことを示す。<InlineMath math="G" /> と <InlineMath math="H" /> に共通因子 <InlineMath math="M" />（次数 <InlineMath math="\geq 1" />）があれば、<InlineMath math="V(M)" /> は空でなく、<InlineMath math="V(G) \cap V(H)" /> に含まれる。共通因子がなければ、ベズーの定理の交点数の和は <InlineMath math="\deg G \cdot \deg H \geq 1" /> なので、交点がある。</p>
                        <p className="mt-2">交点 <InlineMath math="P" /> では <InlineMath math="G(P) = H(P) = 0" /> なので、<InlineMath math="F_X = G_X H + G H_X" /> などはすべて <InlineMath math="P" /> で <InlineMath math="0" /> になる。また <InlineMath math="F(P) = 0" /> である。これは仮定に反するので、<InlineMath math="F" /> は既約である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={9}>
                    <p>種数 <InlineMath math="g \geq 1" /> の非特異射影曲線の相異なる 2 点 <InlineMath math="P" />、<InlineMath math="Q" /> は、除数として線形同値でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P \sim Q" /> とすると、<InlineMath math="\mathrm{div}(f) = Q - P" /> となる <InlineMath math="f" /> がある。<InlineMath math="P \neq Q" /> なので <InlineMath math="f" /> は定数でなく、極は <InlineMath math="P" /> の 1 位だけである。次数公式より <InlineMath math="[K : k(f)] = 1" /> で、<InlineMath math="K = k(f)" /> は有理関数体である。非特異射影曲線は関数体で決まるので、<InlineMath math="C \cong \mathbb{P}^1" /> となる。<InlineMath math="\mathbb{P}^1" /> の種数は <InlineMath math="0" /> なので、<InlineMath math="g \geq 1" /> に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={10}>
                    <p>非特異射影曲線 <InlineMath math="C" />（種数 <InlineMath math="g \geq 1" />）と点 <InlineMath math="P" /> について、<InlineMath math="n \geq 1" /> のうち、<InlineMath math="P" /> にだけ位数 <InlineMath math="n" /> の極をもつ関数が存在しないものを空隙という。空隙はちょうど <InlineMath math="g" /> 個で、すべて <InlineMath math="2g - 1" /> 以下であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d_n = \ell(n P) - \ell((n-1) P)" /> は <InlineMath math="0" /> か <InlineMath math="1" /> である。<InlineMath math="P" /> にだけ位数ちょうど <InlineMath math="n" /> の極をもつ関数があることと、<InlineMath math="d_n = 1" /> は同じである。</p>
                        <p className="mt-2"><InlineMath math="n \geq 2g" /> なら <InlineMath math="n - 1 > 2g - 2" /> なので、<InlineMath math="\ell((n-1)P) = n - g" />、<InlineMath math="\ell(nP) = n + 1 - g" /> で <InlineMath math="d_n = 1" /> となり、空隙でない。</p>
                        <p className="mt-2">また <InlineMath math="2g - 1 > 2g - 2" /> より <InlineMath math="\ell((2g-1)P) = g" /> で、<InlineMath math="\ell(0) = 1" /> なので、<InlineMath math="d_1 + \cdots + d_{2g-1} = g - 1" /> である。よって <InlineMath math="1" /> から <InlineMath math="2g - 1" /> のうち <InlineMath math="d_n = 0" /> の個数は <InlineMath math="(2g - 1) - (g - 1) = g" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
