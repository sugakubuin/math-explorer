import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_1_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>有界閉領域 <InlineMath math="D" /> の境界の正の向きとは何かを述べよ。また、縦線型かつ横線型の領域に対するグリーンの定理を述べよ。（Definition 4.1-1、Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p>境界 <InlineMath math="\partial D" /> をたどるとき、単位接ベクトル <InlineMath math="\mathbf{T} = (T_1, T_2)" /> を左に <InlineMath math="90^\circ" /> 回転させたベクトル <InlineMath math="(-T_2, T_1)" /> が <InlineMath math="D" /> の内側を向く向き、すなわち <InlineMath math="D" /> を左手に見ながら進む向きを正の向きという（Definition 4.1-1）。</p>
                        <p className="mt-2">グリーンの定理：<InlineMath math="D" /> が <InlineMath math="\{a \le x \le b,\ g_1(x) \le y \le g_2(x)\}" /> と <InlineMath math="\{c \le y \le d,\ k_1(y) \le x \le k_2(y)\}" /> の2通りに表される有界閉領域で、<InlineMath math="P, Q" /> が <InlineMath math="D" /> を含む開集合上の <InlineMath math="C^1" /> 級関数ならば</p>
                        <BlockMath math="\oint_{\partial D} P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy" />
                        <p className="mt-2">が成り立つ。左辺は正の向きにとる（Theorem 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>頂点 <InlineMath math="(0, 0)" />、<InlineMath math="(3, 0)" />、<InlineMath math="(4, 2)" />、<InlineMath math="(1, 3)" /> をこの順に結んだ四角形の面積を、多角形の面積公式で求めよ。</p>
                    <ExerciseSolution>
                        <p>頂点はこの順で反時計回りに並んでいる。Proposition 4.3-2 の各項 <InlineMath math="x_k y_{k+1} - x_{k+1} y_k" /> は</p>
                        <BlockMath math="\begin{aligned} 0 \cdot 0 - 3 \cdot 0 &= 0, \quad 3 \cdot 2 - 4 \cdot 0 = 6, \\ 4 \cdot 3 - 1 \cdot 2 &= 10, \quad 1 \cdot 0 - 0 \cdot 3 = 0 \end{aligned}" />
                        <p className="mt-2">なので、面積は <InlineMath math="(0 + 6 + 10 + 0)/2 = 8" /> である。</p>
                        <p className="mt-2">検算として、対角線 <InlineMath math="(0, 0)" />-<InlineMath math="(4, 2)" /> で2つの三角形に分けると、それぞれの面積は <InlineMath math="|3 \cdot 2 - 0 \cdot 4|/2 = 3" />、<InlineMath math="|4 \cdot 3 - 2 \cdot 1|/2 = 5" /> であり、合計 <InlineMath math="8" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>平面の有界閉領域 <InlineMath math="D" /> の境界上の外向き単位法線ベクトル <InlineMath math="\mathbf{n}" /> を、正の向きの単位接ベクトル <InlineMath math="\mathbf{T} = (T_1, T_2)" /> で表せ。また、ベクトル場 <InlineMath math="\mathbf{F}" /> の <InlineMath math="\partial D" /> を通る流出量と発散の関係（2次元の発散定理）を述べよ。</p>
                    <ExerciseSolution>
                        <p>外向き単位法線は <InlineMath math="\mathbf{T}" /> を右に <InlineMath math="90^\circ" /> 回転させた</p>
                        <BlockMath math="\mathbf{n} = (T_2, -T_1)" />
                        <p className="mt-2">である（Definition 4.4-1）。</p>
                        <p className="mt-2"><InlineMath math="D" /> にグリーンの定理が成り立ち、<InlineMath math="\mathbf{F} = (F_1, F_2)" /> が <InlineMath math="D" /> を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場ならば</p>
                        <BlockMath math="\oint_{\partial D} \mathbf{F} \cdot \mathbf{n}\,ds = \iint_D \mathrm{div}\,\mathbf{F}\,dx\,dy" />
                        <p className="mt-2">が成り立つ（Proposition 4.4-2）。左辺が境界を通って外へ出る流出量であり、<InlineMath math="\mathbf{n}\,ds = (dy, -dx)" /> を用いると <InlineMath math="\displaystyle \oint_{\partial D} F_1\,dy - F_2\,dx" /> と書ける。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>単位正方形 <InlineMath math="D = [0, 1] \times [0, 1]" /> と <InlineMath math="P = xy^2" />、<InlineMath math="Q = x^2 y + x" /> について、グリーンの定理の両辺をそれぞれ計算し、一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>右辺：<InlineMath math="\partial Q/\partial x - \partial P/\partial y = (2xy + 1) - 2xy = 1" /> なので、<InlineMath math="\displaystyle \iint_D 1\,dx\,dy = 1" /> である。</p>
                        <p className="mt-2">左辺：境界を反時計回りに4辺に分ける。</p>
                        <p className="mt-4">(1) 下の辺 <InlineMath math="y = 0" />（<InlineMath math="x" /> は <InlineMath math="0" /> から <InlineMath math="1" />）：<InlineMath math="P = 0" />、<InlineMath math="dy = 0" /> なので <InlineMath math="0" /> である。</p>
                        <p className="mt-4">(2) 右の辺 <InlineMath math="x = 1" />（<InlineMath math="y" /> は <InlineMath math="0" /> から <InlineMath math="1" />）：<InlineMath math="dx = 0" />、<InlineMath math="Q = y + 1" /> なので <InlineMath math="\displaystyle \int_0^1 (y + 1)\,dy = 3/2" /> である。</p>
                        <p className="mt-4">(3) 上の辺 <InlineMath math="y = 1" />（<InlineMath math="x" /> は <InlineMath math="1" /> から <InlineMath math="0" />）：<InlineMath math="dy = 0" />、<InlineMath math="P = x" /> なので <InlineMath math="\displaystyle \int_1^0 x\,dx = -1/2" /> である。</p>
                        <p className="mt-4">(4) 左の辺 <InlineMath math="x = 0" />（<InlineMath math="y" /> は <InlineMath math="1" /> から <InlineMath math="0" />）：<InlineMath math="dx = 0" />、<InlineMath math="Q = 0" /> なので <InlineMath math="0" /> である。</p>
                        <p className="mt-2">合計は <InlineMath math="3/2 - 1/2 = 1" /> であり、右辺と一致する（Theorem 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="C" /> を原点中心、半径 <InlineMath math="R" /> の円を反時計回りにたどる曲線とする。グリーンの定理を用いて</p>
                    <BlockMath math="\oint_C y^3\,dx - x^3\,dy" />
                    <p className="mt-2">を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P = y^3" />、<InlineMath math="Q = -x^3" /> は <InlineMath math="\mathbb{R}^2" /> 上の <InlineMath math="C^1" /> 級関数であり、半径 <InlineMath math="R" /> の円板 <InlineMath math="D" /> は単純領域である（Example 4.2-1）。<InlineMath math="\partial Q/\partial x - \partial P/\partial y = -3x^2 - 3y^2" /> なので、Theorem 4.1-1 と極座標より</p>
                        <BlockMath math="\begin{aligned} \oint_C y^3\,dx - x^3\,dy &= -3\iint_D (x^2 + y^2)\,dx\,dy \\ &= -3\int_0^{2\pi}\int_0^R \rho^2 \cdot \rho\,d\rho\,d\theta \\ &= -3 \cdot 2\pi \cdot \frac{R^4}{4} = -\frac{3\pi R^4}{2} \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>サイクロイドの1つのアーチ <InlineMath math="(t - \sin t,\ 1 - \cos t)" />（<InlineMath math="0 \le t \le 2\pi" />）と <InlineMath math="x" /> 軸で囲まれた領域の面積を、線積分による面積公式を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p>領域 <InlineMath math="D" /> の境界は、<InlineMath math="x" /> 軸上の線分と、アーチからなる。<InlineMath math="D" /> はアーチの下側にあるので、正の向きでは <InlineMath math="x" /> 軸上を <InlineMath math="(0, 0)" /> から <InlineMath math="(2\pi, 0)" /> へ進み、アーチを <InlineMath math="t" /> が <InlineMath math="2\pi" /> から <InlineMath math="0" /> へ減る向きにたどる（Definition 4.1-1）。</p>
                        <p className="mt-2">Proposition 4.3-1 の <InlineMath math="\displaystyle |D| = -\oint_{\partial D} y\,dx" /> を用いる。<InlineMath math="x" /> 軸上では <InlineMath math="y = 0" /> なので寄与は <InlineMath math="0" /> である。アーチ上では <InlineMath math="y = 1 - \cos t" />、<InlineMath math="dx = (1 - \cos t)\,dt" /> なので</p>
                        <BlockMath math="\begin{aligned} |D| &= -\int_{2\pi}^0 (1 - \cos t)^2\,dt \\ &= \int_0^{2\pi} (1 - 2\cos t + \cos^2 t)\,dt \\ &= 2\pi - 0 + \pi = 3\pi \end{aligned}" />
                        <p className="mt-2">である。サイクロイドの1つのアーチの下の面積は、転がる円の面積 <InlineMath math="\pi" /> の3倍である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\mathbf{F} = (x^3, y^3)" /> が単位円板 <InlineMath math="D" /> の境界を通って外へ出る流出量を、境界上の線積分と発散の二重積分の両方で計算し、一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>境界上の計算：単位円上では外向き単位法線は <InlineMath math="\mathbf{n} = (\cos t, \sin t)" /> であり（Example 4.4-2）、<InlineMath math="ds = dt" /> なので</p>
                        <BlockMath math="\oint_{\partial D} \mathbf{F} \cdot \mathbf{n}\,ds = \int_0^{2\pi} (\cos^4 t + \sin^4 t)\,dt" />
                        <p className="mt-2">である。<InlineMath math="\displaystyle \int_0^{2\pi} \cos^4 t\,dt = \int_0^{2\pi} \sin^4 t\,dt = 3\pi/4" /> なので、流出量は <InlineMath math="3\pi/2" /> である。ここで <InlineMath math="\cos^4 t = (3 + 4\cos 2t + \cos 4t)/8" /> を用いた。</p>
                        <p className="mt-2">発散による計算：<InlineMath math="\mathrm{div}\,\mathbf{F} = 3x^2 + 3y^2" /> なので、Proposition 4.4-2 と極座標より</p>
                        <BlockMath math="\begin{aligned} \iint_D 3(x^2 + y^2)\,dx\,dy &= 3\int_0^{2\pi}\int_0^1 \rho^3\,d\rho\,d\theta \\ &= 3 \cdot \frac{1}{4} \cdot 2\pi = \frac{3\pi}{2} \end{aligned}" />
                        <p className="mt-2">である。両者は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="\mathbf{F} = \left(-y/(x^2 + y^2),\ x/(x^2 + y^2)\right)" /> とし、<InlineMath math="C" /> を正方形 <InlineMath math="[-1, 1] \times [-1, 1]" /> の周を反時計回りにたどる曲線とする。<InlineMath math="\displaystyle \oint_C \mathbf{F} \cdot d\mathbf{r} = 2\pi" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{F}" /> は原点で定義されないので、正方形全体にグリーンの定理を適用することはできない。そこで、正方形から原点中心、半径 <InlineMath math="1/2" /> の開円板を除いた領域 <InlineMath math="D" /> を考える。</p>
                        <p className="mt-2"><InlineMath math="D" /> を座標軸で4つの部分に分けると、各部分は単純領域である。例えば第1象限の部分は、<InlineMath math="0 \le x < 1/2" /> では <InlineMath math="\sqrt{1/4 - x^2} \le y \le 1" />、<InlineMath math="1/2 \le x \le 1" /> では <InlineMath math="0 \le y \le 1" /> と表されて縦線型であり、<InlineMath math="x" /> と <InlineMath math="y" /> を入れ替えた表示で横線型でもある（Definition 4.2-1）。他の象限も対称性から同様である。<InlineMath math="\mathbf{F}" /> は <InlineMath math="D" /> を含む開集合（原点を除いた平面）上で <InlineMath math="C^1" /> 級なので、Theorem 4.2-1 が適用できる。</p>
                        <p className="mt-2"><InlineMath math="P = -y/(x^2 + y^2)" />、<InlineMath math="Q = x/(x^2 + y^2)" /> について、Example 3.4-6 の計算より <InlineMath math="\partial Q/\partial x - \partial P/\partial y = 0" /> である。<InlineMath math="D" /> の境界の正の向きは、外側の正方形 <InlineMath math="C" /> が反時計回り、内側の円 <InlineMath math="C'" /> が時計回りである（Definition 4.1-1）。よって、<InlineMath math="C'" /> を反時計回りにたどったものを <InlineMath math="C'_+" /> とすると</p>
                        <BlockMath math="0 = \iint_D 0\,dx\,dy = \oint_C \mathbf{F} \cdot d\mathbf{r} - \oint_{C'_+} \mathbf{F} \cdot d\mathbf{r}" />
                        <p className="mt-2">である（Proposition 3.3-1 (2)）。<InlineMath math="C'_+" />：<InlineMath math="(\cos t, \sin t)/2" /> に沿っては <InlineMath math="\mathbf{F} = 2(-\sin t, \cos t)" />、<InlineMath math="\mathbf{r}' = (-\sin t, \cos t)/2" /> なので、被積分関数は <InlineMath math="1" /> であり <InlineMath math="\displaystyle \oint_{C'_+} \mathbf{F} \cdot d\mathbf{r} = 2\pi" /> である。したがって <InlineMath math="\displaystyle \oint_C \mathbf{F} \cdot d\mathbf{r} = 2\pi" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="D" /> をグリーンの定理が成り立つ有界閉領域、<InlineMath math="f" /> を <InlineMath math="D" /> を含む開集合上の <InlineMath math="C^1" /> 級関数、<InlineMath math="g" /> を同じ開集合上の <InlineMath math="C^2" /> 級関数とする。<InlineMath math="\mathbf{n}" /> を <InlineMath math="\partial D" /> の外向き単位法線とし、<InlineMath math="\partial g/\partial n = \nabla g \cdot \mathbf{n}" /> とおく。</p>
                    <p className="mt-2">(1) グリーンの第1恒等式</p>
                    <BlockMath math="\iint_D (f\Delta g + \nabla f \cdot \nabla g)\,dx\,dy = \oint_{\partial D} f\frac{\partial g}{\partial n}\,ds" />
                    <p className="mt-2">を示せ。</p>
                    <p className="mt-2">(2) <InlineMath math="g" /> が調和関数で <InlineMath math="\partial D" /> 上 <InlineMath math="g = 0" /> ならば、<InlineMath math="D" /> の内部で <InlineMath math="\nabla g = \mathbf{0}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\mathbf{F} = f\nabla g = (f g_x, f g_y)" /> とおくと、<InlineMath math="\mathbf{F}" /> は <InlineMath math="C^1" /> 級である。2変数の積の微分より</p>
                        <BlockMath math="\begin{aligned} \mathrm{div}\,\mathbf{F} &= (f g_x)_x + (f g_y)_y \\ &= f(g_{xx} + g_{yy}) + f_x g_x + f_y g_y \\ &= f\Delta g + \nabla f \cdot \nabla g \end{aligned}" />
                        <p className="mt-2">である。一方、境界上で <InlineMath math="\mathbf{F} \cdot \mathbf{n} = f\,\nabla g \cdot \mathbf{n} = f\,\partial g/\partial n" /> である。Proposition 4.4-2 を <InlineMath math="\mathbf{F}" /> に適用すれば (1) を得る。</p>
                        <p className="mt-4">(2) <InlineMath math="g" /> は <InlineMath math="C^2" /> 級なので、(1) で <InlineMath math="f = g" /> とおける。<InlineMath math="\Delta g = 0" /> であり、<InlineMath math="\partial D" /> 上で <InlineMath math="g = 0" /> なので右辺は <InlineMath math="0" /> である。よって</p>
                        <BlockMath math="\iint_D |\nabla g|^2\,dx\,dy = 0" />
                        <p className="mt-2">である。<InlineMath math="|\nabla g|^2" /> は連続で <InlineMath math="0" /> 以上である。もし内部の点 <InlineMath math="\mathbf{p}" /> で <InlineMath math="|\nabla g(\mathbf{p})|^2 = c > 0" /> ならば、連続性から <InlineMath math="\mathbf{p}" /> を中心とするある小円板が <InlineMath math="D" /> に含まれ、その上で <InlineMath math="|\nabla g|^2 > c/2" /> となる。すると積分は、<InlineMath math="c/2" /> に小円板の面積を掛けた正の値以上となり矛盾する。よって <InlineMath math="D" /> の内部で <InlineMath math="\nabla g = \mathbf{0}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="u" /> を、原点中心、半径 <InlineMath math="R" /> の閉円板を含む開集合上の <InlineMath math="C^2" /> 級の調和関数とする。<InlineMath math="0 < \rho \le R" /> に対して</p>
                    <BlockMath math="M(\rho) = \frac{1}{2\pi}\int_0^{2\pi} u(\rho\cos\theta, \rho\sin\theta)\,d\theta" />
                    <p className="mt-2">とおくとき、<InlineMath math="M(\rho) = u(0, 0)" /> であることを示せ（平均値の性質）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{e}(\theta) = (\cos\theta, \sin\theta)" /> とおく。被積分関数 <InlineMath math="u(\rho\,\mathbf{e}(\theta))" /> とその <InlineMath math="\rho" /> による偏導関数 <InlineMath math="\nabla u(\rho\,\mathbf{e}(\theta)) \cdot \mathbf{e}(\theta)" /> は連続なので、積分記号下の微分により</p>
                        <BlockMath math="M'(\rho) = \frac{1}{2\pi}\int_0^{2\pi} \nabla u(\rho\,\mathbf{e}(\theta)) \cdot \mathbf{e}(\theta)\,d\theta" />
                        <p className="mt-2">である。半径 <InlineMath math="\rho" /> の円 <InlineMath math="C_\rho" /> を <InlineMath math="\rho\,\mathbf{e}(\theta)" /> と反時計回りにたどると、外向き単位法線は <InlineMath math="\mathbf{e}(\theta)" />、<InlineMath math="ds = \rho\,d\theta" /> である（Example 4.4-2 と同様）。よって</p>
                        <BlockMath math="M'(\rho) = \frac{1}{2\pi\rho}\oint_{C_\rho} \nabla u \cdot \mathbf{n}\,ds" />
                        <p className="mt-2">である。<InlineMath math="\nabla u" /> は <InlineMath math="C^1" /> 級なので、半径 <InlineMath math="\rho" /> の円板 <InlineMath math="D_\rho" />（単純領域）に Proposition 4.4-2 を適用すると</p>
                        <BlockMath math="\begin{aligned} \oint_{C_\rho} \nabla u \cdot \mathbf{n}\,ds &= \iint_{D_\rho} \mathrm{div}(\nabla u)\,dx\,dy \\ &= \iint_{D_\rho} \Delta u\,dx\,dy = 0 \end{aligned}" />
                        <p className="mt-2">となる。したがって <InlineMath math="(0, R]" /> 上で <InlineMath math="M'(\rho) = 0" /> であり、<InlineMath math="M" /> は定数である。</p>
                        <p className="mt-2">最後に <InlineMath math="\rho \to 0" /> の極限を調べる。<InlineMath math="u" /> は原点で連続なので、任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="\delta > 0" /> があり、<InlineMath math="|\mathbf{x}| < \delta" /> ならば <InlineMath math="|u(\mathbf{x}) - u(0, 0)| < \varepsilon" /> である。<InlineMath math="\rho < \delta" /> のとき</p>
                        <BlockMath math="\begin{aligned} &|M(\rho) - u(0, 0)| \\ &\quad \le \frac{1}{2\pi}\int_0^{2\pi} |u(\rho\,\mathbf{e}(\theta)) - u(0, 0)|\,d\theta \\ &\quad < \varepsilon \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="M" /> は定数なので <InlineMath math="M(\rho) = u(0, 0)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
