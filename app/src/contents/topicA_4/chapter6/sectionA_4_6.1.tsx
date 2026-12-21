import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function ApproximationAndInapproximability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">NP 完全な問題は、多項式時間では解けないと予想されています。しかし、実際に解きたい問題の多くは、最適解を求める問題です。たとえば、辺をすべて覆う最小の頂点の集合や、最短の巡回路を求めたい、という形です。最適解が求められないなら、最適に近い解を、速く求めることはできないでしょうか。</p>

            <p className="leading-relaxed">この節では、最適解の何倍以内かを保証する近似アルゴリズムを定め、頂点被覆と MAX-3SAT について、簡単な近似アルゴリズムを調べます。次に、問題によっては、どんな定数倍の近似も、P = NP を意味してしまうことを、ギャップという考え方で示します。この結果の最も強い形は、§6.3 の PCP 定理から得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">近似アルゴリズム</h2>

            <p className="leading-relaxed">まず、最適化問題と、近似の良さを測る近似比を定めます。最小化問題と最大化問題で、不等式の向きが逆になります。</p>

            <ContentBox type="definition" title={<span>Definition 6.1-1 (最適化問題、近似比、<InlineMath math="\alpha" /> 近似アルゴリズム)</span>}>
                <p><b>最適化問題</b>とは、各入力 <InlineMath math="x" /> に対して、実行可能解の集合 <InlineMath math="S(x)" /> と、各解 <InlineMath math="y \in S(x)" /> の費用 <InlineMath math="c(y)" /> が定まる問題である（解の大きさは <InlineMath math="|x|" /> の多項式、費用は多項式時間で計算できるとする）。最適値を、最小化問題では <InlineMath math="\displaystyle \mathrm{OPT}(x) = \min_{y \in S(x)} c(y)" />、最大化問題では <InlineMath math="\displaystyle \mathrm{OPT}(x) = \max_{y \in S(x)} c(y)" /> と書く。</p>
                <p>多項式時間のアルゴリズム <InlineMath math="A" /> が <b><InlineMath math="\alpha" /> 近似アルゴリズム</b>であるとは、すべての入力 <InlineMath math="x" /> について、<InlineMath math="A(x) \in S(x)" /> であり、最小化問題では <InlineMath math="\alpha \ge 1" /> として、最大化問題では <InlineMath math="0 < \alpha \le 1" /> として、次が成り立つことをいう。</p>
                <BlockMath math="\begin{aligned} c(A(x)) &\le \alpha \cdot \mathrm{OPT}(x) \quad (\text{最小化}) \\ c(A(x)) &\ge \alpha \cdot \mathrm{OPT}(x) \quad (\text{最大化}) \end{aligned}" />
                <p><InlineMath math="\alpha" /> を<b>近似比</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (頂点被覆の近似：極大なマッチングを使う手順)">
                <p>頂点被覆問題は、グラフ <InlineMath math="G" /> の辺をすべて覆う頂点の集合のうち、大きさが最小のものを求める最小化問題である。次の手順で、被覆 <InlineMath math="C" /> を作る。<InlineMath math="C = \emptyset" /> から始めて、辺が残っている間、辺 <InlineMath math="\{u, v\}" /> を 1 つ選んで <InlineMath math="u, v" /> を <InlineMath math="C" /> に加え、<InlineMath math="u" /> または <InlineMath math="v" /> に接する辺をすべて取り除く。</p>
                <p className="mt-2">頂点 <InlineMath math="1, 2, 3, 4" /> が、辺 <InlineMath math="\{1,2\}, \{2,3\}, \{3,4\}" /> でつながった道のグラフに、この手順を適用する。辺 <InlineMath math="\{1, 2\}" /> を選ぶと、<InlineMath math="C = \{1, 2\}" /> となり、辺 <InlineMath math="\{1,2\}, \{2,3\}" /> が取り除かれる。残った辺 <InlineMath math="\{3, 4\}" /> を選ぶと、<InlineMath math="C = \{1, 2, 3, 4\}" /> となり、辺がなくなって終わる。出力の大きさは 4 で、最適な被覆 <InlineMath math="\{2, 3\}" /> の大きさ 2 の、ちょうど 2 倍である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例で選んだ辺 <InlineMath math="\{1,2\}, \{3,4\}" /> は、端点を共有しない辺の集まりです。このような辺の集合を、マッチングといいます。手順が選ぶ辺の集合は、これ以上辺を加えられない（極大な）マッチングになっています。この性質から、近似比が 2 であることが従います。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (頂点被覆の 2 近似)">
                <p>上の手順は、頂点被覆問題の 2 近似アルゴリズムである。すなわち、出力 <InlineMath math="C" /> は <InlineMath math="G" /> の頂点被覆で、次が成り立つ。</p>
                <BlockMath math="|C| \le 2 \cdot \mathrm{OPT}(G)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>手順が選んだ辺の集合を <InlineMath math="M" /> とする。選んだ辺の端点に接する辺は、そのあと取り除かれるので、<InlineMath math="M" /> の辺は、端点を共有しない。よって <InlineMath math="|C| = 2|M|" /> である。</p>
                <p className="mt-2">(<InlineMath math="C" /> が被覆であること) 辺 <InlineMath math="e" /> が <InlineMath math="C" /> に覆われないとすると、<InlineMath math="e" /> の端点は、どれも <InlineMath math="M" /> の辺の端点ではないので、<InlineMath math="e" /> は最後まで取り除かれずに残る。これは、辺がなくなるまで続けるという手順に反する。</p>
                <p className="mt-2">(大きさの評価) 最適な被覆 <InlineMath math="C^*" /> は、<InlineMath math="M" /> の各辺について、少なくとも一方の端点を含む。<InlineMath math="M" /> の辺は端点を共有しないので、これらの端点は互いに異なり、<InlineMath math="|C^*| \ge |M|" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="|C| = 2|M| \le 2|C^*| = 2 \cdot \mathrm{OPT}(G)" />
                <p className="mt-2">手順は、辺の個数以下の回数で終わるので、多項式時間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">近似比が 2 に届かない場合もあります。7 頂点のグラフで、実際の比を計算してみます。</p>

            <ContentBox type="example" title="Example 6.1-2 (7 頂点のグラフで、近似解と最適解の比を計算する)">
                <p>頂点 <InlineMath math="1, \ldots, 7" /> を、辺 <InlineMath math="\{1,2\}, \{2,3\}, \ldots, \{6,7\}, \{7,1\}" /> でつないだ、長さ 7 の閉路 <InlineMath math="C_7" /> に、Example 6.1-1 の手順を適用する。辺 <InlineMath math="\{1,2\}" /> を選ぶと、<InlineMath math="\{7,1\}, \{1,2\}, \{2,3\}" /> が取り除かれる。次に <InlineMath math="\{3,4\}" /> を選ぶと、<InlineMath math="\{3,4\}, \{4,5\}" /> が取り除かれる。最後に残る辺は <InlineMath math="\{5,6\}, \{6,7\}" /> で、<InlineMath math="\{5,6\}" /> を選ぶと、すべて取り除かれる。出力は <InlineMath math="C = \{1,2,3,4,5,6\}" /> で、大きさは 6 である。</p>
                <p className="mt-2">最適値は 4 である。<InlineMath math="\{1, 3, 5, 7\}" /> は、7 本の辺をすべて覆う。また、1 つの頂点が覆う辺は 2 本なので、7 本を覆うには、少なくとも <InlineMath math="\lceil 7/2 \rceil = 4" /> 個が必要である。したがって、近似比は <InlineMath math="6/4 = 3/2" /> で、保証された 2 以下である。</p>
            </ContentBox>

            <p className="leading-relaxed">次は、最大化問題の例です。MAX-3SAT は、3CNF 論理式に対して、同時に充たせる節の個数を最大にする問題です。各節は、相異なる 3 つの変数のリテラルからなるとします。驚くことに、割り当てをでたらめに選ぶだけで、定数倍の近似ができます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (MAX-3SAT のランダムな割り当て)">
                <p>各節が、相異なる 3 つの変数のリテラルからなる、<InlineMath math="m" /> 個の節の 3CNF 論理式について、各変数に独立に、確率 <InlineMath math="1/2" /> で真偽を割り当てると、充たされる節の個数の期待値は <InlineMath math="7m/8" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="\mathrm{E}[\text{充たされる節の個数}] = \frac{7}{8} m \ge \frac{7}{8} \cdot \mathrm{OPT}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1 つの節は、3 つのリテラルがすべて偽のときだけ、充たされない。3 つの変数は相異なるので、3 つのリテラルは独立に、確率 <InlineMath math="1/2" /> で偽となり、節が充たされない確率は <InlineMath math="(1/2)^3 = 1/8" />、充たされる確率は <InlineMath math="7/8" /> である。節 <InlineMath math="j" /> が充たされるとき 1、そうでないとき 0 をとる確率変数を <InlineMath math="Z_j" /> とすると、期待値の線形性（§5.2）により、次が成り立つ。</p>
                <BlockMath math="\mathrm{E}\Bigl[\sum_{j=1}^{m} Z_j\Bigr] = \sum_{j=1}^{m} \mathrm{E}[Z_j] = \frac{7m}{8}" />
                <p className="mt-2"><InlineMath math="\mathrm{OPT} \le m" /> なので、<InlineMath math="7m/8 \ge (7/8)\,\mathrm{OPT}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">期待値が <InlineMath math="7m/8" /> なので、少なくとも <InlineMath math="7m/8" /> 個の節を充たす割り当てが存在します。§5.4 の条件付き期待値の方法（Proposition 5.4-2）を使えば、変数を 1 つずつ決めて、そのような割り当てを、決定的に、多項式時間で見つけられます。よって MAX-3SAT には、決定的な <InlineMath math="7/8" /> 近似アルゴリズムがあります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ギャップ還元と近似困難性</h2>

            <p className="leading-relaxed">頂点被覆や MAX-3SAT には、定数倍の近似アルゴリズムがありました。ところが、問題によっては、定数倍の近似を求めることすら、NP 困難になります。その証明の道具が、最適値に「すき間（ギャップ）」ができるように作る還元です。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (ギャップ問題、ギャップ保存還元)">
                <p>最小化問題 <InlineMath math="\Pi" /> と、関数 <InlineMath math="c(n) < s(n)" /> に対して、<b>ギャップ問題</b> <InlineMath math="\mathrm{Gap}\Pi[c, s]" /> とは、次の約束のもとで、どちらの場合かを答える問題である。入力 <InlineMath math="x" /> について、次の (YES) か (NO) のどちらかが成り立つと約束される。</p>
                <BlockMath math="\begin{aligned} \text{(YES)} \quad &\mathrm{OPT}(x) \le c(|x|) \\ \text{(NO)} \quad &\mathrm{OPT}(x) > s(|x|) \end{aligned}" />
                <p>言語 <InlineMath math="L" /> からの<b>ギャップ保存還元</b>とは、多項式時間の関数 <InlineMath math="f" /> で、<InlineMath math="x \in L \Rightarrow f(x)" /> が (YES)、<InlineMath math="x \notin L \Rightarrow f(x)" /> が (NO) となるものをいう。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.1-3 (巡回セールスマン問題のギャップ：辺の重みを 1 と <InlineMath math="\rho n + 1" /> にする)</span>}>
                <p>巡回セールスマン問題（TSP）は、完全グラフの各辺に重みがあるとき、すべての頂点をちょうど 1 回ずつ通る閉じた経路（巡回路）のうち、重みの和が最小のものを求める最小化問題である。グラフ <InlineMath math="G" />（<InlineMath math="n" /> 頂点）から、完全グラフの辺の重みを、<InlineMath math="G" /> の辺なら 1、<InlineMath math="G" /> の辺でないなら <InlineMath math="\rho n + 1" /> と定める。</p>
                <p className="mt-2"><InlineMath math="n = 4" />、<InlineMath math="\rho = 3" /> とする。非辺の重みは <InlineMath math="3 \cdot 4 + 1 = 13" /> である。<InlineMath math="G_1" /> を、<InlineMath math="1\text{-}2\text{-}3\text{-}4\text{-}1" /> の閉路とすると、巡回路 <InlineMath math="1, 2, 3, 4" /> は、4 本とも <InlineMath math="G_1" /> の辺で、重みの和は 4 である。<InlineMath math="G_2" /> を、道 <InlineMath math="1\text{-}2\text{-}3\text{-}4" /> とすると、<InlineMath math="G_2" /> の辺は 3 本しかなく、どの巡回路も 4 本のうち少なくとも 1 本は非辺を使う。最も軽い巡回路は <InlineMath math="3 \cdot 1 + 13 = 16" /> で、<InlineMath math="\rho n = 12" /> を超える。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>Example 6.1-3 のギャップ（<InlineMath math="n = 4" />、<InlineMath math="\rho = 3" />）。ハミルトン閉路をもつ <InlineMath math="G_1" /> では最適値が 4、もたない <InlineMath math="G_2" /> では 16 以上で、<InlineMath math="\rho n = 12" /> をはさんで 2 つに分かれる。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">最適値が、4 か、16 以上かのどちらかになり、その間（12 前後）には何も入らないことが、この還元の要点です。近似アルゴリズムが、近似比 <InlineMath math="\rho = 3" /> を保証するなら、前者では 12 以下の巡回路を返すので、出力の大きさから、どちらの場合かが判定できてしまいます。これを、一般の <InlineMath math="n, \rho" /> で示します。</p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (TSP の近似困難性)">
                <p><InlineMath math="P \ne \mathrm{NP}" /> ならば、どんな定数 <InlineMath math="\rho \ge 1" /> についても、一般の巡回セールスマン問題の <InlineMath math="\rho" /> 近似アルゴリズムは存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\rho" /> 近似アルゴリズム <InlineMath math="A" /> があるとして、ハミルトン閉路問題（Proposition 2.2-2）を多項式時間で解く。<InlineMath math="n" /> 頂点のグラフ <InlineMath math="G" /> に対して、Example 6.1-3 の重みの TSP の入力 <InlineMath math="f(G)" /> を作る（多項式時間）。</p>
                <p className="mt-2">(<InlineMath math="G" /> にハミルトン閉路がある場合) その閉路は、<InlineMath math="n" /> 本の辺がすべて重み 1 の巡回路なので、<InlineMath math="\mathrm{OPT}(f(G)) = n" /> である。<InlineMath math="A" /> の出力の重みは、<InlineMath math="\rho n" /> 以下である。</p>
                <p className="mt-2">(ない場合) どの巡回路も、<InlineMath math="n" /> 本の辺のうち、少なくとも 1 本は重み <InlineMath math="\rho n + 1" /> の非辺を使う。残りの <InlineMath math="n - 1" /> 本は重み 1 以上なので、巡回路の重みは、次の値以上である。</p>
                <BlockMath math="(n - 1) + (\rho n + 1) = (\rho + 1)\,n > \rho n" />
                <p className="mt-2">よって、<InlineMath math="A" /> の出力の重みが <InlineMath math="\rho n" /> 以下であることと、<InlineMath math="G" /> にハミルトン閉路があることは同値である。これは、ハミルトン閉路問題を、多項式時間で解くことなので、NP 完全性（Proposition 2.2-2）により <InlineMath math="P = \mathrm{NP}" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明は、<InlineMath math="f" /> が <InlineMath math="\mathrm{Gap}\mathrm{TSP}[\,n,\ \rho n\,]" /> へのギャップ保存還元になっている、ということでもあります。具体的な数値で、もう一度確かめます。</p>

            <ContentBox type="example" title={<span>Example 6.1-4 (<InlineMath math="\rho = 2" />、<InlineMath math="n = 5" /> の場合の重みの計算)</span>}>
                <p><InlineMath math="\rho = 2" />、<InlineMath math="n = 5" /> とすると、非辺の重みは <InlineMath math="2 \cdot 5 + 1 = 11" />、しきい値は <InlineMath math="\rho n = 10" /> である。<InlineMath math="G" /> が 5 頂点の閉路なら、最適値は 5 で、しきい値の 10 以下である。<InlineMath math="G" /> が道 <InlineMath math="1\text{-}2\text{-}3\text{-}4\text{-}5" /> なら、辺は 4 本しかないので、どの巡回路も非辺を 1 本以上使い、重みは <InlineMath math="4 \cdot 1 + 11 = 15" /> 以上である。これは、式 <InlineMath math="(\rho + 1)n = 15" /> と一致し、しきい値 10 を超える。2 近似アルゴリズムが、前者で 10 以下、後者で 15 以上の巡回路を返せば、両者を区別できる。</p>
            </ContentBox>

            <p className="leading-relaxed">近似の困難さについて、補足をまとめます。</p>

            <ContentBox type="remark" title="距離が三角不等式をみたす場合と、PCP による証明">
                <p>Theorem 6.1-2 は、辺の重みが自由な場合の結果です。重みが三角不等式（<InlineMath math="w(u, w) \le w(u, v) + w(v, w)" />）をみたす場合は、様子が異なります。このとき、最小全域木を使う簡単な方法で 2 近似が得られ、クリストフィデス（Christofides）の方法で <InlineMath math="3/2" /> 近似が得られます。一方で、この場合でも、ある定数より良い近似は、<InlineMath math="P \ne \mathrm{NP}" /> のもとで不可能であることが知られています。</p>
                <p className="mt-2">この節の還元は、辺の重みを大きくして、すき間を作る、簡単な技法でした。頂点被覆の 2 より良い近似や、MAX-3SAT の <InlineMath math="7/8" /> より良い近似が不可能であることの証明には、このような単純な技法は使えず、次の節の PCP 定理が必要になります。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、近似の困難性の証明の土台になる PCP 定理に進む前に、対話によって証明する、という別の計算の形を調べます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最適化問題の <InlineMath math="\alpha" /> 近似アルゴリズムは、最適値の <InlineMath math="\alpha" /> 倍以内の解を、多項式時間で出力する（Definition 6.1-1）。</li>
                    <li>頂点被覆は、極大なマッチングの端点を集めると 2 近似できる（Theorem 6.1-1）。MAX-3SAT は、ランダムな割り当てで <InlineMath math="7/8" /> 近似できる（Proposition 6.1-1）。</li>
                    <li>ハミルトン閉路から、辺の重みを 1 と <InlineMath math="\rho n + 1" /> にする還元を作ると、最適値に大きなギャップができ、一般の TSP は、どんな定数の近似比でも <InlineMath math="P \ne \mathrm{NP}" /> のもとで近似できない（Theorem 6.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
