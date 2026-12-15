import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1e, FigA1f } from '../figures/Figures';

export default function ComplementAndGraphOperations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">数の計算に和や積があるように、グラフにも、与えられたグラフから新しいグラフを作る操作があります。大きなグラフを小さな部品に分けたり、簡単な部品から複雑な構造を組み立てたりできると、性質を調べる手がかりが増えます。</p>

            <p className="leading-relaxed">この節で扱うのは、辺の有無を反転する操作、一部分を取り出す操作、2つのグラフを合わせる操作の3種類です。どれも単純な定義ですが、後の章の主張の多くは、これらの言葉を使って述べられます。</p>

            <p className="leading-relaxed">たとえば「このグラフは三角形を含まない」という主張は部分グラフの言葉で、「この2つの科目群は互いに無関係だ」という状況は和の言葉で表せます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">補グラフと部分グラフ</h2>

            <p className="leading-relaxed">知り合いどうしを結んだグラフがあるとき、知らない者どうしを結んだグラフも同じ情報を持っています。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (補グラフ)">
                <p><InlineMath math="G = (V, E)" /> に対し、同じ頂点集合を持ち、異なる2頂点 <InlineMath math="u, v" /> が「<InlineMath math="G" /> で隣接しないとき、かつそのときに限り」隣接するグラフを <InlineMath math="G" /> の<b>補グラフ</b>（complement）といい、<InlineMath math="\overline{G}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (5頂点の輪の補グラフ)">
                <p><InlineMath math="C_5" /> の頂点を <InlineMath math="0, 1, 2, 3, 4" /> とし、<InlineMath math="i" /> と <InlineMath math="i+1" />（<InlineMath math="4" /> の次は <InlineMath math="0" />）を結ぶ。頂点の組は全部で <InlineMath math="10" /> 個なので、<InlineMath math="\overline{C_5}" /> の辺は残りの <InlineMath math="5" /> 本 <InlineMath math="02, 24, 41, 13, 30" /> である。これは順にたどると長さ <InlineMath math="5" /> の輪になるので、<InlineMath math="\overline{C_5} \cong C_5" /> である。このように補グラフと同型なグラフを<b>自己補グラフ</b>（self-complementary graph）という。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<><InlineMath math="C_5" />（左）とその補グラフ（右）。右は星形に見えるが、5頂点の輪である</>}>
                <FigA1e />
            </Figure>

            <p className="leading-relaxed">次に、グラフの一部分を取り出します。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (部分グラフと誘導部分グラフ)">
                <p>グラフ <InlineMath math="H = (V', E')" /> が <InlineMath math="V' \subset V" /> かつ <InlineMath math="E' \subset E" /> をみたすとき、<InlineMath math="H" /> を <InlineMath math="G = (V, E)" /> の<b>部分グラフ</b>（subgraph）という。<InlineMath math="V' \subset V" /> に対し、両端が <InlineMath math="V'" /> に属する <InlineMath math="G" /> の辺をすべて集めて作るグラフを、<InlineMath math="V'" /> が誘導する<b>誘導部分グラフ</b>（induced subgraph）といい、<InlineMath math="G[V']" /> と書く。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで記号 <InlineMath math="\subset" /> は、両辺が等しい場合も含みます。</p>

            <ContentBox type="example" title="Example 1.3-2 (完全グラフの部分グラフ)">
                <p><InlineMath math="K_4" /> の頂点を <InlineMath math="1, 2, 3, 4" /> とする。<InlineMath math="G[\{1, 2, 3\}]" /> は3辺すべてを含むので <InlineMath math="K_3" /> である。一方、頂点 <InlineMath math="1, 2, 3" /> と辺 <InlineMath math="12, 23" /> だけを取り出したグラフは、部分グラフではあるが、辺 <InlineMath math="13" /> を欠くので誘導部分グラフではない。</p>
            </ContentBox>

            <p className="leading-relaxed">頂点 <InlineMath math="v" /> とそれに接続する辺をすべて取り除いたグラフを <InlineMath math="G - v" />、辺 <InlineMath math="e" /> だけを取り除いたグラフを <InlineMath math="G - e" /> と書きます。<InlineMath math="G - v" /> は誘導部分グラフですが、<InlineMath math="G - e" /> はそうではありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グラフの和と直積</h2>

            <p className="leading-relaxed">2つのグラフを並べて1つのグラフと見るのが、最も単純な合わせ方です。</p>

            <ContentBox type="definition" title="Definition 1.3-3 (グラフの和)">
                <p>頂点集合が交わらない <InlineMath math="G_1 = (V_1, E_1)" /> と <InlineMath math="G_2 = (V_2, E_2)" /> に対し、次のグラフを <InlineMath math="G_1" /> と <InlineMath math="G_2" /> の<b>和</b>（disjoint union、直和）という。</p>
                <BlockMath math="G_1 \cup G_2 = (V_1 \cup V_2, E_1 \cup E_2)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (2つの三角形)">
                <p><InlineMath math="K_3 \cup K_3" /> は、6頂点6辺で、全頂点の次数が <InlineMath math="2" /> のグラフである。一方の三角形の頂点と他方の頂点を結ぶ辺はない。</p>
            </ContentBox>

            <p className="leading-relaxed">もう一つの重要な合わせ方は、座標を2つ持つ頂点を作るものです。</p>

            <ContentBox type="definition" title="Definition 1.3-4 (グラフの直積)">
                <p><InlineMath math="G_1 = (V_1, E_1)" /> と <InlineMath math="G_2 = (V_2, E_2)" /> の<b>直積</b>（Cartesian product、デカルト積）<InlineMath math="G_1 \times G_2" /> とは、頂点集合が <InlineMath math="V_1 \times V_2" /> で、<InlineMath math="(u_1, u_2)" /> と <InlineMath math="(v_1, v_2)" /> が次のどちらかをみたすとき隣接するグラフである。</p>
                <p className="mt-2">(1) <InlineMath math="u_1 = v_1" /> かつ <InlineMath math="u_2 v_2 \in E_2" /></p>
                <p className="mt-2">(2) <InlineMath math="u_2 = v_2" /> かつ <InlineMath math="u_1 v_1 \in E_1" /></p>
                <p className="mt-2">このグラフは <InlineMath math="G_1 \square G_2" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (四角形と立方体)">
                <p><InlineMath math="K_2" /> の頂点を <InlineMath math="0, 1" /> とする。<InlineMath math="K_2 \times K_2" /> の頂点は <InlineMath math="(0,0), (0,1), (1,0), (1,1)" /> の4個で、座標が1か所だけ違う組が隣接する。辺は4本で、<InlineMath math="(0,0), (0,1), (1,1), (1,0)" /> と一周するので <InlineMath math="C_4" /> と同型である。さらに <InlineMath math="K_2" /> を掛けると、8頂点12辺の立方体の辺のグラフになる。</p>
            </ContentBox>

            <Figure label="Figure 1.3-2" caption={<><InlineMath math="K_2 \times K_2" /> は四角形、もう一度 <InlineMath math="K_2" /> を掛けると立方体のグラフになる</>}>
                <FigA1f />
            </Figure>

            <p className="leading-relaxed"><InlineMath math="K_2" /> を <InlineMath math="d" /> 回掛けて得られるグラフを <InlineMath math="d" /> 次元の<b>超立方体グラフ</b>（hypercube graph）といいます。長さ <InlineMath math="d" /> の <InlineMath math="0, 1" /> の列を頂点とし、1か所だけ異なる列どうしを結んだグラフです。通信ネットワークの結線の型として使われます。</p>

            <ContentBox type="remark" title="補グラフが活躍する場面">
                <p>6人が集まれば、互いに知り合いの3人組か、互いに知らない3人組が必ずいます。これは、6頂点のどんなグラフ <InlineMath math="G" /> についても、<InlineMath math="G" /> か <InlineMath math="\overline{G}" /> が三角形を含むという主張です。このように、グラフと補グラフを同時に考える問題は、組合せ論で大きな分野になっています。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで定義した操作は、以降の章の証明で繰り返し使います。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>補グラフは、隣接と非隣接を入れ替えたグラフである</li>
                    <li>部分グラフは頂点と辺の一部、誘導部分グラフは選んだ頂点の間の辺をすべて含むもの</li>
                    <li>グラフの和は2つのグラフを並べたものである</li>
                    <li>直積は、片方の座標を辺に沿って動かすときに隣接する</li>
                </ul>
            </ContentBox>
        </section>
    );
}
