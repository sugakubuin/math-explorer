import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1, Fig2_2_2 } from '../figures/Figures';

export default function GraphProblems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">論理式の充足可能性は、変数と節という、人工的な構造をもつ問題でした。しかし、NP 完全性は、論理式に限った現象ではありません。グラフの問題の中にも、NP 完全なものが、数多くあります。この節では、3SAT から出発して、独立集合問題、クリーク問題、頂点被覆問題、そしてハミルトン閉路問題の NP 完全性を示します。</p>

            <p className="leading-relaxed">還元の作り方は、3SAT の「変数に 0 か 1 を割り当てる」「各節の少なくとも 1 つのリテラルを真にする」という 2 つの構造を、グラフの中に、頂点と辺で再現することです。変数を選択の部品（ガジェット）に、節を確認の部品に対応させる、この方針は、以降のほとんどの NP 完全性の証明に、共通して現れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">独立集合・クリーク・頂点被覆</h2>

            <p className="leading-relaxed">3 つの問題は、頂点の部分集合について、「どの 2 点も辺で結ばれていない」「どの 2 点も辺で結ばれている」「どの辺も、少なくとも一方の端点を含む」という条件を、それぞれ課します。最初の 2 つは、補グラフ（辺の有無を入れかえたグラフ）を考えると、同じ問題になります。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (独立集合・クリーク・頂点被覆)">
                <p>グラフ <InlineMath math="G = (V, E)" /> と、頂点の部分集合 <InlineMath math="S \subseteq V" /> について、次のように定める。</p>
                <p>(1) <InlineMath math="S" /> の相異なる 2 頂点が、どれも辺で結ばれていないとき、<InlineMath math="S" /> を<b>独立集合（independent set）</b>という。</p>
                <p>(2) <InlineMath math="S" /> の相異なる 2 頂点が、どれも辺で結ばれているとき、<InlineMath math="S" /> を<b>クリーク（clique）</b>という。</p>
                <p>(3) <InlineMath math="E" /> のどの辺も、少なくとも一方の端点が <InlineMath math="S" /> に属するとき、<InlineMath math="S" /> を<b>頂点被覆（vertex cover）</b>という。</p>
                <p><InlineMath math="G" /> の<b>補グラフ（complement graph）</b> <InlineMath math="\overline{G}" /> は、頂点集合が <InlineMath math="V" />、辺集合が、<InlineMath math="E" /> に属さない相異なる 2 頂点の組すべてであるグラフである。次の言語を定める。</p>
                <p>・INDSET: 大きさ <InlineMath math="k" /> の独立集合をもつ <InlineMath math="\langle G, k \rangle" /> の全体。</p>
                <p>・CLIQUE: 大きさ <InlineMath math="k" /> のクリークをもつ <InlineMath math="\langle G, k \rangle" /> の全体。</p>
                <p>・VC: 大きさ <InlineMath math="k" /> 以下の頂点被覆をもつ <InlineMath math="\langle G, k \rangle" /> の全体。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (5 頂点のグラフの独立集合・クリーク・頂点被覆)">
                <p>Example 1.2-1 のグラフ（辺は <InlineMath math="\{1,2\}, \{2,3\}, \{3,4\}, \{4,5\}, \{5,1\}, \{2,5\}" />）を調べる。補グラフの辺は、Example 1.3-1 のとおり <InlineMath math="\{1,3\}, \{1,4\}, \{2,4\}, \{3,5\}" /> の 4 本である。</p>
                <p className="mt-2">独立集合: <InlineMath math="\{1, 3\}" /> は独立集合である。大きさ 3 の独立集合は、Proposition 2.2-1 により、補グラフの三角形に対応する。補グラフの 4 辺は、頂点を <InlineMath math="5, 3, 1, 4, 2" /> の順につなぐ道をなし、三角形を含まないので、最大の独立集合の大きさは 2 である。</p>
                <p className="mt-2">クリーク: <InlineMath math="\{1, 2, 5\}" /> は、辺 <InlineMath math="\{1,2\}, \{2,5\}, \{1,5\}" /> がすべてあるのでクリークである。大きさ 4 のクリークの各頂点は、他の 3 頂点と隣接するので、次数が 3 以上でなければならないが、次数が 3 以上の頂点は 2 と 5 の 2 つだけなので、大きさ 4 のクリークはない。最大のクリークの大きさは 3 である。</p>
                <p className="mt-2">頂点被覆: <InlineMath math="\{2, 4, 5\}" /> は、6 本の辺のどれもが、2、4、5 のいずれかを端点にもつので、頂点被覆である。大きさ 2 の頂点被覆はない。その補集合が大きさ 3 の独立集合になってしまうからで、最小の頂点被覆の大きさは 3 である。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 2.2-1 で見た、独立集合の大きさ 2 と、頂点被覆の大きさ 3 の関係（<InlineMath math="2 + 3 = 5" />）は、偶然ではありません。3 つの問題は、補集合と補グラフで、互いに言い換えられます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (3 つの問題の関係)">
                <p>グラフ <InlineMath math="G = (V, E)" /> と <InlineMath math="S \subseteq V" /> について、次の 3 つは同値である。</p>
                <p>(1) <InlineMath math="S" /> は <InlineMath math="G" /> の独立集合である。</p>
                <p>(2) <InlineMath math="V \setminus S" /> は <InlineMath math="G" /> の頂点被覆である。</p>
                <p>(3) <InlineMath math="S" /> は <InlineMath math="\overline{G}" /> のクリークである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ⇔ (2): <InlineMath math="S" /> が独立集合であることは、両端が <InlineMath math="S" /> に属する辺がないことと同値である。これは、どの辺も、少なくとも一方の端点が <InlineMath math="V \setminus S" /> に属することと同値で、<InlineMath math="V \setminus S" /> が頂点被覆であることを意味する。</p>
                <p className="mt-2">(1) ⇔ (3): <InlineMath math="S" /> が <InlineMath math="G" /> の独立集合であることは、<InlineMath math="S" /> の相異なる 2 頂点が <InlineMath math="G" /> で隣接しないことと同値である。補グラフの定義により、これは、<InlineMath math="\overline{G}" /> で隣接することと同値で、<InlineMath math="S" /> が <InlineMath math="\overline{G}" /> のクリークであることを意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最初の NP 完全性の証明は、独立集合問題です。3SAT の各節に、三角形を 1 つ作ります。三角形のどの 2 頂点も隣接しているので、独立集合は、各三角形から高々 1 つの頂点しか取れません。そこで、各節から「真にするリテラル」を 1 つずつ選ぶことを、独立集合の頂点の選択として読むのです。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (独立集合問題は NP 完全)">
                <p>INDSET は NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>INDSET <InlineMath math="\in" /> NP は、大きさ <InlineMath math="k" /> の頂点の集合を証明書とし、その中のすべての対に辺がないことを調べれば、多項式時間で検証できる。3SAT <InlineMath math="\le_p" /> INDSET を示す。</p>
                <p className="mt-2">3 連言標準形 <InlineMath math="\varphi = C_1 \land \cdots \land C_k" /> に対し、次のグラフ <InlineMath math="G_\varphi" /> と、数 <InlineMath math="k" /> を作る。各節 <InlineMath math="C_j = (\ell_{j,1} \lor \ell_{j,2} \lor \ell_{j,3})" /> に、3 頂点 <InlineMath math="(j,1), (j,2), (j,3)" /> を用意し、頂点 <InlineMath math="(j, r)" /> にリテラル <InlineMath math="\ell_{j,r}" /> のラベルをつける。辺は、次の 2 種類である。</p>
                <p>・同じ節の 3 頂点を結ぶ辺（三角形）。</p>
                <p>・異なる節の 2 頂点で、ラベルが互いに否定であるもの（<InlineMath math="x" /> と <InlineMath math="\lnot x" />）を結ぶ辺。</p>
                <p className="mt-2">頂点は <InlineMath math="3k" /> 個、辺は <InlineMath math="O(k^2)" /> 本で、多項式時間で作れる。</p>
                <p className="mt-2">(⇒) <InlineMath math="\varphi" /> を充足する割り当てがあるとする。各節 <InlineMath math="C_j" /> から、真になるリテラルを 1 つ選び、その頂点を <InlineMath math="S" /> に入れる。<InlineMath math="|S| = k" /> である。<InlineMath math="S" /> の 2 頂点が同じ三角形に属することはない。異なる節の 2 頂点が隣接するのは、ラベルが互いに否定のときだけだが、真になるリテラルを 2 つ選んだので、これは起こらない。よって <InlineMath math="S" /> は独立集合である。</p>
                <p className="mt-2">(⇐) 大きさ <InlineMath math="k" /> の独立集合 <InlineMath math="S" /> があるとする。三角形は、どの 2 頂点も隣接しているので、<InlineMath math="S" /> は、各三角形から高々 1 つの頂点を含む。三角形が <InlineMath math="k" /> 個で、<InlineMath math="|S| = k" /> なので、各三角形から、ちょうど 1 つずつ含む。<InlineMath math="S" /> の頂点のラベルを真とする。ラベルが互いに否定の 2 頂点は隣接するので、<InlineMath math="S" /> には同時に含まれず、矛盾なく変数に値を割り当てられる（残りの変数は何でもよい）。各節の、選ばれた頂点のリテラルは真なので、<InlineMath math="\varphi" /> は充足される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">独立集合問題の NP 完全性から、Proposition 2.2-1 を使って、あとの 2 つの問題も NP 完全であることが、すぐに従います。</p>

            <ContentBox type="corollary" title="Corollary 2.2-1 (CLIQUE と VC は NP 完全)">
                <p>CLIQUE と VC は、どちらも NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>CLIQUE <InlineMath math="\in" /> NP は Example 1.2-4 のとおりである。VC <InlineMath math="\in" /> NP は、頂点の集合を証明書とし、各辺について、端点のいずれかが集合に属することを調べれば、多項式時間で検証できる。</p>
                <p className="mt-2">INDSET <InlineMath math="\le_p" /> CLIQUE: <InlineMath math="\langle G, k \rangle \mapsto \langle \overline{G}, k \rangle" /> が還元である。Proposition 2.2-1 (1) と (3) により、<InlineMath math="G" /> が大きさ <InlineMath math="k" /> の独立集合をもつことと、<InlineMath math="\overline{G}" /> が大きさ <InlineMath math="k" /> のクリークをもつことは同値である。</p>
                <p className="mt-2">INDSET <InlineMath math="\le_p" /> VC: <InlineMath math="\langle G, k \rangle \mapsto \langle G, |V| - k \rangle" /> が還元である。大きさ <InlineMath math="k" /> の独立集合 <InlineMath math="S" /> があれば、Proposition 2.2-1 (1) と (2) により、<InlineMath math="V \setminus S" /> は大きさ <InlineMath math="|V| - k" /> の頂点被覆である。逆に、大きさ <InlineMath math="|V| - k" /> 以下の頂点被覆 <InlineMath math="C" /> があれば、<InlineMath math="V \setminus C" /> は大きさ <InlineMath math="k" /> 以上の独立集合で、その部分集合として、大きさちょうど <InlineMath math="k" /> の独立集合を得る。</p>
                <p className="mt-2">どちらの変換も多項式時間で計算でき、Theorem 1.3-1 (2) により、CLIQUE と VC は NP 完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な論理式で、還元を実行します。</p>

            <ContentBox type="example" title="Example 2.2-2 (3SAT から独立集合問題への還元)">
                <p><InlineMath math="\varphi = (x_1 \lor x_2 \lor x_3) \land (\lnot x_1 \lor \lnot x_2 \lor x_3) \land (\lnot x_1 \lor x_2 \lor \lnot x_3)" /> に対し、グラフ <InlineMath math="G_\varphi" /> は、9 頂点で、3 つの三角形の辺が 9 本、異なる節のラベルが互いに否定である頂点を結ぶ辺が 6 本の、計 15 本である。第 1、第 2、第 3 の節の頂点を、それぞれ <InlineMath math="a_1, a_2, a_3" />、<InlineMath math="b_1, b_2, b_3" />、<InlineMath math="c_1, c_2, c_3" /> とすると、ラベルは <InlineMath math="a: x_1, x_2, x_3" />、<InlineMath math="b: \lnot x_1, \lnot x_2, x_3" />、<InlineMath math="c: \lnot x_1, x_2, \lnot x_3" /> で、後者の辺は <InlineMath math="a_1 b_1, a_1 c_1, a_2 b_2, c_2 b_2, a_3 c_3, b_3 c_3" /> である。</p>
                <p className="mt-2">割り当て <InlineMath math="(x_1, x_2, x_3) = (0, 1, 1)" /> は <InlineMath math="\varphi" /> を充足する（第 1 の節は <InlineMath math="x_2" />、第 2 の節は <InlineMath math="\lnot x_1" />、第 3 の節は <InlineMath math="\lnot x_1" /> で真）。各節から真のリテラルの頂点を選ぶと、<InlineMath math="S = \{a_2, b_1, c_1\}" /> である。この 3 頂点の間に辺はなく（<InlineMath math="b_1" /> と <InlineMath math="c_1" /> のラベルは同じ <InlineMath math="\lnot x_1" /> で、否定の関係でない）、大きさ <InlineMath math="k = 3" /> の独立集合である。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>Example 2.2-2 のグラフ <InlineMath math="G_\varphi" />。各節が三角形をなし、ラベルが互いに否定の頂点が辺で結ばれる。色のついた 3 頂点 <InlineMath math="\{a_2, b_1, c_1\}" /> が独立集合である。</>}>
                <Fig2_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハミルトン閉路</h2>

            <p className="leading-relaxed">次に、すべての頂点をちょうど 1 回ずつ通る経路や閉路を探す問題を扱います。これは、頂点の部分集合を選ぶ問題ではなく、頂点の並べ方を選ぶ問題です。NP 完全性の証明は、独立集合のときより、はるかに複雑になります。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (ハミルトン経路とハミルトン閉路)">
                <p>グラフの経路で、すべての頂点をちょうど 1 回ずつ通るものを<b>ハミルトン経路（Hamiltonian path）</b>という。閉路で、すべての頂点をちょうど 1 回ずつ通るものを<b>ハミルトン閉路（Hamiltonian cycle）</b>という。次の言語を定める。</p>
                <p>・DHAMPATH: 有向グラフ <InlineMath math="G" /> と相異なる頂点 <InlineMath math="s, t" /> で、<InlineMath math="s" /> から <InlineMath math="t" /> への有向のハミルトン経路があるものの全体 <InlineMath math="\langle G, s, t \rangle" />。</p>
                <p>・HAMPATH: 無向グラフについての同様の言語。</p>
                <p>・HAMCYCLE: ハミルトン閉路をもつ無向グラフ <InlineMath math="G" /> の全体。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (ハミルトン経路の有無)">
                <p>頂点 <InlineMath math="1, 2, 3, 4" /> の有向グラフ <InlineMath math="G_1" />（辺 <InlineMath math="1 \to 2" />、<InlineMath math="2 \to 3" />、<InlineMath math="3 \to 4" />、<InlineMath math="1 \to 3" />）では、<InlineMath math="1 \to 2 \to 3 \to 4" /> がハミルトン経路で、<InlineMath math="\langle G_1, 1, 4 \rangle \in" /> DHAMPATH である。有向グラフ <InlineMath math="G_2" />（辺 <InlineMath math="1 \to 2" />、<InlineMath math="1 \to 3" />、<InlineMath math="2 \to 4" />、<InlineMath math="3 \to 4" />）では、1 から 4 への経路は <InlineMath math="1 \to 2 \to 4" /> と <InlineMath math="1 \to 3 \to 4" /> の 2 本だけで、どちらも 1 つの頂点を通らないので、<InlineMath math="\langle G_2, 1, 4 \rangle \notin" /> DHAMPATH である。</p>
            </ContentBox>

            <p className="leading-relaxed">3SAT の変数ごとに、「左向きに通るか、右向きに通るか」の 2 通りの選択ができる菱形の部品を作ります。部品は鎖のようにつながるので、すべての変数について、どちらかを選んで通り抜けることになります。各節には、頂点を 1 つ用意し、その節のリテラルが「真」となる向きに通るときだけ、その頂点に寄り道できるように、辺を張ります。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (有向ハミルトン経路問題は NP 完全)">
                <p>DHAMPATH は NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>DHAMPATH <InlineMath math="\in" /> NP は Example 1.2-2 のとおりである。3SAT <InlineMath math="\le_p" /> DHAMPATH を示す。節の中に、ある変数とその否定が両方現れるものは、常に真なので、取り除いてよい（すべて取り除かれたら、常に充足可能な固定の入力に写す）。同じ節の同じリテラルは、1 つにまとめる。変数 <InlineMath math="x_1, \ldots, x_l" />、節 <InlineMath math="C_1, \ldots, C_k" /> とする。</p>
                <p className="mt-2"><b>構成.</b> 次の有向グラフ <InlineMath math="G" /> を作る。</p>
                <p>・各変数 <InlineMath math="x_i" /> に、頂点 <InlineMath math="a_i, b_i" /> と、行をなす <InlineMath math="3k + 1" /> 個の頂点 <InlineMath math="h_{i,0}, h_{i,1}, \ldots, h_{i,3k}" /> を用意する。行の隣り合う頂点の間には、両向きの辺を張る。<InlineMath math="a_i" /> から <InlineMath math="h_{i,0}" /> と <InlineMath math="h_{i,3k}" /> へ、<InlineMath math="h_{i,0}" /> と <InlineMath math="h_{i,3k}" /> から <InlineMath math="b_i" /> へ、辺を張る。<InlineMath math="i < l" /> のとき、<InlineMath math="b_i" /> から <InlineMath math="a_{i+1}" /> へ辺を張る。</p>
                <p>・各節 <InlineMath math="C_j" /> に、頂点 <InlineMath math="c_j" /> を用意する。行の頂点 <InlineMath math="h_{i,3j-2}" />、<InlineMath math="h_{i,3j-1}" /> を、節 <InlineMath math="C_j" /> に対する、<InlineMath math="i" /> 番目の行の<b>対</b>という（左の頂点、右の頂点）。<InlineMath math="x_i" /> が <InlineMath math="C_j" /> に現れるときは、辺 <InlineMath math="h_{i,3j-2} \to c_j" /> と <InlineMath math="c_j \to h_{i,3j-1}" /> を、<InlineMath math="\lnot x_i" /> が <InlineMath math="C_j" /> に現れるときは、辺 <InlineMath math="h_{i,3j-1} \to c_j" /> と <InlineMath math="c_j \to h_{i,3j-2}" /> を張る。</p>
                <p>・始点を <InlineMath math="s = a_1" />、終点を <InlineMath math="t = b_l" /> とする。</p>
                <p className="mt-2">頂点の数は <InlineMath math="O(lk)" /> で、多項式時間で作れる。「行を左から右へ通ること」を <InlineMath math="x_i = 1" />、「右から左へ通ること」を <InlineMath math="x_i = 0" /> と読む。</p>
                <p className="mt-2"><b>(⇒)</b> <InlineMath math="\varphi" /> を充足する割り当てがあるとする。<InlineMath math="i = 1, \ldots, l" /> の順に、<InlineMath math="a_i" /> から、<InlineMath math="x_i = 1" /> ならば <InlineMath math="h_{i,0}" /> へ、<InlineMath math="x_i = 0" /> ならば <InlineMath math="h_{i,3k}" /> へ進み、行のすべての頂点を一方向に通って、反対の端から <InlineMath math="b_i" /> へ、さらに <InlineMath math="a_{i+1}" /> へ進む。各節 <InlineMath math="C_j" /> について、真になるリテラルを 1 つ選ぶ。それが <InlineMath math="x_i" />（<InlineMath math="x_i = 1" />、行は左から右）ならば、<InlineMath math="h_{i,3j-2} \to h_{i,3j-1}" /> のところを <InlineMath math="h_{i,3j-2} \to c_j \to h_{i,3j-1}" /> に置き換える。<InlineMath math="\lnot x_i" />（<InlineMath math="x_i = 0" />、行は右から左）ならば、<InlineMath math="h_{i,3j-1} \to h_{i,3j-2}" /> のところを <InlineMath math="h_{i,3j-1} \to c_j \to h_{i,3j-2}" /> に置き換える。すべての <InlineMath math="c_j" /> がちょうど 1 回ずつ現れるので、<InlineMath math="a_1" /> から <InlineMath math="b_l" /> へのハミルトン経路を得る。</p>
                <p className="mt-2"><b>(⇐)</b> <InlineMath math="a_1" /> から <InlineMath math="b_l" /> へのハミルトン経路 <InlineMath math="P" /> があるとする。</p>
                <p className="mt-2"><b>主張.</b> <InlineMath math="P" /> が、ある対の頂点 <InlineMath math="p" /> から <InlineMath math="c_j" /> へ入るならば、<InlineMath math="c_j" /> の次の頂点は、その対のもう一方の頂点 <InlineMath math="q" /> である。</p>
                <p className="mt-2">主張の証明: <InlineMath math="P" /> が <InlineMath math="p \to c_j" /> のあと、<InlineMath math="c_j \to q'" /> と進み、<InlineMath math="q' \ne q" /> だったとする。<InlineMath math="p" /> が、<InlineMath math="x_i" /> の対の左の頂点 <InlineMath math="h_{i,3j-2}" />、<InlineMath math="q = h_{i,3j-1}" /> の場合を考える（<InlineMath math="\lnot x_i" /> の場合は、左右を入れかえればよい）。<InlineMath math="q" /> には、<InlineMath math="c_j" /> からの辺と、行の隣の 2 頂点 <InlineMath math="p" />、<InlineMath math="r = h_{i,3j}" /> との間の辺しかなく、<InlineMath math="q" /> から <InlineMath math="c_j" /> への辺はない。<InlineMath math="c_j" /> の次は <InlineMath math="q' \ne q" /> なので、<InlineMath math="q" /> の直前は <InlineMath math="c_j" /> でなく、<InlineMath math="p" /> の次は <InlineMath math="c_j" /> なので、<InlineMath math="q" /> の直前は <InlineMath math="p" /> でもない。よって <InlineMath math="r \to q" /> である。<InlineMath math="q" /> は <InlineMath math="P" /> の最後の頂点でない（最後は <InlineMath math="b_l" />）ので、<InlineMath math="q" /> の次の頂点があり、それは <InlineMath math="p" /> でなければならない（<InlineMath math="r" /> は直前の頂点）。よって <InlineMath math="r \to q \to p \to c_j" /> と進む。すると、<InlineMath math="p" /> の左の隣 <InlineMath math="l = h_{i,3j-3}" /> は、<InlineMath math="p" /> の直前と直後が使われているので、<InlineMath math="p" /> を経由して通ることはない。</p>
                <p className="mt-2">もし <InlineMath math="j \ge 2" /> ならば、<InlineMath math="l" /> は行の内側の頂点で、辺は <InlineMath math="p" /> と、その左の隣 <InlineMath math="l'" /> との間にしかなく、<InlineMath math="l" /> は <InlineMath math="P" /> の端点でもないので、直前と直後の両方が <InlineMath math="l'" /> でなければならず、矛盾する。もし <InlineMath math="j = 1" /> ならば、<InlineMath math="l = h_{i,0}" /> で、直前は <InlineMath math="a_i" />、直後は <InlineMath math="b_i" /> である。このとき <InlineMath math="a_i" /> の次の頂点は <InlineMath math="h_{i,0}" />、<InlineMath math="b_i" /> の直前の頂点は <InlineMath math="h_{i,0}" /> となるので、もう一方の端 <InlineMath math="h_{i,3k}" />（<InlineMath math="3k \ge 3" /> なので <InlineMath math="h_{i,0}" /> とは異なる）は、<InlineMath math="a_i \to h_{i,3k}" /> も <InlineMath math="h_{i,3k} \to b_i" /> も使えず、行の隣の頂点 <InlineMath math="h_{i,3k-1}" /> だけが、直前でも直後でもありうることになり、矛盾する。<InlineMath math="\lnot x_i" /> の場合も、左右を入れかえて同じ矛盾に至る。主張が示された。</p>
                <p className="mt-2">主張により、<InlineMath math="P" /> の中の <InlineMath math="p \to c_j \to q" /> を <InlineMath math="p \to q" /> に置き換えても（<InlineMath math="p, q" /> は行の隣り合う頂点で、両向きの辺がある）、節の頂点を除いたグラフ <InlineMath math="G'" /> の、ハミルトン経路 <InlineMath math="P'" /> を得る。<InlineMath math="G'" /> では、行の内側の頂点は、行の隣の頂点としかつながらず、行に入る手段は、<InlineMath math="a_i" /> から端の頂点への辺しかない。したがって <InlineMath math="P'" /> は、<InlineMath math="a_i" /> から行の一方の端に入り、行を全体にわたって一方向に通って、反対の端から <InlineMath math="b_i" /> へ出る（入った端からすぐに <InlineMath math="b_i" /> へ出ると、残りの行の頂点への入口は、<InlineMath math="a_i" /> からのもう一方の端への辺しかなく、<InlineMath math="a_i" /> の次の頂点は 1 つなので、それらを通れなくなる）。そこで、<InlineMath math="P'" /> が <InlineMath math="x_i" /> の行を左から右へ通るとき <InlineMath math="x_i = 1" />、右から左へ通るとき <InlineMath math="x_i = 0" /> とする。</p>
                <p className="mt-2">各節 <InlineMath math="C_j" /> の頂点 <InlineMath math="c_j" /> は、<InlineMath math="P" /> では、ある行の対の間の寄り道として現れる。それが <InlineMath math="x_i" /> に対応する辺（<InlineMath math="h_{i,3j-2} \to c_j \to h_{i,3j-1}" />）ならば、<InlineMath math="P'" /> は、その行を左から右へ通るので <InlineMath math="x_i = 1" /> で、<InlineMath math="C_j" /> は <InlineMath math="x_i" /> で真になる。<InlineMath math="\lnot x_i" /> に対応する辺ならば、<InlineMath math="P'" /> は右から左へ通るので <InlineMath math="x_i = 0" /> で、<InlineMath math="C_j" /> は <InlineMath math="\lnot x_i" /> で真になる。よって <InlineMath math="\varphi" /> は充足される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">小さな論理式で、菱形の部品と、節の頂点への寄り道を、具体的に確かめます。</p>

            <ContentBox type="example" title="Example 2.2-4 (論理式から作るグラフ)">
                <p><InlineMath math="\varphi = (x_1 \lor x_2) \land (\lnot x_1 \lor \lnot x_2)" /> を考える。変数は <InlineMath math="l = 2" />、節は <InlineMath math="k = 2" /> なので、行は <InlineMath math="3k + 1 = 7" /> 個の頂点 <InlineMath math="h_{i,0}, \ldots, h_{i,6}" /> からなり、グラフの頂点数は <InlineMath math="4 + 2 \times 7 + 2 = 20" /> である。節 <InlineMath math="C_1" /> の対は <InlineMath math="(h_{i,1}, h_{i,2})" />、節 <InlineMath math="C_2" /> の対は <InlineMath math="(h_{i,4}, h_{i,5})" /> である。</p>
                <p className="mt-2">割り当て <InlineMath math="(x_1, x_2) = (1, 0)" /> は <InlineMath math="\varphi" /> を充足する（<InlineMath math="C_1" /> は <InlineMath math="x_1" />、<InlineMath math="C_2" /> は <InlineMath math="\lnot x_2" /> で真）。対応するハミルトン経路は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} &a_1 \to h_{1,0} \to h_{1,1} \to c_1 \to h_{1,2} \to h_{1,3} \\ &\to h_{1,4} \to h_{1,5} \to h_{1,6} \to b_1 \to a_2 \\ &\to h_{2,6} \to h_{2,5} \to c_2 \to h_{2,4} \to h_{2,3} \\ &\to h_{2,2} \to h_{2,1} \to h_{2,0} \to b_2 \end{aligned}" />
                <p className="mt-2">20 個の頂点が、ちょうど 1 回ずつ現れる。第 1 の行は左から右へ（<InlineMath math="x_1 = 1" />）、<InlineMath math="h_{1,1}" /> と <InlineMath math="h_{1,2}" /> の間で <InlineMath math="c_1" /> に寄り道する。第 2 の行は右から左へ（<InlineMath math="x_2 = 0" />）、<InlineMath math="h_{2,5}" /> と <InlineMath math="h_{2,4}" /> の間で <InlineMath math="c_2" /> に寄り道する。</p>
            </ContentBox>

            <Figure label="Figure 2.2-2" caption={<>Example 2.2-4 の変数 <InlineMath math="x_1" /> の菱形の部品。<InlineMath math="x_1" /> が現れる節 <InlineMath math="C_1" /> の頂点 <InlineMath math="c_1" /> は、左から右へ通るときに寄り道でき、<InlineMath math="\lnot x_1" /> が現れる節 <InlineMath math="C_2" /> の頂点 <InlineMath math="c_2" /> は、右から左へ通るときに寄り道できる。</>}>
                <Fig2_2_2 />
            </Figure>

            <p className="leading-relaxed">有向グラフの問題が NP 完全であることが分かったので、次は、辺に向きのない通常のグラフの問題と、閉路の問題への還元を作ります。そのために、頂点を 3 つに分けて、向きの情報を、グラフの形に埋め込みます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (無向版と閉路版)">
                <p>DHAMPATH <InlineMath math="\le_p" /> HAMPATH、HAMPATH <InlineMath math="\le_p" /> HAMCYCLE である。したがって、HAMPATH と HAMCYCLE も NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>HAMPATH と HAMCYCLE が NP に属することは、経路や閉路を証明書とすれば、Example 1.2-2 と同様に分かる。</p>
                <p className="mt-2">DHAMPATH <InlineMath math="\le_p" /> HAMPATH: 有向グラフ <InlineMath math="G = (V, E)" />（始点 <InlineMath math="s" />、終点 <InlineMath math="t" />）から、無向グラフ <InlineMath math="G'" /> を作る。<InlineMath math="s" /> と <InlineMath math="t" /> 以外の頂点 <InlineMath math="u" /> は、3 頂点 <InlineMath math="u_{\mathrm{in}}, u_{\mathrm{mid}}, u_{\mathrm{out}}" /> に置き換え、辺 <InlineMath math="\{u_{\mathrm{in}}, u_{\mathrm{mid}}\}" /> と <InlineMath math="\{u_{\mathrm{mid}}, u_{\mathrm{out}}\}" /> を張る。<InlineMath math="s" /> は <InlineMath math="s_{\mathrm{out}}" /> 1 つ、<InlineMath math="t" /> は <InlineMath math="t_{\mathrm{in}}" /> 1 つに置き換える。有向辺 <InlineMath math="(u, v) \in E" /> ごとに、無向辺 <InlineMath math="\{u_{\mathrm{out}}, v_{\mathrm{in}}\}" /> を張る。<InlineMath math="G'" /> の始点を <InlineMath math="s_{\mathrm{out}}" />、終点を <InlineMath math="t_{\mathrm{in}}" /> とする。</p>
                <p className="mt-2"><InlineMath math="G" /> に、<InlineMath math="s = v_1 \to v_2 \to \cdots \to v_m = t" /> というハミルトン経路があれば、<InlineMath math="G'" /> では、<InlineMath math="v_i" />（<InlineMath math="1 < i < m" />）を <InlineMath math="v_{i,\mathrm{in}}, v_{i,\mathrm{mid}}, v_{i,\mathrm{out}}" /> の順に通れば、<InlineMath math="s_{\mathrm{out}}" /> から <InlineMath math="t_{\mathrm{in}}" /> へのハミルトン経路になる。逆に、<InlineMath math="G'" /> に <InlineMath math="s_{\mathrm{out}}" /> から <InlineMath math="t_{\mathrm{in}}" /> へのハミルトン経路があるとする。<InlineMath math="u_{\mathrm{mid}}" /> は、隣が <InlineMath math="u_{\mathrm{in}}" /> と <InlineMath math="u_{\mathrm{out}}" /> だけなので、経路は、<InlineMath math="u_{\mathrm{in}}, u_{\mathrm{mid}}, u_{\mathrm{out}}" /> を、この順か逆順に連続して通る。<InlineMath math="s_{\mathrm{out}}" /> の隣は入口の頂点だけなので、最初の頂点の組は <InlineMath math="u_{\mathrm{in}} \to u_{\mathrm{mid}} \to u_{\mathrm{out}}" /> の順である。<InlineMath math="u_{\mathrm{out}}" /> の隣は入口の頂点（と <InlineMath math="u_{\mathrm{mid}}" />）だけなので、<InlineMath math="u_{\mathrm{out}}" /> を出た経路が入る次の組も、入口からである。よって、すべての組が <InlineMath math="u_{\mathrm{in}} \to u_{\mathrm{mid}} \to u_{\mathrm{out}}" /> の順に通られ、組の並びが、<InlineMath math="G" /> の有向のハミルトン経路になる。</p>
                <p className="mt-2">HAMPATH <InlineMath math="\le_p" /> HAMCYCLE: <InlineMath math="\langle G, s, t \rangle" /> に対し、新しい頂点 <InlineMath math="z" /> を加え、<InlineMath math="s" /> と <InlineMath math="t" /> に辺で結んだグラフ <InlineMath math="G''" /> を作る。<InlineMath math="G''" /> のハミルトン閉路は、<InlineMath math="z" /> を通る 2 つの辺 <InlineMath math="\{s, z\}" />、<InlineMath math="\{z, t\}" /> を含むので、それを除いたものは、<InlineMath math="s" /> から <InlineMath math="t" /> へのハミルトン経路である。逆に、そのような経路に <InlineMath math="z" /> を加えれば、ハミルトン閉路になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 2.2-2 の証明で、有向グラフを無向グラフに直すときに行った、頂点を 3 つに分ける操作を、小さな例で確かめます。</p>

            <ContentBox type="example" title="Example 2.2-5 (頂点の分割)">
                <p>有向グラフ <InlineMath math="G" />（頂点 <InlineMath math="1, 2, 3" />、辺 <InlineMath math="1 \to 2" />、<InlineMath math="2 \to 3" />、<InlineMath math="1 \to 3" />）で、<InlineMath math="s = 1" />、<InlineMath math="t = 3" /> とする。ハミルトン経路は <InlineMath math="1 \to 2 \to 3" /> である。無向グラフ <InlineMath math="G'" /> の頂点は、<InlineMath math="1_{\mathrm{out}}" />、<InlineMath math="2_{\mathrm{in}}, 2_{\mathrm{mid}}, 2_{\mathrm{out}}" />、<InlineMath math="3_{\mathrm{in}}" /> の 5 個で、辺は <InlineMath math="\{2_{\mathrm{in}}, 2_{\mathrm{mid}}\}" />、<InlineMath math="\{2_{\mathrm{mid}}, 2_{\mathrm{out}}\}" /> と、有向辺から生じる <InlineMath math="\{1_{\mathrm{out}}, 2_{\mathrm{in}}\}" />、<InlineMath math="\{2_{\mathrm{out}}, 3_{\mathrm{in}}\}" />、<InlineMath math="\{1_{\mathrm{out}}, 3_{\mathrm{in}}\}" /> である。<InlineMath math="1_{\mathrm{out}}, 2_{\mathrm{in}}, 2_{\mathrm{mid}}, 2_{\mathrm{out}}, 3_{\mathrm{in}}" /> は、5 頂点をちょうど 1 回ずつ通る <InlineMath math="1_{\mathrm{out}}" /> から <InlineMath math="3_{\mathrm{in}}" /> への経路である。辺 <InlineMath math="\{1_{\mathrm{out}}, 3_{\mathrm{in}}\}" /> を使う経路は、<InlineMath math="2_{\mathrm{mid}}" /> を通れない。</p>
            </ContentBox>

            <p className="leading-relaxed">ハミルトン閉路の問題は、辺に長さをつけた問題とも結びつきます。</p>

            <ContentBox type="remark" title="巡回セールスマン問題とオイラー閉路">
                <p>ハミルトン閉路問題は、辺に長さをつけて、全体の長さが最小のハミルトン閉路を求める巡回セールスマン問題（traveling salesman problem, TSP）の、基本形です。この問題は、各都市を 1 回ずつ訪れて元に戻る、最短の順路を求める、有名な問題で、NP 困難です（§6.1 で、近似の難しさとして再び扱います）。</p>
                <p className="mt-2">ハミルトン閉路と似た名前の、オイラー閉路（Eulerian cycle）は、すべての辺をちょうど 1 回ずつ通る閉路ですが、こちらは、連結で、すべての頂点の次数が偶数であることと同値で、多項式時間で判定できます。頂点を 1 回ずつ通る問題は NP 完全で、辺を 1 回ずつ通る問題は <InlineMath math="P" /> であるというのは、問題の見かけが似ていても、難しさが全く違う例として、よく挙げられます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、グラフから離れて、数を入力とする問題を扱います。入力の「長さ」と「数の大きさ」の違いが、重要な役割を果たします。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>独立集合、クリーク、頂点被覆は、補集合と補グラフで言い換えられる（Proposition 2.2-1）。</li>
                    <li>3SAT の節を三角形に、リテラルの矛盾を辺にして、INDSET は NP 完全である。CLIQUE と VC も NP 完全である（Theorem 2.2-1、Corollary 2.2-1）。</li>
                    <li>変数を菱形の部品に、節を寄り道の頂点に対応させて、DHAMPATH は NP 完全である（Theorem 2.2-2）。</li>
                    <li>頂点を 3 つに分けて向きを消し、新しい頂点を加えて閉路にすることで、HAMPATH と HAMCYCLE も NP 完全である（Proposition 2.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
