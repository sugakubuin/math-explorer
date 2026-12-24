import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BipartiteMatching() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">作業者と仕事、学生と研究室、男女の組のように、2 つのグループの要素を、1 対 1 に組み合わせる問題は、二部グラフのマッチングとして定式化されます。組み合わせられる関係にあるペアが枝で表され、どの頂点も高々 1 本の枝で使う組を、マッチングといいます。</p>

            <p className="leading-relaxed">この節では、前の節の最大フロー最小カット定理を使って、二部グラフの最大マッチングの大きさが、最小の頂点被覆の大きさに等しいこと（ケーニグの定理）を証明します。続いて、完全なマッチングが存在する条件（ホールの定理）を導きます。最後に、費用が最小になる組合せを求める割当問題が、LP として解けること（全ユニモジュラ性による整数性）を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マッチングと頂点被覆</h2>

            <ContentBox type="definition" title="Definition 4.6-1 (二部グラフのマッチングと頂点被覆)">
                <p>頂点集合が <InlineMath math="U \cup V" />（<InlineMath math="U \cap V = \emptyset" />）に分かれ、すべての枝が <InlineMath math="U" /> と <InlineMath math="V" /> の頂点を結ぶグラフ <InlineMath math="G = (U \cup V, E)" /> を<b>二部グラフ</b>という。</p>
                <p className="mt-2">枝の部分集合 <InlineMath math="M \subseteq E" /> で、どの頂点にも高々 1 本の枝しか接しないものを<b>マッチング</b>（matching）という。枝の数が最大のものを<b>最大マッチング</b>といい、その大きさを <InlineMath math="\nu(G)" /> と書く。頂点の部分集合 <InlineMath math="C" /> で、すべての枝が <InlineMath math="C" /> の頂点を少なくとも 1 つ端点にもつものを<b>頂点被覆</b>（vertex cover）といい、頂点数が最小のものの大きさを <InlineMath math="\tau(G)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-1 (マッチングの例)">
                <p><InlineMath math="U = \{u_1, u_2, u_3\}" />、<InlineMath math="V = \{v_1, v_2, v_3\}" />、枝 <InlineMath math="u_1 v_1, \ u_1 v_2, \ u_2 v_1, \ u_3 v_3" /> のグラフで、<InlineMath math="M = \{u_1 v_2, \ u_2 v_1, \ u_3 v_3\}" /> はマッチングで、大きさ 3 である。<InlineMath math="U" /> の 3 頂点すべてが相手をもつので、これが最大マッチングで、<InlineMath math="\nu(G) = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">マッチングの各枝は、互いに端点を共有しないので、頂点被覆は、各枝から少なくとも 1 つずつ頂点をとる必要があります。したがって、いつでも <InlineMath math="\nu(G) \le \tau(G)" /> です。二部グラフでは、等号が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 4.6-1 (ケーニグの定理)">
                <p>二部グラフ <InlineMath math="G" /> について、次が成り立つ。</p>
                <BlockMath math="\nu(G) = \tau(G)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次のネットワークを作る。頂点は <InlineMath math="s, t" /> と <InlineMath math="G" /> の頂点で、枝は、<InlineMath math="s \to u" />（<InlineMath math="u \in U" />、容量 1）、<InlineMath math="v \to t" />（<InlineMath math="v \in V" />、容量 1）、<InlineMath math="u \to v" />（<InlineMath math="uv \in E" />、容量 <InlineMath math="|U| + 1" />）とする。容量はすべて整数である。</p>
                <p className="mt-2">最大フロー：整数値のフローで、各 <InlineMath math="u" /> に入る量は高々 1 なので、流量が 1 の中央の枝は、マッチングをなす。逆に、マッチングからは、同じ値のフローが作れる。Theorem 4.5-1 により、整数値の最大フローが存在するので、最大フローの値は <InlineMath math="\nu(G)" /> である。</p>
                <p className="mt-2">最小カット：<InlineMath math="S = \{s\}" /> のカットの容量は <InlineMath math="|U|" /> なので、最小カットは、容量が <InlineMath math="|U| + 1" /> の中央の枝を含まない。最小カット <InlineMath math="S" /> について、<InlineMath math="C = (U \setminus S) \cup (V \cap S)" /> とすると、中央の枝 <InlineMath math="uv" /> で、<InlineMath math="u \in S" /> ならば <InlineMath math="v \in S" /> なので、<InlineMath math="C" /> は頂点被覆で、<InlineMath math="\operatorname{cap}(S) = |C|" /> である。逆に、頂点被覆 <InlineMath math="C" /> に対し、<InlineMath math="S = \{s\} \cup (U \setminus C) \cup (V \cap C)" /> は、容量 <InlineMath math="|C|" /> のカットである。したがって、最小カットの容量は <InlineMath math="\tau(G)" /> である。</p>
                <p className="mt-2">Theorem 4.5-1 により、最大フローの値と、最小カットの容量は等しいので、<InlineMath math="\nu(G) = \tau(G)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">小さなグラフで、ケーニグの定理を確かめます。</p>

            <ContentBox type="example" title="Example 4.6-2 (ケーニグの定理の確認)">
                <p><InlineMath math="U = \{u_1, u_2, u_3\}" />、<InlineMath math="V = \{v_1, v_2\}" />、枝 <InlineMath math="u_1 v_1, \ u_2 v_1, \ u_3 v_1, \ u_3 v_2" /> のグラフを考える。<InlineMath math="V" /> の頂点は 2 つしかないので、マッチングは高々 2 本で、<InlineMath math="\{u_1 v_1, \ u_3 v_2\}" /> が最大マッチング、<InlineMath math="\nu(G) = 2" /> である。一方、<InlineMath math="C = \{v_1, v_2\}" /> は頂点被覆なので、<InlineMath math="\tau(G) \le 2" /> で、<InlineMath math="\nu(G) \le \tau(G)" /> と合わせて、<InlineMath math="\tau(G) = 2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホールの定理と割当問題</h2>

            <p className="leading-relaxed"><InlineMath math="U" /> のすべての頂点に、相手が見つかるマッチングが存在するための条件が、ホールの定理（結婚定理）です。頂点の集合 <InlineMath math="X \subseteq U" /> に対し、<InlineMath math="X" /> の頂点と枝で結ばれる <InlineMath math="V" /> の頂点全体を、<InlineMath math="N(X)" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 4.6-2 (ホールの定理)">
                <p>二部グラフ <InlineMath math="G = (U \cup V, E)" /> に、<InlineMath math="U" /> のすべての頂点を使うマッチングが存在することと、すべての <InlineMath math="X \subseteq U" /> について、次が成り立つことは同値である。</p>
                <BlockMath math="|N(X)| \ge |X|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：<InlineMath math="U" /> を使うマッチングがあれば、<InlineMath math="X" /> の頂点は、相異なる相手 <InlineMath math="N(X)" /> の頂点とペアになるので、<InlineMath math="|N(X)| \ge |X|" /> である。</p>
                <p className="mt-2">十分性：<InlineMath math="U" /> を使うマッチングがないとする。すると <InlineMath math="\nu(G) < |U|" /> で、Theorem 4.6-1 により、<InlineMath math="|C| = \tau(G) < |U|" /> の頂点被覆 <InlineMath math="C" /> がある。<InlineMath math="X = U \setminus C" /> とおく。<InlineMath math="X" /> の頂点に接する枝は、<InlineMath math="C" /> の頂点で被覆されなければならないが、<InlineMath math="X \cap C = \emptyset" /> なので、その相手は <InlineMath math="C \cap V" /> の頂点である。したがって <InlineMath math="N(X) \subseteq C \cap V" /> で、次のとおり、<InlineMath math="|N(X)| < |X|" /> となる。</p>
                <BlockMath math="|N(X)| \le |C \cap V| = |C| - |C \cap U| < |U| - |C \cap U| = |X|" />
                <p className="mt-2">対偶をとれば、すべての <InlineMath math="X" /> で <InlineMath math="|N(X)| \ge |X|" /> ならば、<InlineMath math="U" /> を使うマッチングが存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ホールの条件が破れている例を挙げます。</p>

            <ContentBox type="example" title="Example 4.6-3 (ホールの条件の破れ)">
                <p><InlineMath math="U = \{u_1, u_2, u_3\}" />、枝 <InlineMath math="u_1 v_1, \ u_2 v_1, \ u_3 v_2, \ u_3 v_3" /> のグラフで、<InlineMath math="X = \{u_1, u_2\}" /> とすると、<InlineMath math="N(X) = \{v_1\}" /> で、<InlineMath math="|N(X)| = 1 < 2 = |X|" /> である。したがって、<InlineMath math="U" /> のすべての頂点を使うマッチングは存在しない。実際、<InlineMath math="u_1" /> と <InlineMath math="u_2" /> は、ともに <InlineMath math="v_1" /> としか組になれない。</p>
            </ContentBox>

            <p className="leading-relaxed">マッチングの存在だけでなく、組み合わせの費用が最小のものを求める問題が、割当問題です。</p>

            <ContentBox type="definition" title="Definition 4.6-2 (割当問題)">
                <p><InlineMath math="n" /> 人の作業者と <InlineMath math="n" /> 個の仕事があり、作業者 <InlineMath math="i" /> が仕事 <InlineMath math="j" /> を担当する費用が <InlineMath math="c_{ij}" /> である。各作業者が 1 つの仕事を、各仕事が 1 人の作業者を担当するように、総費用を最小にする問題を<b>割当問題</b>（assignment problem）という。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & \sum_{i,j} c_{ij} x_{ij} \\ \text{subject to} \quad & \sum_{j} x_{ij} = 1 \ (\forall i), \quad \sum_{i} x_{ij} = 1 \ (\forall j) \\ & x_{ij} \in \{0, 1\} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-4 (割当問題と双対による最適性の確認)">
                <p>費用行列 <InlineMath math="c = \begin{pmatrix} 4 & 2 & 5 \\ 3 & 6 & 4 \\ 7 & 3 & 2 \end{pmatrix}" /> の割当問題を考える。割当（置換）は 6 通りで、総費用は、<InlineMath math="12, 11, 7, 13, 11, 18" /> である。最小は、作業者 1 が仕事 2、作業者 2 が仕事 1、作業者 3 が仕事 3 の割当で、費用 <InlineMath math="2 + 3 + 2 = 7" /> である。</p>
                <p className="mt-2">最適性は、双対問題でも確かめられる。LP 緩和の双対問題は、<InlineMath math="\displaystyle\max \sum_i y_i + \sum_j z_j" />、制約 <InlineMath math="y_i + z_j \le c_{ij}" /> である。<InlineMath math="y = (2, 3, 2)" />、<InlineMath math="z = (0, 0, 0)" /> は、すべての制約を満たし、目的関数の値は 7 である。Corollary 3.2-1 (2) により、費用 7 の割当は、最適である。</p>
            </ContentBox>

            <p className="leading-relaxed">割当問題は、本来は 0-1 整数計画問題ですが、LP 緩和を解くだけで、解けます。</p>

            <ContentBox type="theorem" title="Theorem 4.6-3 (割当問題の整数性)">
                <p>割当問題の LP 緩和（<InlineMath math="x_{ij} \ge 0" /> とした問題）は、最適解をもち、その頂点として、置換行列（各行と各列にちょうど 1 つの 1 がある 0-1 行列）である最適解が存在する。したがって、割当問題は、LP として解ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>制約行列は、完全二部グラフ <InlineMath math="K_{n,n}" /> の接続行列（行が作業者と仕事、列が組合せ <InlineMath math="(i, j)" />）で、Proposition 4.3-1 により、全ユニモジュラである。右辺はすべて 1 で整数である。</p>
                <p className="mt-2">LP 緩和は、実行可能（単位行列）で、<InlineMath math="0 \le x_{ij} \le 1" /> なので有界である。Theorem 2.3-2 により、最適な基底実行可能解（頂点）が存在し、Theorem 4.3-1 により、それは整数点である。行の和が 1 で <InlineMath math="x_{ij} \ge 0" /> なので、成分は 0 か 1 で、各行と各列にちょうど 1 つの 1 がある。すなわち、置換行列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">割当問題と、その周辺の話題について、補足します。</p>

            <ContentBox type="remark" title="ハンガリー法と、二部でないグラフのマッチング">
                <p>割当問題を、双対問題の変数 <InlineMath math="y_i, z_j" />（電位）を使って効率よく解く方法が、クーン（Kuhn）が 1955 年に与えたハンガリー法で、演算回数は <InlineMath math="n^3" /> 程度です。また、Theorem 4.6-3 は、行列の各行と各列の和が 1 の非負行列（二重確率行列）の集合の頂点が、置換行列であるという、バーコフの定理の証明にもなっています。二部でないグラフでは、Example 4.3-3 の三角形のように、LP 緩和が整数点にならない場合があり、奇数長の閉路（ブロッサム）を扱うエドモンズの算法が必要になります。</p>
            </ContentBox>

            <p className="leading-relaxed">第4章では、整数条件のために、LP が難しくなる様子と、構造があれば LP で解ける場合を調べました。第5章からは、LP の枠を超えて、凸関数を目的関数とする、凸最適化の理論に進みます。</p>

            <ContentBox type="note" title="§4.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ケーニグの定理：二部グラフで、最大マッチングの大きさは、最小頂点被覆の大きさに等しい（最大フロー最小カット定理から導かれる）。</li>
                    <li>ホールの定理：<InlineMath math="U" /> を使うマッチングが存在する条件は、すべての <InlineMath math="X \subseteq U" /> で <InlineMath math="|N(X)| \ge |X|" /> が成り立つことである。</li>
                    <li>割当問題の LP 緩和は、制約行列が全ユニモジュラなので、置換行列の最適解をもち、LP として解ける。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
