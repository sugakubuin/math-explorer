import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_9_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>整数計画問題の LP 緩和とは何かを述べよ。また、最小化の整数計画問題とその LP 緩和の最適値の大小関係と、LP 緩和の最適解が整数点であるときに言えることを述べよ。（Definition 4.1-2、Proposition 4.1-1）</p>
                    <ExerciseSolution>
                        <p>整数計画問題から、整数条件 <InlineMath math="x \in \mathbb{Z}^n" /> を取り除いた線形計画問題を、LP 緩和という。</p>
                        <p className="mt-2">LP 緩和の実行可能領域は、整数計画問題の実行可能領域を含むので、最小化の問題では、LP 緩和の最適値は、整数計画問題の最適値以下である（最大化の問題では以上である）。</p>
                        <p className="mt-2">LP 緩和の最適解が整数点ならば、それは整数計画問題の実行可能解でもあるので、整数計画問題の最適解である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>全ユニモジュラ行列の定義を述べ、<InlineMath math="A" /> が全ユニモジュラで <InlineMath math="b" /> が整数ベクトルのとき、<InlineMath math="P = \{ x \mid A x = b,\ x \ge 0 \}" /> の頂点について何が言えるかを述べよ。（Definition 4.3-1、Theorem 4.3-1）</p>
                    <ExerciseSolution>
                        <p>行列 <InlineMath math="A" /> のすべての正方部分行列（任意の行と列を選んだもの）の行列式が、<InlineMath math="0" />、<InlineMath math="1" />、<InlineMath math="-1" /> のどれかであるとき、<InlineMath math="A" /> を全ユニモジュラ行列という。</p>
                        <p className="mt-2"><InlineMath math="A" /> が全ユニモジュラで、<InlineMath math="b" /> が整数ベクトルならば、<InlineMath math="P" /> のすべての頂点は整数ベクトルである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>ネットワークの <InlineMath math="s" />-<InlineMath math="t" /> カットの容量の定義と、最大フロー最小カット定理を述べよ。（Definition 4.5-2、Theorem 4.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s \in S" />、<InlineMath math="t \notin S" /> を満たす頂点の部分集合 <InlineMath math="S" /> を <InlineMath math="s" />-<InlineMath math="t" /> カットという。<InlineMath math="S" /> から出て <InlineMath math="V \setminus S" /> に入る枝の容量の合計を、そのカットの容量 <InlineMath math="\operatorname{cap}(S)" /> という。</p>
                        <p className="mt-2">最大フロー最小カット定理は、すべての容量が整数のネットワークで、最大フローの値が最小カットの容量に等しいことを主張する。</p>
                        <BlockMath math="\max_{f} |f| = \min_{S} \operatorname{cap}(S)" />
                        <p>このとき、最大フローとして、整数値のものがとれる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>次の整数計画問題を、分枝限定法で解け。</p>
                    <BlockMath math="\begin{aligned} \text{maximize} \quad & 5 x_1 + 8 x_2 \\ \text{subject to} \quad & x_1 + x_2 \le 6 \\ & 5 x_1 + 9 x_2 \le 45 \\ & x_1, x_2 \ge 0, \ \text{整数} \end{aligned}" />
                    <ExerciseSolution>
                        <p><b>根.</b> LP 緩和の最適解は、2 つの制約の交点 <InlineMath math="(9/4, \ 15/4)" /> で、最適値は <InlineMath math="165/4 = 41.25" /> である。<InlineMath math="x_2" /> が整数でないので、<InlineMath math="x_2" /> で分枝する。</p>
                        <p className="mt-2"><b>枝 1：<InlineMath math="x_2 \le 3" />.</b> LP 緩和の最適解は <InlineMath math="(3, 3)" /> で、最適値は <InlineMath math="39" /> である（<InlineMath math="3 + 3 = 6" />、<InlineMath math="15 + 27 = 42 \le 45" />）。整数点なので、暫定値を <InlineMath math="\underline{z} = 39" /> とする。</p>
                        <p className="mt-2"><b>枝 2：<InlineMath math="x_2 \ge 4" />.</b> 目的関数は、第 2 制約が等号のとき <InlineMath math="45 - x_2" /> になるので、<InlineMath math="x_2" /> が小さいほどよい。LP 緩和の最適解は <InlineMath math="(9/5, \ 4)" /> で、最適値は <InlineMath math="41 > 39" /> である。<InlineMath math="x_1" /> で分枝する。</p>
                        <p className="mt-2"><b>枝 2-1：<InlineMath math="x_2 \ge 4,\ x_1 \ge 2" />.</b> <InlineMath math="5 x_1 + 9 x_2 \ge 10 + 36 = 46 > 45" /> なので、実行不可能で、枝を刈る。</p>
                        <p className="mt-2"><b>枝 2-2：<InlineMath math="x_2 \ge 4,\ x_1 \le 1" />.</b> LP 緩和の最適解は <InlineMath math="(1, \ 40/9)" /> で、最適値は <InlineMath math="1 \cdot 5 + 8 \cdot 40/9 = 365/9 \approx 40.56 > 39" /> である。<InlineMath math="x_2" /> で分枝する。</p>
                        <p className="mt-2"><b>枝 2-2-1：<InlineMath math="x_2 \ge 4,\ x_1 \le 1,\ x_2 \le 4" />.</b> LP 緩和の最適解は <InlineMath math="(1, 4)" /> で、最適値は <InlineMath math="37 < 39" /> なので、刈る。</p>
                        <p className="mt-2"><b>枝 2-2-2：<InlineMath math="x_2 \ge 5,\ x_1 \le 1" />.</b> <InlineMath math="9 x_2 \le 45 - 5 x_1" /> から <InlineMath math="x_2 \le 5" /> で、<InlineMath math="x_2 = 5" />、<InlineMath math="x_1 = 0" /> のみが実行可能である。最適値は <InlineMath math="40 > 39" /> で、整数点なので、暫定値を <InlineMath math="\underline{z} = 40" /> に更新する。</p>
                        <p className="mt-2">すべての枝を調べ終えたので、最適解は <InlineMath math="(x_1, x_2) = (0, 5)" />、最適値は <InlineMath math="40" /> である（Theorem 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>行列 <InlineMath math="A = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{pmatrix}" /> は、全ユニモジュラでないことを示せ。また、<InlineMath math="b = (1, 1, 1)^{\top}" /> のとき、<InlineMath math="P = \{ x \mid A x = b,\ x \ge 0 \}" /> は、整数でない頂点をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> の行列式を第 1 行で展開する。</p>
                        <BlockMath math="\det A = 1 \cdot (0 - 1) - 1 \cdot (1 - 0) + 0 = -2" />
                        <p className="mt-2">3 次の正方部分行列 <InlineMath math="A" /> 自身の行列式が <InlineMath math="-2" /> で、<InlineMath math="0, \pm 1" /> のどれでもないので、<InlineMath math="A" /> は全ユニモジュラでない。</p>
                        <p className="mt-2"><InlineMath math="A" /> は正則なので、<InlineMath math="A x = b" /> の解はただ 1 つで、<InlineMath math="x = (1/2, 1/2, 1/2)^{\top}" /> である（<InlineMath math="A x = (1, 1, 1)^{\top}" /> を直接確かめられる）。この解は <InlineMath math="x \ge 0" /> を満たすので、<InlineMath math="P" /> は、この 1 点だけからなる。1 点からなる集合では、その点が頂点である。したがって、<InlineMath math="P" /> は、整数でない頂点をもつ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>整数計画問題 <InlineMath math="\max \{ x_2 \mid 2 x_1 + 3 x_2 \le 7,\ x_1, x_2 \ge 0,\ \text{整数} \}" /> について、スラック変数 <InlineMath math="x_3 = 7 - 2 x_1 - 3 x_2 \ge 0" /> を加えた LP 緩和の最適な単体表の行から、ゴモリーの分数切除平面をつくり、これを <InlineMath math="x_1, x_2" /> の不等式で表せ。（Definition 4.4-2、Theorem 4.4-1）</p>
                    <ExerciseSolution>
                        <p>LP 緩和の最適解は <InlineMath math="(x_1, x_2) = (0, 7/3)" /> で、基底変数は <InlineMath math="x_2" />、非基底変数は <InlineMath math="x_1, x_3" /> である。制約を <InlineMath math="x_2" /> について解くと、次の行を得る。</p>
                        <BlockMath math="x_2 + \frac{2}{3} x_1 + \frac{1}{3} x_3 = \frac{7}{3}" />
                        <p className="mt-2">右辺の小数部分は <InlineMath math="f_{i0} = 1/3" />、係数の小数部分は <InlineMath math="f_{i1} = 2/3" />、<InlineMath math="f_{i3} = 1/3" /> である。ゴモリーの分数切除平面は、次のとおりである。</p>
                        <BlockMath math="\frac{2}{3} x_1 + \frac{1}{3} x_3 \ge \frac{1}{3}" />
                        <p className="mt-2"><InlineMath math="x_3 = 7 - 2 x_1 - 3 x_2" /> を代入して、両辺に <InlineMath math="3" /> をかけると、次のようになる。</p>
                        <BlockMath math="\begin{aligned} 2 x_1 + (7 - 2 x_1 - 3 x_2) &\ge 1 \\ 7 - 3 x_2 &\ge 1 \\ x_2 &\le 2 \end{aligned}" />
                        <p className="mt-2">この不等式 <InlineMath math="x_2 \le 2" /> は、現在の最適解 <InlineMath math="(0, 7/3)" /> を切り落とす。一方、実行可能な整数点は <InlineMath math="x_2 \le 7/3" /> から <InlineMath math="x_2 \le 2" /> を満たす。切除平面を加えた LP 緩和の最適値は <InlineMath math="2" /> で、整数点 <InlineMath math="(0, 2)" /> で達成されるので、これが最適解である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>頂点 <InlineMath math="s, a, b, t" /> のネットワークで、枝の容量が次のとおりであるとする。</p>
                    <BlockMath math="\begin{aligned} & s \to a: 3, \quad s \to b: 2, \quad a \to b: 1 \\ & a \to t: 2, \quad b \to t: 3 \end{aligned}" />
                    <p>増加道を用いて最大フローを求め、同じ値の容量をもつ <InlineMath math="s" />-<InlineMath math="t" /> カットを示せ。（Theorem 4.5-1）</p>
                    <ExerciseSolution>
                        <p>初期フローを <InlineMath math="0" /> として、増加道を順に探す。</p>
                        <p className="mt-2">道 <InlineMath math="s \to a \to t" />（残余容量の最小値は <InlineMath math="\min \{3, 2\} = 2" />）に、<InlineMath math="2" /> 流す。</p>
                        <p className="mt-2">道 <InlineMath math="s \to a \to b \to t" />（残余容量は <InlineMath math="s \to a" /> が <InlineMath math="1" />、<InlineMath math="a \to b" /> が <InlineMath math="1" />、<InlineMath math="b \to t" /> が <InlineMath math="3" /> で、最小値は <InlineMath math="1" />）に、<InlineMath math="1" /> 流す。</p>
                        <p className="mt-2">道 <InlineMath math="s \to b \to t" />（残余容量は <InlineMath math="s \to b" /> が <InlineMath math="2" />、<InlineMath math="b \to t" /> が <InlineMath math="3 - 1 = 2" /> で、最小値は <InlineMath math="2" />）に、<InlineMath math="2" /> 流す。</p>
                        <p className="mt-2">このとき、<InlineMath math="s \to a" /> と <InlineMath math="s \to b" /> の残余容量は <InlineMath math="0" /> なので、<InlineMath math="s" /> から出る残余ネットワークの枝はなく、増加道はない。フローの値は <InlineMath math="2 + 1 + 2 = 5" /> である。</p>
                        <p className="mt-2">カット <InlineMath math="S = \{s\}" /> の容量は <InlineMath math="3 + 2 = 5" /> で、フローの値と等しい。したがって、最大フローの値は <InlineMath math="5" />、最小カットは <InlineMath math="S = \{s\}" /> である（Theorem 4.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>行列 <InlineMath math="A" /> の成分は <InlineMath math="0" /> か <InlineMath math="1" /> で、各列には <InlineMath math="1" /> が高々 <InlineMath math="2" /> 個ある。また、行の添字の集合が <InlineMath math="R_1, R_2" /> に分かれ、<InlineMath math="1" /> を 2 個もつ列では、<InlineMath math="R_1" /> の行と <InlineMath math="R_2" /> の行に 1 つずつ <InlineMath math="1" /> があるとする。このとき、<InlineMath math="A" /> が全ユニモジュラであることを証明せよ。（Proposition 4.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> の <InlineMath math="k \times k" /> 部分行列 <InlineMath math="M" /> の行列式が <InlineMath math="0, \pm 1" /> のどれかであることを、<InlineMath math="k" /> に関する帰納法で示す。<InlineMath math="M" /> の各列は、<InlineMath math="A" /> の列の一部なので、仮定の性質をもつ（<InlineMath math="1" /> が 2 個ある列では、<InlineMath math="1" /> は <InlineMath math="R_1" /> と <InlineMath math="R_2" /> の行に 1 つずつある。ただし、行を選んだ結果、1 個だけが残ることもある）。</p>
                        <p className="mt-2"><InlineMath math="k = 1" /> のとき、<InlineMath math="M" /> の成分は <InlineMath math="0" /> か <InlineMath math="1" /> なので、成り立つ。</p>
                        <p className="mt-2"><InlineMath math="k \ge 2" /> とし、<InlineMath math="k - 1" /> 次以下で成り立つとする。次の 3 つの場合に分ける。</p>
                        <p className="mt-2">(i) <InlineMath math="M" /> に、すべての成分が <InlineMath math="0" /> の列があるとき、<InlineMath math="\det M = 0" /> である。</p>
                        <p className="mt-2">(ii) <InlineMath math="M" /> に、<InlineMath math="1" /> をちょうど 1 個もつ列があるとき、その列で余因子展開すると、<InlineMath math="\det M = \pm \det M'" /> である。ここで <InlineMath math="M'" /> は、その <InlineMath math="1" /> を含む行と列を取り除いた <InlineMath math="k - 1" /> 次の部分行列で、帰納法の仮定から <InlineMath math="\det M' \in \{0, \pm 1\}" /> である。したがって、<InlineMath math="\det M \in \{0, \pm 1\}" /> である。</p>
                        <p className="mt-2">(iii) <InlineMath math="M" /> のすべての列が、<InlineMath math="1" /> をちょうど 2 個もつとき、各列の 2 個の <InlineMath math="1" /> は、<InlineMath math="R_1" /> の行と <InlineMath math="R_2" /> の行に 1 つずつある。したがって、<InlineMath math="M" /> の <InlineMath math="R_1" /> に属する行の和も、<InlineMath math="R_2" /> に属する行の和も、すべての成分が <InlineMath math="1" /> の行ベクトルになり、両者は等しい。行ベクトルの間に、自明でない一次関係があるので、<InlineMath math="\det M = 0" /> である。</p>
                        <p className="mt-2">以上により、すべての正方部分行列の行列式は、<InlineMath math="0, \pm 1" /> のどれかである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>ケーニグの定理（二部グラフで <InlineMath math="\nu(G) = \tau(G)" />）を用いて、次のホールの定理を証明せよ。二部グラフ <InlineMath math="G = (U \cup V, E)" /> に、<InlineMath math="U" /> のすべての頂点を使うマッチングが存在することと、すべての <InlineMath math="X \subseteq U" /> について <InlineMath math="|N(X)| \ge |X|" /> が成り立つことは同値である。ここで <InlineMath math="N(X)" /> は、<InlineMath math="X" /> の頂点と枝で結ばれる <InlineMath math="V" /> の頂点の集合である。（Theorem 4.6-1、Theorem 4.6-2）</p>
                    <ExerciseSolution>
                        <p>(必要性) <InlineMath math="U" /> のすべての頂点を使うマッチング <InlineMath math="M" /> があるとする。<InlineMath math="X \subseteq U" /> の各頂点は、<InlineMath math="M" /> によって、<InlineMath math="V" /> の頂点とただ 1 つ対応づけられ、異なる頂点には異なる頂点が対応する（<InlineMath math="M" /> の枝は端点を共有しない）。この対応する頂点は <InlineMath math="N(X)" /> に属するので、<InlineMath math="|N(X)| \ge |X|" /> である。</p>
                        <p className="mt-2">(十分性) すべての <InlineMath math="X \subseteq U" /> で <InlineMath math="|N(X)| \ge |X|" /> とする。<InlineMath math="C" /> を任意の頂点被覆とし、<InlineMath math="X = U \setminus C" /> とおく。<InlineMath math="X" /> の頂点に接する枝は、<InlineMath math="C" /> に属する頂点で被覆されるが、<InlineMath math="X" /> の頂点は <InlineMath math="C" /> に属さないので、その枝の <InlineMath math="V" /> 側の端点が <InlineMath math="C" /> に属する。したがって、<InlineMath math="N(X) \subseteq C \cap V" /> である。</p>
                        <BlockMath math="\begin{aligned} |C| &= |C \cap U| + |C \cap V| \\ &\ge (|U| - |X|) + |N(X)| \ge |U| \end{aligned}" />
                        <p className="mt-2">したがって、頂点被覆の最小の大きさは <InlineMath math="\tau(G) \ge |U|" /> である。ケーニグの定理により、最大マッチングの大きさは <InlineMath math="\nu(G) = \tau(G) \ge |U|" /> である。一方、マッチングの大きさは、<InlineMath math="U" /> の頂点の個数以下なので、<InlineMath math="\nu(G) \le |U|" /> である。よって <InlineMath math="\nu(G) = |U|" /> で、<InlineMath math="U" /> のすべての頂点を使うマッチングが存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="n" /> 人の作業者と <InlineMath math="n" /> 個の仕事の割当問題の LP 緩和の実行可能領域を、次のようにおく。</p>
                    <BlockMath math="\begin{aligned} P = \Bigl\{ x \in \mathbb{R}^{n \times n} \ \Bigm|\ & \sum_{j=1}^{n} x_{ij} = 1 \ (\forall i), \\ & \sum_{i=1}^{n} x_{ij} = 1 \ (\forall j), \ x \ge 0 \Bigr\} \end{aligned}" />
                    <p>このとき、<InlineMath math="P" /> のすべての頂点は、置換行列（各行と各列にちょうど 1 つの <InlineMath math="1" /> があり、ほかは <InlineMath math="0" /> の行列）であることを証明せよ。（Theorem 4.6-3）</p>
                    <ExerciseSolution>
                        <p>制約を <InlineMath math="A x = \mathbf{1}" /> と書く。<InlineMath math="A" /> の各列（変数 <InlineMath math="x_{ij}" /> に対応）には、作業者 <InlineMath math="i" /> の行と仕事 <InlineMath math="j" /> の行に、<InlineMath math="1" /> がちょうど 2 個ある。行の添字を、作業者の行 <InlineMath math="R_1" /> と、仕事の行 <InlineMath math="R_2" /> に分けると、Proposition 4.3-1 の条件が成り立つ。したがって、<InlineMath math="A" /> は全ユニモジュラである。</p>
                        <p className="mt-2">右辺 <InlineMath math="\mathbf{1}" /> は整数ベクトルなので、Theorem 4.3-1 により、<InlineMath math="P" /> の頂点は整数ベクトルである。頂点 <InlineMath math="x" /> をとる。<InlineMath math="x \ge 0" /> で、各行の和が <InlineMath math="1" /> なので、各成分は <InlineMath math="0 \le x_{ij} \le 1" /> である。整数なので、各成分は <InlineMath math="0" /> か <InlineMath math="1" /> である。</p>
                        <p className="mt-2">各行の和が <InlineMath math="1" /> なので、各行にちょうど 1 つの <InlineMath math="1" /> がある。各列の和も <InlineMath math="1" /> なので、各列にもちょうど 1 つの <InlineMath math="1" /> がある。したがって、<InlineMath math="x" /> は置換行列である。</p>
                        <p className="mt-2">注意：<InlineMath math="A" /> の行は一次従属である（作業者の行の和と、仕事の行の和が等しい）が、1 つの行を取り除いても <InlineMath math="P" /> は変わらず、残りの行からなる行列も全ユニモジュラなので、上の議論は成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
