import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_6_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>変数分離形の常微分方程式の定義を述べよ。また、次の方程式が変数分離形かどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="y' = x^2y" /></p>
                    <p className="mt-2">(2) <InlineMath math="y' = x + y" /></p>
                    <p className="mt-2">(3) <InlineMath math="y' = e^{x - y}" /></p>
                    <ExerciseSolution>
                        <p>区間 <InlineMath math="I" /> 上の連続関数 <InlineMath math="f(x)" /> と区間 <InlineMath math="J" /> 上の連続関数 <InlineMath math="g(y)" /> を用いて <InlineMath math="y' = f(x)g(y)" /> と書ける1階常微分方程式を、変数分離形という（Definition 1.1-3）。</p>
                        <p className="mt-4">(1) <InlineMath math="f(x) = x^2" />、<InlineMath math="g(y) = y" /> とすれば <InlineMath math="y' = f(x)g(y)" /> の形であり、変数分離形である。</p>
                        <p className="mt-4">(2) 変数分離形ではない。<InlineMath math="x + y = f(x)g(y)" /> がすべての <InlineMath math="x, y" /> で成り立つと仮定する。<InlineMath math="x = 0" /> とおくと <InlineMath math="y = f(0)g(y)" /> であり、さらに <InlineMath math="y = 0" /> とおくと <InlineMath math="0 = f(0)g(0)" /> である。一方 <InlineMath math="y = 0" /> とおくと <InlineMath math="x = f(x)g(0)" /> であり、<InlineMath math="x = 1" /> として <InlineMath math="g(0) \neq 0" /> を得る。よって <InlineMath math="f(0) = 0" /> であり、<InlineMath math="y = f(0)g(y) = 0" /> がすべての <InlineMath math="y" /> で成り立つことになり、矛盾する。</p>
                        <p className="mt-4">(3) <InlineMath math="e^{x - y} = e^x \cdot e^{-y}" /> なので、<InlineMath math="f(x) = e^x" />、<InlineMath math="g(y) = e^{-y}" /> として変数分離形である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>微分方程式 <InlineMath math="y' = 2xy" /> の一般解を変数を分離して求めよ。また、初期条件 <InlineMath math="y(0) = 3" /> をみたす特殊解を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(y) = y" /> は <InlineMath math="y = 0" /> で 0 になるので、定数関数 <InlineMath math="y = 0" /> は解である（Proposition 1.1-1）。<InlineMath math="y \neq 0" /> となる区間では、変数を分離して積分すると</p>
                        <BlockMath math="\int\frac{dy}{y} = \int 2x\,dx, \quad \ln|y| = x^2 + C_1" />
                        <p className="mt-2">となる（Theorem 1.1-1）。よって <InlineMath math="|y| = e^{C_1}e^{x^2}" /> であり、符号をまとめて <InlineMath math="y = Ce^{x^2}" />（<InlineMath math="C \neq 0" />）を得る。定数解 <InlineMath math="y = 0" /> は <InlineMath math="C = 0" /> に対応するので、一般解は</p>
                        <BlockMath math="y = Ce^{x^2}" />
                        <p>ここで <InlineMath math="C" /> は定数である。</p>
                        <p className="mt-2">である。実際、<InlineMath math="y' = 2xCe^{x^2} = 2xy" /> が成り立つ。</p>
                        <p className="mt-2">初期条件より <InlineMath math="y(0) = C = 3" /> なので、求める特殊解は <InlineMath math="y = 3e^{x^2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>完全微分方程式の定義を述べよ。また、方程式</p>
                    <BlockMath math="(2xy + 1)\,dx + (x^2 + 2y)\,dy = 0" />
                    <p className="mt-2">が平面全体で完全であることを、ポテンシャル関数を求めて確かめ、一般解を求めよ。</p>
                    <ExerciseSolution>
                        <p>平面の開集合 <InlineMath math="D" /> 上の連続関数 <InlineMath math="M" />、<InlineMath math="N" /> に対し、<InlineMath math="D" /> 上の <InlineMath math="C^1" /> 級関数 <InlineMath math="F" /> で <InlineMath math="F_x = M" />、<InlineMath math="F_y = N" /> をみたすものが存在するとき、<InlineMath math="M\,dx + N\,dy = 0" /> を <InlineMath math="D" /> 上の完全微分方程式といい、<InlineMath math="F" /> をポテンシャル関数という（Definition 1.3-1）。</p>
                        <p className="mt-2"><InlineMath math="M = 2xy + 1" />、<InlineMath math="N = x^2 + 2y" /> とする。<InlineMath math="M_y = 2x = N_x" /> なので、Theorem 1.3-1 より完全である。実際に <InlineMath math="F" /> を求める。<InlineMath math="F_x = 2xy + 1" /> を <InlineMath math="x" /> で積分すると <InlineMath math="F = x^2y + x + h(y)" /> となる。<InlineMath math="F_y = x^2 + h'(y) = x^2 + 2y" /> より <InlineMath math="h'(y) = 2y" /> であり、<InlineMath math="h(y) = y^2" /> とすればよい。よって</p>
                        <BlockMath math="F(x, y) = x^2y + x + y^2" />
                        <p className="mt-2">は <InlineMath math="F_x = 2xy + 1" />、<InlineMath math="F_y = x^2 + 2y" /> をみたすポテンシャル関数であり、方程式は完全である。Proposition 1.3-1 より、一般解は <InlineMath math="x^2y + x + y^2 = C" />（<InlineMath math="C" /> は定数）で与えられる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>初期値問題</p>
                    <BlockMath math="y' + \frac{2}{x}y = x, \quad y(1) = 1 \quad (x > 0)" />
                    <p className="mt-2">を解け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(x) = 2/x" />、<InlineMath math="Q(x) = x" /> の1階線形方程式である。積分因子は</p>
                        <BlockMath math="\mu(x) = e^{\int (2/x)\,dx} = e^{2\ln x} = x^2" />
                        <p className="mt-2">である。方程式に <InlineMath math="x^2" /> を掛けると、左辺は <InlineMath math="x^2y' + 2xy = (x^2y)'" /> となるので</p>
                        <BlockMath math="(x^2y)' = x^3" />
                        <p className="mt-2">を得る。積分して <InlineMath math="x^2y = x^4/4 + C" />、すなわち</p>
                        <BlockMath math="y = \frac{x^2}{4} + \frac{C}{x^2}" />
                        <p className="mt-2">が一般解である（Theorem 1.2-1）。<InlineMath math="y(1) = 1/4 + C = 1" /> より <InlineMath math="C = 3/4" /> であり、解は</p>
                        <BlockMath math="y = \frac{x^2}{4} + \frac{3}{4x^2}" />
                        <p className="mt-2">である。検算すると、<InlineMath math="y' = x/2 - 3/(2x^3)" />、<InlineMath math="2y/x = x/2 + 3/(2x^3)" /> であり、和は <InlineMath math="x" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>同次形の方程式</p>
                    <BlockMath math="y' = \frac{x^2 + y^2}{xy} \quad (x > 0, \ y > 0)" />
                    <p className="mt-2">の一般解を求めよ。</p>
                    <ExerciseSolution>
                        <p>右辺は <InlineMath math="\frac{x^2 + y^2}{xy} = \frac{x}{y} + \frac{y}{x}" /> なので、<InlineMath math="F(v) = 1/v + v" /> として <InlineMath math="y' = F(y/x)" /> の形の同次形である。<InlineMath math="y = xv" /> とおくと、Proposition 1.2-2 より <InlineMath math="v" /> は</p>
                        <BlockMath math="xv' = F(v) - v = \frac{1}{v}" />
                        <p className="mt-2">をみたす。これは変数分離形であり、<InlineMath math="v\,dv = dx/x" /> を積分して</p>
                        <BlockMath math="\frac{v^2}{2} = \ln x + C" />
                        <p className="mt-2">を得る。<InlineMath math="v = y/x" /> を戻すと、一般解は</p>
                        <BlockMath math="y^2 = 2x^2(\ln x + C)" />
                        <p className="mt-2">である（<InlineMath math="\ln x + C > 0" /> の範囲）。検算すると、両辺を微分して <InlineMath math="2yy' = 4x(\ln x + C) + 2x" /> であり、<InlineMath math="y' = \frac{x + 2x(\ln x + C)}{y} = \frac{x^2 + y^2}{xy}" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>方程式</p>
                    <BlockMath math="(3xy + y^2)\,dx + (x^2 + xy)\,dy = 0 \quad (x > 0, \ y > 0)" />
                    <p className="mt-2">が完全でないことを確かめ、<InlineMath math="x" /> だけの関数である積分因子を求めて一般解を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M = 3xy + y^2" />、<InlineMath math="N = x^2 + xy" /> とすると、<InlineMath math="M_y = 3x + 2y" />、<InlineMath math="N_x = 2x + y" /> であり、<InlineMath math="M_y \neq N_x" /> なので完全でない（Theorem 1.3-1）。</p>
                        <BlockMath math="\frac{1}{N}\left(M_y - N_x\right) = \frac{x + y}{x(x + y)} = \frac{1}{x}" />
                        <p className="mt-2">は <InlineMath math="x" /> だけの関数なので、Proposition 1.3-2 より <InlineMath math="\mu(x) = e^{\int dx/x} = x" /> が積分因子である。<InlineMath math="x" /> を掛けた方程式</p>
                        <BlockMath math="(3x^2y + xy^2)\,dx + (x^3 + x^2y)\,dy = 0" />
                        <p className="mt-2">について、<InlineMath math="F_x = 3x^2y + xy^2" /> を <InlineMath math="x" /> で積分すると <InlineMath math="F = x^3y + x^2y^2/2 + h(y)" /> となる。<InlineMath math="F_y = x^3 + x^2y + h'(y)" /> を <InlineMath math="x^3 + x^2y" /> と比べて <InlineMath math="h' = 0" /> である。よって一般解は</p>
                        <BlockMath math="x^3y + \frac{x^2y^2}{2} = C" />
                        <p className="mt-2">である（Proposition 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>ベルヌーイ方程式</p>
                    <BlockMath math="y' + \frac{y}{x} = xy^2 \quad (x > 0)" />
                    <p className="mt-2">の一般解を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 2" /> のベルヌーイ方程式である。<InlineMath math="y = 0" /> は解である。<InlineMath math="y \neq 0" /> の範囲で <InlineMath math="z = y^{1 - n} = y^{-1}" /> とおくと、Theorem 1.4-1 より <InlineMath math="z" /> は1階線形方程式をみたす。実際、<InlineMath math="z' = -y^{-2}y'" /> であり、方程式を <InlineMath math="-y^{-2}" /> 倍すると</p>
                        <BlockMath math="z' - \frac{z}{x} = -x" />
                        <p className="mt-2">を得る。積分因子は <InlineMath math="e^{-\int dx/x} = 1/x" /> であり、<InlineMath math="(z/x)' = -1" /> より <InlineMath math="z/x = -x + C" />、すなわち <InlineMath math="z = Cx - x^2" /> となる。よって一般解は</p>
                        <BlockMath math="y = \frac{1}{Cx - x^2}" />
                        <p className="mt-2">であり、これとは別に <InlineMath math="y = 0" /> も解である。検算すると、<InlineMath math="y' = -\frac{C - 2x}{(Cx - x^2)^2}" />、<InlineMath math="\frac{y}{x} = \frac{C - x}{(Cx - x^2)^2}" /> であり、和は <InlineMath math="\frac{x}{(Cx - x^2)^2} = xy^2" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="1" number={8}>
                    <p>双曲線の族 <InlineMath math="xy = c" /> の直交曲線族を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="xy = c" /> を微分すると <InlineMath math="y + x y' = 0" /> なので、曲線族の微分方程式は <InlineMath math="y' = -y/x" /> である。Proposition 1.6-1 より、直交曲線族は <InlineMath math="y' = x/y" /> を満たす。</p>
                        <p>変数分離して <InlineMath math="y\, dy = x\, dx" /> を積分すると、<InlineMath math="x^2 - y^2 = C" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="P" />、<InlineMath math="Q" />、<InlineMath math="R" /> を区間 <InlineMath math="I" /> 上の連続関数とし、リッカティ方程式 <InlineMath math="y' = P(x) + Q(x)y + R(x)y^2" /> の解 <InlineMath math="y_1" /> が一つ知られているとする。<InlineMath math="v" /> が 0 にならない区間上で <InlineMath math="y = y_1 + 1/v" /> とおくとき、<InlineMath math="y" /> がリッカティ方程式の解であることと、<InlineMath math="v" /> が</p>
                    <BlockMath math="v' = -\bigl(Q(x) + 2R(x)y_1(x)\bigr)v - R(x)" />
                    <p className="mt-2">をみたすことは同値であることを示せ。また、<InlineMath math="y' = 1 - x^2 + y^2" /> が <InlineMath math="y_1 = x" /> を解にもつことを確かめ、対応する <InlineMath math="v" /> の方程式を書け。（Theorem 1.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y = y_1 + 1/v" /> を微分すると <InlineMath math="y' = y_1' - v'/v^2" /> である。一方、<InlineMath math="y_1' = P + Qy_1 + Ry_1^2" /> を用いると</p>
                        <BlockMath math="\begin{aligned} P + Qy + Ry^2 &= (P + Qy_1 + Ry_1^2) + \frac{Q}{v} + \frac{2Ry_1}{v} + \frac{R}{v^2} \\ &= y_1' + \frac{Q + 2Ry_1}{v} + \frac{R}{v^2} \end{aligned}" />
                        <p className="mt-2">である。したがって <InlineMath math="y' = P + Qy + Ry^2" /> は</p>
                        <BlockMath math="-\frac{v'}{v^2} = \frac{Q + 2Ry_1}{v} + \frac{R}{v^2}" />
                        <p className="mt-2">と同値である。両辺に <InlineMath math="-v^2 \neq 0" /> を掛けると、これは <InlineMath math="v' = -(Q + 2Ry_1)v - R" /> と同値である。</p>
                        <p className="mt-2"><InlineMath math="y_1 = x" /> のとき <InlineMath math="y_1' = 1" />、<InlineMath math="1 - x^2 + y_1^2 = 1" /> なので、<InlineMath math="y_1" /> は解である。<InlineMath math="P = 1 - x^2" />、<InlineMath math="Q = 0" />、<InlineMath math="R = 1" /> であるから、対応する方程式は</p>
                        <BlockMath math="v' = -2xv - 1" />
                        <p className="mt-2">である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>クレロー方程式 <InlineMath math="y = xy' + (y')^2" /> について、次を示せ。</p>
                    <p className="mt-2">(1) 各定数 <InlineMath math="C" /> について、直線 <InlineMath math="y = Cx + C^2" /> は解である。</p>
                    <p className="mt-2">(2) 放物線 <InlineMath math="y = -x^2/4" /> は解であり、点 <InlineMath math="x = -2C" /> で直線 <InlineMath math="y = Cx + C^2" /> に接する。</p>
                    <p className="mt-2">(3) 初期条件 <InlineMath math="y(2) = -1" /> をみたす解は二つ以上ある。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="y = Cx + C^2" /> のとき <InlineMath math="y' = C" /> であり、<InlineMath math="xy' + (y')^2 = Cx + C^2 = y" /> が成り立つ（Theorem 1.5-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="y = -x^2/4" /> のとき <InlineMath math="y' = -x/2" /> であり</p>
                        <BlockMath math="xy' + (y')^2 = -\frac{x^2}{2} + \frac{x^2}{4} = -\frac{x^2}{4} = y" />
                        <p className="mt-2">であるから解である。<InlineMath math="x = -2C" /> において、放物線の値は <InlineMath math="-C^2" />、傾きは <InlineMath math="-(-2C)/2 = C" /> である。直線の値は <InlineMath math="C(-2C) + C^2 = -C^2" />、傾きは <InlineMath math="C" /> である。値と傾きが一致するので、両者はこの点で接する。これは Theorem 1.5-2 で <InlineMath math="f(t) = t^2" /> とした特異解に一致する。</p>
                        <p className="mt-4">(3) (2) より <InlineMath math="y = -x^2/4" /> は <InlineMath math="y(2) = -1" /> をみたす解である。また、<InlineMath math="C = -1" /> の直線 <InlineMath math="y = -x + 1" /> も (1) より解であり、<InlineMath math="y(2) = -2 + 1 = -1" /> をみたす。両者は <InlineMath math="x \neq 2" /> で値が異なる（<InlineMath math="-x^2/4 - (-x + 1) = -(x - 2)^2/4" />）ので、同じ初期条件をみたす異なる解が存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={11}>
                    <p><InlineMath math="P" />、<InlineMath math="Q" /> を区間 <InlineMath math="I" /> 上の連続関数とし、<InlineMath math="x_0 \in I" />、<InlineMath math="\displaystyle \mu(x) = \exp\left(\int_{x_0}^{x}P(t)\,dt\right)" /> とおく。微分可能な関数 <InlineMath math="y" /> が <InlineMath math="I" /> 上で <InlineMath math="y' + P(x)y = Q(x)" /> の解であることと、<InlineMath math="(\mu y)' = \mu Q" /> が成り立つことは同値であることを示せ。さらに、これを用いて、初期条件 <InlineMath math="y(x_0) = y_0" /> をみたす解は <InlineMath math="I" /> 上にただ一つ存在し</p>
                    <BlockMath math="y(x) = \frac{1}{\mu(x)}\left(y_0 + \int_{x_0}^{x}\mu(t)Q(t)\,dt\right)" />
                    <p className="mt-2">で与えられることを示せ。（Theorem 1.2-1）</p>
                    <ExerciseSolution>
                        <p>微分積分学の基本定理より <InlineMath math="\mu' = P\mu" /> であり、<InlineMath math="\mu > 0" /> である。積の微分法より</p>
                        <BlockMath math="(\mu y)' = \mu y' + \mu'y = \mu(y' + Py)" />
                        <p className="mt-2">となる。<InlineMath math="\mu \neq 0" /> なので、<InlineMath math="y' + Py = Q" /> と <InlineMath math="(\mu y)' = \mu Q" /> は同値である。</p>
                        <p className="mt-2">（存在）上の式で定めた <InlineMath math="y" /> について、<InlineMath math="\displaystyle \mu y = y_0 + \int_{x_0}^{x}\mu Q\,dt" /> であり、<InlineMath math="\mu Q" /> は連続なので微分積分学の基本定理より <InlineMath math="(\mu y)' = \mu Q" /> である。よって <InlineMath math="y" /> は解であり、<InlineMath math="\mu(x_0) = 1" /> より <InlineMath math="y(x_0) = y_0" /> をみたす。</p>
                        <p className="mt-2">（一意性）<InlineMath math="y" /> を初期条件をみたす任意の解とすると <InlineMath math="(\mu y)' = \mu Q" /> である。両辺を <InlineMath math="x_0" /> から <InlineMath math="x" /> まで積分すると</p>
                        <BlockMath math="\mu(x)y(x) - \mu(x_0)y(x_0) = \int_{x_0}^{x}\mu(t)Q(t)\,dt" />
                        <p className="mt-2">であり、<InlineMath math="\mu(x_0)y(x_0) = y_0" /> より <InlineMath math="y" /> は上の式に一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="1" number={12}>
                    <p>定数 <InlineMath math="\lambda" /> をパラメータとする曲線族 <InlineMath math="\dfrac{x^2}{\lambda} + \dfrac{y^2}{\lambda - 1} = 1" /> の微分方程式を <InlineMath math="p = y'" /> で表すと、次の式になる。</p>
                    <BlockMath math="(x p - y)(x + y p) = p" />
                    <p>この曲線族が自分自身の直交曲線族であることを示せ。</p>
                    <ExerciseSolution>
                        <p>直交曲線族の微分方程式は、与えられた式の <InlineMath math="p" /> を <InlineMath math="-1/p" /> に置き換えて得られる。左辺と右辺はそれぞれ次のようになる。</p>
                        <BlockMath math="\left( -\frac{x}{p} - y \right) \left( x - \frac{y}{p} \right) = - \frac{1}{p}" />
                        <p>左辺の第1因子は <InlineMath math="-(x + y p)/p" />、第2因子は <InlineMath math="(x p - y)/p" /> である。よって次を得る。</p>
                        <BlockMath math="- \frac{(x + yp)(xp - y)}{p^2} = - \frac{1}{p}" />
                        <p>両辺に <InlineMath math="-p^2" /> を掛けると <InlineMath math="(xp - y)(x + yp) = p" /> となり、元の方程式と一致する。したがって直交曲線族は元の曲線族の解曲線からなる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
