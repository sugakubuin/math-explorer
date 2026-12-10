import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_3_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>方程式 <InlineMath math="y^2 = 4x^3 - g_2x - g_3" /> の曲線が非特異である条件を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Delta = g_2^3 - 27g_3^2 \ne 0" /> である（Proposition 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>同型 <InlineMath math="\mathbb{C}/\Lambda \to E_\Lambda" /> を式で書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z \mapsto [\wp(z) : \wp'(z) : 1]" /> で、<InlineMath math="z = 0" /> の像は無限遠点 <InlineMath math="O" /> である（Theorem 5.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>楕円曲線の <InlineMath math="n" /> 等分点の群はどのような群か。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(\mathbb{Z}/n\mathbb{Z})^2" /> に同型で、位数は <InlineMath math="n^2" /> である（Theorem 5.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="y^2 = 4x^3 - 28x + 24" /> は楕円曲線か判定し、<InlineMath math="x" /> 軸との交点を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_2 = 28" />、<InlineMath math="g_3 = -24" /> で、<InlineMath math="\Delta = 21952 - 15552 = 6400 \ne 0" /> なので楕円曲線である。<InlineMath math="4(x - 1)(x - 2)(x + 3) = 0" /> より、交点は <InlineMath math="(1,0), (2,0), (-3,0)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>曲線 <InlineMath math="y^2 = 4x^3 - 28x + 24" /> について、点 <InlineMath math="Q = (-1, 4\sqrt3)" /> が曲線上にあることを確かめ、<InlineMath math="Q + (1, 0)" /> の <InlineMath math="x" /> 座標を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="4(-1)^3 - 28(-1) + 24 = 48 = (4\sqrt3)^2" /> なので曲線上にある。直線の傾きは <InlineMath math="m = (4\sqrt3 - 0)/(-1 - 1) = -2\sqrt3" /> である。第3の交点の <InlineMath math="x" /> 座標は <InlineMath math="m^2/4 - (-1) - 1 = 3" /> で、和は折り返しだから <InlineMath math="x" /> 座標は <InlineMath math="3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="y^2 = 4x^3 - 4x" /> で、点 <InlineMath math="P = (x_0, y_0)" /> の <InlineMath math="2P" /> の <InlineMath math="x" /> 座標を <InlineMath math="x_0" /> の式で表せ（<InlineMath math="y_0 \ne 0" />）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\wp'' = 6x^2 - 2" /> なので、Corollary 5.3-2 より</p>
                        <BlockMath math="x(2P) = -2x_0 + \frac{(6x_0^2 - 2)^2}{4(4x_0^3 - 4x_0)}" />
                        <p>である。整理すると <InlineMath math="(x_0^2 + 1)^2/(4x_0(x_0^2 - 1))" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="j" /> 不変量が <InlineMath math="1728" /> でも <InlineMath math="0" /> でもない楕円曲線の、<InlineMath math="O" /> を保つ自己同型をすべて述べよ。</p>
                    <ExerciseSolution>
                        <p>恒等写像と <InlineMath math="P \mapsto -P" />、すなわち <InlineMath math="(x, y) \mapsto (x, -y)" /> の2つである（Theorem 5.4-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>楕円曲線の点 <InlineMath math="P \ne O" /> について、<InlineMath math="3P = O" /> であることと、<InlineMath math="P" /> が曲線の変曲点であることが同値であると証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P" /> が変曲点であることは、<InlineMath math="P" /> での接線が曲線と <InlineMath math="P" /> で3重に交わることである。共線条件（Theorem 5.3-1）より、このとき <InlineMath math="3P = O" /> である。逆に <InlineMath math="3P = O" /> とする。<InlineMath math="P" /> での接線の3交点は <InlineMath math="P, P, R" /> で、<InlineMath math="R = -2P = P" /> となる。よって接線は <InlineMath math="P" /> で3重に交わり、<InlineMath math="P" /> は変曲点である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="\overline{\Lambda} = \Lambda" /> を満たす格子について、<InlineMath math="\Phi" /> の下で <InlineMath math="\mathbb{R}/(\Lambda \cap \mathbb{R})" /> の像は楕円曲線の実数点の成分であることを示し、それが群として円周群に同型であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\overline{\Lambda} = \Lambda" /> より <InlineMath math="\overline{\wp(z)} = \wp(\overline{z})" /> である。よって実数 <InlineMath math="z" /> では <InlineMath math="\wp, \wp'" /> は実数で、<InlineMath math="\Phi(z)" /> は実数点である。<InlineMath math="\Lambda \cap \mathbb{R} = \omega\mathbb{Z}" />（<InlineMath math="\omega > 0" />）で、<InlineMath math="\mathbb{R}/\omega\mathbb{Z}" /> はコンパクトで連結な円周群である。<InlineMath math="\Phi" /> は単射な群準同型の連続写像なので（Corollary 5.3-1）、像は <InlineMath math="O" /> を含む連結な部分群で、円周群に同型である。像は実数点の集合の中で開かつ閉なので、<InlineMath math="O" /> を含む連結成分である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="F \subset \mathbb{C}" /> 上の楕円曲線の点で、座標が <InlineMath math="F" /> に属するものと <InlineMath math="O" /> の全体 <InlineMath math="E(F)" /> は、群の部分群であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="O \in E(F)" /> である。<InlineMath math="P = (x, y) \in E(F)" /> なら <InlineMath math="-P = (x, -y) \in E(F)" /> である。<InlineMath math="P, Q \in E(F)" /> を通る直線（<InlineMath math="P = Q" /> なら接線）の係数は <InlineMath math="F" /> に属する。曲線に代入した3次方程式の係数も <InlineMath math="F" /> にあり、2根が <InlineMath math="F" /> にあるので、根と係数の関係から第3の根も <InlineMath math="F" /> にある。よって第3の交点は <InlineMath math="E(F)" /> に属し、その折り返しである <InlineMath math="P + Q" /> も属する。直線が垂直な場合は <InlineMath math="P + Q = O" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
