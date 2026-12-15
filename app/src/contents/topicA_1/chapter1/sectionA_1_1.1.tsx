import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1a, FigA1b } from '../figures/Figures';

export default function GraphDefinitionAndTypes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">鉄道の路線図を思い浮かべてください。乗り換えを調べるときに大切なのは、どの駅とどの駅がつながっているかであり、線路の曲がり方や駅の間の距離ではありません。友人関係、電気回路の配線、化学の構造式も同じように、「もの」と「ものどうしの結びつき」だけで多くのことが説明できます。</p>

            <p className="leading-relaxed">この結びつきの構造だけを取り出した数学の対象が<b>グラフ</b>（graph）です。関数のグラフとは別のものなので注意してください。この章では、まずグラフとは何かを定め、紙に描いた図に頼らずに扱えるようにします。</p>

            <p className="leading-relaxed">最初の節では、定義と、その代表的な変種、そして行列による表し方を紹介します。以下の章で繰り返し使う言葉が多く出てきますので、具体例と合わせて確認してください。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グラフの定義</h2>

            <p className="leading-relaxed">グラフは、点の集まりと、点どうしを結ぶ線の集まりから成ります。線の形には意味を持たせないので、定義は集合の言葉だけで書けます。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (グラフ)">
                <p>有限集合 <InlineMath math="V" /> と、<InlineMath math="V" /> の2つの元を組にしたものの集まり <InlineMath math="E" /> の組を<b>グラフ</b>（graph）といい、次のように書く。</p>
                <BlockMath math="G = (V, E)" />
                <p className="mt-2"><InlineMath math="V" /> の元を<b>頂点</b>（vertex、節点、点）、<InlineMath math="E" /> の元を<b>辺</b>（edge、枝、線）という。辺が順序を区別しない組 <InlineMath math="\{u, v\}" /> であるものを<b>無向グラフ</b>（undirected graph）、順序を区別する組 <InlineMath math="(u, v)" /> であるものを<b>有向グラフ</b>（directed graph、digraph）という。辺 <InlineMath math="\{u, v\}" /> は <InlineMath math="uv" /> とも書き、<InlineMath math="u" /> と <InlineMath math="v" /> を<b>端点</b>という。<InlineMath math="uv" /> が辺であるとき、<InlineMath math="u" /> と <InlineMath math="v" /> は<b>隣接する</b>という。<InlineMath math="G" /> の頂点集合と辺集合は <InlineMath math="V(G)" />、<InlineMath math="E(G)" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (頂点3個のグラフ)">
                <p><InlineMath math="V = \{a, b, c\}" /> とする。<InlineMath math="E = \{ab, bc\}" /> とすると、3つの頂点が一列に並んだグラフになる。これを<b>道グラフ</b> <InlineMath math="P_3" /> という。<InlineMath math="E = \{ab, bc, ca\}" /> とすると、どの2頂点も隣接するグラフになる。<InlineMath math="n" /> 個の頂点のどの2つも隣接するグラフを<b>完全グラフ</b>（complete graph）といい、<InlineMath math="K_n" /> と書く。2番目のグラフは <InlineMath math="K_3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">図に描くときは、頂点を点、辺を点どうしを結ぶ線にします。点の置き場所は自由で、置き方を変えても同じグラフです。</p>

            <Figure label="Figure 1.1-1" caption={<>道グラフ <InlineMath math="P_3" />（左）と完全グラフ <InlineMath math="K_3" />（右）</>}>
                <FigA1a />
            </Figure>

            <p className="leading-relaxed">定義の <InlineMath math="E" /> は集合なので、同じ辺を2回含むことはできず、頂点を自分自身と結ぶ辺もありません。しかし応用では、この2つを許したい場面があります。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (単純グラフと多重グラフ)">
                <p>端点が同じ辺（<InlineMath math="u" /> と <InlineMath math="u" /> を結ぶ辺）を<b>ループ</b>（loop、自己ループ）、同じ2頂点を結ぶ2本以上の辺を<b>多重辺</b>（multiple edges、平行辺）という。多重辺やループを許したものを<b>多重グラフ</b>（multigraph）といい、どちらも持たないグラフを<b>単純グラフ</b>（simple graph）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (ケーニヒスベルクの橋)">
                <p>18世紀のケーニヒスベルクには、川で分けられた4つの陸地 <InlineMath math="A, B, C, D" /> を結ぶ7本の橋があった。<InlineMath math="A" /> と <InlineMath math="B" /> の間に2本、<InlineMath math="A" /> と <InlineMath math="C" /> の間に2本、<InlineMath math="A" /> と <InlineMath math="D" />、<InlineMath math="B" /> と <InlineMath math="D" />、<InlineMath math="C" /> と <InlineMath math="D" /> の間に1本ずつである。陸地を頂点、橋を辺とすると、4頂点7辺の多重グラフになる。</p>
            </ContentBox>

            <Figure label="Figure 1.1-2" caption={<>ケーニヒスベルクの橋の多重グラフ。4つの陸地が頂点、7本の橋が辺</>}>
                <FigA1b />
            </Figure>

            <p className="leading-relaxed">「すべての橋をちょうど1回ずつ渡る散歩道はあるか」という問いは、オイラーが解いたことで知られ、グラフ理論の出発点とされています。答えは Chapter 5 で与えます。</p>

            <p className="leading-relaxed">以下では、特に断らない限り、グラフは有限個の頂点を持つ単純な無向グラフを指し、頂点集合は空でないとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列による表現</h2>

            <p className="leading-relaxed">図は人間には分かりやすいものの、計算機に渡したり、計算で性質を調べたりするには向きません。頂点に番号を付けて、結びつきを数の表にします。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (隣接行列)">
                <p>頂点を <InlineMath math="v_1, \dots, v_n" /> とする。次の成分を持つ <InlineMath math="n" /> 次正方行列 <InlineMath math="A = (a_{ij})" /> を <InlineMath math="G" /> の<b>隣接行列</b>（adjacency matrix）という。</p>
                <BlockMath math="a_{ij} = \begin{cases} 1 & (v_i v_j \in E) \\ 0 & (\text{それ以外}) \end{cases}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (完全グラフの隣接行列)">
                <p><InlineMath math="K_3" /> の隣接行列は次の行列である。</p>
                <BlockMath math="A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}" />
                <p className="mt-2">どの行の和も <InlineMath math="2" /> で、これは各頂点から出ている辺の本数に等しい。<InlineMath math="v_i v_j" /> が辺であることと <InlineMath math="v_j v_i" /> が辺であることは同じなので、<InlineMath math="A = A^{T}" /> が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">隣接行列は頂点どうしの関係を表します。辺の側から見た表し方もあります。</p>

            <ContentBox type="definition" title="Definition 1.1-4 (接続行列)">
                <p>頂点を <InlineMath math="v_1, \dots, v_n" />、辺を <InlineMath math="e_1, \dots, e_m" /> とする。<InlineMath math="v_i" /> が <InlineMath math="e_j" /> の端点のとき <InlineMath math="b_{ij} = 1" />、そうでないとき <InlineMath math="b_{ij} = 0" /> とした <InlineMath math="n \times m" /> 行列 <InlineMath math="B = (b_{ij})" /> を<b>接続行列</b>（incidence matrix）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (道グラフの接続行列)">
                <p><InlineMath math="P_3" /> の辺を <InlineMath math="e_1 = v_1 v_2" />、<InlineMath math="e_2 = v_2 v_3" /> とすると、接続行列は次の行列である。</p>
                <BlockMath math="B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 0 & 1 \end{pmatrix}" />
                <p className="mt-2">どの列にも <InlineMath math="1" /> がちょうど2個あり、辺の端点が2つであることに対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">行列の成分を掛けて足すと、グラフの上の道のりを数えることができます。次の定理は、その最も基本的な例です。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (歩道の数え上げ)">
                <p><InlineMath math="A" /> を <InlineMath math="G" /> の隣接行列、<InlineMath math="k \geq 1" /> とする。<InlineMath math="v_i" /> から出発して辺を <InlineMath math="k" /> 回たどり <InlineMath math="v_j" /> に着く頂点の列の個数は、<InlineMath math="A^k" /> の <InlineMath math="(i, j)" /> 成分に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で示す。<InlineMath math="k = 1" /> では、個数は <InlineMath math="v_i v_j" /> が辺なら <InlineMath math="1" />、そうでなければ <InlineMath math="0" /> なので <InlineMath math="a_{ij}" /> に一致する。<InlineMath math="k" /> で正しいとする。<InlineMath math="k+1" /> 回で <InlineMath math="v_i" /> から <InlineMath math="v_j" /> に着く列は、最後の直前の頂点 <InlineMath math="v_l" /> で分類でき、<InlineMath math="v_i" /> から <InlineMath math="v_l" /> までの <InlineMath math="k" /> 回の列と辺 <InlineMath math="v_l v_j" /> に分かれる。帰納法の仮定から、その総数は次の式になる。</p>
                <BlockMath math="\sum_{l=1}^{n} (A^k)_{il} \, a_{lj} = (A^{k+1})_{ij}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">たとえば <InlineMath math="K_3" /> では <InlineMath math="A^2" /> の対角成分が <InlineMath math="2" /> になります。ある頂点を出て2回で戻る道筋が、隣の2頂点を経由する2通りあるということです。</p>

            <p className="leading-relaxed">行列は頂点の番号の付け方で見かけが変わります。同じグラフを同じものと認識する方法は、次の節で考えます。</p>

            <ContentBox type="remark" title="行列で表すことの利点">
                <p>隣接行列は実対称行列なので、固有値がすべて実数になるなど、線形代数の強い結果がそのまま使えます。固有値からグラフの性質を読み取る理論は、この科目の最後の章で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、グラフを扱うための言葉がそろいました。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>グラフは頂点の集合と辺の集合の組で、辺の向きの有無で有向と無向に分かれる</li>
                    <li>ループと多重辺を持たないグラフを単純グラフという</li>
                    <li>隣接行列と接続行列でグラフを数の表として表せる</li>
                    <li>隣接行列の <InlineMath math="k" /> 乗の成分は、長さ <InlineMath math="k" /> の歩き方の本数を与える</li>
                </ul>
            </ContentBox>
        </section>
    );
}
