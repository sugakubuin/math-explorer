import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>陰関数定理（1 変数版）と陰関数の微分公式を述べよ。また、<InlineMath math="x^2 + y^2 = 1" /> について、点 <InlineMath math="(0, 1)" /> と点 <InlineMath math="(1, 0)" /> で定理が適用できるかどうかを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F" /> を <InlineMath math="C^1" /> 級とし、<InlineMath math="F(a, b) = 0" />、<InlineMath math="F_y(a, b) \neq 0" /> とする。このとき <InlineMath math="a" /> を含む開区間 <InlineMath math="I" /> と <InlineMath math="C^1" /> 級関数 <InlineMath math="y = f(x)" /> が存在して、<InlineMath math="b = f(a)" /> かつ <InlineMath math="I" /> 上で <InlineMath math="F(x, f(x)) = 0" /> となる（Theorem 8.1-1）。その導関数は <InlineMath math="f'(x) = -\frac{F_x}{F_y}" /> である（Proposition 8.1-1）。</p>
                        <p className="mt-2"><InlineMath math="F = x^2 + y^2 - 1" /> では <InlineMath math="F_y = 2y" /> である。点 <InlineMath math="(0, 1)" /> では <InlineMath math="F_y = 2 \neq 0" /> なので適用でき、<InlineMath math="y' = -\frac{x}{y} = 0" /> である。点 <InlineMath math="(1, 0)" /> では <InlineMath math="F_y = 0" /> なので適用できない（Example 8.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>陰関数表示された曲線 <InlineMath math="F(x, y) = 0" /> の接線の方程式と、曲面 <InlineMath math="F(x, y, z) = 0" /> の接平面の方程式を述べよ。</p>
                    <ExerciseSolution>
                        <p>点 <InlineMath math="(a, b)" /> で <InlineMath math="\nabla F \neq \boldsymbol{0}" /> のとき、接線は</p>
                        <BlockMath math="F_x(a, b)(x - a) + F_y(a, b)(y - b) = 0" />
                        <p className="mt-2">である（Proposition 8.4-1）。点 <InlineMath math="(a, b, c)" /> で <InlineMath math="\nabla F \neq \boldsymbol{0}" /> のとき、<InlineMath math="\nabla F(a, b, c)" /> は法線ベクトルであり、接平面は</p>
                        <BlockMath math="F_x(x - a) + F_y(y - b) + F_z(z - c) = 0" />
                        <p className="mt-2">である（Proposition 8.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>多変数陰関数定理における、ヤコビ行列式の条件を述べよ。また、連立方程式 <InlineMath math="x + y + z = 0" />、<InlineMath math="x^2 + y^2 + z^2 = 2" /> の点 <InlineMath math="(1, 0, -1)" /> の近くで、<InlineMath math="y, z" /> を <InlineMath math="x" /> の関数として解くための条件を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{F}(\boldsymbol{x}, \boldsymbol{y}) = \boldsymbol{0}" />（<InlineMath math="\boldsymbol{y} \in \mathbb{R}^m" />）が点 <InlineMath math="(\boldsymbol{a}, \boldsymbol{b})" /> でみたされ、<InlineMath math="\boldsymbol{y}" /> についてのヤコビ行列式 <InlineMath math="\det\frac{\partial(F_1, \ldots, F_m)}{\partial(y_1, \ldots, y_m)}" /> が <InlineMath math="0" /> でなければ、近くで <InlineMath math="\boldsymbol{y}" /> を <InlineMath math="\boldsymbol{x}" /> の <InlineMath math="C^1" /> 級関数として解ける（Theorem 8.2-1）。</p>
                        <p className="mt-2"><InlineMath math="F_1 = x + y + z" />、<InlineMath math="F_2 = x^2 + y^2 + z^2 - 2" /> について、点 <InlineMath math="(1, 0, -1)" /> は両式をみたし</p>
                        <BlockMath math="\det\begin{pmatrix} 1 & 1 \\ 2y & 2z \end{pmatrix} = 2z - 2y = -2 \neq 0" />
                        <p className="mt-2">なので、条件をみたす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p>曲線 <InlineMath math="x^3 + y^3 - 3xy = 0" /> 上の点 <InlineMath math="\left(\frac{3}{2}, \frac{3}{2}\right)" /> における接線の方程式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\frac{27}{8} + \frac{27}{8} - \frac{27}{4} = 0" /> より、点は曲線上にある。<InlineMath math="F = x^3 + y^3 - 3xy" /> とすると <InlineMath math="F_x = 3x^2 - 3y" />、<InlineMath math="F_y = 3y^2 - 3x" /> で、点では <InlineMath math="F_x = F_y = \frac{27}{4} - \frac{9}{2} = \frac{9}{4}" /> である。<InlineMath math="F_y \neq 0" /> なので Proposition 8.1-1 より <InlineMath math="y' = -\frac{F_x}{F_y} = -1" /> である。</p>
                        <p className="mt-2">Proposition 8.4-1 より、接線は <InlineMath math="\frac{9}{4}\left(x - \frac{3}{2}\right) + \frac{9}{4}\left(y - \frac{3}{2}\right) = 0" />、すなわち <InlineMath math="x + y = 3" /> である（Example 8.1-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p>方程式 <InlineMath math="x^2 + 2y^2 + 3z^2 = 6" /> は点 <InlineMath math="(1, 1, 1)" /> の近くで <InlineMath math="z = z(x, y)" /> を定める。<InlineMath math="z_x" /> と <InlineMath math="z_y" /> を点 <InlineMath math="(1, 1)" /> で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = x^2 + 2y^2 + 3z^2 - 6" /> とすると <InlineMath math="F(1, 1, 1) = 0" />、<InlineMath math="F_z = 6z = 6 \neq 0" /> なので、<InlineMath math="z(x, y)" /> が定まる（Theorem 8.2-1）。Proposition 8.3-1 より</p>
                        <BlockMath math="z_x = -\frac{F_x}{F_z} = -\frac{2x}{6z}, \qquad z_y = -\frac{F_y}{F_z} = -\frac{4y}{6z}" />
                        <p className="mt-2">であり、点 <InlineMath math="(1, 1, 1)" /> で <InlineMath math="z_x = -\frac{1}{3}" />、<InlineMath math="z_y = -\frac{2}{3}" /> である（Example 8.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>楕円面 <InlineMath math="\frac{x^2}{4} + y^2 + \frac{z^2}{9} = 3" /> 上の点 <InlineMath math="(2, 1, 3)" /> における接平面の方程式と、法線の方程式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="1 + 1 + 1 = 3" /> より、点は曲面上にある。<InlineMath math="F = \frac{x^2}{4} + y^2 + \frac{z^2}{9} - 3" /> とすると <InlineMath math="\nabla F = \left(\frac{x}{2}, 2y, \frac{2z}{9}\right)" /> で、点では <InlineMath math="\left(1, 2, \frac{2}{3}\right)" /> である。Proposition 8.4-2 より、接平面は</p>
                        <BlockMath math="\begin{aligned} (x - 2) + 2(y - 1) + \frac{2}{3}(z - 3) &= 0, \\ \text{i.e.} \quad 3x + 6y + 2z &= 18 \end{aligned}" />
                        <p className="mt-2">である。法線は <InlineMath math="(x, y, z) = (2, 1, 3) + t(3, 6, 2)" />（<InlineMath math="t \in \mathbb{R}" />）である（Example 8.4-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p>球面 <InlineMath math="x^2 + y^2 + z^2 = 6" /> と平面 <InlineMath math="x + y + z = 0" /> の交線について、点 <InlineMath math="(1, 1, -2)" /> における接線の方向ベクトルを求めよ。</p>
                    <ExerciseSolution>
                        <p>点 <InlineMath math="(1, 1, -2)" /> は <InlineMath math="1 + 1 + 4 = 6" />、<InlineMath math="1 + 1 - 2 = 0" /> より両方の曲面上にある。交線の接線は両方の曲面の接平面に含まれるので、2 つの法線ベクトルの両方と直交する（Proposition 8.4-2、Example 8.4-4）。</p>
                        <p className="mt-2">法線ベクトルは <InlineMath math="\nabla(x^2 + y^2 + z^2) = (2, 2, -4)" /> と <InlineMath math="(1, 1, 1)" /> である。外積をとると</p>
                        <BlockMath math="\begin{aligned} &(2, 2, -4) \times (1, 1, 1) \\ &\quad = (2 \cdot 1 - (-4) \cdot 1,\ (-4) \cdot 1 - 2 \cdot 1,\ 2 \cdot 1 - 2 \cdot 1) \\ &\quad = (6, -6, 0) \end{aligned}" />
                        <p className="mt-2">なので、方向ベクトルは <InlineMath math="(1, -1, 0)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p>単位円 <InlineMath math="x^2 + y^2 = 1" /> は点 <InlineMath math="(1, 0)" /> のどんな近くでも <InlineMath math="y = f(x)" /> の形のグラフとしては表せないが、<InlineMath math="x = g(y)" /> の形のグラフとしては表せることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y = f(x)" /> と表せないこと：<InlineMath math="\delta > 0" /> を任意にとる。<InlineMath math="0 < s < \delta" /> を十分小さくとり <InlineMath math="x = \sqrt{1 - s^2}" /> とおくと、<InlineMath math="(x, s)" /> と <InlineMath math="(x, -s)" /> はともに円上の点で、<InlineMath math="(1, 0)" /> から距離 <InlineMath math="\delta" /> 以内にある。同じ <InlineMath math="x" /> に <InlineMath math="y = s" /> と <InlineMath math="y = -s" /> の 2 つが対応するので、<InlineMath math="(1, 0)" /> の近くの円の部分は <InlineMath math="x" /> の関数のグラフではない。</p>
                        <p className="mt-2"><InlineMath math="x = g(y)" /> と表せること：<InlineMath math="F = x^2 + y^2 - 1" /> について <InlineMath math="F_x(1, 0) = 2 \neq 0" /> である。Theorem 8.1-1 を <InlineMath math="x" /> と <InlineMath math="y" /> の役割を入れ替えて適用すると、<InlineMath math="0" /> を含む開区間上の <InlineMath math="C^1" /> 級関数 <InlineMath math="g" /> で <InlineMath math="g(0) = 1" />、<InlineMath math="F(g(y), y) = 0" /> となるものが存在する。具体的には <InlineMath math="g(y) = \sqrt{1 - y^2}" /> である。</p>
                        <p className="mt-2">このように、陰関数定理の条件 <InlineMath math="F_y \neq 0" /> が破れる点でも、別の変数について解ける場合がある（§8.1 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="y > 0" /> の範囲で <InlineMath math="x^2 + y^2 = 1" /> が定める陰関数 <InlineMath math="y = y(x)" /> について、<InlineMath math="y'' = -\frac{1}{y^3}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_y = 2y \neq 0" /> なので、Theorem 8.1-1 より <InlineMath math="y(x)" /> は <InlineMath math="C^1" /> 級であり、Proposition 8.1-1 より <InlineMath math="y' = -\frac{x}{y}" /> である。右辺は <InlineMath math="C^1" /> 級関数の商なので <InlineMath math="y'" /> も微分可能である。</p>
                        <p className="mt-2"><InlineMath math="x^2 + y(x)^2 = 1" /> を <InlineMath math="x" /> で微分すると <InlineMath math="x + yy' = 0" /> である。これをもう一度微分すると</p>
                        <BlockMath math="1 + (y')^2 + yy'' = 0" />
                        <p className="mt-2">である（§8.3 備考）。<InlineMath math="y' = -\frac{x}{y}" /> を代入すると</p>
                        <BlockMath math="y'' = -\frac{1 + x^2/y^2}{y} = -\frac{y^2 + x^2}{y^3} = -\frac{1}{y^3}" />
                        <p className="mt-2">である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p>連立方程式 <InlineMath math="x + y + z = 0" />、<InlineMath math="x^2 + y^2 + z^2 = 2" /> は、点 <InlineMath math="(1, 0, -1)" /> の近くで <InlineMath math="y = y(x)" />、<InlineMath math="z = z(x)" /> を <InlineMath math="C^1" /> 級関数として定めることを示せ。さらに、<InlineMath math="x = 1" /> における <InlineMath math="y'(1)" /> と <InlineMath math="z'(1)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>問題 8.3 で確かめたとおり、点 <InlineMath math="(1, 0, -1)" /> で <InlineMath math="(y, z)" /> についてのヤコビ行列式は <InlineMath math="-2 \neq 0" /> である。Theorem 8.2-1 より、<InlineMath math="x = 1" /> を含む開区間上の <InlineMath math="C^1" /> 級関数 <InlineMath math="y(x)" />、<InlineMath math="z(x)" /> で、<InlineMath math="y(1) = 0" />、<InlineMath math="z(1) = -1" /> かつ両式をみたすものが存在する。</p>
                        <p className="mt-2">両式を <InlineMath math="x" /> で微分すると（連鎖律、Theorem 5.1-1）</p>
                        <BlockMath math="1 + y' + z' = 0, \qquad 2x + 2yy' + 2zz' = 0" />
                        <p className="mt-2">である。<InlineMath math="x = 1" />、<InlineMath math="y = 0" />、<InlineMath math="z = -1" /> を代入すると、<InlineMath math="y' + z' = -1" />、<InlineMath math="2 - 2z' = 0" /> なので <InlineMath math="z'(1) = 1" />、<InlineMath math="y'(1) = -2" /> である（Example 8.2-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
