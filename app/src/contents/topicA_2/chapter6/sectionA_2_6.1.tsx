import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1, Fig6_1_2 } from '../figures/Figures';

export default function ExtremalGraphTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">最後の章では、ここまでに学んだ考え方が、組合せ論のより広い分野にどうつながるかを眺めます。この節のテーマは極値グラフ理論（きょくちグラフりろん）です。「三角形を含まない <InlineMath math="n" /> 頂点のグラフは、最大で何本の辺をもてるか」のように、ある構造を含まないという条件の下で、辺の本数の最大値を問います。</p>

            <p className="leading-relaxed">ラムゼー理論は「十分大きければ必ず現れる」ことを主張しました。極値グラフ理論は、その「十分」を、頂点の個数ではなく辺の本数で測るものといえます。この節では、完全グラフを含まないグラフの辺の最大数を決定するトゥラーンの定理を証明し、その特別な場合であるマンテルの定理を導きます。さらに、グラフの頂点の彩色との関係を見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">禁止部分グラフとトゥラーンの定理</h2>

            <p className="leading-relaxed">グラフ（Definition 5.1-1）の一部分を取り出したものを部分グラフといいます。頂点の名前だけが違うグラフは、同じ形とみなします。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (部分グラフと極値数)">
                <p>グラフ <InlineMath math="G = (V, E)" /> に対して、<InlineMath math="V' \subset V" />、<InlineMath math="E' \subset E" /> で、<InlineMath math="E'" /> の辺の両端が <InlineMath math="V'" /> に属するとき、<InlineMath math="(V', E')" /> を <InlineMath math="G" /> の <b>部分グラフ（subgraph）</b>という。2つのグラフの頂点の間に、隣接関係を保つ全単射があるとき、2つのグラフは <b>同型（どうけい、isomorphic）</b>であるという。<InlineMath math="H" /> と同型な部分グラフをもつとき、<InlineMath math="G" /> は <InlineMath math="H" /> を <b>含む</b>という。</p>
                <p className="mt-2"><InlineMath math="H" /> を含まない <InlineMath math="n" /> 頂点のグラフの辺の本数の最大値を、<InlineMath math="H" /> の <b>極値数（extremal number）</b>といい、<InlineMath math="\mathrm{ex}(n, H)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.1-1 (<InlineMath math="\mathrm{ex}(4, K_3) = 4" />)</span>}>
                <p>4頂点を1周する閉路（四角形）は4本の辺をもち、三角形を含まない。一方、4頂点で辺が5本以上のグラフは、<InlineMath math="K_4" /> か、<InlineMath math="K_4" /> から辺 <InlineMath math="ab" /> を1本除いたものである。後者でも、残りの2頂点 <InlineMath math="c, d" /> は互いに、また <InlineMath math="a" /> とも隣接するので、<InlineMath math="\{a, c, d\}" /> が三角形になる。よって <InlineMath math="\mathrm{ex}(4, K_3) = 4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">例の四角形は、頂点を2組に分け、異なる組の頂点どうしをすべて結んだグラフになっています。三角形のどの2頂点も隣接するので、同じ組に2頂点が入るとそこが結ばれず、三角形はできません。これを一般化したのが、次のグラフです。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (完全多部グラフとトゥラーングラフ)">
                <p>頂点の集合を空でない <InlineMath math="r" /> 個の組 <InlineMath math="V_1, \ldots, V_r" /> に分け、異なる組に属する2頂点をすべて辺で結び、同じ組の2頂点は結ばないグラフを、<b>完全 <InlineMath math="r" /> 部グラフ（complete r-partite graph）</b>という。</p>
                <p className="mt-2"><InlineMath math="n" /> 頂点の完全 <InlineMath math="r" /> 部グラフで、各組の頂点の個数が <InlineMath math="\lfloor n/r \rfloor" /> か <InlineMath math="\lceil n/r \rceil" /> であるものを <b>トゥラーングラフ（Turán graph）</b>といい、<InlineMath math="T(n, r)" /> と書く。ここで <InlineMath math="\lceil x \rceil" /> は <InlineMath math="x" /> 以上の最小の整数（天井関数）である。<InlineMath math="n < r" /> のときは、<InlineMath math="T(n, r) = K_n" />（各組が1頂点以下）とする。<InlineMath math="T(n, r)" /> の辺の本数を <InlineMath math="t(n, r)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.1-2 (<InlineMath math="T(6, 3)" />)</span>}>
                <p><InlineMath math="T(6, 3)" /> は、6頂点を2頂点ずつの3組に分けたものである。辺は、<InlineMath math="K_6" /> の <InlineMath math="\binom{6}{2} = 15" /> 本から、同じ組の中の3本を除いた12本である。</p>
                <BlockMath math="t(6, 3) = 15 - 3 = 12" />
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>Example 6.1-2 のトゥラーングラフ <InlineMath math="T(6, 3)" />。同じ色の2頂点が1つの組で、異なる組の頂点はすべて結ばれる（12本）</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">図のグラフに <InlineMath math="K_4" /> はありません。4頂点を選ぶと、鳩の巣原理より2頂点が同じ組に入り、その2頂点は結ばれていないからです。トゥラーンの定理は、<InlineMath math="K_{r+1}" /> を含まないグラフの中で、トゥラーングラフが辺の本数を最大にすることを主張します。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (トゥラーンの定理)">
                <p>正の整数 <InlineMath math="n, r" /> に対して、<InlineMath math="K_{r+1}" /> を含まない <InlineMath math="n" /> 頂点のグラフの辺の本数は、<InlineMath math="t(n, r)" /> 以下である。<InlineMath math="T(n, r)" /> は <InlineMath math="K_{r+1}" /> を含まないので、次が成り立つ。</p>
                <BlockMath math="\mathrm{ex}(n, K_{r+1}) = t(n, r)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T(n, r)" /> が <InlineMath math="K_{r+1}" /> を含まないことは、図の後で述べた鳩の巣原理による。不等式を <InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n \le r" /> なら <InlineMath math="t(n, r) = \binom{n}{2}" /> で明らかである。</p>
                <p className="mt-2"><InlineMath math="n > r" /> とし、<InlineMath math="K_{r+1}" /> を含まない <InlineMath math="n" /> 頂点のグラフのうち、辺の最も多いもの <InlineMath math="G" /> について示せばよい。<InlineMath math="G" /> は <InlineMath math="K_n" /> ではないので、結ばれていない2頂点 <InlineMath math="u, v" /> がある。辺 <InlineMath math="uv" /> を加えると、<InlineMath math="G" /> の最大性より <InlineMath math="K_{r+1}" /> ができる。それは <InlineMath math="uv" /> を含むので、そこから <InlineMath math="v" /> を除いた <InlineMath math="r" /> 頂点は <InlineMath math="G" /> の中の <InlineMath math="K_r" /> である。その頂点の集合を <InlineMath math="A" /> とする。</p>
                <p className="mt-2"><InlineMath math="G" /> の辺を3種類に分けて数える。<InlineMath math="A" /> の中の辺は <InlineMath math="\binom{r}{2}" /> 本である。<InlineMath math="A" /> の外の頂点は、<InlineMath math="A" /> のすべての頂点と隣接すると <InlineMath math="K_{r+1}" /> ができるので、<InlineMath math="A" /> の高々 <InlineMath math="r - 1" /> 頂点と隣接する。<InlineMath math="A" /> の外の <InlineMath math="n - r" /> 頂点の間の辺は、帰納法の仮定より <InlineMath math="t(n - r, r)" /> 本以下である。よって次を得る。</p>
                <BlockMath math="\begin{aligned} |E(G)| \le{}& t(n-r, r) + (n-r)(r-1) \\ &+ \binom{r}{2} \end{aligned}" />
                <p><InlineMath math="T(n - r, r)" /> の各組に1頂点ずつ加えると <InlineMath math="T(n, r)" /> になる。新しい頂点は、自分の組以外の古い頂点（合計 <InlineMath math="(n - r)(r - 1)" /> 本）と、他の新しい頂点（<InlineMath math="\binom{r}{2}" /> 本）に結ばれるので、右辺は <InlineMath math="t(n, r)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="r = 2" /> とすると、三角形を含まないグラフについての、最も古い極値グラフ理論の結果が得られます。</p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (マンテルの定理)">
                <p>三角形を含まない <InlineMath math="n" /> 頂点のグラフの辺の本数は、次の値以下である。</p>
                <BlockMath math="\frac{n^2}{4}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.1-1 で <InlineMath math="r = 2" /> とする。<InlineMath math="T(n, 2)" /> は頂点を <InlineMath math="a = \lfloor n/2 \rfloor" /> 個と <InlineMath math="b = \lceil n/2 \rceil" /> 個に分けた完全2部グラフで、辺は <InlineMath math="ab" /> 本である。<InlineMath math="a + b = n" /> と相加平均・相乗平均の不等式より、<InlineMath math="ab \le (a + b)^2/4 = n^2/4" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">トゥラーンの定理とマンテルの定理の上界が、実際に達成されることを確かめます。</p>

            <ContentBox type="example" title="Example 6.1-3 (上界の実現)">
                <p><InlineMath math="n = 6" />、<InlineMath math="r = 3" /> とすると、<InlineMath math="K_4" /> を含まない6頂点のグラフの辺は <InlineMath math="t(6, 3) = 12" /> 本以下で、Example 6.1-2 の <InlineMath math="T(6, 3)" /> がこれを実現する。<InlineMath math="r = 2" /> では、三角形を含まない6頂点のグラフの辺は <InlineMath math="9" /> 本以下で、3頂点ずつに分けた完全2部グラフが実現する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グラフの彩色との接続</h2>

            <p className="leading-relaxed">トゥラーングラフが <InlineMath math="K_{r+1}" /> を含まないのは、同じ組の頂点が結ばれていないからでした。組を色と考えると、隣接する頂点が違う色になるような頂点の塗り分けになっています。第5章の辺の塗り分けとは違い、ここでは頂点を塗ります。</p>

            <ContentBox type="definition" title="Definition 6.1-3 (頂点の彩色と彩色数)">
                <p>グラフ <InlineMath math="G" /> の頂点に <InlineMath math="k" /> 色のいずれかを割り当て、隣接する2頂点が常に異なる色になるようにしたものを、<InlineMath math="G" /> の <b><InlineMath math="k" /> 彩色（さいしょく、coloring）</b>という。<InlineMath math="k" /> 彩色が存在する最小の <InlineMath math="k" /> を、<InlineMath math="G" /> の <b>彩色数（chromatic number）</b>といい、<InlineMath math="\chi(G)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-4 (彩色数の例)">
                <p>(1) <InlineMath math="K_n" /> ではすべての頂点が互いに隣接するので、すべて異なる色が必要で、<InlineMath math="\chi(K_n) = n" /> である。</p>
                <p className="mt-2">(2) 5頂点を1周する閉路 <InlineMath math="C_5" />（頂点 <InlineMath math="v_1, \ldots, v_5" />、辺 <InlineMath math="v_1v_2, \ldots, v_4v_5, v_5v_1" />）を考える。2色で塗ると、色は <InlineMath math="v_1, v_2, \ldots" /> と交互になり、<InlineMath math="v_1" /> と <InlineMath math="v_5" /> が同じ色になって隣接するので塗れない。<InlineMath math="v_1, \ldots, v_5" /> を色 <InlineMath math="1, 2, 1, 2, 3" /> で塗れば3彩色なので、<InlineMath math="\chi(C_5) = 3" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.1-2" caption={<>Example 6.1-4 (2) の閉路 <InlineMath math="C_5" /> の3彩色。色の番号は <InlineMath math="1, 2, 1, 2, 3" /></>}>
                <Fig6_1_2 />
            </Figure>

            <p className="leading-relaxed">図の <InlineMath math="C_5" /> は三角形を含みませんが、彩色数は3です。つまり、完全グラフを含まないことと、色が少なくて済むことは同じではありません。逆向きの関係は、鳩の巣原理からすぐにわかります。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (彩色数と完全部分グラフ)">
                <p><InlineMath math="\chi(G) \le r" /> ならば、<InlineMath math="G" /> は <InlineMath math="K_{r+1}" /> を含まない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> の <InlineMath math="r" /> 彩色をとる。<InlineMath math="G" /> が <InlineMath math="K_{r+1}" /> を含むとすると、その <InlineMath math="r + 1" /> 頂点に <InlineMath math="r" /> 色が割り当てられているので、鳩の巣原理より同じ色の2頂点がある。それらは隣接しているので、彩色の条件に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を、トゥラーングラフに当てはめてみます。</p>

            <ContentBox type="example" title={<span>Example 6.1-5 (<InlineMath math="T(n, r)" /> の彩色)</span>}>
                <p><InlineMath math="T(n, r)" /> の組 <InlineMath math="V_i" /> の頂点に色 <InlineMath math="i" /> を塗ると、同じ組の頂点は隣接しないので <InlineMath math="r" /> 彩色になる。よって <InlineMath math="\chi(T(n, r)) \le r" /> で、Proposition 6.1-1 からも <InlineMath math="T(n, r)" /> が <InlineMath math="K_{r+1}" /> を含まないことがわかる。<InlineMath math="n \ge r" /> なら各組から1頂点ずつ選ぶと <InlineMath math="K_r" /> になるので、<InlineMath math="\chi(T(n, r)) = r" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">トゥラーンの定理は、<InlineMath math="K_{r+1}" /> を含まないグラフの中で、<InlineMath math="r" /> 彩色できるグラフが最も辺が多いと言い換えられます。この見方は、完全グラフ以外の部分グラフを禁止する場合にも、驚くほどよく当てはまります。</p>

            <ContentBox type="remark" title="エルデシュ＝ストーンの定理と彩色数">
                <p>一般のグラフ <InlineMath math="H" /> の極値数は、<InlineMath math="H" /> の彩色数でほぼ決まります。エルデシュ＝ストーンの定理によると、<InlineMath math="\chi(H) = r + 1 \ge 3" /> のとき、<InlineMath math="\mathrm{ex}(n, H)" /> と <InlineMath math="t(n, r)" /> の差は <InlineMath math="n^2" /> に比べて無視できるほど小さくなります。一方、<InlineMath math="\chi(H) = 2" />（2部グラフ）のときは、この定理は「辺の本数が <InlineMath math="n^2" /> より小さい」ことしか教えてくれず、正確な大きさは多くの場合に未解決です。たとえば四角形を含まないグラフの極値数は <InlineMath math="n^{3/2}" /> 程度であることが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、<InlineMath math="K_{r+1}" /> を含まないグラフの辺の最大数がトゥラーングラフで実現されることを、帰納法で証明しました。<InlineMath math="r = 2" /> の場合がマンテルの定理です。また、頂点の彩色数と完全部分グラフの関係を見ました。彩色数は、§6.3 でも中心的な役割を果たします。次の節では、代数的な手法を使う組合せ論の入口として、対称多項式とヤング盤を学びます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>極値数 <InlineMath math="\mathrm{ex}(n, H)" /> は、<InlineMath math="H" /> を含まない <InlineMath math="n" /> 頂点のグラフの辺の最大数である</li>
                    <li>トゥラーンの定理：<InlineMath math="\mathrm{ex}(n, K_{r+1}) = t(n, r)" /> で、最大はトゥラーングラフが実現する</li>
                    <li>マンテルの定理：三角形を含まないグラフの辺は <InlineMath math="n^2/4" /> 本以下である</li>
                    <li>彩色数が <InlineMath math="r" /> 以下のグラフは <InlineMath math="K_{r+1}" /> を含まない</li>
                </ul>
            </ContentBox>
        </section>
    );
}
