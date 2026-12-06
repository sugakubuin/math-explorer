import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_2_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p><InlineMath math="z = x + iy" /> とするとき、次の関数の実部 <InlineMath math="u(x, y)" /> と虚部 <InlineMath math="v(x, y)" /> を求めよ。（Definition 2.1-1）</p>
                    <p className="mt-2">(1) <InlineMath math="f(z) = z^3" /></p>
                    <p className="mt-2">(2) <InlineMath math="g(z) = 1/z" />（<InlineMath math="z \neq 0" />）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="(x + iy)^3 = x^3 + 3ix^2 y + 3x(iy)^2 + (iy)^3 = x^3 + 3ix^2 y - 3xy^2 - iy^3" /> なので</p>
                        <BlockMath math="u = x^3 - 3xy^2, \qquad v = 3x^2 y - y^3" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) 分子と分母に <InlineMath math="\overline{z} = x - iy" /> を掛けると <InlineMath math="1/z = (x - iy)/(x^2 + y^2)" /> なので</p>
                        <BlockMath math="u = \frac{x}{x^2 + y^2}, \qquad v = -\frac{y}{x^2 + y^2}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>次の冪級数の収束半径を求めよ。（Proposition 2.3-2）</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \sum_{n=0}^{\infty} \frac{n^2}{3^n} z^n" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \sum_{n=0}^{\infty} \frac{z^n}{n!}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \sum_{n=0}^{\infty} n!\, z^n" /></p>
                    <ExerciseSolution>
                        <p>いずれも係数 <InlineMath math="a_n" /> は十分大きな <InlineMath math="n" /> で <InlineMath math="0" /> でないので、Proposition 2.3-2 (3) の比判定を用いる。</p>
                        <p className="mt-4">(1) <InlineMath math="n \ge 1" /> で <InlineMath math="a_n = n^2/3^n" /> であり</p>
                        <BlockMath math="\left|\frac{a_n}{a_{n+1}}\right| = \frac{n^2}{3^n} \cdot \frac{3^{n+1}}{(n + 1)^2} = 3\left(\frac{n}{n + 1}\right)^2 \to 3" />
                        <p className="mt-2">なので、<InlineMath math="R = 3" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="|a_n/a_{n+1}| = (n + 1)!/n! = n + 1 \to \infty" /> なので、<InlineMath math="R = \infty" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="|a_n/a_{n+1}| = n!/(n + 1)! = 1/(n + 1) \to 0" /> なので、<InlineMath math="R = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="f(z) = x^2 + iy^2" />（<InlineMath math="z = x + iy" />）が複素微分可能となる点全体を求めよ。また、<InlineMath math="f" /> が正則となる開集合は存在するかを答えよ。（Theorem 2.4-1、Theorem 2.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = x^2" />、<InlineMath math="v = y^2" /> とすると <InlineMath math="u_x = 2x" />、<InlineMath math="u_y = 0" />、<InlineMath math="v_x = 0" />、<InlineMath math="v_y = 2y" /> である。Theorem 2.4-1 より、<InlineMath math="f" /> が複素微分可能な点では C-R 方程式 <InlineMath math="u_x = v_y" />、<InlineMath math="u_y = -v_x" /> が成り立つので、<InlineMath math="2x = 2y" />、すなわち <InlineMath math="x = y" /> でなければならない。</p>
                        <p className="mt-2">逆に、<InlineMath math="u" />、<InlineMath math="v" /> は多項式なので <InlineMath math="C^1" /> 級であり、各点で全微分可能である。直線 <InlineMath math="x = y" /> 上の点では C-R 方程式が成り立つので、Theorem 2.4-2 より <InlineMath math="f" /> はそこで複素微分可能で、<InlineMath math="f'(x + ix) = u_x + iv_x = 2x" /> である。</p>
                        <p className="mt-2">よって <InlineMath math="f" /> が複素微分可能な点全体は直線 <InlineMath math="y = x" /> である。直線は空でない開集合を含まないので、<InlineMath math="f" /> が正則となる開集合は存在しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>次の極限が存在するかどうかを調べ、存在する場合はその値を求めよ。（Definition 2.2-3）</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{z \to 0} \frac{\overline{z}}{z}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{z \to 0} \frac{(\mathrm{Re}\, z)^2}{|z|}" /></p>
                    <ExerciseSolution>
                        <p>(1) 存在しない。<InlineMath math="z = t" />（<InlineMath math="t" /> は <InlineMath math="0" /> でない実数）として <InlineMath math="t \to 0" /> とすると値は常に <InlineMath math="1" /> であり、<InlineMath math="z = it" /> として <InlineMath math="t \to 0" /> とすると値は常に <InlineMath math="\overline{it}/(it) = -1" /> である。極限 <InlineMath math="\alpha" /> が存在すれば、<InlineMath math="\varepsilon = 1" /> に対する <InlineMath math="\delta" /> をとると、<InlineMath math="0 < |t| < \delta" /> のとき <InlineMath math="|1 - \alpha| < 1" /> かつ <InlineMath math="|-1 - \alpha| < 1" /> となり、<InlineMath math="2 = |1 - (-1)| \le |1 - \alpha| + |\alpha + 1| < 2" /> となって矛盾する。</p>
                        <p className="mt-4">(2) 存在して <InlineMath math="0" /> である。<InlineMath math="|\mathrm{Re}\, z| \le |z|" />（Proposition 1.2-1 (3)）より、<InlineMath math="z \neq 0" /> で</p>
                        <BlockMath math="\left|\frac{(\mathrm{Re}\, z)^2}{|z|}\right| \le \frac{|z|^2}{|z|} = |z|" />
                        <p className="mt-2">である。任意の <InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="\delta = \varepsilon" /> とすれば、<InlineMath math="0 < |z| < \delta" /> のとき値の絶対値は <InlineMath math="\varepsilon" /> より小さい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>写像 <InlineMath math="w = 1/z" /> は、直線 <InlineMath math="\mathrm{Re}\, z = 1" /> を円 <InlineMath math="|w - 1/2| = 1/2" /> から原点を除いたものの上へ写すことを示せ。（Definition 2.1-2）</p>
                    <ExerciseSolution>
                        <p>直線上の点を <InlineMath math="z = 1 + iy" />（<InlineMath math="y \in \mathbb{R}" />）とすると</p>
                        <BlockMath math="\begin{aligned} w &= \frac{1}{1 + iy} = \frac{1 - iy}{1 + y^2}, \\ u &= \frac{1}{1 + y^2}, \\ v &= \frac{-y}{1 + y^2} \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="u^2 + v^2 = (1 + y^2)/(1 + y^2)^2 = 1/(1 + y^2) = u" /> なので <InlineMath math="(u - 1/2)^2 + v^2 = 1/4" /> であり、<InlineMath math="u > 0" /> より <InlineMath math="w \neq 0" /> である。よって像は円 <InlineMath math="|w - 1/2| = 1/2" /> から原点を除いた集合 <InlineMath math="C'" /> に含まれる。</p>
                        <p className="mt-2">逆に <InlineMath math="w = u + iv \in C'" /> とすると、<InlineMath math="u^2 + v^2 = u" /> かつ <InlineMath math="w \neq 0" /> である。<InlineMath math="z = 1/w = (u - iv)/(u^2 + v^2)" /> の実部は <InlineMath math="u/(u^2 + v^2) = 1" /> なので、<InlineMath math="z" /> は直線 <InlineMath math="\mathrm{Re}\, z = 1" /> 上にあり、<InlineMath math="1/z = w" /> である。したがって像はちょうど <InlineMath math="C'" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="u(x, y) = x^3 - 3xy^2 + y" /> が <InlineMath math="\mathbb{C}" /> 上の調和関数であることを確かめ、その共役調和関数 <InlineMath math="v" /> で <InlineMath math="v(0, 0) = 0" /> を満たすものを求めよ。さらに <InlineMath math="f = u + iv" /> を <InlineMath math="z" /> の式で表せ。（Proposition 2.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u_x = 3x^2 - 3y^2" />、<InlineMath math="u_y = -6xy + 1" />、<InlineMath math="u_{xx} = 6x" />、<InlineMath math="u_{yy} = -6x" /> なので <InlineMath math="\Delta u = 0" /> であり、<InlineMath math="u" /> は <InlineMath math="C^2" /> 級なので調和関数である（Definition 2.4-1）。</p>
                        <p className="mt-2">C-R 方程式 <InlineMath math="v_y = u_x = 3x^2 - 3y^2" /> を <InlineMath math="y" /> について積分すると、<InlineMath math="v = 3x^2 y - y^3 + \phi(x)" /> と書ける。もう一方の式 <InlineMath math="v_x = -u_y" /> より <InlineMath math="6xy + \phi'(x) = 6xy - 1" /> なので <InlineMath math="\phi'(x) = -1" />、<InlineMath math="\phi(x) = -x + C" /> である。<InlineMath math="v(0, 0) = 0" /> より <InlineMath math="C = 0" /> であり</p>
                        <BlockMath math="v = 3x^2 y - y^3 - x" />
                        <p className="mt-2">である。<InlineMath math="u" />、<InlineMath math="v" /> は <InlineMath math="C^1" /> 級で C-R 方程式を満たすので、Theorem 2.4-2 より <InlineMath math="f = u + iv" /> は整関数である。<InlineMath math="z^3" /> の実部と虚部は <InlineMath math="x^3 - 3xy^2" />、<InlineMath math="3x^2 y - y^3" /> であり、<InlineMath math="-iz = -ix + y" /> なので</p>
                        <BlockMath math="f(z) = z^3 - iz" />
                        <p className="mt-2">である。Proposition 2.4-2 より、条件 <InlineMath math="v(0, 0) = 0" /> のもとで共役調和関数はこれに限る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>冪級数 <InlineMath math="\displaystyle f(z) = \sum_{n=1}^{\infty} \frac{z^n}{n^2}" /> の収束半径が <InlineMath math="1" /> であることを示せ。さらに、この級数は閉円板 <InlineMath math="\overline{D}(0, 1)" /> 上で一様収束し、<InlineMath math="f" /> は <InlineMath math="\overline{D}(0, 1)" /> 上で連続であることを示せ。（Theorem 2.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a_n = 1/n^2" /> について <InlineMath math="|a_n/a_{n+1}| = (n + 1)^2/n^2 \to 1" /> なので、Proposition 2.3-2 (3) より収束半径は <InlineMath math="1" /> である。</p>
                        <p className="mt-2"><InlineMath math="|z| \le 1" /> なら <InlineMath math="|z^n/n^2| \le 1/n^2" /> であり、<InlineMath math="\sum 1/n^2" /> は収束する。ワイエルシュトラスの M 判定法（Theorem 2.2-2）より、級数は <InlineMath math="\overline{D}(0, 1)" /> 上で一様収束する。部分和は多項式なので連続であり（Proposition 2.2-3）、Theorem 2.2-1 より一様極限 <InlineMath math="f" /> は <InlineMath math="\overline{D}(0, 1)" /> 上で連続である。とくに収束円の境界の各点でも級数は収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="U" /> を領域とし、<InlineMath math="f" /> を <InlineMath math="U" /> 上の正則関数とする。<InlineMath math="|f|" /> が <InlineMath math="U" /> 上で定数ならば、<InlineMath math="f" /> は定数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = u + iv" /> とし、<InlineMath math="u^2 + v^2 = c" />（定数）とする。<InlineMath math="c = 0" /> なら <InlineMath math="f = 0" /> である。<InlineMath math="c > 0" /> とする。Theorem 2.4-1 より <InlineMath math="u" />、<InlineMath math="v" /> は各点で偏微分可能で C-R 方程式 <InlineMath math="u_x = v_y" />、<InlineMath math="u_y = -v_x" /> を満たす。<InlineMath math="u^2 + v^2 = c" /> を <InlineMath math="x" /> と <InlineMath math="y" /> で偏微分すると</p>
                        <BlockMath math="uu_x + vv_x = 0, \qquad uu_y + vv_y = 0" />
                        <p className="mt-2">である。C-R 方程式で <InlineMath math="v_x = -u_y" />、<InlineMath math="v_y = u_x" /> と置き換えると</p>
                        <BlockMath math="uu_x - vu_y = 0, \qquad vu_x + uu_y = 0" />
                        <p className="mt-2">となる。第1式に <InlineMath math="u" />、第2式に <InlineMath math="v" /> を掛けて加えると <InlineMath math="(u^2 + v^2)u_x = 0" />、第2式に <InlineMath math="u" />、第1式に <InlineMath math="v" /> を掛けて引くと <InlineMath math="(u^2 + v^2)u_y = 0" /> である。<InlineMath math="u^2 + v^2 = c > 0" /> なので <InlineMath math="u_x = u_y = 0" /> であり、<InlineMath math="v_x = -u_y = 0" /> である。Theorem 2.4-1 より <InlineMath math="f' = u_x + iv_x = 0" /> が <InlineMath math="U" /> 上で成り立つので、Proposition 2.4-1 (1) より <InlineMath math="f" /> は定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="u" /> を開円板 <InlineMath math="D" /> 上の調和関数とする。<InlineMath math="u^2" /> も <InlineMath math="D" /> 上で調和ならば、<InlineMath math="u" /> は定数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u" /> は <InlineMath math="C^2" /> 級なので、積の微分により</p>
                        <BlockMath math="\begin{aligned} (u^2)_{xx} &= 2u_x^2 + 2uu_{xx}, \\ (u^2)_{yy} &= 2u_y^2 + 2uu_{yy} \end{aligned}" />
                        <p className="mt-2">である。和をとると <InlineMath math="\Delta(u^2) = 2(u_x^2 + u_y^2) + 2u\Delta u" /> であり、仮定より <InlineMath math="\Delta(u^2) = 0" />、<InlineMath math="\Delta u = 0" /> なので <InlineMath math="u_x^2 + u_y^2 = 0" />、すなわち <InlineMath math="D" /> 上で <InlineMath math="u_x = u_y = 0" /> である。</p>
                        <p className="mt-2">Proposition 2.4-2 より、<InlineMath math="u" /> の共役調和関数 <InlineMath math="v" /> が <InlineMath math="D" /> 上に存在し、<InlineMath math="f = u + iv" /> は <InlineMath math="D" /> 上で正則である。Theorem 2.4-1 と C-R 方程式より</p>
                        <BlockMath math="f' = u_x + iv_x = u_x - iu_y = 0" />
                        <p className="mt-2">である。開円板は領域なので、Proposition 2.4-1 (1) より <InlineMath math="f" /> は定数であり、その実部 <InlineMath math="u" /> も定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>冪級数 <InlineMath math="\displaystyle f(z) = \sum_{n=0}^{\infty} a_n z^n" /> の収束半径 <InlineMath math="R" /> が正で、<InlineMath math="f" /> が区間 <InlineMath math="(-R, R)" /> 上で実数値をとるとする。このとき、すべての係数 <InlineMath math="a_n" /> は実数であることを示せ。</p>
                    <ExerciseSolution>
                        <p>Theorem 2.3-1 より、<InlineMath math="f" /> は <InlineMath math="D(0, R)" /> 上で何回でも複素微分可能であり、<InlineMath math="a_n = f^{(n)}(0)/n!" /> である。したがって、すべての <InlineMath math="n \ge 0" /> について「<InlineMath math="f^{(n)}" /> は <InlineMath math="(-R, R)" /> 上で実数値をとる」ことを示せばよい。</p>
                        <p className="mt-2"><InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 0" /> は仮定である。<InlineMath math="f^{(n)}" /> が <InlineMath math="(-R, R)" /> 上で実数値をとるとし、<InlineMath math="x \in (-R, R)" /> とする。<InlineMath math="f^{(n)}" /> は <InlineMath math="x" /> で複素微分可能なので、複素数 <InlineMath math="h \to 0" /> に対する差分商の極限が存在し、とくに <InlineMath math="h" /> を <InlineMath math="0" /> でない実数に限って近づけても同じ極限 <InlineMath math="f^{(n+1)}(x)" /> に収束する。<InlineMath math="|h|" /> が十分小さければ <InlineMath math="x + h \in (-R, R)" /> であり、差分商</p>
                        <BlockMath math="\frac{f^{(n)}(x + h) - f^{(n)}(x)}{h}" />
                        <p className="mt-2">は実数である。実数の列の極限は実数なので（Proposition 2.2-1 (1) より虚部の極限は <InlineMath math="0" />）、<InlineMath math="f^{(n+1)}(x)" /> は実数である。よって帰納法により主張が成り立ち、<InlineMath math="a_n = f^{(n)}(0)/n!" /> はすべて実数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
