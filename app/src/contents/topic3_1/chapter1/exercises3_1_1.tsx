import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_1_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>単位ベクトル <InlineMath math="\mathbf{u}" /> 方向の方向微分 <InlineMath math="D_{\mathbf{u}} f(\mathbf{p})" /> の定義を述べよ。また、<InlineMath math="f" /> が <InlineMath math="C^1" /> 級のとき、方向微分が勾配を用いてどう表されるかを述べよ。（Definition 1.1-3、Theorem 1.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> を開集合 <InlineMath math="U" /> 上のスカラー場、<InlineMath math="\mathbf{p} \in U" />、<InlineMath math="|\mathbf{u}| = 1" /> とする。極限</p>
                        <BlockMath math="D_{\mathbf{u}} f(\mathbf{p}) = \lim_{h \to 0} \frac{f(\mathbf{p} + h\mathbf{u}) - f(\mathbf{p})}{h}" />
                        <p className="mt-2">が存在するとき、これを <InlineMath math="f" /> の <InlineMath math="\mathbf{p}" /> における <InlineMath math="\mathbf{u}" /> 方向の方向微分という（Definition 1.1-3）。</p>
                        <p className="mt-2"><InlineMath math="f" /> が <InlineMath math="C^1" /> 級ならば方向微分は常に存在し、勾配 <InlineMath math="\nabla f = (f_x, f_y, f_z)" /> を用いて</p>
                        <BlockMath math="D_{\mathbf{u}} f(\mathbf{p}) = \nabla f(\mathbf{p}) \cdot \mathbf{u}" />
                        <p className="mt-2">と表される（Theorem 1.1-1）。特に <InlineMath math="\nabla f(\mathbf{p}) \neq \mathbf{0}" /> のとき、方向微分が最大になるのは <InlineMath math="\mathbf{u} = \nabla f(\mathbf{p})/|\nabla f(\mathbf{p})|" /> のときで、最大値は <InlineMath math="|\nabla f(\mathbf{p})|" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p><InlineMath math="f(x, y, z) = x^2 y + yz^3" /> の勾配を求め、点 <InlineMath math="(1, 1, 1)" /> において <InlineMath math="f" /> が最も急に増加する方向の単位ベクトルと、その方向の増加率を求めよ。</p>
                    <ExerciseSolution>
                        <p>偏導関数を計算すると <InlineMath math="f_x = 2xy" />、<InlineMath math="f_y = x^2 + z^3" />、<InlineMath math="f_z = 3yz^2" /> なので（Definition 1.1-4）</p>
                        <BlockMath math="\nabla f = (2xy,\ x^2 + z^3,\ 3yz^2)" />
                        <p className="mt-2">である。点 <InlineMath math="(1, 1, 1)" /> では <InlineMath math="\nabla f(1, 1, 1) = (2, 2, 3)" /> であり、<InlineMath math="|\nabla f(1, 1, 1)| = \sqrt{4 + 4 + 9} = \sqrt{17}" /> である。</p>
                        <p className="mt-2">Theorem 1.1-1 より、最も急に増加する方向は勾配の方向</p>
                        <BlockMath math="\mathbf{u} = \frac{1}{\sqrt{17}}(2, 2, 3)" />
                        <p className="mt-2">であり、その方向の増加率（方向微分の最大値）は <InlineMath math="\sqrt{17}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>ベクトル場 <InlineMath math="\mathbf{F} = (F_1, F_2, F_3)" /> の発散 <InlineMath math="\mathrm{div}\,\mathbf{F}" /> と回転 <InlineMath math="\mathrm{rot}\,\mathbf{F}" /> の定義を述べよ。また <InlineMath math="\mathbf{F} = (xy, yz, zx)" /> の発散と回転を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C^1" /> 級ベクトル場 <InlineMath math="\mathbf{F}" /> の発散と回転は</p>
                        <BlockMath math="\mathrm{div}\,\mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z}" />
                        <BlockMath math="\mathrm{rot}\,\mathbf{F} = \left(\frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\ \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\ \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y}\right)" />
                        <p className="mt-2">で定義される（Definition 1.2-2、Definition 1.3-1）。</p>
                        <p className="mt-2"><InlineMath math="\mathbf{F} = (xy, yz, zx)" /> では</p>
                        <BlockMath math="\mathrm{div}\,\mathbf{F} = y + z + x" />
                        <p className="mt-2">である。回転の各成分は <InlineMath math="\partial(zx)/\partial y - \partial(yz)/\partial z = 0 - y" />、<InlineMath math="\partial(xy)/\partial z - \partial(zx)/\partial x = 0 - z" />、<InlineMath math="\partial(yz)/\partial x - \partial(xy)/\partial y = 0 - x" /> なので</p>
                        <BlockMath math="\mathrm{rot}\,\mathbf{F} = (-y, -z, -x)" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="f(x, y, z) = x^2 + 2y^2 + 3z^2" /> とする。</p>
                    <p className="mt-2">(1) 点 <InlineMath math="(1, 1, 1)" /> から点 <InlineMath math="(2, 3, 3)" /> へ向かう方向の方向微分を求めよ。</p>
                    <p className="mt-2">(2) 点 <InlineMath math="(1, 1, 1)" /> を通る <InlineMath math="f" /> の等値面の、この点における接平面の方程式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\nabla f = (2x, 4y, 6z)" /> なので <InlineMath math="\nabla f(1, 1, 1) = (2, 4, 6)" /> である。</p>
                        <p className="mt-4">(1) 方向ベクトルは <InlineMath math="(2, 3, 3) - (1, 1, 1) = (1, 2, 2)" /> で、大きさは <InlineMath math="3" /> なので、単位ベクトルは <InlineMath math="\mathbf{u} = (1, 2, 2)/3" /> である。<InlineMath math="f" /> は <InlineMath math="C^1" /> 級なので Theorem 1.1-1 より</p>
                        <BlockMath math="\begin{aligned} D_{\mathbf{u}} f(1, 1, 1) &= (2, 4, 6) \cdot \frac{(1, 2, 2)}{3} \\ &= \frac{2 + 8 + 12}{3} = \frac{22}{3} \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) 点 <InlineMath math="(1, 1, 1)" /> を通る等値面は <InlineMath math="f = 6" />、すなわち楕円面 <InlineMath math="x^2 + 2y^2 + 3z^2 = 6" /> である。Theorem 1.1-2 より、勾配 <InlineMath math="(2, 4, 6)" /> は等値面上のどの曲線の接ベクトルとも直交するので、接平面の法線ベクトルとしてとれる。よって接平面は</p>
                        <BlockMath math="2(x - 1) + 4(y - 1) + 6(z - 1) = 0" />
                        <p className="mt-2">であり、整理すると <InlineMath math="x + 2y + 3z = 6" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\mathbf{F} = (x^3, y, z^2)" /> と、原点を中心とする一辺 <InlineMath math="h" /> の立方体 <InlineMath math="Q_h = [-h/2, h/2]^3" /> を考える。<InlineMath math="Q_h" /> の6つの面を外向きに通る流出量 <InlineMath math="\Phi(h)" />（面 <InlineMath math="x = \pm h/2" /> では <InlineMath math="\pm F_1" /> をその面上で積分したもの、他の面も同様）を直接計算し、<InlineMath math="\Phi(h)/h^3" /> が <InlineMath math="h \to 0" /> のとき <InlineMath math="\mathrm{div}\,\mathbf{F}(\mathbf{0})" /> に収束することを確かめよ。（Proposition 1.2-1）</p>
                    <ExerciseSolution>
                        <p>各面は一辺 <InlineMath math="h" /> の正方形で、面積は <InlineMath math="h^2" /> である。</p>
                        <p className="mt-4">(1) <InlineMath math="x" /> 方向の2面：<InlineMath math="F_1 = x^3" /> は面上で一定なので、寄与は <InlineMath math="\left((h/2)^3 - (-h/2)^3\right) h^2 = (h^3/4) h^2 = h^5/4" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="y" /> 方向の2面：<InlineMath math="F_2 = y" /> なので、寄与は <InlineMath math="\left(h/2 - (-h/2)\right) h^2 = h^3" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="z" /> 方向の2面：<InlineMath math="F_3 = z^2" /> なので、寄与は <InlineMath math="\left((h/2)^2 - (-h/2)^2\right) h^2 = 0" /> である。</p>
                        <p className="mt-2">よって <InlineMath math="\Phi(h) = h^3 + h^5/4" /> であり</p>
                        <BlockMath math="\frac{\Phi(h)}{h^3} = 1 + \frac{h^2}{4} \to 1 \quad (h \to 0)" />
                        <p className="mt-2">である。一方 <InlineMath math="\mathrm{div}\,\mathbf{F} = 3x^2 + 1 + 2z" /> なので <InlineMath math="\mathrm{div}\,\mathbf{F}(\mathbf{0}) = 1" /> であり、Proposition 1.2-1 の主張と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>行列</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 2 & 0 \\ 2 & 0 & -1 \\ 0 & -1 & 3 \end{pmatrix}, \quad B = \begin{pmatrix} 0 & 1 & 0 \\ -1 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}" />
                    <p className="mt-2">に対し、線形なベクトル場 <InlineMath math="\mathbf{F}(\mathbf{x}) = A\mathbf{x}" />、<InlineMath math="\mathbf{G}(\mathbf{x}) = B\mathbf{x}" /> の回転を求めよ。また、回転が <InlineMath math="\mathbf{0}" /> になる方について、<InlineMath math="\nabla\phi" /> がその場に等しくなるスカラー場 <InlineMath math="\phi" /> を1つ求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 1.3-1 より、<InlineMath math="\mathbf{x} \mapsto M\mathbf{x}" /> の回転は <InlineMath math="(m_{32} - m_{23},\ m_{13} - m_{31},\ m_{21} - m_{12})" /> である。</p>
                        <p className="mt-2"><InlineMath math="A" /> は対称行列なので <InlineMath math="\mathrm{rot}\,\mathbf{F} = (-1 - (-1),\ 0 - 0,\ 2 - 2) = \mathbf{0}" /> である。<InlineMath math="B" /> については</p>
                        <BlockMath math="\mathrm{rot}\,\mathbf{G} = (0 - 0,\ 0 - 0,\ -1 - 1) = (0, 0, -2)" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="\mathbf{F} = (x + 2y,\ 2x - z,\ -y + 3z)" /> について、<InlineMath math="\phi = x^2/2 + 2xy - yz + 3z^2/2" /> とおくと</p>
                        <BlockMath math="\nabla\phi = (x + 2y,\ 2x - z,\ -y + 3z) = \mathbf{F}" />
                        <p className="mt-2">である。一般に対称行列 <InlineMath math="A" /> に対して <InlineMath math="\phi = (1/2)\,\mathbf{x} \cdot A\mathbf{x}" /> とおけば <InlineMath math="\nabla\phi = A\mathbf{x}" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="r = |\mathbf{r}|" /> とし、整数 <InlineMath math="n" /> に対して <InlineMath math="\mathbf{r} \neq \mathbf{0}" /> で <InlineMath math="\Delta(r^n) = n(n + 1)r^{n-2}" /> が成り立つことを示せ。また、<InlineMath math="r^n" /> が <InlineMath math="\mathbf{r} \neq \mathbf{0}" /> で調和関数になる <InlineMath math="n" /> をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{r} \neq \mathbf{0}" /> で <InlineMath math="\nabla r = \mathbf{r}/r" /> なので、連鎖律より <InlineMath math="\nabla(r^n) = n r^{n-1}\nabla r = n r^{n-2}\mathbf{r}" /> である（Example 1.4-4）。Example 1.4-4 の公式 <InlineMath math="\mathrm{div}(r^m\mathbf{r}) = (m + 3)r^m" /> を <InlineMath math="m = n - 2" /> で用いると</p>
                        <BlockMath math="\Delta(r^n) = \mathrm{div}(\nabla r^n) = n\,\mathrm{div}(r^{n-2}\mathbf{r}) = n(n + 1)r^{n-2}" />
                        <p className="mt-2">を得る（Definition 1.4-1）。</p>
                        <p className="mt-2"><InlineMath math="r^n" /> が調和関数であることは <InlineMath math="n(n + 1)r^{n-2} = 0" /> と同値であり、<InlineMath math="r^{n-2} > 0" /> なので <InlineMath math="n(n + 1) = 0" />、すなわち <InlineMath math="n = 0" /> または <InlineMath math="n = -1" /> である。<InlineMath math="n = 0" /> は定数関数、<InlineMath math="n = -1" /> は Example 1.4-6 (3) の <InlineMath math="1/r" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="\mathbf{F}, \mathbf{G}" /> を <InlineMath math="C^1" /> 級ベクトル場とするとき</p>
                    <BlockMath math="\begin{aligned} \nabla(\mathbf{F} \cdot \mathbf{G}) &= (\mathbf{F} \cdot \nabla)\mathbf{G} + (\mathbf{G} \cdot \nabla)\mathbf{F} + \mathbf{F} \times \mathrm{rot}\,\mathbf{G} \\ &\quad + \mathbf{G} \times \mathrm{rot}\,\mathbf{F} \end{aligned}" />
                    <p className="mt-2">が成り立つことを示せ。ここで <InlineMath math="(\mathbf{F} \cdot \nabla) = F_1\partial/\partial x + F_2\partial/\partial y + F_3\partial/\partial z" /> を各成分に作用させる。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\partial_j = \partial/\partial x_j" /> と書き、第1成分を比べる。第2・第3成分も添字を巡回させた同じ計算で示される。</p>
                        <p className="mt-2"><InlineMath math="\mathrm{rot}\,\mathbf{G} = (\partial_2 G_3 - \partial_3 G_2,\ \partial_3 G_1 - \partial_1 G_3,\ \partial_1 G_2 - \partial_2 G_1)" /> なので（Definition 1.3-1）、外積の定義（Definition 1.1-1）より</p>
                        <BlockMath math="\begin{aligned} (\mathbf{F} \times \mathrm{rot}\,\mathbf{G})_1 &= F_2(\partial_1 G_2 - \partial_2 G_1) - F_3(\partial_3 G_1 - \partial_1 G_3) \\ &= F_2\,\partial_1 G_2 + F_3\,\partial_1 G_3 - F_2\,\partial_2 G_1 - F_3\,\partial_3 G_1 \end{aligned}" />
                        <p className="mt-2">である。一方 <InlineMath math="((\mathbf{F} \cdot \nabla)\mathbf{G})_1 = F_1\,\partial_1 G_1 + F_2\,\partial_2 G_1 + F_3\,\partial_3 G_1" /> なので、2つを加えると</p>
                        <BlockMath math="\begin{aligned} ((\mathbf{F} \cdot \nabla)\mathbf{G})_1 + (\mathbf{F} \times \mathrm{rot}\,\mathbf{G})_1 &= F_1\,\partial_1 G_1 + F_2\,\partial_1 G_2 \\ &\quad + F_3\,\partial_1 G_3 \\ &= \sum_{j=1}^3 F_j\,\partial_1 G_j \end{aligned}" />
                        <p className="mt-2">となる。<InlineMath math="\mathbf{F}" /> と <InlineMath math="\mathbf{G}" /> を入れ替えた同じ計算により</p>
                        <BlockMath math="((\mathbf{G} \cdot \nabla)\mathbf{F})_1 + (\mathbf{G} \times \mathrm{rot}\,\mathbf{F})_1 = \sum_{j=1}^3 G_j\,\partial_1 F_j" />
                        <p className="mt-2">である。これらを加えると、積の微分法則より</p>
                        <BlockMath math="\begin{aligned} \sum_{j=1}^3 (F_j\,\partial_1 G_j + G_j\,\partial_1 F_j) &= \partial_1\left(\sum_{j=1}^3 F_j G_j\right) \\ &= \partial_1(\mathbf{F} \cdot \mathbf{G}) \end{aligned}" />
                        <p className="mt-2">となり、これは左辺の第1成分である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="f, g" /> を開集合上の <InlineMath math="C^2" /> 級スカラー場とする。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="\mathrm{div}(\nabla f \times \nabla g) = 0" /></p>
                    <p className="mt-2">(2) <InlineMath math="\mathrm{div}(f\nabla g - g\nabla f) = f\Delta g - g\Delta f" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\nabla f" />、<InlineMath math="\nabla g" /> は <InlineMath math="C^1" /> 級ベクトル場なので、Proposition 1.4-4 (1) より</p>
                        <BlockMath math="\mathrm{div}(\nabla f \times \nabla g) = \nabla g \cdot \mathrm{rot}(\nabla f) - \nabla f \cdot \mathrm{rot}(\nabla g)" />
                        <p className="mt-2">である。<InlineMath math="f, g" /> は <InlineMath math="C^2" /> 級なので、Theorem 1.4-1 (1) より <InlineMath math="\mathrm{rot}(\nabla f) = \mathrm{rot}(\nabla g) = \mathbf{0}" /> であり、右辺は <InlineMath math="0" /> である。</p>
                        <p className="mt-4">(2) Proposition 1.4-3 (2) を <InlineMath math="f" /> と <InlineMath math="\nabla g" /> に適用すると</p>
                        <BlockMath math="\mathrm{div}(f\nabla g) = f\,\mathrm{div}(\nabla g) + \nabla f \cdot \nabla g = f\Delta g + \nabla f \cdot \nabla g" />
                        <p className="mt-2">である（Definition 1.4-1）。<InlineMath math="f" /> と <InlineMath math="g" /> を入れ替えると <InlineMath math="\mathrm{div}(g\nabla f) = g\Delta f + \nabla g \cdot \nabla f" /> である。差をとると <InlineMath math="\nabla f \cdot \nabla g" /> の項が打ち消し合い、<InlineMath math="\mathrm{div}(f\nabla g - g\nabla f) = f\Delta g - g\Delta f" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="\mathbf{F}" /> を開集合上の <InlineMath math="C^2" /> 級ベクトル場で、<InlineMath math="\mathrm{div}\,\mathbf{F} = 0" /> かつ <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> をみたすものとする。<InlineMath math="\mathbf{F}" /> の各成分は調和関数であることを示せ。また <InlineMath math="\mathbf{F} = (2x, -2y, 0)" /> がこの条件をみたすことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 1.4-5 より、<InlineMath math="C^2" /> 級ベクトル場について</p>
                        <BlockMath math="\mathrm{rot}(\mathrm{rot}\,\mathbf{F}) = \nabla(\mathrm{div}\,\mathbf{F}) - \Delta\mathbf{F}" />
                        <p className="mt-2">が成り立つ。仮定より <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> なので左辺は <InlineMath math="\mathrm{rot}\,\mathbf{0} = \mathbf{0}" /> であり、<InlineMath math="\mathrm{div}\,\mathbf{F} = 0" /> なので <InlineMath math="\nabla(\mathrm{div}\,\mathbf{F}) = \mathbf{0}" /> である。よって <InlineMath math="\Delta\mathbf{F} = (\Delta F_1, \Delta F_2, \Delta F_3) = \mathbf{0}" /> であり（Definition 1.4-1）、各成分 <InlineMath math="F_i" /> は調和関数である。</p>
                        <p className="mt-2"><InlineMath math="\mathbf{F} = (2x, -2y, 0)" /> では <InlineMath math="\mathrm{div}\,\mathbf{F} = 2 - 2 + 0 = 0" /> である。また係数行列 <InlineMath math="\mathrm{diag}(2, -2, 0)" /> は対称なので、Proposition 1.3-1 より <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> である。実際、各成分 <InlineMath math="2x" />、<InlineMath math="-2y" />、<InlineMath math="0" /> は1次以下の多項式なので2階偏導関数がすべて <InlineMath math="0" /> であり、調和関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
