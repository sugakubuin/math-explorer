import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_9_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>標準形の線形計画問題 <InlineMath math="\min \{ c^{\top} x \mid A x = b,\ x \ge 0 \}" /> の双対問題を述べよ。また、主問題 <InlineMath math="\min \{ c^{\top} x \mid A x \ge b,\ x \ge 0 \}" /> の双対問題を述べよ。（Definition 3.1-1、Proposition 3.1-1）</p>
                    <ExerciseSolution>
                        <p>標準形の主問題の双対問題は、符号の制約のない変数 <InlineMath math="y \in \mathbb{R}^m" /> に関する次の問題である。</p>
                        <BlockMath math="\max \{ b^{\top} y \mid A^{\top} y \le c \}" />
                        <p className="mt-2">主問題 <InlineMath math="\min \{ c^{\top} x \mid A x \ge b,\ x \ge 0 \}" /> の双対問題は、次のとおりである。</p>
                        <BlockMath math="\max \{ b^{\top} y \mid A^{\top} y \le c,\ y \ge 0 \}" />
                        <p className="mt-2">主問題の不等式制約に対応する双対変数は、非負になる。主問題の等式制約に対応する双対変数は、符号の制約がない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>弱双対定理を述べよ。また、主問題が非有界ならば、双対問題について何が言えるかを述べよ。（Theorem 3.2-1、Corollary 3.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x" /> を (P) の実行可能解、<InlineMath math="y" /> を (D) の実行可能解とすると、次が成り立つ。</p>
                        <BlockMath math="b^{\top} y \le c^{\top} x" />
                        <p className="mt-2">主問題 (P) が非有界ならば、<InlineMath math="c^{\top} x" /> はいくらでも小さくなる。(D) に実行可能解 <InlineMath math="y" /> があれば、<InlineMath math="b^{\top} y" /> が <InlineMath math="c^{\top} x" /> の下界となり矛盾する。したがって、(D) は実行不可能である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>相補スラック条件を述べよ。（Theorem 3.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x" /> を (P) の実行可能解、<InlineMath math="y" /> を (D) の実行可能解とする。<InlineMath math="x" /> と <InlineMath math="y" /> がともに最適解であることは、すべての <InlineMath math="j = 1, \ldots, n" /> について、次が成り立つことと同値である。</p>
                        <BlockMath math="x_j \, (c_j - a_j^{\top} y) = 0" />
                        <p className="mt-2">ここで <InlineMath math="a_j" /> は <InlineMath math="A" /> の第 <InlineMath math="j" /> 列である。すなわち、<InlineMath math="x_j > 0" /> ならば、対応する双対制約が等号で成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>次の線形計画問題の双対問題をつくり、主問題と双対問題をそれぞれ解いて、最適値が等しいことを確かめよ。</p>
                    <BlockMath math="\begin{aligned} \text{minimize} \quad & 2 x_1 + 3 x_2 \\ \text{subject to} \quad & x_1 + x_2 \ge 4 \\ & x_1 + 3 x_2 \ge 6 \\ & x_1, x_2 \ge 0 \end{aligned}" />
                    <ExerciseSolution>
                        <p>Proposition 3.1-1 により、双対問題は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} \text{maximize} \quad & 4 y_1 + 6 y_2 \\ \text{subject to} \quad & y_1 + y_2 \le 2 \\ & y_1 + 3 y_2 \le 3 \\ & y_1, y_2 \ge 0 \end{aligned}" />
                        <p className="mt-2">主問題の実行可能領域の頂点は <InlineMath math="(6, 0)" />、<InlineMath math="(3, 1)" />、<InlineMath math="(0, 4)" /> で、目的関数の値は <InlineMath math="12" />、<InlineMath math="9" />、<InlineMath math="12" /> である。領域は非有界だが、目的関数の係数が正なので、最小値は頂点で達成され、最適値は <InlineMath math="9" />（最適解は <InlineMath math="(3, 1)" />）である。</p>
                        <p className="mt-2">双対問題の実行可能領域の頂点は <InlineMath math="(0, 0)" />、<InlineMath math="(2, 0)" />、<InlineMath math="(0, 1)" />、<InlineMath math="(3/2, 1/2)" /> で、目的関数の値は <InlineMath math="0" />、<InlineMath math="8" />、<InlineMath math="6" />、<InlineMath math="9" /> である。最適値は <InlineMath math="9" />（最適解は <InlineMath math="(3/2, 1/2)" />）である。</p>
                        <p className="mt-2">したがって、主問題と双対問題の最適値は、ともに <InlineMath math="9" /> で、強双対定理（Theorem 3.3-1）と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>線形計画問題 <InlineMath math="\max \{ 3 x_1 + 4 x_2 \mid x_1 + 2 x_2 \le 8,\ 3 x_1 + 2 x_2 \le 12,\ x \ge 0 \}" /> について、<InlineMath math="x^{*} = (2, 3)" /> が最適解であることを、相補スラック条件を用いて示し、双対問題の最適解を求めよ。（Corollary 3.4-1）</p>
                    <ExerciseSolution>
                        <p>双対問題は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} \text{minimize} \quad & 8 y_1 + 12 y_2 \\ \text{subject to} \quad & y_1 + 3 y_2 \ge 3 \\ & 2 y_1 + 2 y_2 \ge 4 \\ & y_1, y_2 \ge 0 \end{aligned}" />
                        <p className="mt-2"><InlineMath math="x^{*} = (2, 3)" /> は 2 つの制約をともに等号で満たす（<InlineMath math="2 + 6 = 8" />、<InlineMath math="6 + 6 = 12" />）ので、実行可能である。<InlineMath math="x_1^{*}, x_2^{*} > 0" /> なので、相補スラック条件により、双対の 2 つの制約は等号で成り立つ。</p>
                        <BlockMath math="\begin{aligned} y_1 + 3 y_2 &= 3 \\ 2 y_1 + 2 y_2 &= 4 \end{aligned}" />
                        <p>これを解くと、<InlineMath math="y_1 = 3/2" />、<InlineMath math="y_2 = 1/2" /> を得る。どちらも非負なので、実行可能である。</p>
                        <p className="mt-2">双対の目的関数の値は <InlineMath math="8 \cdot 3/2 + 12 \cdot 1/2 = 18" /> で、主問題の目的関数の値 <InlineMath math="3 \cdot 2 + 4 \cdot 3 = 18" /> と等しい。Corollary 3.2-1 により、<InlineMath math="x^{*}" /> と <InlineMath math="y = (3/2, 1/2)" /> は、それぞれ主問題と双対問題の最適解である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>線形計画問題 <InlineMath math="\max \{ 3 x_1 + 4 x_2 \mid x_1 + 2 x_2 \le 8,\ 3 x_1 + 2 x_2 \le 12,\ x \ge 0 \}" /> の最適基底は、<InlineMath math="x_1, x_2" /> を基底変数とする <InlineMath math="B = \{1, 2\}" /> である。第 1 制約の右辺を <InlineMath math="8" /> から <InlineMath math="8 + t" /> に変えたとき、次の問いに答えよ。（Proposition 3.5-1、Definition 3.5-1）</p>
                    <p className="mt-2">(1) 基底 <InlineMath math="B" /> が最適であり続ける <InlineMath math="t" /> の範囲と、そのときの最適値を求めよ。</p>
                    <p className="mt-2">(2) <InlineMath math="t = 6" />（右辺が <InlineMath math="14" />）のときの最適値を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="A_B = \begin{pmatrix} 1 & 2 \\ 3 & 2 \end{pmatrix}" /> の逆行列は、次のとおりである。</p>
                        <BlockMath math="A_B^{-1} = \begin{pmatrix} -1/2 & 1/2 \\ 3/4 & -1/4 \end{pmatrix}" />
                        <p className="mt-2">右辺を <InlineMath math="b' = (8 + t, 12)^{\top}" /> にすると、基底解は、次のようになる。</p>
                        <BlockMath math="A_B^{-1} b' = \Bigl( 2 - \frac{t}{2}, \ 3 + \frac{3t}{4} \Bigr)^{\top}" />
                        <p className="mt-2">これが <InlineMath math="0" /> 以上であるのは、<InlineMath math="-4 \le t \le 4" /> のときである。縮小費用係数は <InlineMath math="b" /> によらないので、この範囲で <InlineMath math="B" /> は最適基底である。最適値は、影の価格 <InlineMath math="y_1^{*} = 3/2" /> を用いて、<InlineMath math="v = 18 + \tfrac{3}{2} t" /> である。</p>
                        <p className="mt-2">(2) <InlineMath math="t = 6" /> は範囲外なので、基底 <InlineMath math="B" /> は使えない。右辺が <InlineMath math="14" /> のとき、実行可能領域の頂点は <InlineMath math="(0, 0)" />、<InlineMath math="(4, 0)" />、<InlineMath math="(0, 6)" /> である（<InlineMath math="x_1 + 2 x_2 \le 14" /> は、<InlineMath math="3 x_1 + 2 x_2 \le 12" /> と <InlineMath math="x \ge 0" /> から常に成り立つ）。</p>
                        <p className="mt-2">目的関数の値は <InlineMath math="0" />、<InlineMath math="12" />、<InlineMath math="24" /> なので、最適値は <InlineMath math="24" />（最適解は <InlineMath math="(0, 6)" />）である。影の価格の式 <InlineMath math="18 + \tfrac{3}{2} \cdot 6 = 27" /> と一致しない。範囲の外では、影の価格が変わる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>行列 <InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}" /> とベクトル <InlineMath math="b = (3, 0)^{\top}" /> について、<InlineMath math="A x = b,\ x \ge 0" /> を満たす <InlineMath math="x" /> が存在しないことを、ファルカスの補題の条件 (b) を満たす <InlineMath math="y" /> を示して確かめよ。（Theorem 3.3-2）</p>
                    <ExerciseSolution>
                        <p>ファルカスの補題の条件 (b) は、<InlineMath math="A^{\top} y \ge 0" /> かつ <InlineMath math="b^{\top} y < 0" /> である。<InlineMath math="y = (-1, 2)^{\top}" /> をとる。<InlineMath math="A" /> は対称行列なので、<InlineMath math="A^{\top} y = A y" /> で、次のようになる。</p>
                        <BlockMath math="A^{\top} y = \begin{pmatrix} -1 + 4 \\ -2 + 2 \end{pmatrix} = \begin{pmatrix} 3 \\ 0 \end{pmatrix} \ge 0, \qquad b^{\top} y = -3 < 0" />
                        <p className="mt-2">したがって条件 (b) が成り立つ。ファルカスの補題では、(a) と (b) のどちらか一方だけが成り立つので、(a)、すなわち <InlineMath math="A x = b,\ x \ge 0" /> を満たす <InlineMath math="x" /> は存在しない。</p>
                        <p className="mt-2">直接確かめる。<InlineMath math="A x = b" /> の解は、ただ 1 つで <InlineMath math="x = (-1, 2)^{\top}" /> であり、第 1 成分が負である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p>標準形の主問題 (P) の実行可能解 <InlineMath math="x" /> と、双対問題 (D) の実行可能解 <InlineMath math="y" /> について、<InlineMath math="x" /> と <InlineMath math="y" /> がともに最適解であることは、すべての <InlineMath math="j" /> で <InlineMath math="x_j (c_j - a_j^{\top} y) = 0" /> が成り立つことと同値であることを、強双対定理を用いて証明せよ。（Theorem 3.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s = c - A^{\top} y \ge 0" /> とおく。<InlineMath math="A x = b" /> を用いて、双対ギャップを計算する。</p>
                        <BlockMath math="c^{\top} x - b^{\top} y = c^{\top} x - (A x)^{\top} y = (c - A^{\top} y)^{\top} x = \sum_{j=1}^{n} s_j x_j" />
                        <p className="mt-2">各項は <InlineMath math="s_j \ge 0" />、<InlineMath math="x_j \ge 0" /> から、<InlineMath math="s_j x_j \ge 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="x" /> と <InlineMath math="y" /> がともに最適解であるとする。強双対定理（Theorem 3.3-1）により、最適値は等しいので、<InlineMath math="c^{\top} x = b^{\top} y" /> である。したがって、<InlineMath math="\displaystyle \sum_j s_j x_j = 0" /> で、各項が非負なので、すべての <InlineMath math="j" /> で <InlineMath math="s_j x_j = 0" /> である。</p>
                        <p className="mt-2">逆に、すべての <InlineMath math="j" /> で <InlineMath math="s_j x_j = 0" /> とする。このとき <InlineMath math="c^{\top} x = b^{\top} y" /> である。Corollary 3.2-1 (2) により、<InlineMath math="x" /> と <InlineMath math="y" /> はともに最適解である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>標準形の主問題 (P) の双対問題 (D) の双対問題が、(P) と同値であることを証明せよ。ただし、最大化問題は、目的関数に <InlineMath math="-1" /> をかけて最小化問題に直して扱う。（Proposition 3.1-2）</p>
                    <ExerciseSolution>
                        <p>(D) を最小化の問題に直すと、<InlineMath math="\min \{ -b^{\top} y \mid A^{\top} y \le c \}" /> である。<InlineMath math="y = y^{+} - y^{-}" />（<InlineMath math="y^{+}, y^{-} \ge 0" />）と分け、スラック変数 <InlineMath math="s \ge 0" /> を加えると、標準形になる。</p>
                        <BlockMath math="\begin{aligned} \text{minimize} \quad & -b^{\top} y^{+} + b^{\top} y^{-} \\ \text{subject to} \quad & A^{\top} y^{+} - A^{\top} y^{-} + s = c \\ & y^{+}, y^{-}, s \ge 0 \end{aligned}" />
                        <p className="mt-2">これは、制約の行列が <InlineMath math="( A^{\top}, \ -A^{\top}, \ I )" />、右辺が <InlineMath math="c" />、目的関数の係数が <InlineMath math="(-b, \ b, \ 0)" /> の標準形である。Definition 3.1-1 により、この双対問題は、変数 <InlineMath math="z" /> に関する次の問題である。</p>
                        <BlockMath math="\max \{ c^{\top} z \mid A z \le -b, \ -A z \le b, \ z \le 0 \}" />
                        <p className="mt-2">最初の 2 つの不等式は <InlineMath math="A z = -b" /> と同値である。<InlineMath math="x = -z" /> とおくと、制約は <InlineMath math="A x = b" />、<InlineMath math="x \ge 0" /> で、目的関数は <InlineMath math="c^{\top} z = -c^{\top} x" /> である。</p>
                        <p className="mt-2">したがって、(D) の双対問題は、<InlineMath math="\max \{ -c^{\top} x \mid A x = b,\ x \ge 0 \}" /> と同値である。これは (P) の目的関数に <InlineMath math="-1" /> をかけたものなので、(P) と同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>標準形の主問題 (P) で、基底 <InlineMath math="B" /> の基底実行可能解 <InlineMath math="x^{B}" /> について、すべての非基底変数で <InlineMath math="\bar{c}_j \ge 0" /> が成り立つとする。<InlineMath math="y^{*} = (A_B^{\top})^{-1} c_B" /> が (D) の最適解であり、(D) の最適値が (P) の最適値に等しいことを証明せよ。（Theorem 3.3-1）</p>
                    <ExerciseSolution>
                        <p>(D) の制約 <InlineMath math="A^{\top} y \le c" /> を、基底の列と非基底の列に分けて調べる。</p>
                        <p className="mt-2">基底の列 <InlineMath math="j \in B" /> では、<InlineMath math="A_B^{\top} y^{*} = c_B" /> の定義から、<InlineMath math="a_j^{\top} y^{*} = c_j" /> である。したがって、<InlineMath math="c_j - a_j^{\top} y^{*} = 0 \ge 0" /> が成り立つ。</p>
                        <p className="mt-2">非基底の列 <InlineMath math="j \in N" /> では、縮小費用係数の定義から、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} \bar{c}_j &= c_j - c_B^{\top} A_B^{-1} a_j \\ &= c_j - (y^{*})^{\top} a_j \ge 0 \end{aligned}" />
                        <p className="mt-2">ここで <InlineMath math="c_B^{\top} A_B^{-1} = \bigl( (A_B^{\top})^{-1} c_B \bigr)^{\top} = (y^{*})^{\top}" /> を用いた。以上により、すべての <InlineMath math="j" /> で <InlineMath math="a_j^{\top} y^{*} \le c_j" /> なので、<InlineMath math="y^{*}" /> は (D) の実行可能解である。</p>
                        <p className="mt-2">(D) の目的関数の値は、次のようになる。</p>
                        <BlockMath math="b^{\top} y^{*} = (y^{*})^{\top} b = c_B^{\top} A_B^{-1} b = c_B^{\top} x_B^{B} = c^{\top} x^{B}" />
                        <p>ここで <InlineMath math="x^{B}" /> の非基底成分は <InlineMath math="0" /> であることを用いた。</p>
                        <p className="mt-2">したがって、<InlineMath math="b^{\top} y^{*} = c^{\top} x^{B}" /> である。Corollary 3.2-1 (2) により、<InlineMath math="y^{*}" /> は (D) の最適解で、最適値は (P) の最適値に等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
