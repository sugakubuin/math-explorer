import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_5_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>方程式 <InlineMath math="x^2(x - 1)^2y'' + xy' + y = 0" /> の特異点をすべて求め、それぞれ確定特異点か不確定特異点かを判定せよ。確定特異点については指標方程式と指標を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^2(x - 1)^2" /> で割ると</p>
                        <BlockMath math="p = \frac{1}{x(x - 1)^2}, \qquad q = \frac{1}{x^2(x - 1)^2}" />
                        <p>なので、特異点は <InlineMath math="x = 0, 1" /> である。<InlineMath math="x = 0" /> では <InlineMath math="xp = x^2q = 1/(x - 1)^2" /> が解析的なので確定特異点である（Definition 1.2-2）。<InlineMath math="p_0 = q_0 = 1" /> なので指標方程式は <InlineMath math="\rho(\rho - 1) + \rho + 1 = \rho^2 + 1 = 0" /> で、指標は <InlineMath math="\pm i" />（複素数）である。<InlineMath math="x = 1" /> では <InlineMath math="(x - 1)p = 1/(x(x - 1))" /> が有界でないので、不確定特異点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>方程式 <InlineMath math="2x^2y'' + 3xy' - (1 + x)y = 0" /> の <InlineMath math="x = 0" /> での指標を求め、2 つの線形独立なフロベニウス級数解が存在するかどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2x^2" /> で割ると <InlineMath math="xp = 3/2" />、<InlineMath math="x^2q = -(1 + x)/2" /> なので <InlineMath math="p_0 = 3/2" />、<InlineMath math="q_0 = -1/2" /> である。指標方程式は</p>
                        <BlockMath math="\rho(\rho - 1) + \frac{3}{2}\rho - \frac{1}{2} = \frac{(2\rho - 1)(\rho + 1)}{2} = 0" />
                        <p>で、指標は <InlineMath math="1/2, -1" /> である。差 <InlineMath math="3/2" /> は整数でないので、Theorem 1.3-1 (2) により、<InlineMath math="x^{1/2}\sum a_nx^n" /> と <InlineMath math="x^{-1}\sum b_nx^n" /> の形の線形独立な 2 つの解が存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>ロドリゲスの公式 <InlineMath math="P_n = \frac{1}{2^nn!}\frac{d^n}{dx^n}(x^2 - 1)^n" /> を使って <InlineMath math="P_4" /> を求め、<InlineMath math="P_4(1) = 1" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(x^2 - 1)^4 = x^8 - 4x^6 + 6x^4 - 4x^2 + 1" /> を 4 回微分すると</p>
                        <BlockMath math="1680x^4 - 1440x^2 + 144" />
                        <p>である。<InlineMath math="2^4\cdot 4! = 384" /> で割ると</p>
                        <BlockMath math="P_4(x) = \frac{35x^4 - 30x^2 + 3}{8}" />
                        <p>を得る（Theorem 1.5-1）。<InlineMath math="P_4(1) = (35 - 30 + 3)/8 = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>方程式 <InlineMath math="y'' - xy' - y = 0" /> の <InlineMath math="x = 0" /> のまわりのべき級数解について、係数の漸化式を求めよ。また <InlineMath math="y(0) = 1" />、<InlineMath math="y'(0) = 0" /> の解を初等関数で表し、方程式を満たすことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y = \sum a_nx^n" /> を代入すると、<InlineMath math="x^n" /> の係数から <InlineMath math="(n+2)(n+1)a_{n+2} - na_n - a_n = 0" />、すなわち</p>
                        <BlockMath math="a_{n+2} = \frac{a_n}{n + 2}" />
                        <p>を得る。<InlineMath math="a_0 = 1" />、<InlineMath math="a_1 = 0" /> とすると <InlineMath math="a_{2k} = \frac{1}{2\cdot 4\cdots(2k)} = \frac{1}{2^kk!}" /> で、奇数番目は 0 なので</p>
                        <BlockMath math="y = \sum_{k=0}^{\infty}\frac{1}{k!}\Big(\frac{x^2}{2}\Big)^k = e^{x^2/2}" />
                        <p>である。係数は多項式なので、級数はすべての <InlineMath math="x" /> で収束する（Theorem 1.1-1）。検算：<InlineMath math="y' = xy" />、<InlineMath math="y'' = y + x^2y" /> なので、<InlineMath math="y'' - xy' - y = y + x^2y - x^2y - y = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>方程式 <InlineMath math="4xy'' + 2y' + y = 0" /> の <InlineMath math="x = 0" /> での指標を求め、それぞれの指標に対するフロベニウス級数解を求めよ。さらに、それらを初等関数で表せ（<InlineMath math="x > 0" />）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="4x" /> で割ると <InlineMath math="xp = 1/2" />、<InlineMath math="x^2q = x/4" /> なので、指標方程式は <InlineMath math="\rho(\rho - 1) + \rho/2 = \rho(\rho - 1/2) = 0" />、指標は <InlineMath math="0, 1/2" /> である。<InlineMath math="y = \sum a_nx^{n+\rho}" /> を元の方程式に代入して <InlineMath math="x^{n+\rho-1}" /> の係数を比べると</p>
                        <BlockMath math="2(n + \rho)(2n + 2\rho - 1)a_n = -a_{n-1}" />
                        <p>を得る。<InlineMath math="\rho = 0" /> では <InlineMath math="a_n = -a_{n-1}/(2n(2n - 1))" /> なので <InlineMath math="a_n = (-1)^n/(2n)!" /> となり</p>
                        <BlockMath math="y_1 = \sum_{n=0}^{\infty}\frac{(-1)^nx^n}{(2n)!} = \cos\sqrt{x}" />
                        <p>である。<InlineMath math="\rho = 1/2" /> では <InlineMath math="a_n = -a_{n-1}/((2n + 1)2n)" /> なので <InlineMath math="a_n = (-1)^n/(2n + 1)!" /> となり</p>
                        <BlockMath math="y_2 = \sqrt{x}\sum_{n=0}^{\infty}\frac{(-1)^nx^n}{(2n + 1)!} = \sin\sqrt{x}" />
                        <p>である。指標の差 <InlineMath math="1/2" /> は整数でないので、2 つは線形独立である（Theorem 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>方程式 <InlineMath math="x^2y'' - 3xy' + 4y = 0" />（<InlineMath math="x > 0" />）の指標を求め、1 つの解 <InlineMath math="y_1" /> を見つけよ。次に、<InlineMath math="y_2 = y_1\int e^{-P}/y_1^2\,dx" />（<InlineMath math="P" /> は <InlineMath math="p" /> の原始関数）を使って第 2 の解を求め、方程式を満たすことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p_0 = -3" />、<InlineMath math="q_0 = 4" /> なので、指標方程式は <InlineMath math="\rho^2 - 4\rho + 4 = (\rho - 2)^2 = 0" /> で、指標は重根 <InlineMath math="2" /> である。<InlineMath math="y_1 = x^2" /> は <InlineMath math="2x^2 - 6x^2 + 4x^2 = 0" /> より解である。<InlineMath math="p = -3/x" /> なので <InlineMath math="e^{-P} = x^3" /> であり、Proposition 1.3-1 から</p>
                        <BlockMath math="y_2 = x^2\int\frac{x^3}{x^4}\,dx = x^2\ln x" />
                        <p>を得る。検算：<InlineMath math="y_2' = 2x\ln x + x" />、<InlineMath math="y_2'' = 2\ln x + 3" /> なので</p>
                        <BlockMath math="\begin{aligned} &x^2(2\ln x + 3) - 3x(2x\ln x + x) + 4x^2\ln x \\ &= (2 - 6 + 4)x^2\ln x + (3 - 3)x^2 = 0 \end{aligned}" />
                        <p>である。重根なので対数項が現れる（Example 1.3-2 と同じ型）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>ベッセル関数の漸化式 <InlineMath math="(x^\nu J_\nu)' = x^\nu J_{\nu-1}" />（<InlineMath math="\nu > 0" />）を使って、次を示せ。</p>
                    <p className="mt-4">(1) <InlineMath math="\displaystyle \int_0^axJ_0(x)\,dx = aJ_1(a)" /></p>
                    <p className="mt-4">(2) <InlineMath math="\int x^3J_0(x)\,dx = x^3J_1(x) - 2x^2J_2(x) + C" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\nu = 1" /> の漸化式は <InlineMath math="(xJ_1)' = xJ_0" /> である（Proposition 1.4-2）。<InlineMath math="xJ_1(x) \to 0" />（<InlineMath math="x \to 0" />）なので、<InlineMath math="\displaystyle \int_0^axJ_0\,dx = aJ_1(a)" /> である。</p>
                        <p>(2) <InlineMath math="x^3J_0 = x^2\cdot(xJ_1)'" /> を部分積分すると</p>
                        <BlockMath math="\int x^3J_0\,dx = x^3J_1 - 2\int x^2J_1\,dx" />
                        <p>である。<InlineMath math="\nu = 2" /> の漸化式 <InlineMath math="(x^2J_2)' = x^2J_1" /> から <InlineMath math="\int x^2J_1\,dx = x^2J_2 + C" /> なので、主張を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>第 1 種ベッセル関数を <InlineMath math="\displaystyle J_\nu(x) = \sum_{m\ge 0}\frac{(-1)^m}{m!\,\Gamma(m + \nu + 1)}(x/2)^{2m+\nu}" />（<InlineMath math="1/\Gamma" /> は <InlineMath math="0, -1, -2, \ldots" /> で 0 とする）で定める。正の整数 <InlineMath math="n" /> に対して <InlineMath math="J_{-n} = (-1)^nJ_n" /> が成り立つことを示せ。また、このことから、次数 <InlineMath math="n" /> のベッセル方程式では <InlineMath math="J_n" /> と <InlineMath math="J_{-n}" /> が線形独立な解の組にならないことを結論せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（消える項）</b> <InlineMath math="\nu = -n" /> のとき、<InlineMath math="m = 0, 1, \ldots, n - 1" /> では <InlineMath math="m - n + 1" /> が 0 以下の整数なので <InlineMath math="1/\Gamma(m - n + 1) = 0" /> であり、これらの項は 0 である。</p>
                        <p><b>Step 2（添字の付け替え）</b> 残りの項で <InlineMath math="m = k + n" />（<InlineMath math="k \ge 0" />）とおくと <InlineMath math="\Gamma(m - n + 1) = k!" />、<InlineMath math="m! = (k + n)! = \Gamma(k + n + 1)" />、<InlineMath math="2m - n = 2k + n" /> なので</p>
                        <BlockMath math="\begin{aligned} J_{-n}(x) &= \sum_{k=0}^{\infty}\frac{(-1)^{k+n}}{(k + n)!\,k!}\Big(\frac{x}{2}\Big)^{2k+n} \\ &= (-1)^n\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k + n + 1)}\Big(\frac{x}{2}\Big)^{2k+n} \end{aligned}" />
                        <p>であり、最後の和は <InlineMath math="J_n(x)" /> である。</p>
                        <p><b>Step 3（結論）</b> <InlineMath math="J_{-n}" /> は <InlineMath math="J_n" /> の定数倍なので、2 つは線形従属である。したがって整数次では第 2 の解を別に求める必要があり、指標の差 <InlineMath math="2n" /> が整数のケース III にあたる（<InlineMath math="n = 1" /> では Example 1.3-4 のように対数項が現れる）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>ルジャンドル多項式 <InlineMath math="P_n" />（<InlineMath math="n" /> 次、<InlineMath math="P_n(1) = 1" />、<InlineMath math="n" /> と同じ偶奇を持つ）は <InlineMath math="\displaystyle \int_{-1}^1P_mP_n\,dx = 0" />（<InlineMath math="m \neq n" />）を満たし、最高次の係数は <InlineMath math="(2n)!/(2^n(n!)^2)" /> である。これらを用いて、<InlineMath math="n \ge 1" /> でボネの漸化式</p>
                    <BlockMath math="(n + 1)P_{n+1} = (2n + 1)xP_n - nP_{n-1}" />
                    <p>を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Q = (n + 1)P_{n+1} - (2n + 1)xP_n + nP_{n-1}" /> とおき、<InlineMath math="Q = 0" /> を示す。</p>
                        <p><b>Step 1（次数）</b> 最高次の係数を <InlineMath math="c_n = (2n)!/(2^n(n!)^2)" /> とおくと</p>
                        <BlockMath math="\frac{c_{n+1}}{c_n} = \frac{(2n + 2)(2n + 1)}{2(n + 1)^2} = \frac{2n + 1}{n + 1}" />
                        <p>なので <InlineMath math="(n + 1)c_{n+1} = (2n + 1)c_n" /> であり、<InlineMath math="Q" /> の <InlineMath math="x^{n+1}" /> の係数は 0 である。また <InlineMath math="P_{n+1}" />、<InlineMath math="xP_n" />、<InlineMath math="P_{n-1}" /> はすべて <InlineMath math="n + 1" /> と同じ偶奇を持つので、<InlineMath math="Q" /> に <InlineMath math="x^n" /> の項はない。よって <InlineMath math="\deg Q \le n - 1" /> である。</p>
                        <p><b>Step 2（直交性）</b> <InlineMath math="\deg P_k = k" /> なので、次数 <InlineMath math="n - 1" /> 以下の多項式は <InlineMath math="P_0, \ldots, P_{n-1}" /> の線形結合で書け、<InlineMath math="\displaystyle Q = \sum_{k=0}^{n-1}b_kP_k" /> とおける。<InlineMath math="k \le n - 2" /> のとき、<InlineMath math="\int P_{n+1}P_k = 0" />、<InlineMath math="\int P_{n-1}P_k = 0" /> であり、<InlineMath math="xP_k" /> は次数 <InlineMath math="n - 1" /> 以下なので <InlineMath math="\int xP_nP_k = \int P_n(xP_k) = 0" /> である（<InlineMath math="xP_k" /> を <InlineMath math="P_0, \ldots, P_{n-1}" /> で展開して直交性を使う）。よって <InlineMath math="\int QP_k = 0" /> である。一方、直交性から <InlineMath math="\int QP_k = b_k\int P_k^2" />、<InlineMath math="\int P_k^2 > 0" /> なので <InlineMath math="b_k = 0" />（<InlineMath math="k \le n - 2" />）である。したがって <InlineMath math="Q = b_{n-1}P_{n-1}" /> である。</p>
                        <p><b>Step 3（x = 1 での値）</b> <InlineMath math="P_k(1) = 1" /> から <InlineMath math="Q(1) = (n + 1) - (2n + 1) + n = 0" /> であり、<InlineMath math="P_{n-1}(1) = 1" /> なので <InlineMath math="b_{n-1} = 0" /> である。よって <InlineMath math="Q = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="n \ge 1" /> とする。ルジャンドル多項式 <InlineMath math="P_n" /> が次数 <InlineMath math="n - 1" /> 以下のすべての多項式 <InlineMath math="R" /> と <InlineMath math="\displaystyle \int_{-1}^1P_nR\,dx = 0" /> の意味で直交することを用いて、<InlineMath math="P_n" /> は開区間 <InlineMath math="(-1, 1)" /> に相異なる <InlineMath math="n" /> 個の零点を持つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（符号変化の点）</b> <InlineMath math="P_n" /> が <InlineMath math="(-1, 1)" /> で符号を変える点（奇数位の零点）を <InlineMath math="x_1 < \cdots < x_k" /> とする。<InlineMath math="P_n" /> は 0 でない多項式なので零点は有限個である。<InlineMath math="k \ge n" /> を示せばよい。</p>
                        <p><b>Step 2（背理法）</b> <InlineMath math="k < n" /> と仮定し、<InlineMath math="\displaystyle R(x) = \prod_{i=1}^k(x - x_i)" />（<InlineMath math="k = 0" /> なら <InlineMath math="R = 1" />）とおく。<InlineMath math="R" /> はちょうど <InlineMath math="x_1, \ldots, x_k" /> で符号を変えるので、積 <InlineMath math="P_nR" /> は <InlineMath math="(-1, 1)" /> で符号を変えない。しかも <InlineMath math="P_nR" /> は 0 でない多項式なので、有限個の点を除いて 0 でない。よって <InlineMath math="\displaystyle \int_{-1}^1P_nR\,dx \neq 0" /> である。一方 <InlineMath math="\deg R = k \le n - 1" /> なので、仮定から積分は 0 であり、矛盾する。</p>
                        <p><b>Step 3（結論）</b> よって <InlineMath math="k \ge n" /> である。<InlineMath math="n" /> 次多項式の零点は重複を込めて <InlineMath math="n" /> 個以下なので <InlineMath math="k = n" /> であり、<InlineMath math="x_1, \ldots, x_n" /> は相異なる単純な零点で、<InlineMath math="P_n" /> の零点はこれですべてである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
