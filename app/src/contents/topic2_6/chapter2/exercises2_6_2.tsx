import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_6_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>関数 <InlineMath math="f(x, y)" /> が集合 <InlineMath math="D" /> 上で <InlineMath math="y" /> に関するリプシッツ条件をみたすことの定義を述べよ。また、<InlineMath math="f(x, y) = x^2 + 3y" /> が平面全体で <InlineMath math="y" /> に関するリプシッツ条件をみたすことを示せ。</p>
                    <ExerciseSolution>
                        <p>定数 <InlineMath math="L \geq 0" /> が存在して、<InlineMath math="(x, y_1), (x, y_2) \in D" /> ならば <InlineMath math="|f(x, y_1) - f(x, y_2)| \leq L|y_1 - y_2|" /> が成り立つとき、<InlineMath math="f" /> は <InlineMath math="D" /> 上で <InlineMath math="y" /> に関するリプシッツ条件をみたすという（Definition 2.2-1）。</p>
                        <p className="mt-2"><InlineMath math="f(x, y) = x^2 + 3y" /> については</p>
                        <BlockMath math="|f(x, y_1) - f(x, y_2)| = |3y_1 - 3y_2| = 3|y_1 - y_2|" />
                        <p className="mt-2">であるから、<InlineMath math="L = 3" /> としてリプシッツ条件をみたす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>初期値問題 <InlineMath math="y' = 1 + y^2" />、<InlineMath math="y(0) = 0" /> の解を求め、この初期値問題には <InlineMath math="\mathbb{R}" /> 全体で定義された解（大域解）が存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>変数分離形であり、<InlineMath math="1 + y^2 > 0" /> なので</p>
                        <BlockMath math="\int\frac{dy}{1 + y^2} = \int dx, \quad \arctan y = x + C" />
                        <p className="mt-2">を得る。<InlineMath math="y(0) = 0" /> より <InlineMath math="C = 0" /> であり、解は <InlineMath math="y = \tan x" />（<InlineMath math="-\pi/2 < x < \pi/2" />）である。</p>
                        <p className="mt-2"><InlineMath math="\mathbb{R}" /> 全体で定義された解 <InlineMath math="\psi" /> があったとする。合成関数の微分法より</p>
                        <BlockMath math="\frac{d}{dx}\arctan\psi(x) = \frac{\psi'(x)}{1 + \psi(x)^2} = 1" />
                        <p className="mt-2">であり、<InlineMath math="\arctan\psi(0) = 0" /> なので、すべての <InlineMath math="x \in \mathbb{R}" /> で <InlineMath math="\arctan\psi(x) = x" /> となる。しかし <InlineMath math="\arctan" /> の値は <InlineMath math="(-\pi/2, \pi/2)" /> に含まれるので、<InlineMath math="x = 2" /> で矛盾する。よって大域解は存在しない（Definition 2.1-2）。解 <InlineMath math="\tan x" /> は <InlineMath math="x \to \pi/2 - 0" /> で発散し、有限の区間でしか定義されない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>初期値問題 <InlineMath math="y' = x + y" />、<InlineMath math="y(0) = 0" /> のピカール反復列 <InlineMath math="\phi_0, \phi_1, \phi_2, \phi_3" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>ピカール反復列は <InlineMath math="\phi_0 = 0" />、<InlineMath math="\displaystyle \phi_{k+1}(x) = \int_0^x \bigl(t + \phi_k(t)\bigr)\,dt" /> で定まる（Definition 2.4-1）。</p>
                        <BlockMath math="\begin{aligned} \phi_1(x) &= \int_0^x t\,dt = \frac{x^2}{2}, \\ \phi_2(x) &= \int_0^x\left(t + \frac{t^2}{2}\right)dt = \frac{x^2}{2} + \frac{x^3}{6}, \\ \phi_3(x) &= \int_0^x\left(t + \frac{t^2}{2} + \frac{t^3}{6}\right)dt = \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24} \end{aligned}" />
                        <p className="mt-2">である。これは真の解 <InlineMath math="y = e^x - 1 - x" /> のテイラー展開の部分和になっている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>次の問いに答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="f(x, y) = \sin(xy)" /> は閉長方形 <InlineMath math="R = [-1, 1] \times [-2, 2]" /> 上で <InlineMath math="y" /> に関するリプシッツ条件をみたすことを示し、リプシッツ定数を一つ求めよ。</p>
                    <p className="mt-2">(2) <InlineMath math="f(x, y) = \sqrt{|y|}" /> は、直線 <InlineMath math="y = 0" /> 上の点を含むどんな閉長方形の上でも、<InlineMath math="y" /> に関するリプシッツ条件をみたさないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\partial f/\partial y = x\cos(xy)" /> であり、<InlineMath math="R" /> 上で <InlineMath math="|x\cos(xy)| \leq |x| \leq 1" /> である。Proposition 2.2-1 より、<InlineMath math="f" /> は <InlineMath math="R" /> 上で <InlineMath math="L = 1" /> のリプシッツ条件をみたす。</p>
                        <p className="mt-4">(2) 閉長方形が点 <InlineMath math="(x_1, 0)" /> を含み、<InlineMath math="y" /> 方向に <InlineMath math="[-b, b]" /> を含むとする（<InlineMath math="b > 0" />）。リプシッツ条件をみたすと仮定すると、<InlineMath math="0 < y \leq b" /> について</p>
                        <BlockMath math="|f(x_1, y) - f(x_1, 0)| = \sqrt{y} \leq Ly" />
                        <p className="mt-2">となり、<InlineMath math="1/\sqrt{y} \leq L" /> である。<InlineMath math="y \to +0" /> とすると左辺は限りなく大きくなるので矛盾する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>初期値問題 <InlineMath math="y' = x^2 + y^2" />、<InlineMath math="y(0) = 0" /> について、閉長方形 <InlineMath math="R = [-1, 1] \times [-1, 1]" /> を用いる。</p>
                    <p className="mt-2">(1) 解の存在と一意性が保証される区間 <InlineMath math="[-h, h]" /> の幅 <InlineMath math="h" /> を求めよ。（Theorem 2.3-2）</p>
                    <p className="mt-2">(2) <InlineMath math="R" /> 上のリプシッツ定数 <InlineMath math="L" /> を求め、縮小写像の方法で解の存在が保証される区間 <InlineMath math="[-h_1, h_1]" /> の条件を述べよ。（Theorem 2.4-2）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="a = b = 1" /> である。<InlineMath math="R" /> 上で <InlineMath math="|f| = x^2 + y^2 \leq 2" /> であり、最大値は <InlineMath math="M = 2" /> である。Theorem 2.3-2 より</p>
                        <BlockMath math="h = \min\left(a, \frac{b}{M}\right) = \min\left(1, \frac{1}{2}\right) = \frac{1}{2}" />
                        <p className="mt-2">であり、区間 <InlineMath math="[-1/2, 1/2]" /> 上で解がただ一つ存在する。</p>
                        <p className="mt-4">(2) <InlineMath math="\partial f/\partial y = 2y" /> なので、<InlineMath math="R" /> 上で <InlineMath math="|\partial f/\partial y| \leq 2" /> であり、Proposition 2.2-1 より <InlineMath math="L = 2" /> ととれる。Theorem 2.4-2 では <InlineMath math="h_1 \leq \min(a, b/M) = 1/2" /> かつ <InlineMath math="Lh_1 = 2h_1 < 1" /> が必要なので、<InlineMath math="0 < h_1 < 1/2" /> である。このとき <InlineMath math="T" /> は縮小率 <InlineMath math="2h_1" /> の縮小写像である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="f" /> は帯状領域 <InlineMath math="D = [x_0, x_1] \times \mathbb{R}" /> 上で連続で、定数 <InlineMath math="L" /> の <InlineMath math="y" /> に関するリプシッツ条件をみたすとする。<InlineMath math="\phi" />、<InlineMath math="\psi" /> を <InlineMath math="[x_0, x_1]" /> 上の <InlineMath math="y' = f(x, y)" /> の解で、<InlineMath math="\phi(x_0) = y_0" />、<InlineMath math="\psi(x_0) = z_0" /> をみたすものとする。このとき、<InlineMath math="[x_0, x_1]" /> 上で</p>
                    <BlockMath math="|\phi(x) - \psi(x)| \leq |y_0 - z_0|e^{L(x - x_0)}" />
                    <p className="mt-2">が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p>Lemma 2.3-1 より、解は積分方程式をみたすので</p>
                        <BlockMath math="\begin{aligned} \phi(x) - \psi(x) &= y_0 - z_0 \\ &\quad + \int_{x_0}^{x}\bigl(f(t, \phi(t)) - f(t, \psi(t))\bigr)dt \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="u(x) = |\phi(x) - \psi(x)|" /> とおくと、<InlineMath math="u" /> は連続で <InlineMath math="u \geq 0" /> であり、リプシッツ条件より</p>
                        <BlockMath math="u(x) \leq |y_0 - z_0| + \int_{x_0}^{x}L\,u(t)\,dt" />
                        <p className="mt-2">となる。Lemma 2.3-2（グロンウォールの不等式）を <InlineMath math="a = |y_0 - z_0|" /> として適用すると、<InlineMath math="u(x) \leq |y_0 - z_0|e^{L(x - x_0)}" /> を得る。特に <InlineMath math="y_0 = z_0" /> なら <InlineMath math="\phi = \psi" /> であり、一意性が再び得られる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="I = [0, 1]" /> とし、<InlineMath math="\phi \in C(I)" /> に対して</p>
                    <BlockMath math="T\phi(x) = 1 + \int_0^x t\,\phi(t)\,dt" />
                    <p className="mt-2">と定める。<InlineMath math="T" /> は <InlineMath math="C(I)" /> 上の縮小写像であることを示し、縮小率を求めよ。また、<InlineMath math="\phi_0 = 1" /> から始めた反復列 <InlineMath math="\phi_n = T^n\phi_0" /> について、<InlineMath math="\|\phi_n - \phi^*\|_\infty" /> の上界を <InlineMath math="n" /> の式で与えよ（<InlineMath math="\phi^*" /> は <InlineMath math="T" /> の不動点）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\phi, \psi \in C(I)" />、<InlineMath math="x \in I" /> について</p>
                        <BlockMath math="\begin{aligned} |T\phi(x) - T\psi(x)| &\leq \int_0^x t\,|\phi(t) - \psi(t)|\,dt \\ &\leq \|\phi - \psi\|_\infty\int_0^1 t\,dt \\ &= \frac{1}{2}\|\phi - \psi\|_\infty \end{aligned}" />
                        <p className="mt-2">である。よって <InlineMath math="\|T\phi - T\psi\|_\infty \leq \frac{1}{2}\|\phi - \psi\|_\infty" /> であり、<InlineMath math="T" /> は縮小率 <InlineMath math="k = 1/2" /> の縮小写像である（Definition 2.4-2）。<InlineMath math="X = C(I)" /> は閉部分集合である。</p>
                        <p className="mt-2"><InlineMath math="\displaystyle \phi_1(x) = 1 + \int_0^x t\,dt = 1 + x^2/2" /> なので <InlineMath math="\|\phi_1 - \phi_0\|_\infty = 1/2" /> である。Theorem 2.4-1 の誤差評価より</p>
                        <BlockMath math="\|\phi_n - \phi^*\|_\infty \leq \frac{(1/2)^n}{1 - 1/2}\cdot\frac{1}{2} = \frac{1}{2^n}" />
                        <p className="mt-2">である。なお、不動点 <InlineMath math="\phi^*" /> は <InlineMath math="y' = xy" />、<InlineMath math="y(0) = 1" /> の解 <InlineMath math="e^{x^2/2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="2" number={8}>
                    <p>初期値問題 <InlineMath math="y' = x + y" />、<InlineMath math="y(0) = 0" /> について、<InlineMath math="[0, 1]" /> を2等分したオイラーの折れ線の <InlineMath math="x = 1" /> での値を求めよ。</p>
                    <ExerciseSolution>
                        <p>Definition 2.5-1 で、刻み幅は <InlineMath math="1/2" /> である。<InlineMath math="x_0 = 0" />、<InlineMath math="y_0 = 0" /> では <InlineMath math="f = 0" /> なので <InlineMath math="y_1 = 0" /> となる。</p>
                        <p><InlineMath math="x_1 = 1/2" /> では <InlineMath math="f = 1/2 + 0 = 1/2" /> なので、<InlineMath math="y_2 = 0 + (1/2)(1/2) = 1/4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={9}>
                    <p>閉長方形 <InlineMath math="R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]" /> 上で <InlineMath math="f" /> は連続で、定数 <InlineMath math="L" /> の <InlineMath math="y" /> に関するリプシッツ条件をみたすとし、<InlineMath math="\displaystyle M = \max_R|f| > 0" />、<InlineMath math="h = \min(a, b/M)" />、<InlineMath math="I = [x_0 - h, x_0 + h]" /> とする。ピカール反復列 <InlineMath math="\phi_k" /> について、次を示せ。</p>
                    <p className="mt-2">(1) すべての <InlineMath math="k" /> と <InlineMath math="x \in I" /> について <InlineMath math="|\phi_k(x) - y_0| \leq b" /> である。</p>
                    <p className="mt-2">(2) すべての <InlineMath math="k \geq 0" /> と <InlineMath math="x \in I" /> について</p>
                    <BlockMath math="|\phi_{k+1}(x) - \phi_k(x)| \leq \frac{ML^k|x - x_0|^{k+1}}{(k + 1)!}" />
                    <p className="mt-2">が成り立つ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="k" /> に関する帰納法で示す。<InlineMath math="k = 0" /> では <InlineMath math="\phi_0 = y_0" /> なので、<InlineMath math="\phi_0" /> は定数関数として連続で、<InlineMath math="|\phi_0 - y_0| = 0 \leq b" /> である。<InlineMath math="\phi_k" /> が <InlineMath math="I" /> 上で連続で <InlineMath math="|\phi_k - y_0| \leq b" /> をみたすとすると、<InlineMath math="(t, \phi_k(t)) \in R" /> なので <InlineMath math="t \mapsto f(t, \phi_k(t))" /> は連続で <InlineMath math="|f(t, \phi_k(t))| \leq M" /> である。よって <InlineMath math="\phi_{k+1}" /> は定義できて連続であり</p>
                        <BlockMath math="\begin{aligned} |\phi_{k+1}(x) - y_0| &= \left|\int_{x_0}^{x}f(t, \phi_k(t))\,dt\right| \\ &\leq M|x - x_0| \leq Mh \leq b \end{aligned}" />
                        <p className="mt-2">となる。</p>
                        <p className="mt-4">(2) <InlineMath math="k" /> に関する帰納法で示す。<InlineMath math="k = 0" /> では、(1) と同じ計算で <InlineMath math="|\phi_1(x) - \phi_0(x)| \leq M|x - x_0|" /> である。<InlineMath math="k" /> で成り立つとすると、(1) より <InlineMath math="(t, \phi_{k+1}(t))" />、<InlineMath math="(t, \phi_k(t))" /> はともに <InlineMath math="R" /> に属するので、リプシッツ条件より</p>
                        <BlockMath math="\begin{aligned} &|\phi_{k+2}(x) - \phi_{k+1}(x)| \\ &\quad \leq \left|\int_{x_0}^{x}L|\phi_{k+1}(t) - \phi_k(t)|\,dt\right| \\ &\quad \leq \left|\int_{x_0}^{x}\frac{ML^{k+1}|t - x_0|^{k+1}}{(k + 1)!}\,dt\right| \\ &\quad = \frac{ML^{k+1}|x - x_0|^{k+2}}{(k + 2)!} \end{aligned}" />
                        <p className="mt-2">となり、<InlineMath math="k + 1" /> でも成り立つ。</p>
                        <p className="mt-2">この評価より、<InlineMath math="\displaystyle \sum_k \|\phi_{k+1} - \phi_k\|_\infty \leq \sum_k ML^kh^{k+1}/(k + 1)!" /> は収束し、反復列が解に一様収束することの根拠になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="y' = 3y^{2/3}" />、<InlineMath math="y(0) = 0" /> について、次を示せ。</p>
                    <p className="mt-2">(1) 各 <InlineMath math="c \geq 0" /> について、<InlineMath math="y = 0" />（<InlineMath math="x \leq c" />）、<InlineMath math="y = (x - c)^3" />（<InlineMath math="x > c" />）で定めた関数 <InlineMath math="\phi_c" /> は <InlineMath math="\mathbb{R}" /> 上の解である。したがって、この初期値問題は無数の解をもつ。</p>
                    <p className="mt-2">(2) <InlineMath math="f(x, y) = 3y^{2/3}" /> は、原点を含むどんな閉長方形の上でも <InlineMath math="y" /> に関するリプシッツ条件をみたさない。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x < c" /> では <InlineMath math="\phi_c = 0" /> であり、<InlineMath math="\phi_c' = 0 = 3 \cdot 0^{2/3}" /> である。<InlineMath math="x > c" /> では <InlineMath math="\phi_c' = 3(x - c)^2" /> であり、<InlineMath math="3\phi_c^{2/3} = 3\bigl((x - c)^3\bigr)^{2/3} = 3(x - c)^2" /> である。<InlineMath math="x = c" /> では、左側の微分係数は 0、右側の微分係数は</p>
                        <BlockMath math="\lim_{h \to +0}\frac{h^3}{h} = 0" />
                        <p className="mt-2">なので <InlineMath math="\phi_c'(c) = 0 = 3\phi_c(c)^{2/3}" /> である。よって <InlineMath math="\phi_c" /> は <InlineMath math="\mathbb{R}" /> 上の解であり、<InlineMath math="c \geq 0" /> なので <InlineMath math="\phi_c(0) = 0" /> をみたす。<InlineMath math="c" /> が異なれば <InlineMath math="\phi_c" /> は異なる関数なので、解は無数にある。</p>
                        <p className="mt-4">(2) リプシッツ条件をみたすとすると、十分小さい <InlineMath math="y > 0" /> について <InlineMath math="|f(0, y) - f(0, 0)| = 3y^{2/3} \leq Ly" /> となり、<InlineMath math="3y^{-1/3} \leq L" /> である。<InlineMath math="y \to +0" /> で左辺は限りなく大きくなるので矛盾する。リプシッツ条件をみたせば Theorem 2.3-1 より解は一意になるはずなので、(1) の結果と整合している。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={11}>
                    <p><InlineMath math="I" /> を有界閉区間、<InlineMath math="X" /> を <InlineMath math="C(I)" /> の空でない閉部分集合、<InlineMath math="T : X \to X" /> を縮小率 <InlineMath math="k" />（<InlineMath math="0 \leq k < 1" />）の縮小写像とする。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="T" /> の不動点は高々一つである。</p>
                    <p className="mt-2">(2) <InlineMath math="\phi_0 \in X" />、<InlineMath math="\phi_{n+1} = T\phi_n" /> とすると、<InlineMath math="m > n" /> について</p>
                    <BlockMath math="\|\phi_m - \phi_n\|_\infty \leq \frac{k^n}{1 - k}\|\phi_1 - \phi_0\|_\infty" />
                    <p className="mt-2">が成り立つ。</p>
                    <p className="mt-2">(3) 列 <InlineMath math="\phi_n" /> が一様ノルムで <InlineMath math="\phi^* \in X" /> に収束するならば、<InlineMath math="\phi^*" /> は <InlineMath math="T" /> の不動点であり、<InlineMath math="\|\phi_n - \phi^*\|_\infty \leq \frac{k^n}{1 - k}\|\phi_1 - \phi_0\|_\infty" /> が成り立つ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="T\phi = \phi" />、<InlineMath math="T\psi = \psi" /> とすると、<InlineMath math="\|\phi - \psi\|_\infty = \|T\phi - T\psi\|_\infty \leq k\|\phi - \psi\|_\infty" /> である。<InlineMath math="k < 1" /> より <InlineMath math="(1 - k)\|\phi - \psi\|_\infty \leq 0" /> となり、<InlineMath math="\phi = \psi" /> である。</p>
                        <p className="mt-4">(2) 縮小性を繰り返し使うと <InlineMath math="\|\phi_{j+1} - \phi_j\|_\infty \leq k^j\|\phi_1 - \phi_0\|_\infty" /> である。三角不等式より</p>
                        <BlockMath math="\begin{aligned} \|\phi_m - \phi_n\|_\infty &\leq \sum_{j=n}^{m-1}\|\phi_{j+1} - \phi_j\|_\infty \\ &\leq \sum_{j=n}^{\infty}k^j\|\phi_1 - \phi_0\|_\infty \\ &= \frac{k^n}{1 - k}\|\phi_1 - \phi_0\|_\infty \end{aligned}" />
                        <p className="mt-2">となる。</p>
                        <p className="mt-4">(3) <InlineMath math="\|T\phi_n - T\phi^*\|_\infty \leq k\|\phi_n - \phi^*\|_\infty \to 0" /> なので、<InlineMath math="\phi_{n+1} = T\phi_n" /> は <InlineMath math="T\phi^*" /> にも一様収束する。極限は一意なので <InlineMath math="T\phi^* = \phi^*" /> である。また、各 <InlineMath math="x \in I" /> について <InlineMath math="|\phi_m(x) - \phi_n(x)| \leq \|\phi_m - \phi_n\|_\infty" /> であり、(2) の右辺は <InlineMath math="m" /> によらないので、<InlineMath math="m \to \infty" /> として <InlineMath math="|\phi^*(x) - \phi_n(x)| \leq \frac{k^n}{1 - k}\|\phi_1 - \phi_0\|_\infty" /> を得る。<InlineMath math="x" /> について最大値をとれば誤差評価が従う（Theorem 2.4-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="2" number={12}>
                    <p><InlineMath math="f \colon \mathbb{R} \to \mathbb{R}" /> が連続で有界ならば、初期値問題 <InlineMath math="y' = f(y)" />、<InlineMath math="y(0) = y_0" /> は、任意の <InlineMath math="T > 0" /> に対して <InlineMath math="[0, T]" /> 上の解をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|f| \leq M" /> とする。<InlineMath math="M = 0" /> ならば <InlineMath math="y = y_0" /> が解である。<InlineMath math="M > 0" /> とする。</p>
                        <p>長方形 <InlineMath math="|x| \leq T" />、<InlineMath math="|y - y_0| \leq MT" /> を考える。この上の <InlineMath math="|f|" /> の最大値 <InlineMath math="M'" /> は <InlineMath math="M" /> 以下である。<InlineMath math="M' = 0" /> ならば、<InlineMath math="f(y_0) = 0" /> より <InlineMath math="y = y_0" /> が解である。<InlineMath math="M' > 0" /> ならば <InlineMath math="MT/M' \geq T" /> なので、Theorem 2.5-1 の <InlineMath math="h" /> は <InlineMath math="\min(T, MT/M') = T" /> である。</p>
                        <p>したがって、いずれの場合も <InlineMath math="[0, T]" /> 上の解が存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
