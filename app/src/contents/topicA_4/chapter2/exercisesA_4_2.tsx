import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_4_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>5 個のリテラルの節 <InlineMath math="(\ell_1 \lor \ell_2 \lor \ell_3 \lor \ell_4 \lor \ell_5)" /> を、新しい変数 <InlineMath math="y_1, y_2" /> を使って、3 リテラルの節の連言に書き直す。</p>
                    <BlockMath math="(\ell_1 \lor \ell_2 \lor y_1) \land (\lnot y_1 \lor \ell_3 \lor y_2) \land (\lnot y_2 \lor \ell_4 \lor \ell_5)" />
                    <p>元の節が充たされることと、この連言を充たす <InlineMath math="y_1, y_2" /> が存在することが同値であることを確かめよ（Example 2.1-2）。</p>
                    <ExerciseSolution>
                        <p>(元の節が偽のとき) <InlineMath math="\ell_1, \ldots, \ell_5" /> がすべて偽とする。第 1 節から <InlineMath math="y_1 = 1" />、すると第 2 節から <InlineMath math="y_2 = 1" />、すると第 3 節は <InlineMath math="\ell_4 \lor \ell_5" /> が偽なので偽になる。よって、連言を充たす <InlineMath math="y_1, y_2" /> は存在しない。</p>
                        <p className="mt-2">(元の節が真のとき) 真であるリテラルによって、<InlineMath math="y_1, y_2" /> を次のように選ぶと、3 つの節がすべて真になる。</p>
                        <ul className="list-disc list-inside space-y-1 mt-1">
                            <li><InlineMath math="\ell_1" /> または <InlineMath math="\ell_2" /> が真：<InlineMath math="y_1 = y_2 = 0" />（第 1 節は <InlineMath math="\ell_1 \lor \ell_2" />、第 2 節は <InlineMath math="\lnot y_1" />、第 3 節は <InlineMath math="\lnot y_2" /> で真）</li>
                            <li><InlineMath math="\ell_3" /> が真：<InlineMath math="y_1 = 1,\ y_2 = 0" />（第 1 節は <InlineMath math="y_1" />、第 2 節は <InlineMath math="\ell_3" />、第 3 節は <InlineMath math="\lnot y_2" /> で真）</li>
                            <li><InlineMath math="\ell_4" /> または <InlineMath math="\ell_5" /> が真：<InlineMath math="y_1 = y_2 = 1" />（第 1 節は <InlineMath math="y_1" />、第 2 節は <InlineMath math="y_2" />、第 3 節は <InlineMath math="\ell_4 \lor \ell_5" /> で真）</li>
                        </ul>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>2CNF 論理式 <InlineMath math="\varphi = (x \lor y) \land (\lnot x \lor y) \land (\lnot y \lor z) \land (\lnot y \lor \lnot z)" /> の含意グラフ（節 <InlineMath math="(a \lor b)" /> ごとに、辺 <InlineMath math="\lnot a \to b" /> と <InlineMath math="\lnot b \to a" /> を引いたグラフ）を書け。ある変数 <InlineMath math="x" /> と <InlineMath math="\lnot x" /> が同じ強連結成分に属するときに限って充足不可能である、という基準で、<InlineMath math="\varphi" /> が充足可能かどうかを判定せよ（Theorem 2.1-2）。</p>
                    <ExerciseSolution>
                        <p>節 <InlineMath math="(a \lor b)" /> ごとに、辺 <InlineMath math="\lnot a \to b" /> と <InlineMath math="\lnot b \to a" /> を引く（Definition 2.1-2）。辺は次の 8 本である。</p>
                        <BlockMath math="\begin{aligned} &\lnot x \to y,\quad \lnot y \to x \quad (x \lor y) \\ &x \to y,\quad \lnot y \to \lnot x \quad (\lnot x \lor y) \\ &y \to z,\quad \lnot z \to \lnot y \quad (\lnot y \lor z) \\ &y \to \lnot z,\quad z \to \lnot y \quad (\lnot y \lor \lnot z) \end{aligned}" />
                        <p>道 <InlineMath math="y \to z \to \lnot y" /> と、道 <InlineMath math="\lnot y \to x \to y" /> があるので、<InlineMath math="y" /> と <InlineMath math="\lnot y" /> は同じ強連結成分に属する。Theorem 2.1-2 により、<InlineMath math="\varphi" /> は充足不可能である。</p>
                        <p>直接確かめる。最初の 2 節から、<InlineMath math="x" /> の値によらず <InlineMath math="y = 1" /> が必要で、すると第 3 節から <InlineMath math="z = 1" />、第 4 節から <InlineMath math="z = 0" /> となって矛盾する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>頂点 <InlineMath math="a, b" /> と頂点 <InlineMath math="1, 2, 3" /> の間のすべての辺（計 6 本）からなるグラフと、中心 <InlineMath math="c" /> と葉 <InlineMath math="1, 2, 3" /> を結ぶ星形のグラフ（辺は <InlineMath math="\{c,1\}, \{c,2\}, \{c,3\}" />）について、ハミルトン経路があるか、それぞれ判定せよ（Definition 2.2-2）。</p>
                    <ExerciseSolution>
                        <p>前者には、ハミルトン経路 <InlineMath math="1, a, 2, b, 3" /> がある。辺 <InlineMath math="\{1,a\}, \{a,2\}, \{2,b\}, \{b,3\}" /> はすべて、グラフの辺で、5 頂点を 1 回ずつ通る。</p>
                        <p>後者にはない。ハミルトン経路は、4 頂点すべてを通る道で、各頂点の次数は、道の中で高々 2 であり、端点は 1 である。葉は、グラフの中で次数が 1 なので、道の中でも端点にしかなれない。ところが、葉が 3 個あるのに、道の端点は 2 個しかないので、矛盾する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>整数の集合 <InlineMath math="S = \{3, 5, 7, 11\}" /> について、部分和 <InlineMath math="19" /> と <InlineMath math="20" /> が作れるかを、動的計画法（Theorem 2.3-2）で調べよ。</p>
                    <ExerciseSolution>
                        <p>要素を 1 つずつ加え、作れる部分和の集合 <InlineMath math="R_i" /> を求める（<InlineMath math="R_0 = \{0\}" />、<InlineMath math="R_i = R_{i-1} \cup (R_{i-1} + s_i)" />）。</p>
                        <BlockMath math="\begin{aligned} R_1 &= \{0, 3\} \\ R_2 &= \{0, 3, 5, 8\} \\ R_3 &= \{0, 3, 5, 7, 8, 10, 12, 15\} \\ R_4 &= R_3 \cup \{11, 14, 16, 18, 19, 21, 23, 26\} \end{aligned}" />
                        <p><InlineMath math="19 \in R_4" /> なので、部分和 19 は作れる（<InlineMath math="3 + 5 + 11 = 19" />）。<InlineMath math="20 \notin R_4" /> なので、20 は作れない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>数の集まり <InlineMath math="\{3, 4, 5, 6, 10\}" /> を、和の等しい 2 組に分けられるか調べよ。また、<InlineMath math="\{2, 4, 7\}" /> は分けられるか（Definition 2.3-2）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\{3, 4, 5, 6, 10\}" /> の総和は 28 で、半分は 14 である。<InlineMath math="\{4, 10\}" /> の和は 14、残りの <InlineMath math="\{3, 5, 6\}" /> の和も <InlineMath math="3 + 5 + 6 = 14" /> なので、分けられる。</p>
                        <p><InlineMath math="\{2, 4, 7\}" /> の総和は 13 で奇数である。2 組の和が等しければ、総和は偶数でなければならないので、分けられない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>素数 <InlineMath math="p = 13" /> のプラットの証明書（原始根 <InlineMath math="g" /> と、<InlineMath math="p - 1" /> の素因数分解、および素因数の証明書）を作り、検証せよ（Proposition 2.4-3）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="12 = 2^2 \cdot 3" /> で、素因数は 2 と 3 である。<InlineMath math="g = 2" /> を試す。<InlineMath math="g^{12} \equiv 1 \pmod{13}" /> は、フェルマーの小定理から成り立つ。<InlineMath math="p - 1" /> の各素因数 <InlineMath math="q" /> について、<InlineMath math="g^{12/q} \not\equiv 1" /> を確かめる。</p>
                        <BlockMath math="\begin{aligned} 2^{12/2} &= 2^6 = 64 \equiv 12 \not\equiv 1 \\ 2^{12/3} &= 2^4 = 16 \equiv 3 \not\equiv 1 \end{aligned}" />
                        <p>よって、<InlineMath math="g = 2" /> の位数は 12 で、証明書の主要部分は <InlineMath math="(13;\ g = 2;\ 12 = 2^2 \cdot 3)" /> である。素因数 2 は証明書が空、素因数 3 の証明書は <InlineMath math="(3;\ g = 2;\ 2 = 2)" /> で、<InlineMath math="2^{2/2} = 2 \not\equiv 1 \pmod 3" /> から検証される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>要素が 10 個、目標値 <InlineMath math="T = 2^{30}" /> の部分和問題を、動的計画法で解くと、表の大きさは約何セルか。<InlineMath math="T" /> を <InlineMath math="2^{60}" /> にすると、入力の長さと表の大きさは、それぞれおよそ何倍になるか（Example 2.3-5）。</p>
                    <ExerciseSolution>
                        <p>表の大きさは <InlineMath math="n \cdot (T + 1)" /> で、<InlineMath math="10 \cdot (2^{30} + 1) \approx 1.07 \times 10^{10}" /> セルである。</p>
                        <p><InlineMath math="T" /> を <InlineMath math="2^{60}" /> にすると、<InlineMath math="T" /> を 2 進法で書く長さは、30 ビットから 60 ビットになり、入力の長さは、要素の長さも含めて、高々 2 倍にしかならない。ところが、表の大きさは <InlineMath math="2^{30}" /> 倍（約 <InlineMath math="10^9" /> 倍）になる。計算時間が、入力の長さではなく、数の大きさの多項式なので、擬多項式時間であり、多項式時間ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>NP 完全な言語 <InlineMath math="L" /> が co-NP に属するならば、<InlineMath math="\mathrm{NP} = \text{co-NP}" /> であることを証明せよ（Definition 2.4-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A \in \mathrm{NP}" /> を任意にとる。<InlineMath math="L" /> は NP 困難なので、多項式時間の還元 <InlineMath math="f" /> があって、<InlineMath math="x \in A \Leftrightarrow f(x) \in L" /> である。この同値の否定をとると、<InlineMath math="x \in \overline{A} \Leftrightarrow f(x) \in \overline{L}" /> なので、同じ <InlineMath math="f" /> は <InlineMath math="\overline{A} \le_p \overline{L}" /> を与える。</p>
                        <p><InlineMath math="L \in \text{co-NP}" /> は <InlineMath math="\overline{L} \in \mathrm{NP}" /> を意味する。NP に属する言語への還元があれば、<InlineMath math="\overline{A}" /> も NP に属する（Proposition 1.3-1）。したがって <InlineMath math="\overline{A} \in \mathrm{NP}" />、すなわち <InlineMath math="A \in \text{co-NP}" /> であり、<InlineMath math="\mathrm{NP} \subseteq \text{co-NP}" /> である。</p>
                        <p>逆に、<InlineMath math="B \in \text{co-NP}" /> ならば <InlineMath math="\overline{B} \in \mathrm{NP} \subseteq \text{co-NP}" /> なので、<InlineMath math="B = \overline{\overline{B}} \in \mathrm{NP}" /> である。よって <InlineMath math="\text{co-NP} \subseteq \mathrm{NP}" /> で、両者は等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>2CNF 論理式 <InlineMath math="\varphi" /> の含意グラフで、ある変数 <InlineMath math="x" /> について、<InlineMath math="x" /> から <InlineMath math="\lnot x" /> への道と、<InlineMath math="\lnot x" /> から <InlineMath math="x" /> への道がともにあるならば、<InlineMath math="\varphi" /> は充足不可能であることを証明せよ（Theorem 2.1-2）。</p>
                    <ExerciseSolution>
                        <p>含意グラフの辺 <InlineMath math="u \to v" /> は、<InlineMath math="\varphi" /> の節 <InlineMath math="(\lnot u \lor v)" /> から作られたものである。割り当て <InlineMath math="\alpha" /> が <InlineMath math="\varphi" /> を充たすとすると、<InlineMath math="\alpha" /> のもとで <InlineMath math="u" /> が真ならば、節が真であることから <InlineMath math="v" /> も真である。したがって、道 <InlineMath math="u_0 \to u_1 \to \cdots \to u_k" /> に沿って、<InlineMath math="u_0" /> が真ならば、<InlineMath math="u_k" /> も真である。</p>
                        <p className="mt-2"><InlineMath math="\alpha" /> のもとで <InlineMath math="x" /> が真とする。道 <InlineMath math="x \leadsto \lnot x" /> から <InlineMath math="\lnot x" /> が真となり、<InlineMath math="x" /> が偽となって矛盾する。<InlineMath math="x" /> が偽とすると、<InlineMath math="\lnot x" /> が真で、道 <InlineMath math="\lnot x \leadsto x" /> から <InlineMath math="x" /> が真となって、やはり矛盾する。どちらの場合も矛盾するので、<InlineMath math="\varphi" /> を充たす割り当てはない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>グラフ <InlineMath math="G = (V, E)" /> の頂点の部分集合 <InlineMath math="S" /> について、<InlineMath math="S" /> が独立集合であることと、<InlineMath math="V \setminus S" /> が頂点被覆であることが同値であることを証明せよ。これを使って、<InlineMath math="G" /> に大きさ <InlineMath math="k" /> 以上の独立集合があることと、大きさ <InlineMath math="|V| - k" /> 以下の頂点被覆があることが同値であることを導け（Proposition 2.2-1）。</p>
                    <ExerciseSolution>
                        <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="S" /> を独立集合とする。辺 <InlineMath math="\{u, v\} \in E" /> について、<InlineMath math="u, v" /> がともに <InlineMath math="S" /> に属することはない（<InlineMath math="S" /> の 2 頂点の間に辺はない）。したがって、<InlineMath math="u, v" /> の少なくとも一方は <InlineMath math="V \setminus S" /> に属し、<InlineMath math="V \setminus S" /> は辺 <InlineMath math="\{u, v\}" /> を覆う。よって <InlineMath math="V \setminus S" /> は頂点被覆である。</p>
                        <p className="mt-2">(<InlineMath math="\Leftarrow" />) <InlineMath math="V \setminus S" /> を頂点被覆とする。<InlineMath math="u, v \in S" /> で、<InlineMath math="\{u, v\} \in E" /> となる組があるとすると、この辺を覆う頂点は <InlineMath math="V \setminus S" /> になく、被覆であることに反する。よって <InlineMath math="S" /> の 2 頂点の間に辺はなく、<InlineMath math="S" /> は独立集合である。</p>
                        <p className="mt-2"><InlineMath math="|V \setminus S| = |V| - |S|" /> なので、大きさ <InlineMath math="k" /> 以上の独立集合 <InlineMath math="S" /> があれば、<InlineMath math="V \setminus S" /> は大きさ <InlineMath math="|V| - k" /> 以下の頂点被覆である。逆に、大きさ <InlineMath math="|V| - k" /> 以下の頂点被覆 <InlineMath math="C" /> があれば、<InlineMath math="V \setminus C" /> は大きさ <InlineMath math="k" /> 以上の独立集合である（上の対応を、<InlineMath math="S = V \setminus C" /> に使う）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
