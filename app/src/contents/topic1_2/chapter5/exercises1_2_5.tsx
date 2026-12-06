import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_2_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>2 変数関数 <InlineMath math="f(x, y)" /> の <InlineMath math="x" /> に関する偏導関数の定義を述べよ。また、<InlineMath math="f(x, y) = x^2y^3 + e^{xy}" /> の偏導関数 <InlineMath math="f_x" />、<InlineMath math="f_y" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y" /> を定数とみなして <InlineMath math="x" /> だけで微分したもの</p>
                        <BlockMath math="f_x(x, y) = \lim_{h \to 0} \frac{f(x + h, y) - f(x, y)}{h}" />
                        <p className="mt-2">を、<InlineMath math="x" /> に関する偏導関数という。<InlineMath math="\frac{\partial f}{\partial x}" /> とも書く（Definition 5.2-1）。</p>
                        <p className="mt-2"><InlineMath math="y" /> を定数とみなすと、<InlineMath math="e^{xy}" /> の <InlineMath math="x" /> による微分は連鎖律より <InlineMath math="ye^{xy}" /> なので</p>
                        <BlockMath math="f_x = 2xy^3 + ye^{xy}, \qquad f_y = 3x^2y^2 + xe^{xy}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>全微分の定義を述べよ。また、偏微分の存在と全微分可能性の関係について成り立つ定理を述べよ。さらに、<InlineMath math="z = x^2y" /> の点 <InlineMath math="(1, 2)" /> における全微分を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z = f(x, y)" /> が全微分可能であるとき、<InlineMath math="dz = f_x\,dx + f_y\,dy" /> をその全微分という（Definition 5.3-1、Definition 5.3-2）。</p>
                        <p className="mt-2">偏導関数 <InlineMath math="f_x" />、<InlineMath math="f_y" /> が点 <InlineMath math="(a, b)" /> の近傍で存在して連続ならば、<InlineMath math="f" /> はその点で全微分可能である（Theorem 5.3-1）。偏導関数が存在するだけでは全微分可能とは限らない。</p>
                        <p className="mt-2"><InlineMath math="z_x = 2xy" />、<InlineMath math="z_y = x^2" /> なので、点 <InlineMath math="(1, 2)" /> で <InlineMath math="z_x = 4" />、<InlineMath math="z_y = 1" /> であり、<InlineMath math="dz = 4\,dx + dy" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>2 変数関数の臨界点の定義を述べよ。また、臨界点で極値を判定する定理を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_x(a, b) = 0" /> と <InlineMath math="f_y(a, b) = 0" /> を同時にみたす点 <InlineMath math="(a, b)" /> を臨界点（停留点）という（Definition 5.5-1）。全微分可能な関数が極値をとる点は臨界点である（Proposition 5.5-1）。</p>
                        <p className="mt-2">臨界点 <InlineMath math="(a, b)" /> の近傍で 2 階偏導関数が連続であるとき、<InlineMath math="D = f_{xx}f_{yy} - (f_{xy})^2" /> をその点で計算する（Theorem 5.5-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="D > 0" /> かつ <InlineMath math="f_{xx} > 0" /> なら極小値をとり、<InlineMath math="D > 0" /> かつ <InlineMath math="f_{xx} < 0" /> なら極大値をとる。</p>
                        <p className="mt-4">(2) <InlineMath math="D < 0" /> なら極値をとらない（鞍点である）。</p>
                        <p className="mt-4">(3) <InlineMath math="D = 0" /> なら、この方法では判定できない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>次の極限が存在するかどうかを調べ、存在する場合はその値を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{(x, y) \to (0, 0)} \frac{x^2 - y^2}{x^2 + y^2}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{(x, y) \to (0, 0)} \frac{x^3 + y^3}{x^2 + y^2}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x" /> 軸に沿って（<InlineMath math="y = 0" />、<InlineMath math="x \neq 0" />）近づくと値は <InlineMath math="\frac{x^2}{x^2} = 1" />、<InlineMath math="y" /> 軸に沿って（<InlineMath math="x = 0" />、<InlineMath math="y \neq 0" />）近づくと値は <InlineMath math="\frac{-y^2}{y^2} = -1" /> である。近づき方で異なる値に近づくので、極限は存在しない（Definition 5.1-3、Example 5.1-2）。</p>
                        <p className="mt-4">(2) 極座標 <InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" />（<InlineMath math="r > 0" />）を用いると</p>
                        <BlockMath math="\frac{x^3 + y^3}{x^2 + y^2} = r(\cos^3\theta + \sin^3\theta)" />
                        <p className="mt-2">である。<InlineMath math="|\cos^3\theta + \sin^3\theta| \leq 2" /> なので、この値の絶対値は <InlineMath math="\theta" /> によらず <InlineMath math="2r" /> 以下である。<InlineMath math="(x, y) \to (0, 0)" /> のとき <InlineMath math="r \to 0" /> なので、極限は <InlineMath math="0" /> である（Example 5.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="f(x, y) = e^x\sin y + x^2y^3" /> について、2 階偏導関数 <InlineMath math="f_{xx}" />、<InlineMath math="f_{xy}" />、<InlineMath math="f_{yx}" />、<InlineMath math="f_{yy}" /> をすべて求め、<InlineMath math="f_{xy} = f_{yx}" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p>1 階偏導関数は</p>
                        <BlockMath math="f_x = e^x\sin y + 2xy^3, \qquad f_y = e^x\cos y + 3x^2y^2" />
                        <p className="mt-2">である。これをさらに偏微分すると（Definition 5.2-2）</p>
                        <BlockMath math="f_{xx} = e^x\sin y + 2y^3, \qquad f_{xy} = e^x\cos y + 6xy^2" />
                        <BlockMath math="f_{yx} = e^x\cos y + 6xy^2, \qquad f_{yy} = -e^x\sin y + 6x^2y" />
                        <p className="mt-2">である。<InlineMath math="f_{xy} = f_{yx}" /> が成り立つ。これは、混合偏導関数が連続なので両者が一致するという Theorem 5.2-1 と合っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>曲面 <InlineMath math="z = x^2y" /> 上の点 <InlineMath math="(2, 1, 4)" /> における接平面の方程式を求めよ。また、線形近似を用いて <InlineMath math="(2.01)^2 \times 0.98" /> の近似値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x, y) = x^2y" /> とすると <InlineMath math="f_x = 2xy" />、<InlineMath math="f_y = x^2" /> であり、点 <InlineMath math="(2, 1)" /> で <InlineMath math="f = 4" />、<InlineMath math="f_x = 4" />、<InlineMath math="f_y = 4" /> である。Proposition 5.3-1 より接平面は</p>
                        <BlockMath math="\begin{aligned} z - 4 &= 4(x - 2) + 4(y - 1), \\ \text{i.e.} \quad z &= 4x + 4y - 8 \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="(x, y) = (2.01, 0.98)" /> は <InlineMath math="(2, 1)" /> に近いので、線形近似より</p>
                        <BlockMath math="\begin{aligned} f(2.01, 0.98) &\approx 4 + 4 \times 0.01 + 4 \times (-0.02) \\ &= 3.96 \end{aligned}" />
                        <p className="mt-2">である。実際の値は <InlineMath math="4.0401 \times 0.98 = 3.959298" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>関数 <InlineMath math="f(x, y) = x^3 + y^3 - 3xy" /> の極値をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_x = 3x^2 - 3y" />、<InlineMath math="f_y = 3y^2 - 3x" /> である。臨界点（Definition 5.5-1）は <InlineMath math="y = x^2" /> かつ <InlineMath math="x = y^2" /> をみたす。代入すると <InlineMath math="x = x^4" />、すなわち <InlineMath math="x(x - 1)(x^2 + x + 1) = 0" /> である。<InlineMath math="x^2 + x + 1 > 0" /> なので <InlineMath math="x = 0, 1" /> であり、臨界点は <InlineMath math="(0, 0)" /> と <InlineMath math="(1, 1)" /> である。</p>
                        <p className="mt-2">2 階偏導関数は <InlineMath math="f_{xx} = 6x" />、<InlineMath math="f_{yy} = 6y" />、<InlineMath math="f_{xy} = -3" /> なので、<InlineMath math="D = 36xy - 9" /> である。Theorem 5.5-1 で判定する。</p>
                        <p className="mt-4">(1) 点 <InlineMath math="(0, 0)" /> では <InlineMath math="D = -9 < 0" /> なので、極値をとらない（鞍点）。</p>
                        <p className="mt-4">(2) 点 <InlineMath math="(1, 1)" /> では <InlineMath math="D = 27 > 0" />、<InlineMath math="f_{xx} = 6 > 0" /> なので極小であり、極小値は <InlineMath math="f(1, 1) = 1 + 1 - 3 = -1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="z = f(x, y)" /> は連続な偏導関数をもつとし、<InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" />（<InlineMath math="r > 0" />）とする。このとき</p>
                    <BlockMath math="\left(\frac{\partial z}{\partial x}\right)^2 + \left(\frac{\partial z}{\partial y}\right)^2 = \left(\frac{\partial z}{\partial r}\right)^2 + \frac{1}{r^2}\left(\frac{\partial z}{\partial \theta}\right)^2" />
                    <p className="mt-2">が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\frac{\partial x}{\partial r} = \cos\theta" />、<InlineMath math="\frac{\partial y}{\partial r} = \sin\theta" />、<InlineMath math="\frac{\partial x}{\partial \theta} = -r\sin\theta" />、<InlineMath math="\frac{\partial y}{\partial \theta} = r\cos\theta" /> である。連鎖律（Theorem 5.4-1）より、<InlineMath math="z_x" />、<InlineMath math="z_y" /> を偏導関数の略記として</p>
                        <BlockMath math="\begin{aligned} z_r &= z_x\cos\theta + z_y\sin\theta, \\ z_\theta &= -z_xr\sin\theta + z_yr\cos\theta \end{aligned}" />
                        <p className="mt-2">である（Proposition 5.4-1）。よって</p>
                        <BlockMath math="\begin{aligned} z_r^2 + \frac{1}{r^2}z_\theta^2 &= (z_x\cos\theta + z_y\sin\theta)^2 \\ &\quad + (-z_x\sin\theta + z_y\cos\theta)^2 \end{aligned}" />
                        <p className="mt-2">である。右辺を展開すると、交差項 <InlineMath math="2z_xz_y\cos\theta\sin\theta" /> と <InlineMath math="-2z_xz_y\sin\theta\cos\theta" /> が打ち消し合い、<InlineMath math="\cos^2\theta + \sin^2\theta = 1" /> より <InlineMath math="z_x^2 + z_y^2" /> に等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>条件 <InlineMath math="xy = 1" /> のもとで、<InlineMath math="f(x, y) = x^2 + y^2" /> の最小値は <InlineMath math="2" /> であることを示せ。さらに、ラグランジュの未定乗数法の連立方程式の解が <InlineMath math="(x, y, \lambda) = (1, 1, 2)" />、<InlineMath math="(-1, -1, 2)" /> のちょうど 2 組であることを示せ。</p>
                    <ExerciseSolution>
                        <p>最小値：<InlineMath math="(x - y)^2 \geq 0" /> より <InlineMath math="x^2 + y^2 \geq 2xy = 2" /> である。等号は <InlineMath math="x = y" /> のときに成り立ち、<InlineMath math="xy = 1" /> と合わせて <InlineMath math="(x, y) = (1, 1)" /> または <InlineMath math="(-1, -1)" /> で <InlineMath math="f = 2" /> となる。よって最小値は <InlineMath math="2" /> である。</p>
                        <p className="mt-2">連立方程式：<InlineMath math="g(x, y) = xy - 1" /> とおくと、Theorem 5.5-2 の連立方程式は</p>
                        <BlockMath math="2x = \lambda y, \qquad 2y = \lambda x, \qquad xy = 1" />
                        <p className="mt-2">である。第 1 式に <InlineMath math="x" />、第 2 式に <InlineMath math="y" /> を掛けると、<InlineMath math="2x^2 = \lambda xy = \lambda" />、<InlineMath math="2y^2 = \lambda xy = \lambda" /> である。よって <InlineMath math="x^2 = y^2" /> であり、<InlineMath math="xy = 1 > 0" /> より <InlineMath math="x = y" /> である。<InlineMath math="x^2 = 1" /> より <InlineMath math="x = \pm 1" />、<InlineMath math="\lambda = 2x^2 = 2" /> である。逆に <InlineMath math="(1, 1, 2)" /> と <InlineMath math="(-1, -1, 2)" /> は 3 式をみたす。よって解はちょうどこの 2 組であり、最小値をとる点と一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>関数 <InlineMath math="f(x, y)" /> を、<InlineMath math="(x, y) \neq (0, 0)" /> で <InlineMath math="f(x, y) = \frac{xy}{x^2 + y^2}" />、<InlineMath math="f(0, 0) = 0" /> と定める。<InlineMath math="f" /> は原点で偏導関数 <InlineMath math="f_x(0, 0)" />、<InlineMath math="f_y(0, 0)" /> をもつが、原点で連続でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>偏導関数：<InlineMath math="h \neq 0" /> のとき <InlineMath math="f(h, 0) = \frac{0}{h^2} = 0" /> なので</p>
                        <BlockMath math="f_x(0, 0) = \lim_{h \to 0} \frac{f(h, 0) - f(0, 0)}{h} = \lim_{h \to 0} \frac{0}{h} = 0" />
                        <p className="mt-2">である（Definition 5.2-1）。同様に <InlineMath math="f(0, h) = 0" /> より <InlineMath math="f_y(0, 0) = 0" /> である。</p>
                        <p className="mt-2">不連続性：直線 <InlineMath math="y = x" /> 上で <InlineMath math="x \neq 0" /> とすると <InlineMath math="f(x, x) = \frac{x^2}{2x^2} = \frac{1}{2}" /> である。一方、<InlineMath math="x" /> 軸上では <InlineMath math="f(x, 0) = 0" /> である。近づき方で異なる値に近づくので、<InlineMath math="\displaystyle \lim_{(x, y) \to (0, 0)} f(x, y)" /> は存在しない（Example 5.1-2）。よって Definition 5.1-4 の条件をみたさず、<InlineMath math="f" /> は原点で連続でない。</p>
                        <p className="mt-2">この例は、偏導関数が存在するだけでは連続性すら保証されないことを示している。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
