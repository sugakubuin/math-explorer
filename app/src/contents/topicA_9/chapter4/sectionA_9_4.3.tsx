import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TotalUnimodularity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整数計画問題は、一般には難しい問題でしたが、問題の構造によっては、LP 緩和の最適解が、自動的に整数点になります。この場合、整数計画問題は、LP として、単体法で効率よく解けます。この性質の背後にある条件が、制約行列の全ユニモジュラ性です。</p>

            <p className="leading-relaxed">この節では、全ユニモジュラ行列を定義し、制約行列がこの性質をもち、右辺が整数ならば、実行可能領域のすべての頂点が整数点になることを証明します。続いて、二部グラフの接続行列が全ユニモジュラであることを証明します。この事実は、次の 2 つの節で、最大フローと二部マッチングの整数性を導くために使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全ユニモジュラ行列と頂点の整数性</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (全ユニモジュラ行列)">
                <p>行列 <InlineMath math="A" /> のすべての正方部分行列（任意の行と列を選んだもの）の行列式が、<InlineMath math="0" />、<InlineMath math="1" />、<InlineMath math="-1" /> のどれかであるとき、<InlineMath math="A" /> を<b>全ユニモジュラ行列</b>（totally unimodular matrix）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (全ユニモジュラな行列とそうでない行列)">
                <p><InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> は、1 次の部分行列（成分）が <InlineMath math="0, 1" />、2 次の部分行列の行列式が <InlineMath math="1" /> なので、全ユニモジュラである。</p>
                <p className="mt-2"><InlineMath math="B = \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}" /> は、成分はすべて <InlineMath math="0, \pm 1" /> だが、<InlineMath math="\det B = 2" /> なので、全ユニモジュラでない。全ユニモジュラ行列の成分は、すべて <InlineMath math="0, \pm 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">全ユニモジュラ行列の重要性は、次の定理にあります。基底行列の行列式が <InlineMath math="\pm 1" /> ならば、その逆行列は整数行列になり、基底解も整数になるからです。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (頂点の整数性)">
                <p><InlineMath math="A" /> が全ユニモジュラ行列で、<InlineMath math="b" /> が整数ベクトルならば、多面体 <InlineMath math="P = \{ x \in \mathbb{R}^n \mid A x = b, \ x \ge 0 \}" /> のすべての頂点は、整数ベクトルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> を <InlineMath math="P" /> の頂点とし、<InlineMath math="S = \operatorname{supp}(x)" /> とする。Lemma 1.2-1 により、<InlineMath math="A" /> の <InlineMath math="S" /> の列は一次独立である。このとき、<InlineMath math="A_S" />（<InlineMath math="m \times |S|" /> 行列）には、一次独立な行が <InlineMath math="|S|" /> 本あるので、それらの行の集合を <InlineMath math="R" /> とすると、<InlineMath math="A_{R S}" /> は <InlineMath math="|S|" /> 次の正則な正方行列である。</p>
                <p className="mt-2"><InlineMath math="A" /> は全ユニモジュラなので、<InlineMath math="\det A_{R S} = \pm 1" /> である。<InlineMath math="x_S" /> は <InlineMath math="A_{R S} x_S = b_R" /> を満たすので、余因子行列による逆行列の式により、<InlineMath math="x_S = A_{R S}^{-1} b_R = \pm \operatorname{adj}(A_{R S}) \, b_R" /> となる。余因子行列と <InlineMath math="b_R" /> は整数なので、<InlineMath math="x_S" /> は整数ベクトルで、<InlineMath math="x" /> も整数ベクトルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単体法は、頂点で最適解を見つけるので、この定理から、整数計画問題を LP として解けることが従います。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (LP 緩和の整数性)">
                <p><InlineMath math="A" /> が全ユニモジュラ行列、<InlineMath math="b" /> が整数ベクトルで、LP <InlineMath math="\min \{ c^{\top} x \mid A x = b, \ x \ge 0 \}" /> が最適解をもつならば、整数点の最適解が存在する。したがって、この LP は、整数計画問題の LP 緩和の最適値と、整数計画問題の最適値が一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.2-1 により、頂点であるような最適解が存在し、Theorem 4.3-1 により、それは整数点である。この整数点は、整数計画問題の実行可能解でもあるので、Proposition 4.1-1 により、整数計画問題の最適解でもある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不等式の形 <InlineMath math="A x \le b" />、<InlineMath math="x \ge 0" /> の制約でも、スラック変数を加えた行列 <InlineMath math="[A \ \ I]" /> が全ユニモジュラならば、同じことが成り立ちます。<InlineMath math="A" /> が全ユニモジュラならば、<InlineMath math="[A \ \ I]" /> も全ユニモジュラです。その正方部分行列の行列式を、単位行列に由来する列で展開していくと、<InlineMath math="A" /> の正方部分行列の行列式の <InlineMath math="\pm 1" /> 倍か、0 になるからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二部グラフの接続行列</h2>

            <p className="leading-relaxed">全ユニモジュラ行列の最も重要な例は、グラフの接続行列です。ここでは、次の条件をもつ行列を考えます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (全ユニモジュラ性の十分条件)">
                <p>行列 <InlineMath math="A" /> の行の添字の集合が、2 つの集合 <InlineMath math="R_1, R_2" /> に分かれ（片方が空でもよい）、次を満たすとする。<InlineMath math="A" /> の成分は 0 か 1 で、各列は、高々 2 個の 1 をもち、2 個の 1 をもつ列では、<InlineMath math="R_1" /> の行と <InlineMath math="R_2" /> の行に、1 つずつある。このとき、<InlineMath math="A" /> は全ユニモジュラである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> 次の正方部分行列 <InlineMath math="M" /> について、<InlineMath math="k" /> に関する帰納法で、<InlineMath math="\det M \in \{0, \pm 1\}" /> を示す。<InlineMath math="k = 1" /> のときは、成分が 0 か 1 なので成り立つ。<InlineMath math="k \ge 2" /> とする。<InlineMath math="M" /> の各列も、仮定と同じ条件を満たす（行の集合 <InlineMath math="R_1, R_2" /> を、<InlineMath math="M" /> に含まれる行に制限する）。</p>
                <p className="mt-2">(i) <InlineMath math="M" /> に、成分がすべて 0 の列があれば、<InlineMath math="\det M = 0" /> である。</p>
                <p className="mt-2">(ii) <InlineMath math="M" /> に、1 がちょうど 1 個の列があれば、その列で余因子展開すると、<InlineMath math="\det M = \pm \det M'" /> となる。ここで <InlineMath math="M'" /> は、その 1 の行と列を除いた <InlineMath math="k - 1" /> 次の部分行列で、帰納法の仮定により <InlineMath math="\det M' \in \{0, \pm 1\}" /> である。</p>
                <p className="mt-2">(iii) 上のどちらでもなければ、<InlineMath math="M" /> のすべての列に、ちょうど 2 個の 1 があり、それは <InlineMath math="R_1" /> の行と <InlineMath math="R_2" /> の行に 1 つずつある。したがって、<InlineMath math="M" /> の <InlineMath math="R_1" /> に属する行の和と、<InlineMath math="R_2" /> に属する行の和は、どちらも、すべての成分が 1 のベクトルに等しい。よって、行が一次従属で、<InlineMath math="\det M = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">二部グラフ（頂点を、2 つのグループに分け、枝がすべて、異なるグループの頂点を結ぶグラフ）の接続行列、すなわち、行が頂点、列が枝で、枝の両端に対応する成分が 1 の行列は、この条件を満たします。各枝（列）は 2 個の頂点（1 が 2 個）をもち、それらは 2 つのグループに 1 つずつ属するからです。</p>

            <ContentBox type="example" title="Example 4.3-2 (割当問題の LP 緩和)">
                <p>2 人の作業者と 2 つの仕事で、作業者 <InlineMath math="i" /> が仕事 <InlineMath math="j" /> を担当するとき <InlineMath math="x_{ij} = 1" /> とする。各作業者が 1 つの仕事を、各仕事が 1 人の作業者を担当する制約は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} x_{11} + x_{12} &= 1, & x_{21} + x_{22} &= 1 \\ x_{11} + x_{21} &= 1, & x_{12} + x_{22} &= 1 \end{aligned}" />
                <p>この係数行列は、完全二部グラフ <InlineMath math="K_{2,2}" /> の接続行列で、Proposition 4.3-1 により、全ユニモジュラである。費用が <InlineMath math="c_{11} = 4" />、<InlineMath math="c_{12} = 2" />、<InlineMath math="c_{21} = 3" />、<InlineMath math="c_{22} = 5" /> のとき、LP 緩和の頂点は <InlineMath math="(x_{11}, x_{22}) = (1, 1)" />（費用 9）と <InlineMath math="(x_{12}, x_{21}) = (1, 1)" />（費用 5）の 2 つだけで、どちらも整数点である。最適解は、費用 5 の割当である。</p>
            </ContentBox>

            <p className="leading-relaxed">二部でないグラフでは、接続行列が全ユニモジュラでなく、LP 緩和が整数点にならない例があります。</p>

            <ContentBox type="example" title="Example 4.3-3 (三角形での失敗)">
                <p>三角形 <InlineMath math="abc" /> の 3 つの枝 <InlineMath math="e_1 = ab" />、<InlineMath math="e_2 = bc" />、<InlineMath math="e_3 = ca" /> の中から、どの頂点にも高々 1 本の枝しか接しないように、枝をなるべく多く選ぶ問題（マッチング）を考える。制約は、<InlineMath math="x_1 + x_3 \le 1" />、<InlineMath math="x_1 + x_2 \le 1" />、<InlineMath math="x_2 + x_3 \le 1" /> である。</p>
                <p className="mt-2">LP 緩和の最適解は、<InlineMath math="x = (1/2, 1/2, 1/2)" /> で、値は <InlineMath math="3/2" /> である。一方、0-1 整数点の最大値は 1 である（2 本選ぶと、ある頂点に 2 本が接する）。接続行列の 3 次の行列式は <InlineMath math="2" /> で、全ユニモジュラでない。</p>
            </ContentBox>

            <p className="leading-relaxed">全ユニモジュラ行列は、他にもあります。</p>

            <ContentBox type="remark" title="全ユニモジュラ行列の例と判定">
                <p>有向グラフの節点と枝の接続行列（枝の始点に <InlineMath math="+1" />、終点に <InlineMath math="-1" />）も、全ユニモジュラです。これは、次の節の最大フローの制約行列です。また、各列で 1 が連続して並ぶ行列（区間行列）も、全ユニモジュラです。全ユニモジュラかどうかの判定は、シーモアの分解定理（1980 年）により、多項式時間でできることが知られています。ただし、整数計画問題を LP として解ける条件は、全ユニモジュラ性より少し広く、一般には、全双対整数性（TDI）という、より弱い条件で調べられます。</p>
            </ContentBox>

            <p className="leading-relaxed">全ユニモジュラ性がない一般の整数計画問題では、LP 緩和の実行可能領域を、整数点を含む最小の凸な領域に近づける方法が、次の節の切除平面法です。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>全ユニモジュラ行列は、すべての正方部分行列の行列式が <InlineMath math="0, \pm 1" /> の行列である。</li>
                    <li><InlineMath math="A" /> が全ユニモジュラで <InlineMath math="b" /> が整数ならば、<InlineMath math="\{ A x = b, x \ge 0 \}" /> の頂点は整数点で、LP 緩和が整数計画問題と同じ最適値をもつ。</li>
                    <li>列に 2 個以下の 1 をもち、2 個のときは行が 2 つの組に分かれる 0-1 行列（二部グラフの接続行列など）は、全ユニモジュラである。</li>
                    <li>三角形のような奇数長の閉路を含むと、接続行列は全ユニモジュラでなくなる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
