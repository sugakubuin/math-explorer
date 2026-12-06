import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_7_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>確率変数の定義を述べよ。また、事象 <InlineMath math="A \subset \Omega" /> の指示関数 <InlineMath math="1_A" /> が確率変数であるための必要十分条件は <InlineMath math="A \in \mathcal{F}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>関数 <InlineMath math="X : \Omega \to \mathbb{R}" /> がすべてのボレル集合 <InlineMath math="B" /> について <InlineMath math="X^{-1}(B) \in \mathcal{F}" /> を満たすとき、確率変数という（Definition 2.1-1）。すべての <InlineMath math="x" /> で <InlineMath math="\{X \le x\} \in \mathcal{F}" /> であることと同値である（Proposition 2.1-1）。</p>
                        <p className="mt-4"><InlineMath math="1_A" /> について <InlineMath math="\{1_A \le x\}" /> は、<InlineMath math="x < 0" /> で <InlineMath math="\emptyset" />、<InlineMath math="0 \le x < 1" /> で <InlineMath math="A^c" />、<InlineMath math="x \ge 1" /> で <InlineMath math="\Omega" /> である。<InlineMath math="A \in \mathcal{F}" /> ならこれらはすべて事象なので、<InlineMath math="1_A" /> は確率変数である。逆に <InlineMath math="1_A" /> が確率変数なら <InlineMath math="A = 1_A^{-1}(\{1\}) \in \mathcal{F}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>確率変数 <InlineMath math="X" /> の分布関数が</p>
                    <BlockMath math="F(x) = \begin{cases} 0 & (x < 0) \\ (x + 1)/4 & (0 \le x < 1) \\ 1 & (x \ge 1) \end{cases}" />
                    <p>で与えられている。<InlineMath math="F" /> が分布関数の 3 つの性質を満たすことを確かめ、<InlineMath math="P(X = 0)" />、<InlineMath math="P(X = 1)" />、<InlineMath math="P(0 < X < 1)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F" /> は各区間で非減少で、境界では <InlineMath math="0 \le 1/4" />、<InlineMath math="F(1-) = 1/2 \le 1" /> なので単調非減少である。各区間で連続、境界 <InlineMath math="0, 1" /> では右側の値をとるので右連続である。<InlineMath math="-\infty" /> で 0、<InlineMath math="+\infty" /> で 1 である（Theorem 2.2-1）。</p>
                        <p className="mt-4">跳びの公式（Theorem 2.2-1 (4)）より</p>
                        <BlockMath math="\begin{aligned} P(X = 0) &= F(0) - F(0-) = 1/4, \\ P(X = 1) &= F(1) - F(1-) = 1 - 1/2 = 1/2 \end{aligned}" />
                        <p>である。また <InlineMath math="P(0 < X < 1) = F(1-) - F(0) = 1/2 - 1/4 = 1/4" /> である。総和 <InlineMath math="1/4 + 1/2 + 1/4 = 1" /> となっており、<InlineMath math="X" /> は離散型でも連続型でもない混合分布をもつ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>ポアソン分布 <InlineMath math="\mathrm{Po}(\lambda)" /> の確率質量関数を書け。また <InlineMath math="X \sim \mathrm{Po}(3)" /> のとき <InlineMath math="P(X \ge 2)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>確率質量関数は <InlineMath math="p(k) = e^{-\lambda}\lambda^k/k!" />（<InlineMath math="k = 0, 1, 2, \ldots" />）である（Definition 2.3-4）。余事象を使うと</p>
                        <BlockMath math="\begin{aligned} P(X \ge 2) &= 1 - p(0) - p(1) = 1 - e^{-3}(1 + 3) \\ &= 1 - 4e^{-3} \approx 0.801 \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="f(x) = cx(1 - x)" />（<InlineMath math="0 \le x \le 1" />）、それ以外で 0 が確率密度関数となるように定数 <InlineMath math="c" /> を定めよ。さらに分布関数を求め、<InlineMath math="P(1/4 < X < 3/4)" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \int_0^1 x(1 - x)\,dx = 1/2 - 1/3 = 1/6" /> なので <InlineMath math="c = 6" /> である。<InlineMath math="0 \le x \le 1" /> で</p>
                        <BlockMath math="F(x) = \int_0^x 6t(1 - t)\,dt = 3x^2 - 2x^3" />
                        <p>であり、<InlineMath math="x < 0" /> で 0、<InlineMath math="x > 1" /> で 1 である（Proposition 2.4-1）。<InlineMath math="F" /> は連続なので端点の確率は 0 で</p>
                        <BlockMath math="\begin{aligned} P(1/4 < X < 3/4) &= F(3/4) - F(1/4) \\ &= \frac{27}{32} - \frac{5}{32} = \frac{11}{16} \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="U \sim U(0, 1)" /> とする。(1) <InlineMath math="Y = -\log U" /> の密度を求めよ。(2) <InlineMath math="W = U^2" /> の密度を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="I = (0, 1)" />、<InlineMath math="g(u) = -\log u" /> は <InlineMath math="J = (0, \infty)" /> への <InlineMath math="C^1" /> 級全単射で <InlineMath math="g'(u) = -1/u \ne 0" /> である。<InlineMath math="h(y) = e^{-y}" />、<InlineMath math="|h'(y)| = e^{-y}" /> なので、変数変換公式（Proposition 2.4-2）より <InlineMath math="f_Y(y) = 1 \cdot e^{-y}" />（<InlineMath math="y > 0" />）である。すなわち <InlineMath math="Y \sim \mathrm{Exp}(1)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="g(u) = u^2" /> は <InlineMath math="(0,1)" /> から <InlineMath math="(0,1)" /> への <InlineMath math="C^1" /> 級全単射で <InlineMath math="g'(u) = 2u > 0" /> である。<InlineMath math="h(w) = \sqrt{w}" />、<InlineMath math="h'(w) = 1/(2\sqrt{w})" /> なので</p>
                        <BlockMath math="f_W(w) = \frac{1}{2\sqrt{w}} \qquad (0 < w < 1)" />
                        <p>である。<InlineMath math="w \to 0" /> で非有界だが、<InlineMath math="\displaystyle \int_0^1 dw/(2\sqrt{w}) = 1" /> で密度になっている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="(X, Y)" /> の結合密度を <InlineMath math="f(x, y) = 2" />（<InlineMath math="0 < y < x < 1" />）、それ以外で 0 とする。周辺密度 <InlineMath math="f_X" />、<InlineMath math="f_Y" /> と <InlineMath math="P(X + Y \le 1)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>三角形の面積は <InlineMath math="1/2" /> なので <InlineMath math="\iint f = 1" /> である。Proposition 2.5-2 より、<InlineMath math="0 < x < 1" /> で <InlineMath math="\displaystyle f_X(x) = \int_0^x 2\,dy = 2x" />、<InlineMath math="0 < y < 1" /> で <InlineMath math="\displaystyle f_Y(y) = \int_y^1 2\,dx = 2(1 - y)" /> である。</p>
                        <p className="mt-4">事象 <InlineMath math="\{X + Y \le 1\}" /> は、三角形の中で <InlineMath math="y < x \le 1 - y" /> の部分であり、<InlineMath math="0 < y < 1/2" /> で <InlineMath math="x" /> の範囲の長さは <InlineMath math="1 - 2y" /> である。よって</p>
                        <BlockMath math="P(X + Y \le 1) = \int_0^{1/2} 2(1 - 2y)\,dy = 2 \cdot \frac{1}{4} = \frac{1}{2}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="X \sim \mathrm{Geo}(p)" />（<InlineMath math="0 < p < 1" />）とする。<InlineMath math="X" /> が偶数である確率を求めよ。また <InlineMath math="p = 1/2" /> のときの値を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q = 1 - p" /> とおく。Proposition 2.3-1 より、偶数 <InlineMath math="k = 2j" /> にわたる和をとって</p>
                        <BlockMath math="P(X \text{ が偶数}) = \sum_{j=1}^\infty q^{2j-1}p = \frac{qp}{1 - q^2} = \frac{q}{1 + q}" />
                        <p>である（<InlineMath math="1 - q^2 = p(1 + q)" />）。すなわち <InlineMath math="(1 - p)/(2 - p)" /> である。<InlineMath math="p = 1/2" /> なら <InlineMath math="1/3" /> である。最初の試行で成功する確率が大きいため、奇数のほうが起こりやすい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>確率変数 <InlineMath math="X" /> の分布関数 <InlineMath math="F" /> が連続ならば、<InlineMath math="F(X)" /> は <InlineMath math="U(0,1)" /> に従う（すなわち <InlineMath math="0 < u < 1" /> で <InlineMath math="P(F(X) \le u) = u" />）ことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F" /> は連続なので <InlineMath math="F(X)" /> は確率変数である（Proposition 2.1-2）。<InlineMath math="0 < u < 1" /> を固定し、<InlineMath math="L = \{x : F(x) = u\}" /> とおく。<InlineMath math="F" /> は連続で <InlineMath math="-\infty" /> で 0、<InlineMath math="+\infty" /> で 1 に近づくので、中間値の定理より <InlineMath math="L" /> は空でない。<InlineMath math="F(x) \to 1 > u" />（<InlineMath math="x \to \infty" />）より <InlineMath math="L" /> は上に有界で、連続性から閉集合である。よって最大元 <InlineMath math="x_u = \max L" /> が存在する。</p>
                        <p className="mt-4"><InlineMath math="\{F(X) \le u\} = \{X \le x_u\}" /> を示す。<InlineMath math="X \le x_u" /> なら単調性から <InlineMath math="F(X) \le F(x_u) = u" /> である。<InlineMath math="X > x_u" /> なら <InlineMath math="F(X) \ge u" /> であり、<InlineMath math="x_u" /> が <InlineMath math="L" /> の最大元なので <InlineMath math="F(X) \ne u" />、したがって <InlineMath math="F(X) > u" /> である。</p>
                        <p className="mt-4">よって <InlineMath math="P(F(X) \le u) = P(X \le x_u) = F(x_u) = u" /> である。<InlineMath math="F(X)" /> は <InlineMath math="[0,1]" /> に値をとるので、<InlineMath math="u \le 0" /> と <InlineMath math="u \ge 1" /> での値も <InlineMath math="U(0,1)" /> の分布関数と一致し、Theorem 2.2-2 より <InlineMath math="F(X) \sim U(0,1)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>正の整数値をとる確率変数 <InlineMath math="X" /> が、<InlineMath math="P(X > 1) > 0" /> と、すべての整数 <InlineMath math="m, n \ge 0" /> について</p>
                    <BlockMath math="P(X > m + n) = P(X > m)\,P(X > n)" />
                    <p>を満たすとする。このとき <InlineMath math="X" /> はある <InlineMath math="p \in (0, 1)" /> について幾何分布 <InlineMath math="\mathrm{Geo}(p)" /> に従うことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q = P(X > 1)" /> とおく。仮定で <InlineMath math="m = 1" /> とすると <InlineMath math="P(X > n + 1) = qP(X > n)" /> であり、<InlineMath math="P(X > 0) = 1" /> から帰納法で <InlineMath math="P(X > n) = q^n" />（<InlineMath math="n \ge 0" />）を得る。</p>
                        <p className="mt-4"><InlineMath math="q > 0" /> は仮定である。<InlineMath math="q = 1" /> とすると、すべての <InlineMath math="n" /> で <InlineMath math="P(X > n) = 1" /> となる。事象 <InlineMath math="\{X > n\}" /> は減少列で共通部分は空集合（<InlineMath math="X" /> は整数値で有限）なので、確率測度の連続性（Theorem 1.3-1）より <InlineMath math="P(X > n) \to 0" /> でなければならず、矛盾する。よって <InlineMath math="0 < q < 1" /> である。</p>
                        <p className="mt-4"><InlineMath math="p = 1 - q" /> とおくと、<InlineMath math="k \ge 1" /> で</p>
                        <BlockMath math="P(X = k) = P(X > k - 1) - P(X > k) = q^{k-1}(1 - q)" />
                        <p>となり、これは <InlineMath math="\mathrm{Geo}(p)" /> の確率質量関数（Definition 2.3-3）である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>確率ベクトル <InlineMath math="(X, Y)" /> の結合分布関数を <InlineMath math="F(x, y) = P(X \le x, Y \le y)" /> とする。次を証明せよ。</p>
                    <p>(1) <InlineMath math="a_1 < b_1" />、<InlineMath math="a_2 < b_2" /> のとき</p>
                    <BlockMath math="\begin{aligned} &F(b_1, b_2) - F(a_1, b_2) - F(b_1, a_2) + F(a_1, a_2) \\ &\quad = P(a_1 < X \le b_1,\ a_2 < Y \le b_2) \ge 0 \end{aligned}" />
                    <p>(2) 各 <InlineMath math="x" /> について <InlineMath math="\displaystyle \lim_{y \to \infty} F(x, y) = F_X(x)" />。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="A = \{a_1 < X \le b_1\}" /> とおく。<InlineMath math="\{X \le b_1\}" /> は <InlineMath math="\{X \le a_1\}" /> と <InlineMath math="A" /> の互いに素な和なので、任意の <InlineMath math="y" /> について</p>
                        <BlockMath math="P(A,\ Y \le y) = F(b_1, y) - F(a_1, y)" />
                        <p>である（Proposition 1.3-1 (4)）。同様に <InlineMath math="\{Y \le b_2\}" /> を <InlineMath math="\{Y \le a_2\}" /> と <InlineMath math="\{a_2 < Y \le b_2\}" /> に分けると</p>
                        <BlockMath math="\begin{aligned} &P(A,\ a_2 < Y \le b_2) \\ &\quad = P(A,\ Y \le b_2) - P(A,\ Y \le a_2) \end{aligned}" />
                        <p>となり、前の式を代入すれば左辺の 4 項の式を得る。確率なので 0 以上である。</p>
                        <p className="mt-4">(2) <InlineMath math="y_n \uparrow \infty" /> とすると、事象 <InlineMath math="\{X \le x, Y \le y_n\}" /> は増加列で、その和は <InlineMath math="\{X \le x\}" /> である（各 <InlineMath math="\omega" /> で <InlineMath math="Y(\omega)" /> は有限なので、いずれ <InlineMath math="Y(\omega) \le y_n" /> となる）。確率測度の連続性（Theorem 1.3-1）より <InlineMath math="F(x, y_n) \to P(X \le x) = F_X(x)" /> である。<InlineMath math="F(x, y)" /> は <InlineMath math="y" /> について単調なので、列のとり方によらず <InlineMath math="\displaystyle \lim_{y \to \infty} F(x, y) = F_X(x)" /> となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
