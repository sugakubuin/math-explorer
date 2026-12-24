import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_9_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="9" number={1}>
                    <p>標準形の線形計画問題 <InlineMath math="\min \{ c^{\top} x \mid A x = b,\ x \ge 0 \}" /> のバリア問題 <InlineMath math="(\mathrm{P}_\mu)" /> を述べよ。ただし <InlineMath math="\mu > 0" /> とする。（Definition 9.1-1、Definition 9.1-2）</p>
                    <ExerciseSolution>
                        <p>正の成分をもつベクトルの上で、対数障壁関数は、次の関数である。</p>
                        <BlockMath math="\varphi(x) = -\sum_{j=1}^{n} \ln x_j" />
                        <p className="mt-2"><InlineMath math="x_j \to 0" /> のとき <InlineMath math="\varphi(x) \to +\infty" /> となり、領域の境界に近づくと値が大きくなる。バリア問題は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} \text{minimize} \quad & c^{\top} x - \mu \sum_{j=1}^{n} \ln x_j \\ \text{subject to} \quad & A x = b, \quad x > 0 \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p>バリア問題の最小点 <InlineMath math="x(\mu)" /> が満たす連立方程式（中心路の方程式）を述べ、中心路上の双対ギャップを述べよ。（Theorem 9.2-1、Theorem 9.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in F^0" /> がバリア問題の最小点であることは、次を満たす <InlineMath math="(y, s)" /> が存在することと同値である。</p>
                        <BlockMath math="A x = b, \quad A^{\top} y + s = c, \quad x_j s_j = \mu \ (j = 1, \ldots, n), \quad x, s > 0" />
                        <p className="mt-2">この解の全体 <InlineMath math="(x(\mu), y(\mu), s(\mu))" /> が中心路である。中心路上では、双対ギャップは <InlineMath math="c^{\top} x - b^{\top} y = x^{\top} s = n \mu" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p>短ステップ主双対パス追跡法の 1 回の反復で、平均 <InlineMath math="\bar{\mu} = x^{\top} s / n" /> が何倍になるかを述べよ。また、精度 <InlineMath math="\varepsilon" /> に到達するのに必要な反復回数の評価を述べよ。（Theorem 9.3-1、Theorem 9.4-1）</p>
                    <ExerciseSolution>
                        <p>中心路の近傍 <InlineMath math="\mathcal{N}(0.4)" /> の点から、1 回の反復で得られる点は、再び <InlineMath math="\mathcal{N}(0.4)" /> に属し、平均は次のようになる。</p>
                        <BlockMath math="\bar{\mu}^{+} = \Bigl( 1 - \frac{0.4}{\sqrt{n}} \Bigr) \bar{\mu}" />
                        <p className="mt-2">したがって、双対ギャップ <InlineMath math="x_k^{\top} s_k" /> が <InlineMath math="\varepsilon" /> 以下になるのに必要な反復回数は、次を満たす <InlineMath math="k" /> である。</p>
                        <BlockMath math="k \ge \frac{\sqrt{n}}{0.4} \ln \frac{n \bar{\mu}_0}{\varepsilon}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="9" number={4}>
                    <p>線形計画問題 <InlineMath math="\min \{ 2 x_1 + x_2 \mid x_1 + x_2 = 1,\ x \ge 0 \}" /> の中心路を求める。次の問いに答えよ。（Theorem 9.2-1、Theorem 9.2-2）</p>
                    <p className="mt-2">(1) 双対問題を書き、中心路の方程式から <InlineMath math="y(\mu)" /> が満たす 2 次方程式を導け。</p>
                    <p className="mt-2">(2) <InlineMath math="\mu = 1/2" /> での <InlineMath math="x(\mu)" /> を求め、双対ギャップが <InlineMath math="n \mu" /> に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="A = (1, 1)" />、<InlineMath math="b = 1" />、<InlineMath math="c = (2, 1)" /> である。双対問題は、<InlineMath math="\max \{ y \mid y \le 2,\ y \le 1 \}" /> で、スラック変数は <InlineMath math="s = (2 - y, \ 1 - y)" /> である。</p>
                        <p className="mt-2">中心路の方程式 <InlineMath math="x_j s_j = \mu" /> から、<InlineMath math="x_1 = \mu / (2 - y)" />、<InlineMath math="x_2 = \mu / (1 - y)" /> である。<InlineMath math="x_1 + x_2 = 1" /> に代入して整理すると、次のようになる。</p>
                        <BlockMath math="\begin{aligned} \mu (1 - y) + \mu (2 - y) &= (2 - y)(1 - y) \\ y^2 - (3 - 2 \mu) y + 2 - 3 \mu &= 0 \end{aligned}" />
                        <p className="mt-2">判別式は <InlineMath math="(3 - 2\mu)^2 - 4 (2 - 3\mu) = 1 + 4 \mu^2" /> である。<InlineMath math="s > 0" />、すなわち <InlineMath math="y < 1" /> を満たす解は、小さい方の解で、次のとおりである。</p>
                        <BlockMath math="y(\mu) = \frac{(3 - 2 \mu) - \sqrt{1 + 4 \mu^2}}{2}" />
                        <p className="mt-2">(2) <InlineMath math="\mu = 1/2" /> では、<InlineMath math="y = (2 - \sqrt{2})/2 \approx 0.2929" /> である。<InlineMath math="s = (2 - y, 1 - y) \approx (1.7071, 0.7071)" /> なので、次のようになる。</p>
                        <BlockMath math="x(\tfrac{1}{2}) = \Bigl( \frac{1/2}{1.7071}, \ \frac{1/2}{0.7071} \Bigr) \approx (0.2929, \ 0.7071)" />
                        <p className="mt-2">主問題の目的関数の値は <InlineMath math="2 \cdot 0.2929 + 0.7071 = 1.2929" />、双対の目的関数の値は <InlineMath math="y = 0.2929" /> で、ギャップは <InlineMath math="1.2929 - 0.2929 = 1" /> である。<InlineMath math="n \mu = 2 \cdot 1/2 = 1" /> に等しい。</p>
                        <p className="mt-2"><InlineMath math="\mu \to 0" /> で <InlineMath math="y(\mu) \to 1" />、<InlineMath math="x(\mu) \to (0, 1)" /> となり、最適解 <InlineMath math="x^{*} = (0, 1)" />（最適値 <InlineMath math="1" />）に近づく。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p>線形計画問題 <InlineMath math="\min \{ 2 x_1 + x_2 \mid x_1 + x_2 = 1,\ x \ge 0 \}" /> で、厳密に実行可能な点 <InlineMath math="x = (1/2, 1/2)" />、<InlineMath math="y = 0" />、<InlineMath math="s = (2, 1)" /> から、<InlineMath math="\sigma = 1/2" /> の主双対ニュートン方向 <InlineMath math="(\Delta x, \Delta y, \Delta s)" /> を求めよ。また、全ステップ進んだ点 <InlineMath math="(x^{+}, y^{+}, s^{+})" /> と、平均 <InlineMath math="\bar{\mu}^{+}" /> を求めよ。（Definition 9.3-1、Proposition 9.3-1）</p>
                    <ExerciseSolution>
                        <p>平均は <InlineMath math="\bar{\mu} = x^{\top} s / 2 = (1 + 1/2)/2 = 3/4" /> で、<InlineMath math="\sigma \bar{\mu} = 3/8" /> である。<InlineMath math="X S e = (1, 1/2)" /> なので、第 3 式の右辺は <InlineMath math="\sigma \bar{\mu} e - X S e = (-5/8, \ -1/8)" /> である。</p>
                        <p className="mt-2">連立方程式は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} \Delta x_1 + \Delta x_2 &= 0 \\ \Delta s_1 = \Delta s_2 &= -\Delta y \\ 2 \Delta x_1 + \tfrac{1}{2} \Delta s_1 &= -\tfrac{5}{8} \\ \Delta x_2 + \tfrac{1}{2} \Delta s_2 &= -\tfrac{1}{8} \end{aligned}" />
                        <p className="mt-2"><InlineMath math="\Delta x_2 = -\Delta x_1" /> と <InlineMath math="\Delta s_j = -\Delta y" /> を代入する。</p>
                        <BlockMath math="\begin{aligned} 2 \Delta x_1 - \tfrac{1}{2} \Delta y &= -\tfrac{5}{8} \\ -\Delta x_1 - \tfrac{1}{2} \Delta y &= -\tfrac{1}{8} \end{aligned}" />
                        <p>第 2 式から <InlineMath math="\Delta x_1 = \tfrac{1}{8} - \tfrac{1}{2} \Delta y" /> で、第 1 式に代入すると、<InlineMath math="\tfrac{1}{4} - \tfrac{3}{2} \Delta y = -\tfrac{5}{8}" /> から <InlineMath math="\Delta y = 7/12" /> を得る。</p>
                        <BlockMath math="\Delta x = \Bigl( -\frac{1}{6}, \ \frac{1}{6} \Bigr), \quad \Delta y = \frac{7}{12}, \quad \Delta s = \Bigl( -\frac{7}{12}, -\frac{7}{12} \Bigr)" />
                        <p className="mt-2">全ステップ進んだ点は、<InlineMath math="x^{+} = (1/3, \ 2/3)" />、<InlineMath math="y^{+} = 7/12" />、<InlineMath math="s^{+} = (17/12, \ 5/12)" /> である。積は <InlineMath math="x^{+}_j s^{+}_j = (17/36, \ 10/36)" /> で、平均は、次のとおりである。</p>
                        <BlockMath math="\bar{\mu}^{+} = \frac{1}{2} \cdot \frac{27}{36} = \frac{3}{8} = \sigma \bar{\mu}" />
                        <p className="mt-2">これは Proposition 9.3-1 の主張どおり、平均が <InlineMath math="\sigma" /> 倍になっている。また <InlineMath math="\Delta x^{\top} \Delta s = 0" /> も確かめられる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p>線形計画問題 <InlineMath math="\min \{ 2 x_1 + x_2 \mid x_1 + x_2 = 1,\ x \ge 0 \}" /> で、厳密に実行可能な点 <InlineMath math="x = (1/2, 1/2)" />、<InlineMath math="y = 0" />、<InlineMath math="s = (2, 1)" /> と <InlineMath math="\sigma = 1/2" /> について、主双対ニュートン方向の <InlineMath math="\Delta y" /> を、正規方程式 <InlineMath math="A X S^{-1} A^{\top} \Delta y = -A S^{-1} r_c" /> で求めよ。ここで <InlineMath math="r_c = \sigma \bar{\mu} e - X S e" /> である。また、これから <InlineMath math="\Delta s" /> と <InlineMath math="\Delta x" /> を復元せよ。（Proposition 9.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = (1, 1)" />、<InlineMath math="X S^{-1} = \operatorname{diag}(x_j / s_j) = \operatorname{diag}(1/4, \ 1/2)" /> なので、係数行列は <InlineMath math="A X S^{-1} A^{\top} = 1/4 + 1/2 = 3/4" /> である。</p>
                        <p className="mt-2"><InlineMath math="r_c = (-5/8, \ -1/8)" /> なので、<InlineMath math="A S^{-1} r_c = \dfrac{-5/8}{2} + \dfrac{-1/8}{1} = -\dfrac{7}{16}" /> である。したがって、次を得る。</p>
                        <BlockMath math="\frac{3}{4} \Delta y = \frac{7}{16} \ \Longrightarrow \ \Delta y = \frac{7}{12}" />
                        <p className="mt-2">残りは、次のように復元できる。</p>
                        <BlockMath math="\begin{aligned} \Delta s &= -A^{\top} \Delta y = \Bigl( -\frac{7}{12}, -\frac{7}{12} \Bigr) \\ \Delta x &= S^{-1} (r_c - X \Delta s) = \Bigl( -\frac{1}{6}, \frac{1}{6} \Bigr) \end{aligned}" />
                        <p className="mt-2"><InlineMath math="\Delta x_1 = \tfrac{1}{2} \bigl( -\tfrac{5}{8} + \tfrac{1}{2} \cdot \tfrac{7}{12} \bigr) = -\tfrac{1}{6}" />、<InlineMath math="\Delta x_2 = \tfrac{1}{1} \bigl( -\tfrac{1}{8} + \tfrac{1}{2} \cdot \tfrac{7}{12} \bigr) = \tfrac{1}{6}" /> で、問題 9.5 の結果と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p>変数の個数 <InlineMath math="n = 100" />、初期の平均 <InlineMath math="\bar{\mu}_0 = 1" />、精度 <InlineMath math="\varepsilon = 10^{-6}" /> のとき、短ステップ主双対パス追跡法で、双対ギャップを <InlineMath math="\varepsilon" /> 以下にするのに十分な反復回数を求めよ。また、1 反復での <InlineMath math="\bar{\mu}" /> の縮小率を求めよ。（Theorem 9.3-1、Theorem 9.4-1）</p>
                    <ExerciseSolution>
                        <p>1 反復で <InlineMath math="\bar{\mu}" /> は、次の倍率になる。</p>
                        <BlockMath math="1 - \frac{0.4}{\sqrt{100}} = 0.96" />
                        <p className="mt-2">十分な反復回数は、次の <InlineMath math="k" /> である。</p>
                        <BlockMath math="\begin{aligned} k &\ge \frac{\sqrt{100}}{0.4} \ln \frac{100 \cdot 1}{10^{-6}} \\ &= 25 \ln 10^{8} = 460.5 \ldots \end{aligned}" />
                        <p className="mt-2">したがって、<InlineMath math="k = 461" /> 回で十分である。実際、<InlineMath math="\bar{\mu}_k = 0.96^{k}" /> で、<InlineMath math="0.96^{461} \approx 6.7 \times 10^{-9}" /> なので、双対ギャップ <InlineMath math="n \bar{\mu}_k \approx 6.7 \times 10^{-7} \le 10^{-6}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="9" number={8}>
                    <p><InlineMath math="x" /> を (P) の、<InlineMath math="(y, s)" /> を (D) の、厳密に実行可能な解とする。<InlineMath math="c^{\top} x - b^{\top} y = x^{\top} s" /> を示し、これを用いて、<InlineMath math="x" /> が中心路上の点 <InlineMath math="x(\mu)" /> のとき、<InlineMath math="c^{\top} x(\mu) - p^{*} \le n \mu" /> を証明せよ。ただし、<InlineMath math="p^{*}" /> は (P) の最適値である。（Theorem 9.2-2）</p>
                    <ExerciseSolution>
                        <p>(D) の実行可能性 <InlineMath math="A^{\top} y + s = c" /> と、(P) の実行可能性 <InlineMath math="A x = b" /> から、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} x^{\top} s &= x^{\top} (c - A^{\top} y) \\ &= c^{\top} x - (A x)^{\top} y = c^{\top} x - b^{\top} y \end{aligned}" />
                        <p className="mt-2">次に、弱双対定理（Theorem 3.2-1）から、<InlineMath math="b^{\top} y \le p^{*} \le c^{\top} x" /> である。したがって、<InlineMath math="c^{\top} x - p^{*} \le c^{\top} x - b^{\top} y = x^{\top} s" /> である。</p>
                        <p className="mt-2"><InlineMath math="x = x(\mu)" /> では、対応する <InlineMath math="(y(\mu), s(\mu))" /> について、中心路の方程式 <InlineMath math="x_j s_j = \mu" /> から、次が成り立つ。</p>
                        <BlockMath math="x^{\top} s = \sum_{j=1}^{n} x_j s_j = n \mu" />
                        <p>したがって、<InlineMath math="c^{\top} x(\mu) - p^{*} \le n \mu" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p>厳密に実行可能な <InlineMath math="(x, y, s)" /> と、<InlineMath math="\sigma \in (0, 1)" /> の主双対ニュートン方向 <InlineMath math="(\Delta x, \Delta y, \Delta s)" /> について、次の 2 つを証明せよ。ここで <InlineMath math="\bar{\mu} = x^{\top} s / n" /> である。（Proposition 9.3-1）</p>
                    <p className="mt-2">(1) <InlineMath math="\Delta x^{\top} \Delta s = 0" /></p>
                    <p className="mt-2">(2) 全ステップ進んだ点の平均は、<InlineMath math="(x + \Delta x)^{\top} (s + \Delta s) / n = \sigma \bar{\mu}" /></p>
                    <ExerciseSolution>
                        <p>主双対ニュートン方向は、次の連立方程式の解である。</p>
                        <BlockMath math="\begin{aligned} A \Delta x &= 0 \\ A^{\top} \Delta y + \Delta s &= 0 \\ S \Delta x + X \Delta s &= \sigma \bar{\mu} e - X S e \end{aligned}" />
                        <p className="mt-2">(1) 第 2 式から <InlineMath math="\Delta s = -A^{\top} \Delta y" /> なので、第 1 式を用いて、次を得る。</p>
                        <BlockMath math="\Delta x^{\top} \Delta s = -\Delta x^{\top} A^{\top} \Delta y = -(A \Delta x)^{\top} \Delta y = 0" />
                        <p className="mt-2">(2) 第 3 式の成分をすべて足す（左から <InlineMath math="e^{\top}" /> をかける）。<InlineMath math="e^{\top} S \Delta x = s^{\top} \Delta x" />、<InlineMath math="e^{\top} X \Delta s = x^{\top} \Delta s" />、<InlineMath math="e^{\top} X S e = x^{\top} s = n \bar{\mu}" /> なので、次が成り立つ。</p>
                        <BlockMath math="s^{\top} \Delta x + x^{\top} \Delta s = n \sigma \bar{\mu} - n \bar{\mu}" />
                        <p className="mt-2">これと (1) を用いて、新しい点での内積を計算する。</p>
                        <BlockMath math="\begin{aligned} (x + \Delta x)^{\top} (s + \Delta s) &= x^{\top} s + (s^{\top} \Delta x + x^{\top} \Delta s) + \Delta x^{\top} \Delta s \\ &= n \bar{\mu} + n \sigma \bar{\mu} - n \bar{\mu} + 0 = n \sigma \bar{\mu} \end{aligned}" />
                        <p>したがって、平均は <InlineMath math="\sigma \bar{\mu}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p><InlineMath math="A" /> の行が線形独立で、<InlineMath math="x, s > 0" /> とする。次の連立方程式が、ただ 1 つの解 <InlineMath math="(\Delta x, \Delta y, \Delta s)" /> をもち、<InlineMath math="\Delta y" /> は <InlineMath math="A X S^{-1} A^{\top} \Delta y = -A S^{-1} r_c" /> の解であることを証明せよ。（Proposition 9.4-1）</p>
                    <BlockMath math="A \Delta x = 0, \quad A^{\top} \Delta y + \Delta s = 0, \quad S \Delta x + X \Delta s = r_c" />
                    <ExerciseSolution>
                        <p>第 2 式から <InlineMath math="\Delta s = -A^{\top} \Delta y" /> である。第 3 式を <InlineMath math="\Delta x" /> について解くと、<InlineMath math="S" /> が可逆なので、次を得る。</p>
                        <BlockMath math="\Delta x = S^{-1} (r_c - X \Delta s) = S^{-1} r_c + X S^{-1} A^{\top} \Delta y" />
                        <p className="mt-2">これを第 1 式 <InlineMath math="A \Delta x = 0" /> に代入すると、次の正規方程式を得る。</p>
                        <BlockMath math="A X S^{-1} A^{\top} \Delta y = -A S^{-1} r_c" />
                        <p className="mt-2">係数行列を <InlineMath math="M = A D A^{\top}" />（<InlineMath math="D = X S^{-1}" />）とおく。<InlineMath math="D" /> は、正の対角成分をもつ対角行列で、<InlineMath math="D^{1/2}" /> が定まる。任意のベクトル <InlineMath math="v" /> について、次が成り立つ。</p>
                        <BlockMath math="v^{\top} M v = \| D^{1/2} A^{\top} v \|^2 \ge 0" />
                        <p>等号は <InlineMath math="A^{\top} v = 0" /> のときに限る。<InlineMath math="A" /> の行が線形独立なので、<InlineMath math="A^{\top} v = 0" /> ならば <InlineMath math="v = 0" /> である。したがって、<InlineMath math="M" /> は対称な正定値行列で、可逆である。</p>
                        <p className="mt-2">よって、正規方程式は、ただ 1 つの解 <InlineMath math="\Delta y" /> をもち、<InlineMath math="\Delta s" /> と <InlineMath math="\Delta x" /> も、上の式で一意に定まる。逆に、これらは、もとの 3 つの方程式をすべて満たす。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
