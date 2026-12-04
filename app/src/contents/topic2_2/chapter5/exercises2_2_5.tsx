import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>1 つのパラメータによる多変数連鎖律を述べよ。また、<InlineMath math="f(x, y) = x^2 + xy" />、<InlineMath math="x = \cos t" />、<InlineMath math="y = \sin t" /> のとき、<InlineMath math="\frac{d}{dt}f(x(t), y(t))" /> を連鎖律で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x(t)" />、<InlineMath math="y(t)" /> が <InlineMath math="t = a" /> で微分可能で、<InlineMath math="f" /> が <InlineMath math="(x(a), y(a))" /> で全微分可能ならば、<InlineMath math="z(t) = f(x(t), y(t))" /> は <InlineMath math="t = a" /> で微分可能で</p>
                        <BlockMath math="\frac{dz}{dt} = f_x\frac{dx}{dt} + f_y\frac{dy}{dt}" />
                        <p className="mt-2">である（Theorem 5.1-1）。</p>
                        <p className="mt-2"><InlineMath math="f_x = 2x + y" />、<InlineMath math="f_y = x" /> なので</p>
                        <BlockMath math="\frac{dz}{dt} = (2\cos t + \sin t)(-\sin t) + \cos t\cos t = \cos 2t - \sin 2t" />
                        <p className="mt-2">である。<InlineMath math="z = \cos^2 t + \cos t\sin t" /> を直接微分しても同じ結果になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>写像 <InlineMath math="\boldsymbol{f}: \mathbb{R}^n \to \mathbb{R}^m" /> のヤコビ行列の定義を述べよ。また、<InlineMath math="\boldsymbol{f}(u, v) = (u^2 - v^2,\ 2uv)" /> のヤコビ行列とその行列式を求めよ。</p>
                    <ExerciseSolution>
                        <p>成分関数 <InlineMath math="f_1, \ldots, f_m" /> の偏導関数 <InlineMath math="\frac{\partial f_i}{\partial x_j}" /> を <InlineMath math="(i, j)" /> 成分とする <InlineMath math="m \times n" /> 行列をヤコビ行列という（Definition 5.2-1）。</p>
                        <BlockMath math="J_{\boldsymbol{f}} = \begin{pmatrix} 2u & -2v \\ 2v & 2u \end{pmatrix}, \qquad \det J_{\boldsymbol{f}} = 4u^2 + 4v^2" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>シュワルツの定理を述べよ。また、<InlineMath math="f(x, y) = x^3y^2 + \sin(xy)" /> について <InlineMath math="f_{xy} = f_{yx}" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_{xy}" />、<InlineMath math="f_{yx}" /> が点 <InlineMath math="(a, b)" /> の近傍で存在し、<InlineMath math="(a, b)" /> で連続ならば、<InlineMath math="f_{xy}(a, b) = f_{yx}(a, b)" /> である（Theorem 5.3-1）。連続性の仮定を外すと成り立たない例がある（Example 5.3-3）。</p>
                        <p className="mt-2"><InlineMath math="f_x = 3x^2y^2 + y\cos(xy)" /> を <InlineMath math="y" /> で偏微分すると <InlineMath math="f_{xy} = 6x^2y + \cos(xy) - xy\sin(xy)" /> である。<InlineMath math="f_y = 2x^3y + x\cos(xy)" /> を <InlineMath math="x" /> で偏微分すると <InlineMath math="f_{yx} = 6x^2y + \cos(xy) - xy\sin(xy)" /> である。両者は一致する（Definition 5.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="z = x^2y" />、<InlineMath math="x = u + v" />、<InlineMath math="y = uv" /> のとき、<InlineMath math="\frac{\partial z}{\partial u}" /> を連鎖律で求め、直接計算した結果と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>連鎖律（Theorem 5.1-1 を <InlineMath math="v" /> を固定して適用、Example 5.1-2）より</p>
                        <BlockMath math="\begin{aligned} \frac{\partial z}{\partial u} &= z_x\frac{\partial x}{\partial u} + z_y\frac{\partial y}{\partial u} \\ &= 2xy \cdot 1 + x^2 \cdot v \\ &= 2(u + v)uv + (u + v)^2v \\ &= v(u + v)(3u + v) \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">直接計算では <InlineMath math="z = (u + v)^2uv" /> なので、<InlineMath math="\frac{\partial z}{\partial u} = 2(u + v)uv + (u + v)^2v" /> となり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\boldsymbol{g}(r, \theta) = (r\cos\theta,\ r\sin\theta)" />、<InlineMath math="\boldsymbol{f}(x, y) = (x^2 - y^2,\ 2xy)" /> とする。合成 <InlineMath math="\boldsymbol{f} \circ \boldsymbol{g}" /> のヤコビ行列式を、ヤコビ行列の積として求めよ。また、直接計算した結果と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 5.2-1 より <InlineMath math="J_{\boldsymbol{f} \circ \boldsymbol{g}} = J_{\boldsymbol{f}}(\boldsymbol{g}(r, \theta))\,J_{\boldsymbol{g}}(r, \theta)" /> であり、行列式は積になる。<InlineMath math="\det J_{\boldsymbol{g}} = r" />（Example 5.2-1）、<InlineMath math="\det J_{\boldsymbol{f}} = 4(x^2 + y^2) = 4r^2" />（問題 5.2）なので、<InlineMath math="\det J_{\boldsymbol{f} \circ \boldsymbol{g}} = 4r^3" /> である。</p>
                        <p className="mt-2">直接計算では <InlineMath math="\boldsymbol{f} \circ \boldsymbol{g} = (r^2\cos 2\theta,\ r^2\sin 2\theta)" /> なので</p>
                        <BlockMath math="\det\begin{pmatrix} 2r\cos 2\theta & -2r^2\sin 2\theta \\ 2r\sin 2\theta & 2r^2\cos 2\theta \end{pmatrix} = 4r^3(\cos^2 2\theta + \sin^2 2\theta) = 4r^3" />
                        <p className="mt-2">であり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="u(x, y) = \ln(x^2 + y^2)" />（<InlineMath math="(x, y) \neq (0, 0)" />）について、<InlineMath math="u_{xx} + u_{yy} = 0" /> を確かめよ。また、極座標のラプラシアン <InlineMath math="u_{rr} + \frac{1}{r}u_r + \frac{1}{r^2}u_{\theta\theta}" /> でも確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s = x^2 + y^2" /> とおくと、<InlineMath math="u_x = \frac{2x}{s}" />、<InlineMath math="u_{xx} = \frac{2s - 4x^2}{s^2} = \frac{2(y^2 - x^2)}{s^2}" /> である。同様に <InlineMath math="u_{yy} = \frac{2(x^2 - y^2)}{s^2}" /> なので、和は <InlineMath math="0" /> である（Definition 5.3-1）。</p>
                        <p className="mt-2">極座標では <InlineMath math="u = 2\ln r" /> で <InlineMath math="\theta" /> によらない。<InlineMath math="u_r = \frac{2}{r}" />、<InlineMath math="u_{rr} = -\frac{2}{r^2}" />、<InlineMath math="u_{\theta\theta} = 0" /> なので、<InlineMath math="-\frac{2}{r^2} + \frac{1}{r} \cdot \frac{2}{r} = 0" /> である（Example 5.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="z = f(x, y)" /> を <InlineMath math="C^1" /> 級とし、<InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" />（<InlineMath math="r > 0" />）とする。<InlineMath math="z_x" /> と <InlineMath math="z_y" /> を、<InlineMath math="z_r" />、<InlineMath math="z_\theta" /> を用いて表せ。</p>
                    <ExerciseSolution>
                        <p>連鎖律（Theorem 5.1-1、Example 5.4-1）より</p>
                        <BlockMath math="\begin{aligned} z_r &= \cos\theta\,z_x + \sin\theta\,z_y, \\ z_\theta &= -r\sin\theta\,z_x + r\cos\theta\,z_y \end{aligned}" />
                        <p className="mt-2">である。これを <InlineMath math="z_x" />、<InlineMath math="z_y" /> についての連立一次方程式とみると、係数行列の行列式は <InlineMath math="r \neq 0" /> である。第 1 式に <InlineMath math="r\cos\theta" />、第 2 式に <InlineMath math="\sin\theta" /> を掛けて引くと <InlineMath math="rz_x" /> が得られ、同様にして</p>
                        <BlockMath math="\begin{aligned} z_x &= \cos\theta\,z_r - \frac{\sin\theta}{r}z_\theta, \\ z_y &= \sin\theta\,z_r + \frac{\cos\theta}{r}z_\theta \end{aligned}" />
                        <p className="mt-2">である（Proposition 5.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="f(x, y)" /> を <InlineMath math="\mathbb{R}^2 \setminus \{(0, 0)\}" /> 上の <InlineMath math="C^1" /> 級関数とし、ある実数 <InlineMath math="k" /> について、すべての <InlineMath math="t > 0" /> と <InlineMath math="(x, y)" /> で <InlineMath math="f(tx, ty) = t^kf(x, y)" /> が成り立つとする（<InlineMath math="k" /> 次同次関数）。このとき</p>
                    <BlockMath math="xf_x(x, y) + yf_y(x, y) = kf(x, y)" />
                    <p className="mt-2">が成り立つことを示せ（オイラーの同次関数定理）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(x, y)" /> を固定し、<InlineMath math="\varphi(t) = f(tx, ty)" /> とおく。<InlineMath math="f" /> は <InlineMath math="C^1" /> 級なので全微分可能であり（Theorem 4.4-1）、連鎖律（Theorem 5.1-1）より</p>
                        <BlockMath math="\varphi'(t) = f_x(tx, ty) \cdot x + f_y(tx, ty) \cdot y" />
                        <p className="mt-2">である。一方、仮定より <InlineMath math="\varphi(t) = t^kf(x, y)" /> なので <InlineMath math="\varphi'(t) = kt^{k-1}f(x, y)" /> である。<InlineMath math="t = 1" /> とおいて比べると、主張の等式を得る。</p>
                        <p className="mt-2">たとえば <InlineMath math="f(x, y) = x^2 + xy" /> は <InlineMath math="k = 2" /> で、<InlineMath math="x(2x + y) + y \cdot x = 2(x^2 + xy)" /> となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="\varphi" />、<InlineMath math="\psi" /> を <InlineMath math="\mathbb{R}" /> 上の <InlineMath math="C^2" /> 級関数、<InlineMath math="c" /> を正の定数とし、<InlineMath math="u(x, t) = \varphi(x - ct) + \psi(x + ct)" /> とおく。<InlineMath math="u" /> は波動方程式 <InlineMath math="u_{tt} = c^2u_{xx}" /> をみたすことを示せ。</p>
                    <ExerciseSolution>
                        <p>連鎖律（Theorem 5.1-1）を <InlineMath math="\xi = x - ct" />、<InlineMath math="\eta = x + ct" /> に用いると</p>
                        <BlockMath math="\begin{aligned} u_t &= -c\varphi'(\xi) + c\psi'(\eta), \\ u_{tt} &= c^2\varphi''(\xi) + c^2\psi''(\eta) \end{aligned}" />
                        <p className="mt-2">である。同様に</p>
                        <BlockMath math="\begin{aligned} u_x &= \varphi'(\xi) + \psi'(\eta), \\ u_{xx} &= \varphi''(\xi) + \psi''(\eta) \end{aligned}" />
                        <p className="mt-2">である。よって <InlineMath math="u_{tt} = c^2u_{xx}" /> が成り立つ（Definition 5.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}^2" /> 上の <InlineMath math="C^1" /> 級関数とし、すべての点で <InlineMath math="f_x = f_y = 0" /> とする。このとき <InlineMath math="f" /> は定数関数であることを示せ。</p>
                    <ExerciseSolution>
                        <p>任意の 2 点 <InlineMath math="(a, b)" />、<InlineMath math="(x, y)" /> をとり、<InlineMath math="\varphi(t) = f(a + t(x - a),\ b + t(y - b))" />（<InlineMath math="0 \leq t \leq 1" />）とおく。<InlineMath math="f" /> は <InlineMath math="C^1" /> 級なので全微分可能であり（Theorem 4.4-1）、連鎖律（Theorem 5.1-1）より</p>
                        <BlockMath math="\varphi'(t) = f_x \cdot (x - a) + f_y \cdot (y - b) = 0" />
                        <p className="mt-2">である。導関数が <InlineMath math="0" /> なので <InlineMath math="\varphi" /> は定数であり（Corollary 2.2-1）、<InlineMath math="f(x, y) = \varphi(1) = \varphi(0) = f(a, b)" /> である。2 点は任意なので、<InlineMath math="f" /> は定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
