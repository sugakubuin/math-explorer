import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_9_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>線形計画問題の標準形を述べよ。また、不等式制約 <InlineMath math="a^{\top} x \le b" /> と、符号の制約のない変数 <InlineMath math="x_j" /> を標準形に直す方法を述べよ。（Definition 1.1-2、Proposition 1.1-1）</p>
                    <ExerciseSolution>
                        <p>行列 <InlineMath math="A \in \mathbb{R}^{m \times n}" />（階数は <InlineMath math="m" />）、<InlineMath math="b \in \mathbb{R}^m" />、<InlineMath math="c \in \mathbb{R}^n" /> に対して、次の形の問題が標準形である。</p>
                        <BlockMath math="\begin{aligned} \text{minimize} \quad & c^{\top} x \\ \text{subject to} \quad & A x = b, \quad x \ge 0 \end{aligned}" />
                        <p className="mt-2">不等式制約 <InlineMath math="a^{\top} x \le b" /> は、スラック変数 <InlineMath math="s \ge 0" /> を加えて、等式 <InlineMath math="a^{\top} x + s = b" /> に直す。</p>
                        <p className="mt-2">符号の制約のない変数 <InlineMath math="x_j" /> は、<InlineMath math="x_j = x_j^{+} - x_j^{-}" />（<InlineMath math="x_j^{+}, x_j^{-} \ge 0" />）と、2 つの非負の変数の差に置き換える。</p>
                        <p className="mt-2">最大化の問題は、目的関数に <InlineMath math="-1" /> をかけて最小化にする。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>頂点の定義を述べ、単位正方形 <InlineMath math="C = [0, 1] \times [0, 1]" /> の頂点をすべて求めよ。（Definition 1.2-1）</p>
                    <ExerciseSolution>
                        <p>凸集合 <InlineMath math="C" /> の点 <InlineMath math="x" /> が頂点であるとは、<InlineMath math="y, z \in C" /> と <InlineMath math="0 < \lambda < 1" /> について、<InlineMath math="x = (1 - \lambda) y + \lambda z" /> ならば、必ず <InlineMath math="y = z" /> となることをいう。</p>
                        <p className="mt-2"><InlineMath math="C" /> の 4 つの角 <InlineMath math="(0,0)" />、<InlineMath math="(1,0)" />、<InlineMath math="(0,1)" />、<InlineMath math="(1,1)" /> は頂点である。たとえば <InlineMath math="(0,0) = (1 - \lambda) y + \lambda z" /> とすると、各成分が非負なので、<InlineMath math="y = z = (0,0)" /> でなければならない。ほかの角も同様である。</p>
                        <p className="mt-2">角でない点は頂点でない。実際、少なくとも一方の座標が開区間 <InlineMath math="(0, 1)" /> にあるので、その座標方向に十分小さく動かした 2 点 <InlineMath math="x \pm \varepsilon e_j" /> が <InlineMath math="C" /> に入り、<InlineMath math="x" /> はその中点になる。</p>
                        <p className="mt-2">したがって、頂点は 4 つの角だけである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>標準形の線形計画問題で、基底解、基底実行可能解、退化した基底実行可能解の定義をそれぞれ述べよ。（Definition 1.3-1、Definition 1.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m" /> 個の添字からなる集合 <InlineMath math="B" /> について、列ベクトルからなる部分行列 <InlineMath math="A_B" /> が正則であるとき、<InlineMath math="B" /> を基底という。非基底変数を <InlineMath math="0" /> とおき、<InlineMath math="A_B x_B = b" /> を解いて得られる <InlineMath math="x" /> を、基底 <InlineMath math="B" /> の基底解という。</p>
                        <p className="mt-2">基底解が <InlineMath math="x \ge 0" /> を満たすとき、基底実行可能解という。基底実行可能解の基底変数のうち、値が <InlineMath math="0" /> のものがあるとき、その解は退化しているという。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>次の線形計画問題を標準形に直し、すべての基底解を求めて実行可能なものを判定し、最適解を求めよ。</p>
                    <BlockMath math="\begin{aligned} \text{maximize} \quad & 2 x_1 + x_2 \\ \text{subject to} \quad & x_1 + x_2 \le 4 \\ & x_1 + 3 x_2 \le 6 \\ & x_1, x_2 \ge 0 \end{aligned}" />
                    <ExerciseSolution>
                        <p>スラック変数 <InlineMath math="x_3, x_4 \ge 0" /> を加え、目的関数に <InlineMath math="-1" /> をかけると、標準形は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} \text{minimize} \quad & -2 x_1 - x_2 \\ \text{subject to} \quad & x_1 + x_2 + x_3 = 4 \\ & x_1 + 3 x_2 + x_4 = 6 \end{aligned}" />
                        <p className="mt-2">基底は、4 つの添字から 2 つを選ぶ <InlineMath math="\binom{4}{2} = 6" /> 通りである。非基底変数を <InlineMath math="0" /> として解くと、次の表のようになる。</p>
                        <div className="overflow-x-auto my-2">
                            <table className="mx-auto border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-slate-400">
                                        <th className="px-3 py-1">基底</th>
                                        <th className="px-3 py-1">基底解 <InlineMath math="(x_1, x_2, x_3, x_4)" /></th>
                                        <th className="px-3 py-1">実行可能</th>
                                        <th className="px-3 py-1"><InlineMath math="2 x_1 + x_2" /></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td className="px-3 py-1 text-center">{'{1, 2}'}</td><td className="px-3 py-1 text-center"><InlineMath math="(3, 1, 0, 0)" /></td><td className="px-3 py-1 text-center">○</td><td className="px-3 py-1 text-center">7</td></tr>
                                    <tr><td className="px-3 py-1 text-center">{'{1, 3}'}</td><td className="px-3 py-1 text-center"><InlineMath math="(6, 0, -2, 0)" /></td><td className="px-3 py-1 text-center">×</td><td className="px-3 py-1 text-center">-</td></tr>
                                    <tr><td className="px-3 py-1 text-center">{'{1, 4}'}</td><td className="px-3 py-1 text-center"><InlineMath math="(4, 0, 0, 2)" /></td><td className="px-3 py-1 text-center">○</td><td className="px-3 py-1 text-center">8</td></tr>
                                    <tr><td className="px-3 py-1 text-center">{'{2, 3}'}</td><td className="px-3 py-1 text-center"><InlineMath math="(0, 2, 2, 0)" /></td><td className="px-3 py-1 text-center">○</td><td className="px-3 py-1 text-center">2</td></tr>
                                    <tr><td className="px-3 py-1 text-center">{'{2, 4}'}</td><td className="px-3 py-1 text-center"><InlineMath math="(0, 4, 0, -6)" /></td><td className="px-3 py-1 text-center">×</td><td className="px-3 py-1 text-center">-</td></tr>
                                    <tr><td className="px-3 py-1 text-center">{'{3, 4}'}</td><td className="px-3 py-1 text-center"><InlineMath math="(0, 0, 4, 6)" /></td><td className="px-3 py-1 text-center">○</td><td className="px-3 py-1 text-center">0</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-2">実行可能な基底解（基底実行可能解）は 4 つあり、有界な実行可能領域の頂点に対応する（Theorem 1.3-1）。最適解が存在すれば、そのうち 1 つは基底実行可能解である（Corollary 1.3-1）ので、目的関数の値を比べればよい。</p>
                        <p className="mt-2">最大値は <InlineMath math="8" /> で、最適解は <InlineMath math="(x_1, x_2) = (4, 0)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>次の行列 <InlineMath math="A" /> とベクトル <InlineMath math="b" /> について、<InlineMath math="P = \{ x \in \mathbb{R}^4 \mid A x = b, \ x \ge 0 \}" /> とする。</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 2 & 1 & 0 \\ 1 & 1 & 0 & 1 \end{pmatrix}, \qquad b = \begin{pmatrix} 4 \\ 3 \end{pmatrix}" />
                    <p>次の 2 点が <InlineMath math="P" /> の頂点かどうかを、それぞれ判定せよ。（Lemma 1.2-1）</p>
                    <p className="mt-2">(1) <InlineMath math="x = (2, 1, 0, 0)^{\top}" /></p>
                    <p className="mt-2">(2) <InlineMath math="x = (1, 1, 1, 1)^{\top}" /></p>
                    <ExerciseSolution>
                        <p>どちらも <InlineMath math="A x = b" /> と <InlineMath math="x \ge 0" /> を満たす。頂点であることは、<InlineMath math="x" /> の正の成分に対応する列が一次独立であることと同値である（Lemma 1.2-1）。</p>
                        <p className="mt-2">(1) 正の成分は <InlineMath math="x_1, x_2" /> で、対応する列は <InlineMath math="a_1 = (1, 1)^{\top}" />、<InlineMath math="a_2 = (2, 1)^{\top}" /> である。行列式は、次のように <InlineMath math="0" /> でないので、一次独立である。</p>
                        <BlockMath math="\det \begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix} = -1 \ne 0" />
                        <p>したがって <InlineMath math="x" /> は頂点である。</p>
                        <p className="mt-2">(2) 4 つの成分がすべて正で、対応する列は 4 本ある。<InlineMath math="\mathbb{R}^2" /> のベクトル 4 本は一次従属なので、頂点でない。実際、<InlineMath math="d = (1, 0, -1, -1)^{\top}" /> は <InlineMath math="A d = 0" /> を満たす。<InlineMath math="0 < \varepsilon \le 1" /> なら <InlineMath math="x \pm \varepsilon d \in P" /> で、<InlineMath math="x" /> はその中点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>次の制約で定まる標準形の実行可能領域を <InlineMath math="P" /> とする。</p>
                    <BlockMath math="\begin{aligned} x_1 + x_2 + x_3 &= 2 \\ x_1 - x_2 + x_4 &= 0 \\ x &\ge 0 \end{aligned}" />
                    <p>点 <InlineMath math="x = (0, 0, 2, 0)^{\top}" /> が、退化した基底実行可能解であることを示し、この点に対応する基底をすべて求めよ。（Definition 1.3-2）</p>
                    <ExerciseSolution>
                        <p>左辺の列は <InlineMath math="a_1 = (1, 1)^{\top}" />、<InlineMath math="a_2 = (1, -1)^{\top}" />、<InlineMath math="a_3 = (1, 0)^{\top}" />、<InlineMath math="a_4 = (0, 1)^{\top}" /> である。<InlineMath math="x" /> は <InlineMath math="A x = b = (2, 0)^{\top}" /> と <InlineMath math="x \ge 0" /> を満たす。</p>
                        <p className="mt-2">基底の候補は 6 つあるので、各基底について、非基底変数を <InlineMath math="0" /> として基底解を求める。</p>
                        <p className="mt-2"><InlineMath math="\{1, 3\}" /> では、<InlineMath math="x_1 + x_3 = 2" />、<InlineMath math="x_1 = 0" /> から <InlineMath math="x = (0, 0, 2, 0)" /> である。</p>
                        <p className="mt-2"><InlineMath math="\{2, 3\}" /> では、<InlineMath math="x_2 + x_3 = 2" />、<InlineMath math="-x_2 = 0" /> から <InlineMath math="x = (0, 0, 2, 0)" /> である。</p>
                        <p className="mt-2"><InlineMath math="\{3, 4\}" /> では、<InlineMath math="x_3 = 2" />、<InlineMath math="x_4 = 0" /> から <InlineMath math="x = (0, 0, 2, 0)" /> である。</p>
                        <p className="mt-2">残りの 3 つは、<InlineMath math="\{1, 2\}" /> が <InlineMath math="(1, 1, 0, 0)" />、<InlineMath math="\{2, 4\}" /> が <InlineMath math="(0, 2, 0, 2)" />、<InlineMath math="\{1, 4\}" /> が <InlineMath math="(2, 0, 0, -2)" />（実行可能でない）であり、いずれも別の点である。</p>
                        <p className="mt-2">したがって、<InlineMath math="x = (0, 0, 2, 0)" /> は基底実行可能解で、対応する基底は <InlineMath math="\{1, 3\}" />、<InlineMath math="\{2, 3\}" />、<InlineMath math="\{3, 4\}" /> の 3 つである。どの基底でも、基底変数の 1 つの値が <InlineMath math="0" /> なので、退化している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>線形計画問題 <InlineMath math="\min \{ -x_1 \mid x_1 - x_2 \le 1, \ x_1, x_2 \ge 0 \}" /> が非有界であることを示せ。（Proposition 1.4-2）</p>
                    <ExerciseSolution>
                        <p>スラック変数 <InlineMath math="x_3 \ge 0" /> を加えて、標準形にする。</p>
                        <BlockMath math="\begin{aligned} \text{minimize} \quad & -x_1 \\ \text{subject to} \quad & x_1 - x_2 + x_3 = 1, \quad x \ge 0 \end{aligned}" />
                        <p className="mt-2">実行可能解 <InlineMath math="x = (1, 0, 0)^{\top}" /> と、方向 <InlineMath math="d = (1, 1, 0)^{\top}" /> をとる。<InlineMath math="d \ge 0" />、<InlineMath math="A d = 1 - 1 + 0 = 0" />、<InlineMath math="c^{\top} d = -1 < 0" /> が成り立つ。</p>
                        <p className="mt-2">したがって、Proposition 1.4-2 により、この問題は非有界である。直接確かめると、<InlineMath math="t \ge 0" /> について <InlineMath math="x + t d = (1 + t, t, 0)" /> は実行可能で、目的関数の値は <InlineMath math="-(1 + t)" /> である。<InlineMath math="t \to \infty" /> で、いくらでも小さくなる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>標準形の実行可能領域 <InlineMath math="P = \{ x \mid A x = b, \ x \ge 0 \}" /> の点 <InlineMath math="x" /> について、<InlineMath math="x" /> が頂点であることと、次の条件は同値であることを証明せよ。ただし <InlineMath math="\operatorname{supp}(x) = \{ j \mid x_j > 0 \}" /> とする。</p>
                    <BlockMath math="A d = 0, \ \ d_j = 0 \ (j \notin \operatorname{supp}(x)) \ \Longrightarrow \ d = 0" />
                    <ExerciseSolution>
                        <p>条件を (<InlineMath math="*" />) とおく。</p>
                        <p className="mt-2">(<InlineMath math="*" />) が成り立たないとする。すなわち、<InlineMath math="d \ne 0" /> で、<InlineMath math="A d = 0" />、<InlineMath math="j \notin \operatorname{supp}(x)" /> で <InlineMath math="d_j = 0" /> となるものがある。<InlineMath math="\operatorname{supp}(x)" /> の成分は正なので、<InlineMath math="\varepsilon > 0" /> を十分小さくとれば、<InlineMath math="x \pm \varepsilon d \ge 0" /> である。また、<InlineMath math="A (x \pm \varepsilon d) = b" /> なので、<InlineMath math="x \pm \varepsilon d \in P" /> である。</p>
                        <BlockMath math="x = \frac{1}{2} (x + \varepsilon d) + \frac{1}{2} (x - \varepsilon d), \quad x + \varepsilon d \ne x - \varepsilon d" />
                        <p>したがって、<InlineMath math="x" /> は頂点でない。対偶により、<InlineMath math="x" /> が頂点ならば (<InlineMath math="*" />) が成り立つ。</p>
                        <p className="mt-2">逆に、(<InlineMath math="*" />) が成り立つとする。<InlineMath math="x = (1 - \lambda) y + \lambda z" />（<InlineMath math="y, z \in P" />、<InlineMath math="0 < \lambda < 1" />）とする。<InlineMath math="j \notin \operatorname{supp}(x)" /> では <InlineMath math="x_j = 0" /> で、<InlineMath math="y_j, z_j \ge 0" /> なので、<InlineMath math="y_j = z_j = 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="d = y - z" /> とおくと、<InlineMath math="A d = b - b = 0" /> で、<InlineMath math="j \notin \operatorname{supp}(x)" /> では <InlineMath math="d_j = 0" /> である。(<InlineMath math="*" />) により <InlineMath math="d = 0" />、すなわち <InlineMath math="y = z" /> である。したがって、<InlineMath math="x" /> は頂点である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>標準形の線形計画問題が最適解をもち、最適値を <InlineMath math="v" /> とする。最適解の全体を <InlineMath math="F" /> とするとき、次の 2 つを証明せよ。（Proposition 1.4-1）</p>
                    <p className="mt-2">(1) <InlineMath math="F" /> は凸集合である。</p>
                    <p className="mt-2">(2) <InlineMath math="x \in F" /> が <InlineMath math="x = \tfrac{1}{2}(y + z)" />（<InlineMath math="y, z \in P" />）と表されるならば、<InlineMath math="y, z \in F" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x, x' \in F" /> と <InlineMath math="0 \le \lambda \le 1" /> について、<InlineMath math="P" /> は凸集合なので、<InlineMath math="w = (1 - \lambda) x + \lambda x' \in P" /> である（Proposition 1.1-2）。目的関数の線形性から、次が成り立つ。</p>
                        <BlockMath math="c^{\top} w = (1 - \lambda) c^{\top} x + \lambda c^{\top} x' = v" />
                        <p>したがって、<InlineMath math="w" /> は最適解で、<InlineMath math="w \in F" /> である。</p>
                        <p className="mt-2">(2) <InlineMath math="y, z \in P" /> なので、<InlineMath math="c^{\top} y \ge v" /> かつ <InlineMath math="c^{\top} z \ge v" /> である。一方、<InlineMath math="x \in F" /> から、次が成り立つ。</p>
                        <BlockMath math="v = c^{\top} x = \frac{1}{2} (c^{\top} y + c^{\top} z)" />
                        <p>2 つの数の平均が <InlineMath math="v" /> で、どちらも <InlineMath math="v" /> 以上なので、<InlineMath math="c^{\top} y = c^{\top} z = v" /> でなければならない。したがって、<InlineMath math="y, z \in F" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>空でない <InlineMath math="P = \{ x \mid A x = b, \ x \ge 0 \}" /> について、<InlineMath math="P" /> が有界であることと、次の条件は同値であることを証明せよ。</p>
                    <BlockMath math="d \ge 0, \ A d = 0 \ \Longrightarrow \ d = 0" />
                    <ExerciseSolution>
                        <p>条件を (<InlineMath math="*" />) とおく。</p>
                        <p className="mt-2"><InlineMath math="P" /> が有界であるとする。(<InlineMath math="*" />) が成り立たず、<InlineMath math="d \ge 0" />、<InlineMath math="A d = 0" />、<InlineMath math="d \ne 0" /> となる <InlineMath math="d" /> があるとする。<InlineMath math="x \in P" /> を 1 つとると、すべての <InlineMath math="t \ge 0" /> について、<InlineMath math="x + t d \ge 0" /> かつ <InlineMath math="A (x + t d) = b" /> なので、<InlineMath math="x + t d \in P" /> である。</p>
                        <BlockMath math="\| x + t d \| \ge t \| d \| - \| x \| \to \infty \quad (t \to \infty)" />
                        <p>これは <InlineMath math="P" /> の有界性に反する。したがって、(<InlineMath math="*" />) が成り立つ。</p>
                        <p className="mt-2">逆に、(<InlineMath math="*" />) が成り立つとし、<InlineMath math="P" /> が有界でないとする。このとき <InlineMath math="x_k \in P" /> で <InlineMath math="\| x_k \| \to \infty" /> となる点列がある。単位ベクトル <InlineMath math="d_k = x_k / \| x_k \|" /> は、有界な点列なので、収束する部分列をもつ。その極限を <InlineMath math="d" /> とすると、<InlineMath math="\| d \| = 1" /> である。</p>
                        <p className="mt-2">各 <InlineMath math="d_k \ge 0" /> なので <InlineMath math="d \ge 0" /> である。また、<InlineMath math="A d_k = b / \| x_k \| \to 0" /> なので、<InlineMath math="A d = 0" /> である。これは (<InlineMath math="*" />) と <InlineMath math="d \ne 0" /> に矛盾する。したがって、<InlineMath math="P" /> は有界である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
