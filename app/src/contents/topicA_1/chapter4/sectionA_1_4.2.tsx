import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1p } from '../figures/Figures';

export default function SpanningTrees() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">道路網の中から、すべての町を結んだまま、除いても困らない道路を取り除いていくと、最後には骨組みだけが残ります。この骨組みは木の形をしています。</p>

            <p className="leading-relaxed">グラフの全頂点を含む木を全域木といいます。連結なグラフには必ず全域木があり、大きなグラフを調べるときの土台になります。</p>

            <p className="leading-relaxed">この節では、存在を示したあと、全域木を実際に作る2つの探索方法を紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全域木の存在</h2>

            <p className="leading-relaxed">まず、言葉を定めます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (全域木)">
                <p><InlineMath math="G" /> の部分グラフで、<InlineMath math="G" /> のすべての頂点を含む木を、<InlineMath math="G" /> の<b>全域木</b>（spanning tree、全張木）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (四角形の全域木)">
                <p><InlineMath math="C_4" /> は辺が <InlineMath math="4" /> 本で、全域木の辺は <InlineMath math="3" /> 本である。どの1辺を除いても道 <InlineMath math="P_4" /> になるので、全域木は <InlineMath math="4" /> 個ある。</p>
            </ContentBox>

            <p className="leading-relaxed">全域木が見つからないグラフがあるかどうかは、連結性だけで決まります。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (全域木の存在)">
                <p>連結グラフは全域木を持つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> が閉路を含むなら、閉路上の辺は橋でないので、除いても連結なままである。辺は有限本なので、この操作を繰り返すと閉路のない連結グラフになる。頂点は除いていないので、これは全域木である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理の系として、<InlineMath math="n" /> 頂点の連結グラフの辺は <InlineMath math="n - 1" /> 本以上あることが分かります。全域木の辺がすでに <InlineMath math="n - 1" /> 本だからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">探索による構成</h2>

            <p className="leading-relaxed">頂点を順に訪ねながら、初めて到達した辺を記録していくと全域木が得られます。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (幅優先探索と深さ優先探索)">
                <p>出発点から始め、訪問済みの頂点に隣接する未訪問の頂点を1つずつ訪問し、そのときに使った辺を記録する。近い順に、先に訪問した頂点の隣から調べる方法を<b>幅優先探索</b>（breadth-first search、<b>BFS</b>）という。最後に訪問した頂点の隣を優先して進み、行き止まりになれば戻る方法を<b>深さ優先探索</b>（depth-first search、<b>DFS</b>）という。記録した辺の全体を、それぞれ <b>BFS 木</b>、<b>DFS 木</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (完全グラフの2つの木)">
                <p><InlineMath math="K_4" /> で頂点 <InlineMath math="1" /> から始める。BFS は <InlineMath math="1" /> の隣の <InlineMath math="2, 3, 4" /> をすべて先に訪問するので、BFS 木の辺は <InlineMath math="12, 13, 14" /> で星になる。DFS は <InlineMath math="1" /> から <InlineMath math="2" />、<InlineMath math="2" /> から <InlineMath math="3" />、<InlineMath math="3" /> から <InlineMath math="4" /> と奥へ進むので、DFS 木の辺は <InlineMath math="12, 23, 34" /> で道になる。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<><InlineMath math="K_4" /> を頂点 <InlineMath math="1" /> から探索した BFS 木（左）と DFS 木（右）。青い辺が記録した辺</>}>
                <FigA1p />
            </Figure>

            <p className="leading-relaxed">連結なグラフでは、どちらの探索もすべての頂点を訪問します。訪問していない頂点が残るなら、訪問済みの頂点と隣接するものがあり、探索は止まらないからです。記録した辺は新しい頂点を1つずつ増やすので閉路を作らず、全域木になります。</p>

            <p className="leading-relaxed">BFS 木には、出発点から各頂点への木の中の道が、<InlineMath math="G" /> の最短路になるという性質があります。二部グラフの判定で距離の偶奇を調べたのは、この性質を使っていたことになります。</p>

            <ContentBox type="example" title="Example 4.2-3 (全域木の個数)">
                <p><InlineMath math="K_3" /> の全域木は、3辺のうち2辺を選んだもので <InlineMath math="3" /> 個ある。<InlineMath math="K_4" /> では、6辺から3辺を選ぶ <InlineMath math="20" /> 通りのうち、三角形になる <InlineMath math="4" /> 通りを除いた <InlineMath math="16" /> 個が全域木である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="K_3" /> で <InlineMath math="3" /> 個、<InlineMath math="K_4" /> で <InlineMath math="16" /> 個という数には規則があります。次の節で、その一般式を求めます。</p>

            <ContentBox type="remark" title="全域木の数え方">
                <p>全域木の個数は、グラフから作る行列の行列式で計算できます。これを行列木定理といいます。固有値の章でラプラシアン行列を導入したあとで証明します。</p>
            </ContentBox>

            <p className="leading-relaxed">全域木は、1つのグラフに非常にたくさんあることが普通です。目的に応じて、どの全域木を選ぶかが問題になります。出発点からの距離を短くしたければ BFS 木、深く一本道に近い形が便利なら DFS 木を使います。</p>

            <p className="leading-relaxed">次の節では、完全グラフの全域木の個数を、木を数の列に変換することで数えます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>全頂点を含む木を全域木という</li>
                    <li>連結グラフは全域木を持ち、辺は <InlineMath math="n - 1" /> 本以上ある</li>
                    <li>BFS と DFS は、訪問の順番が違う全域木を作る</li>
                    <li>BFS 木の道は、出発点からの最短路である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
