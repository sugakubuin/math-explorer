import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_8_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>多変数多項式環の単項式順序の定義を述べよ。（Definition 1.1-2）</p>
                    <ExerciseSolution>
                        <p>単項式 <InlineMath math="x^\alpha" /> の全体の上の関係 <InlineMath math=">" /> が単項式順序であるとは、次の 3 条件を満たすことである。</p>
                        <p className="mt-2">(1) <InlineMath math=">" /> は全順序である。任意の 2 つの単項式について、一方が他方より大きいか、両者が等しい。</p>
                        <p className="mt-2">(2) <InlineMath math="x^\alpha > x^\beta" /> ならば、任意の単項式 <InlineMath math="x^\gamma" /> について <InlineMath math="x^{\alpha + \gamma} > x^{\beta + \gamma}" /> である。</p>
                        <p className="mt-2">(3) <InlineMath math=">" /> は整列順序である。単項式の空でない集合は、必ず最小元をもつ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>多項式 <InlineMath math="f = 2xz^2 - y^2 z + x + 3" /> について、変数の順序を <InlineMath math="x > y > z" /> として、辞書式順序、全次数辞書式順序、全次数逆辞書式順序のそれぞれで、<InlineMath math="\mathrm{multideg}(f)" /> と <InlineMath math="\mathrm{LT}(f)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> の 4 つの項の多重指数は、<InlineMath math="xz^2" /> が <InlineMath math="(1, 0, 2)" />、<InlineMath math="y^2 z" /> が <InlineMath math="(0, 2, 1)" />、<InlineMath math="x" /> が <InlineMath math="(1, 0, 0)" />、<InlineMath math="3" /> が <InlineMath math="(0, 0, 0)" /> である。</p>
                        <p>辞書式順序では、最初の成分を比べる。<InlineMath math="x" /> の指数が 1 の項は <InlineMath math="xz^2" /> と <InlineMath math="x" /> で、そのうち <InlineMath math="(1, 0, 2) - (1, 0, 0) = (0, 0, 2)" /> の最初の非零成分は正なので、<InlineMath math="xz^2" /> が最大である。したがって、次を得る。</p>
                        <BlockMath math="\mathrm{multideg}(f) = (1, 0, 2), \qquad \mathrm{LT}(f) = 2xz^2" />
                        <p>全次数辞書式順序では、全次数が 3 の項 <InlineMath math="xz^2" /> と <InlineMath math="y^2 z" /> を辞書式順序で比べる。差 <InlineMath math="(1, 0, 2) - (0, 2, 1) = (1, -2, 1)" /> の最初の非零成分は正なので、<InlineMath math="xz^2" /> が大きい。よって、結果は辞書式順序と同じである。</p>
                        <p>全次数逆辞書式順序では、全次数が 3 の項を、差の最後の非零成分が負である方を大きいとして比べる。差 <InlineMath math="(1, -2, 1)" /> の最後の非零成分は <InlineMath math="1" /> で正なので、<InlineMath math="y^2 z" /> の方が大きい。したがって、次を得る。</p>
                        <BlockMath math="\mathrm{multideg}(f) = (0, 2, 1), \qquad \mathrm{LT}(f) = -y^2 z" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>単項式イデアル <InlineMath math="I = \langle x^3,\, xy^2,\, y^4 \rangle \subset K[x, y]" /> について、単項式 <InlineMath math="x^2 y^3" />、<InlineMath math="x^2 y^2" />、<InlineMath math="x^2 y" />、<InlineMath math="y^3" /> のうち、<InlineMath math="I" /> に属するものをすべて挙げよ。（Lemma 1.3-1）</p>
                    <ExerciseSolution>
                        <p>単項式イデアルでは、単項式が <InlineMath math="I" /> に属することと、生成元の単項式のどれかで割り切れることが同値である（Lemma 1.3-1）。</p>
                        <p><InlineMath math="x^2 y^3" /> は <InlineMath math="xy^2" /> で割り切れる（商は <InlineMath math="xy" />）ので、<InlineMath math="I" /> に属する。</p>
                        <p><InlineMath math="x^2 y^2" /> も <InlineMath math="xy^2" /> で割り切れる（商は <InlineMath math="x" />）ので、属する。</p>
                        <p><InlineMath math="x^2 y" /> は、<InlineMath math="x^3" /> では <InlineMath math="x" /> の指数が足りず、<InlineMath math="xy^2" /> と <InlineMath math="y^4" /> では <InlineMath math="y" /> の指数が足りない。どの生成元でも割り切れないので、属さない。</p>
                        <p><InlineMath math="y^3" /> は、<InlineMath math="y^4" /> で割り切れず、<InlineMath math="x^3" /> と <InlineMath math="xy^2" /> は <InlineMath math="x" /> を含むので割り切れない。属さない。</p>
                        <p>したがって、属するのは <InlineMath math="x^2 y^3" /> と <InlineMath math="x^2 y^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>辞書式順序 <InlineMath math="x > y" /> で、<InlineMath math="f = x^2 y + xy^2 + y^2" /> を、次の 2 通りの順序で <InlineMath math="f_1 = xy - 1" />、<InlineMath math="f_2 = y^2 - 1" /> を使って割った商と余りを求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="(f_1, f_2)" /> の順で割る。</p>
                    <p className="mt-2">(2) <InlineMath math="(f_2, f_1)" /> の順で割る。</p>
                    <ExerciseSolution>
                        <p className="mt-2">(1) <InlineMath math="\mathrm{LT}(f) = x^2 y" /> は <InlineMath math="\mathrm{LT}(f_1) = xy" /> で割り切れる。<InlineMath math="x f_1 = x^2 y - x" /> を引くと、<InlineMath math="xy^2 + y^2 + x" /> となる。</p>
                        <p>次の先頭項 <InlineMath math="xy^2" /> も <InlineMath math="xy" /> で割り切れる。<InlineMath math="y f_1 = xy^2 - y" /> を引くと、<InlineMath math="x + y^2 + y" /> となる。</p>
                        <p>先頭項 <InlineMath math="x" /> は <InlineMath math="xy" /> でも <InlineMath math="y^2" /> でも割り切れないので、余りに移す。次の <InlineMath math="y^2" /> は <InlineMath math="y^2" /> で割り切れる。<InlineMath math="f_2 = y^2 - 1" /> を引くと、<InlineMath math="y + 1" /> となる。これらはどの先頭項でも割り切れないので、すべて余りに移る。</p>
                        <p>したがって、商は <InlineMath math="(x + y,\, 1)" />、余りは <InlineMath math="x + y + 1" /> である。</p>
                        <p className="mt-4">(2) 順序を入れ替えると、<InlineMath math="x^2 y" /> は <InlineMath math="y^2" /> で割り切れないので、<InlineMath math="xy" /> で割る。<InlineMath math="x(xy - 1)" /> を引いて <InlineMath math="xy^2 + y^2 + x" /> を得る。</p>
                        <p>次の <InlineMath math="xy^2" /> は <InlineMath math="y^2" /> で割り切れるので、<InlineMath math="x f_2 = xy^2 - x" /> を引く。すると <InlineMath math="y^2 + 2x" /> となる。</p>
                        <p>先頭項 <InlineMath math="2x" /> は余りに移す。次の <InlineMath math="y^2" /> から <InlineMath math="f_2" /> を引くと <InlineMath math="1" /> となり、これも余りに移る。</p>
                        <p>したがって、商は <InlineMath math="(x + 1,\, x)" />、余りは <InlineMath math="2x + 1" /> である。割る順序によって余りが変わる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>単項式イデアル <InlineMath math="I \subset K[x, y]" /> は、<InlineMath math="2a + 3b \ge 12" /> を満たす整数 <InlineMath math="a, b \ge 0" /> について、単項式 <InlineMath math="x^a y^b" /> をすべて生成元とするものとする。<InlineMath math="I" /> を生成する単項式の有限集合のうち、どの元も他の元で割り切れないものを求めよ。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="b" /> について、<InlineMath math="2a + 3b \ge 12" /> を満たす最小の <InlineMath math="a" /> を求める。</p>
                        <BlockMath math="\begin{aligned} b = 0:\ & a \ge 6, \\ b = 1:\ & a \ge 9/2,\ \text{すなわち } a = 5, \\ b = 2:\ & a \ge 3, \\ b = 3:\ & a \ge 3/2,\ \text{すなわち } a = 2, \\ b = 4:\ & a \ge 0 \end{aligned}" />
                        <p><InlineMath math="b \ge 4" /> では <InlineMath math="y^4" /> で割り切れる。したがって、<InlineMath math="I" /> は次の 5 個の単項式で生成される。</p>
                        <BlockMath math="x^6,\quad x^5 y,\quad x^3 y^2,\quad x^2 y^3,\quad y^4" />
                        <p>これらのどの 2 つも、一方が他方を割り切らない。実際、<InlineMath math="(a, b)" /> を <InlineMath math="(6, 0), (5, 1), (3, 2), (2, 3), (0, 4)" /> と並べると、<InlineMath math="a" /> は減り、<InlineMath math="b" /> は増える。一方の指数が他方以上になることがない。</p>
                        <p>また、各単項式は <InlineMath math="2a + 3b \ge 12" /> を満たし、<InlineMath math="2a + 3b \ge 12" /> を満たす任意の <InlineMath math="(a, b)" /> は、上の表より、これらのどれかで割り切れる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>辞書式順序 <InlineMath math="x > y" /> で、<InlineMath math="I = \langle x^3 - 2xy,\; x^2 y - 2y^2 + x \rangle \subset K[x, y]" /> とする。<InlineMath math="x^2 \in \langle \mathrm{LT}(I) \rangle" /> を示せ。また、<InlineMath math="x^2" /> は <InlineMath math="\langle \mathrm{LT}(x^3 - 2xy),\, \mathrm{LT}(x^2 y - 2y^2 + x) \rangle" /> に属さないことを示せ。（Example 1.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = x^3 - 2xy" />、<InlineMath math="g = x^2 y - 2y^2 + x" /> とおく。次を計算する。</p>
                        <BlockMath math="\begin{aligned} y f - x g &= (x^3 y - 2xy^2) - (x^3 y - 2xy^2 + x^2) \\ &= -x^2 \end{aligned}" />
                        <p>左辺は <InlineMath math="I" /> の元なので、<InlineMath math="-x^2 \in I" /> である。したがって、<InlineMath math="\mathrm{LT}(-x^2) = -x^2" /> が <InlineMath math="\mathrm{LT}(I)" /> に属し、<InlineMath math="x^2 \in \langle \mathrm{LT}(I) \rangle" /> である。</p>
                        <p>一方、<InlineMath math="\mathrm{LT}(f) = x^3" />、<InlineMath math="\mathrm{LT}(g) = x^2 y" /> で、<InlineMath math="\langle x^3, x^2 y \rangle" /> は単項式イデアルである。単項式 <InlineMath math="x^2" /> は、どちらの生成元でも割り切れない。Lemma 1.3-1 より、<InlineMath math="x^2 \notin \langle x^3, x^2 y \rangle" /> である。</p>
                        <p>したがって、生成元の先頭項だけでは、<InlineMath math="\langle \mathrm{LT}(I) \rangle" /> を生成できない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>体 <InlineMath math="\mathbb{Q}" /> 上の 1 変数多項式環で、<InlineMath math="I = \langle x^4 - 1,\; x^6 - 1 \rangle" /> とする。<InlineMath math="I" /> の生成元 1 つを求め、<InlineMath math="\langle \mathrm{LT}(I) \rangle" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Q}[x]" /> は主イデアル整域なので、<InlineMath math="I" /> は最大公約数で生成される。ユークリッドの互除法で、次を得る。</p>
                        <BlockMath math="\begin{aligned} x^6 - 1 &= x^2 (x^4 - 1) + (x^2 - 1), \\ x^4 - 1 &= (x^2 + 1)(x^2 - 1) \end{aligned}" />
                        <p>したがって、最大公約数は <InlineMath math="x^2 - 1" /> で、<InlineMath math="I = \langle x^2 - 1 \rangle" /> である。</p>
                        <p><InlineMath math="I" /> の 0 でない元は、<InlineMath math="x^2 - 1" /> の倍元で、その先頭項は <InlineMath math="x^2" /> の倍数である。逆に、<InlineMath math="x^2 - 1 \in I" /> の先頭項は <InlineMath math="x^2" /> である。したがって、<InlineMath math="\langle \mathrm{LT}(I) \rangle = \langle x^2 \rangle" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math=">" /> を単項式順序とする。単項式 <InlineMath math="x^\alpha" /> が <InlineMath math="x^\beta" /> を割り切るならば、<InlineMath math="x^\beta \ge x^\alpha" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^\alpha" /> が <InlineMath math="x^\beta" /> を割り切るので、成分がすべて 0 以上の <InlineMath math="\gamma" /> を使って、<InlineMath math="\beta = \alpha + \gamma" /> と書ける。まず、<InlineMath math="x^\gamma \ge 1" /> を示す。</p>
                        <p>全順序なので、<InlineMath math="x^\gamma \ge 1" /> または <InlineMath math="x^\gamma < 1" /> のどちらかである。<InlineMath math="x^\gamma < 1" /> と仮定する。単項式順序の条件 (2) より、両辺に <InlineMath math="x^\gamma" /> を掛けても大小は保たれる。すると、次の無限列を得る。</p>
                        <BlockMath math="1 > x^\gamma > x^{2\gamma} > x^{3\gamma} > \cdots" />
                        <p>これは、集合 <InlineMath math="\{x^{k\gamma} : k \ge 0\}" /> が最小元をもたないことを意味し、条件 (3) に反する。したがって、<InlineMath math="x^\gamma \ge 1" /> である。</p>
                        <p>もう一度、条件 (2) を使う。<InlineMath math="x^\gamma \ge 1" /> の両辺に <InlineMath math="x^\alpha" /> を掛けると、<InlineMath math="x^{\alpha + \gamma} \ge x^\alpha" /> を得る。すなわち、<InlineMath math="x^\beta \ge x^\alpha" /> である。</p>
                        <p>特に、すべての単項式は <InlineMath math="1" /> 以上であり、<InlineMath math="1" /> が最小の単項式である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>体 <InlineMath math="K" /> 上の 2 変数多項式環 <InlineMath math="K[x, y]" /> の単項式イデアルは、有限個の単項式で生成されることを、直接の議論で証明せよ。ただし、単項式イデアル <InlineMath math="I" /> については、単項式が <InlineMath math="I" /> に属することと、<InlineMath math="I" /> を生成する単項式のどれかで割り切れることが同値であることを用いてよい。（Theorem 1.3-1 の 2 変数の場合）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I" /> を単項式イデアルとし、<InlineMath math="S = \{(a, b) : x^a y^b \in I\}" /> とおく。<InlineMath math="I = 0" /> なら、生成元は不要である。以下、<InlineMath math="S \ne \emptyset" /> とする。</p>
                        <p>単項式イデアルでは、<InlineMath math="I" /> は <InlineMath math="S" /> に対応する単項式の全体で生成される。また、<InlineMath math="(a, b) \in S" /> ならば、<InlineMath math="I" /> がイデアルなので <InlineMath math="(a + 1, b) \in S" /> と <InlineMath math="(a, b + 1) \in S" /> である。</p>
                        <p>各 <InlineMath math="b \ge 0" /> について、<InlineMath math="A_b = \{a : (a, b) \in S\}" /> を考える。<InlineMath math="A_b \subset A_{b+1}" /> である。<InlineMath math="A_b \ne \emptyset" /> となる最小の <InlineMath math="b_0" /> をとる。<InlineMath math="b \ge b_0" /> について、<InlineMath math="a(b) = \min A_b" /> とおく。</p>
                        <p>列 <InlineMath math="a(b_0) \ge a(b_0 + 1) \ge \cdots" /> は、0 以上の整数の非増加列なので、ある番号 <InlineMath math="b_1" /> 以降は一定の値 <InlineMath math="a_1" /> になる。</p>
                        <p>次の有限個の単項式で <InlineMath math="I" /> が生成されることを示す。</p>
                        <BlockMath math="x^{a(b)} y^b \quad (b_0 \le b \le b_1)" />
                        <p>これらは <InlineMath math="I" /> に属する。逆に、<InlineMath math="(a, b) \in S" /> とする。<InlineMath math="b < b_0" /> とはならない（<InlineMath math="A_b = \emptyset" />）。<InlineMath math="b_0 \le b \le b_1" /> のとき、<InlineMath math="a \ge a(b)" /> なので、<InlineMath math="x^a y^b" /> は <InlineMath math="x^{a(b)} y^b" /> で割り切れる。<InlineMath math="b > b_1" /> のとき、<InlineMath math="a \ge a(b) = a_1 = a(b_1)" /> なので、<InlineMath math="x^a y^b" /> は <InlineMath math="x^{a(b_1)} y^{b_1}" /> で割り切れる。</p>
                        <p>したがって、<InlineMath math="I" /> に属するすべての単項式が、上の有限個の単項式のどれかで割り切れる。よって、<InlineMath math="I" /> はこれらで生成される。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="K[x_1, \ldots, x_n]" /> のイデアル <InlineMath math="I, J" /> が <InlineMath math="I \subset J" /> と <InlineMath math="\langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(J) \rangle" /> を満たすならば、<InlineMath math="I = J" /> であることを証明せよ。ただし、単項式順序は固定されているものとする。（Proposition 1.4-1、Theorem 1.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="J \subset I" /> を示せばよい。<InlineMath math="I = 0" /> のとき、<InlineMath math="\langle \mathrm{LT}(J) \rangle = 0" /> なので、<InlineMath math="J = 0" /> で、結論は成り立つ。以下、<InlineMath math="I \ne 0" /> とする。</p>
                        <p>Proposition 1.4-1 より、<InlineMath math="I" /> の元 <InlineMath math="g_1, \ldots, g_t" /> で、次を満たすものがある。</p>
                        <BlockMath math="\langle \mathrm{LT}(g_1), \ldots, \mathrm{LT}(g_t) \rangle = \langle \mathrm{LT}(I) \rangle" />
                        <p><InlineMath math="f \in J" /> を任意にとる。Theorem 1.2-1 より、<InlineMath math="f = a_1 g_1 + \cdots + a_t g_t + r" /> と書ける。ここで、<InlineMath math="r" /> は <InlineMath math="(g_1, \ldots, g_t)" /> に関して簡約されている。</p>
                        <p><InlineMath math="g_i \in I \subset J" /> なので、<InlineMath math="r = f - \sum a_i g_i \in J" /> である。<InlineMath math="r \ne 0" /> と仮定する。すると、<InlineMath math="\mathrm{LT}(r) \in \langle \mathrm{LT}(J) \rangle = \langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(g_1), \ldots, \mathrm{LT}(g_t) \rangle" /> である。</p>
                        <p>右辺は単項式イデアルなので、Lemma 1.3-1 より、<InlineMath math="\mathrm{LT}(r)" /> は、ある <InlineMath math="\mathrm{LT}(g_i)" /> で割り切れる。これは、<InlineMath math="r" /> が簡約されていることに反する。したがって、<InlineMath math="r = 0" /> である。</p>
                        <p>これより、<InlineMath math="f = \sum a_i g_i \in I" /> を得る。よって、<InlineMath math="J \subset I" /> で、<InlineMath math="I = J" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
