import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_3_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>関数 <InlineMath math="f : [a, b] \to \mathbb{R}" /> について、次を定義せよ。</p>
                    <p>(1) 全変動 <InlineMath math="V_a^b(f)" /> と有界変動関数</p>
                    <p>(2) 絶対連続関数</p>
                    <ExerciseSolution>
                        <p>(1) 分割 <InlineMath math="P : a = x_0 < \dots < x_n = b" /> について <InlineMath math="\displaystyle V(f, P) = \sum_{i=1}^n |f(x_i) - f(x_{i-1})|" /> とし、すべての分割についての上限 <InlineMath math="\displaystyle V_a^b(f) = \sup_P V(f, P)" /> を全変動という。<InlineMath math="V_a^b(f) < \infty" /> のとき <InlineMath math="f" /> を有界変動関数という（Definition 6.1-1）。</p>
                        <p className="mt-4">(2) 任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta > 0" /> が存在し、<InlineMath math="[a, b]" /> 内の互いに素な有限個の開区間 <InlineMath math="(a_i, b_i)" /> が <InlineMath math="\sum (b_i - a_i) < \delta" /> をみたすならば <InlineMath math="\sum |f(b_i) - f(a_i)| < \varepsilon" /> となるとき、<InlineMath math="f" /> を絶対連続という（Definition 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>次の定理の主張を述べよ。</p>
                    <p>(1) ルベーグの微分定理</p>
                    <p>(2) 微分積分学の第2基本定理（ルベーグ版）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f \in L^1_{\mathrm{loc}}(\mathbb{R})" /> ならば、a.e. の <InlineMath math="x" /> で</p>
                        <BlockMath math="\lim_{h \to +0} \frac{1}{2h} \int_{x-h}^{x+h} |f(y) - f(x)| \, dy = 0" />
                        <p>が成り立つ。特に a.e. の <InlineMath math="x" /> で区間上の平均は <InlineMath math="f(x)" /> に収束する（Theorem 6.3-2）。</p>
                        <p className="mt-4">(2) <InlineMath math="F : [a, b] \to \mathbb{R}" /> が絶対連続であることと、ある <InlineMath math="f \in L^1([a, b])" /> で <InlineMath math="\displaystyle F(x) = F(a) + \int_a^x f" /> と書けることは同値であり、そのとき a.e. で <InlineMath math="F' = f" /> である（Theorem 6.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p><InlineMath math="f(x) = (x - 1)^2" /> を <InlineMath math="[0, 2]" /> で考える。全変動 <InlineMath math="V_0^2(f)" /> を求め、<InlineMath math="g(x) = V_0^x(f)" /> と <InlineMath math="h = g - f" /> を具体的に書いて、<InlineMath math="f = g - h" /> が単調増加関数の差であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は <InlineMath math="[0, 1]" /> で <InlineMath math="1" /> から <InlineMath math="0" /> へ減少し、<InlineMath math="[1, 2]" /> で <InlineMath math="0" /> から <InlineMath math="1" /> へ増加する。単調関数の全変動と加法性（Example 6.1-1、Proposition 6.1-1）より <InlineMath math="V_0^2(f) = 1 + 1 = 2" /> である。同様に</p>
                        <BlockMath math="g(x) = \begin{cases} 1 - (x - 1)^2 & (0 \le x \le 1) \\ 1 + (x - 1)^2 & (1 \le x \le 2) \end{cases}" />
                        <p>であり、<InlineMath math="h = g - f" /> は</p>
                        <BlockMath math="h(x) = \begin{cases} -2x^2 + 4x - 1 & (0 \le x \le 1) \\ 1 & (1 \le x \le 2) \end{cases}" />
                        <p>である。<InlineMath math="g" /> は明らかに単調増加であり、<InlineMath math="h" /> は <InlineMath math="[0, 1]" /> で導関数 <InlineMath math="-4x + 4 \ge 0" />、<InlineMath math="x = 1" /> で値 <InlineMath math="1" /> なので単調増加である。よって <InlineMath math="f = g - h" /> はジョルダン分解（Theorem 6.1-1）を与える。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="f(x) = x^2 \sin(1/x)" />（<InlineMath math="0 < x \le 1" />）、<InlineMath math="f(0) = 0" /> とする。<InlineMath math="f" /> が <InlineMath math="[0, 1]" /> 上でリプシッツ連続であることを示し、<InlineMath math="f" /> が絶対連続かつ有界変動で <InlineMath math="V_0^1(f) \le 3" /> であることを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|f(h)/h| = |h \sin(1/h)| \le |h|" /> より <InlineMath math="f'(0) = 0" /> である。<InlineMath math="0 < x \le 1" /> では</p>
                        <BlockMath math="f'(x) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}" />
                        <p>であり、<InlineMath math="|f'(x)| \le 2 + 1 = 3" /> である。<InlineMath math="f" /> は <InlineMath math="[0, 1]" /> 上で微分可能なので、平均値の定理より <InlineMath math="|f(y) - f(x)| \le 3|y - x|" /> である。リプシッツ関数は絶対連続であり（Example 6.2-1 と同じ議論）、絶対連続関数は有界変動である（Proposition 6.2-1）。さらに Example 6.1-3 より <InlineMath math="V_0^1(f) \le 3 \cdot 1 = 3" /> である。係数 <InlineMath math="x" /> を <InlineMath math="x^2" /> に変えただけで、Example 6.1-2 の <InlineMath math="x \sin(1/x)" /> と異なり有界変動になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="f = \mathbf{1}_{\mathbb{Q}}" />（有理数で <InlineMath math="1" />、無理数で <InlineMath math="0" />）のルベーグ点全体を求め、ルベーグ点でない点全体が零集合であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Q}" /> は零集合なので、すべての区間で <InlineMath math="\lambda((x - h, x + h) \setminus \mathbb{Q}) = 2h" /> である。</p>
                        <p className="mt-4"><InlineMath math="x \notin \mathbb{Q}" /> ならば <InlineMath math="f(x) = 0" /> であり</p>
                        <BlockMath math="\begin{aligned} \frac{1}{2h} \int_{x-h}^{x+h} |f(y) - 0| \, dy &= \frac{\lambda(\mathbb{Q} \cap (x - h, x + h))}{2h} \\ &= 0 \end{aligned}" />
                        <p>なので、<InlineMath math="x" /> はルベーグ点である。</p>
                        <p className="mt-4"><InlineMath math="x \in \mathbb{Q}" /> ならば <InlineMath math="f(x) = 1" /> であり、<InlineMath math="|f(y) - 1| = \mathbf{1}_{\mathbb{R} \setminus \mathbb{Q}}(y)" /> なので</p>
                        <BlockMath math="\frac{1}{2h} \int_{x-h}^{x+h} |f(y) - 1| \, dy = \frac{2h}{2h} = 1" />
                        <p>となり、<InlineMath math="x" /> はルベーグ点でない。よってルベーグ点全体は無理数全体であり、例外集合 <InlineMath math="\mathbb{Q}" /> は零集合である。これはルベーグの微分定理（Theorem 6.3-2）と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="F(x) = x^2 \sin(1/x^2)" />（<InlineMath math="0 < x \le 1" />）、<InlineMath math="F(0) = 0" /> とする。<InlineMath math="F" /> は <InlineMath math="[0, 1]" /> の各点で微分可能であるが、有界変動でないことを示せ。また、このことから <InlineMath math="F" /> について何がいえるか述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|F(h)/h| \le |h|" /> より <InlineMath math="F'(0) = 0" /> であり、<InlineMath math="0 < x \le 1" /> では <InlineMath math="F'(x) = 2x\sin(1/x^2) - (2/x)\cos(1/x^2)" /> である。よって <InlineMath math="F" /> は各点で微分可能である。</p>
                        <p className="mt-4"><InlineMath math="y_k = ((k + 1/2)\pi)^{-1/2}" />（<InlineMath math="k \ge 1" />）とすると、<InlineMath math="y_k \in (0, 1)" /> は単調減少で、<InlineMath math="\sin(1/y_k^2) = (-1)^k" /> より</p>
                        <BlockMath math="F(y_k) = \frac{(-1)^k}{(k + 1/2)\pi}" />
                        <p>である。分割 <InlineMath math="0 < y_N < \dots < y_1 < 1" /> について</p>
                        <BlockMath math="\begin{aligned} V(F, P) &\ge \sum_{k=1}^{N-1} |F(y_k) - F(y_{k+1})| \\ &\ge \sum_{k=1}^{N-1} \frac{1}{(k + 1/2)\pi} \end{aligned}" />
                        <p>であり、<InlineMath math="N \to \infty" /> で発散する。よって <InlineMath math="F" /> は有界変動でない。</p>
                        <p className="mt-4">Proposition 6.2-1 より <InlineMath math="F" /> は絶対連続でもない。したがって、<InlineMath math="F" /> は至るところ微分可能であるにもかかわらず、第2基本定理（Theorem 6.4-2）を適用して <InlineMath math="\displaystyle F(1) - F(0) = \int_0^1 F'" /> と結論することはできない。実際 <InlineMath math="F'" /> は <InlineMath math="0" /> の近くで有界でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="c" /> をカントール関数とし、<InlineMath math="[0, 1]" /> 上で <InlineMath math="f(x) = x^2 + 2c(x)" /> とする。<InlineMath math="f'" /> を a.e. で求め、分解 <InlineMath math="f = f_{ac} + f_s" />（Proposition 6.5-3）を具体的に書け。また <InlineMath math="\displaystyle \int_0^1 f' \, d\lambda" /> と <InlineMath math="f(1) - f(0)" /> を比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は単調増加な連続関数である。カントール集合の外では <InlineMath math="c' = 0" />（Proposition 6.5-1）なので、a.e. で <InlineMath math="f'(x) = 2x" /> である。<InlineMath math="f(0) = 0" /> より</p>
                        <BlockMath math="f_{ac}(x) = \int_0^x 2t \, dt = x^2, \quad f_s(x) = f(x) - x^2 = 2c(x)" />
                        <p>である。<InlineMath math="f_{ac}" /> は絶対連続、<InlineMath math="f_s = 2c" /> は特異関数である。また</p>
                        <BlockMath math="\int_0^1 f' \, d\lambda = 1 < 3 = f(1) - f(0)" />
                        <p>であり、差 <InlineMath math="2" /> は特異部分の増加 <InlineMath math="f_s(1) - f_s(0) = 2" /> に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="f" /> が <InlineMath math="[a, b]" /> 上で絶対連続ならば、次が成り立つことを証明せよ。</p>
                    <BlockMath math="V_a^b(f) = \int_a^b |f'| \, d\lambda" />
                    <ExerciseSolution>
                        <p><b>Step 1（上からの評価）</b>：第2基本定理（Theorem 6.4-2）より <InlineMath math="\displaystyle f(y) - f(x) = \int_x^y f'" /> である。任意の分割 <InlineMath math="P" /> について</p>
                        <BlockMath math="\begin{aligned} V(f, P) &= \sum_i \Bigl|\int_{x_{i-1}}^{x_i} f'\Bigr| \\ &\le \sum_i \int_{x_{i-1}}^{x_i} |f'| = \int_a^b |f'| \end{aligned}" />
                        <p>なので、<InlineMath math="\displaystyle V_a^b(f) \le \int_a^b |f'|" /> である。</p>
                        <p className="mt-4"><b>Step 2（全変動関数の絶対連続性）</b>：<InlineMath math="V(x) = V_a^x(f)" /> とおく。<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="f" /> の絶対連続性の定義の <InlineMath math="\delta" /> をとる。互いに素な開区間 <InlineMath math="(a_i, b_i)" /> の長さの和が <InlineMath math="\delta" /> 未満ならば、各 <InlineMath math="[a_i, b_i]" /> の分割 <InlineMath math="P_i" /> を任意にとっても、それらの小区間は互いに素で長さの和が <InlineMath math="\delta" /> 未満なので <InlineMath math="\displaystyle \sum_i V(f, P_i) < \varepsilon" /> である。各 <InlineMath math="P_i" /> について上限をとると、Proposition 6.1-1 (1) より</p>
                        <BlockMath math="\sum_i (V(b_i) - V(a_i)) = \sum_i V_{a_i}^{b_i}(f) \le \varepsilon" />
                        <p>である。よって <InlineMath math="V" /> は絶対連続である。</p>
                        <p className="mt-4"><b>Step 3（導関数の比較）</b>：<InlineMath math="V" /> は単調増加なので、<InlineMath math="f" /> と <InlineMath math="V" /> はともに a.e. で微分可能である（Corollary 6.3-2）。<InlineMath math="h > 0" /> について <InlineMath math="|f(x + h) - f(x)| \le V_x^{x+h}(f) = V(x + h) - V(x)" /> なので、両者が微分可能な点では <InlineMath math="|f'(x)| \le V'(x)" /> である。</p>
                        <p className="mt-4"><b>Step 4（下からの評価）</b>：<InlineMath math="V" /> に第2基本定理を適用すると</p>
                        <BlockMath math="V_a^b(f) = V(b) - V(a) = \int_a^b V' \, d\lambda \ge \int_a^b |f'| \, d\lambda" />
                        <p>である。Step 1 と合わせて等号が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="f \in L^1(\mathbb{R})" /> で <InlineMath math="\|f\|_1 > 0" /> ならば、ハーディ＝リトルウッドの極大関数 <InlineMath math="\displaystyle Mf(x) = \sup_{I \ni x} \frac{1}{|I|}\int_I |f|" />（上限は <InlineMath math="x" /> を含む有界開区間についてとる）は <InlineMath math="L^1(\mathbb{R})" /> に属さないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（質量の集中する区間）</b>：単調収束定理より <InlineMath math="\displaystyle \int_{-R}^R |f| \to \|f\|_1 > 0" />（<InlineMath math="R \to \infty" />）なので、<InlineMath math="\displaystyle m = \int_{-R}^R |f| > 0" /> となる <InlineMath math="R > 0" /> がとれる。</p>
                        <p className="mt-4"><b>Step 2（遠方での下からの評価）</b>：<InlineMath math="x > R" /> と <InlineMath math="\eta > 0" /> について、開区間 <InlineMath math="I = (-R - \eta, x + \eta)" /> は <InlineMath math="x" /> を含み <InlineMath math="[-R, R]" /> を含むので</p>
                        <BlockMath math="Mf(x) \ge \frac{1}{|I|} \int_I |f| \ge \frac{m}{x + R + 2\eta}" />
                        <p>である。<InlineMath math="\eta \to 0" /> として <InlineMath math="Mf(x) \ge m/(x + R)" /> を得る。</p>
                        <p className="mt-4"><b>Step 3（発散）</b>：<InlineMath math="Mf" /> は非負のボレル可測関数であり（Definition 6.3-1）</p>
                        <BlockMath math="\int_{\mathbb{R}} Mf \, d\lambda \ge \int_R^\infty \frac{m}{x + R} \, dx = \infty" />
                        <p>である。よって <InlineMath math="Mf \notin L^1(\mathbb{R})" /> である。弱型評価（Theorem 6.3-1）を <InlineMath math="\|Mf\|_1 \le C\|f\|_1" /> の形に強めることはできない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="f" /> を <InlineMath math="[a, b]" /> 上の単調増加関数とする（連続性は仮定しない）。<InlineMath math="\displaystyle \int_a^b f' \, d\lambda = f(b) - f(a)" /> が成り立つことと、<InlineMath math="f" /> が絶対連続であることは同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（絶対連続ならば等号）</b>：<InlineMath math="f" /> が絶対連続ならば、第2基本定理（Theorem 6.4-2）より <InlineMath math="\displaystyle f(b) - f(a) = \int_a^b f'" /> である。</p>
                        <p className="mt-4"><b>Step 2（差の関数の単調性）</b>：逆に等号が成り立つとする。ルベーグの定理（Theorem 6.3-3）より <InlineMath math="f' \ge 0" /> は可積分なので</p>
                        <BlockMath math="g(x) = f(x) - f(a) - \int_a^x f' \, d\lambda" />
                        <p>が定まる。<InlineMath math="a \le x < y \le b" /> について、Theorem 6.3-3 を区間 <InlineMath math="[x, y]" /> 上の単調増加関数 <InlineMath math="f" /> に適用すると <InlineMath math="\displaystyle \int_x^y f' \le f(y) - f(x)" /> なので</p>
                        <BlockMath math="g(y) - g(x) = f(y) - f(x) - \int_x^y f' \, d\lambda \ge 0" />
                        <p>であり、<InlineMath math="g" /> は単調増加である。</p>
                        <p className="mt-4"><b>Step 3（差の関数の消滅）</b>：<InlineMath math="g(a) = 0" /> であり、仮定より <InlineMath math="g(b) = 0" /> である。<InlineMath math="g" /> は単調増加なので、すべての <InlineMath math="x" /> で <InlineMath math="0 = g(a) \le g(x) \le g(b) = 0" />、すなわち <InlineMath math="g = 0" /> である。よって</p>
                        <BlockMath math="f(x) = f(a) + \int_a^x f' \, d\lambda" />
                        <p>であり、Theorem 6.4-1 より <InlineMath math="f" /> は絶対連続である。特に、等号が成り立てば <InlineMath math="f" /> は自動的に連続になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
