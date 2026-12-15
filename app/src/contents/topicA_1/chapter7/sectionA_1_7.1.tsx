import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1cc } from '../figures/Figures';

export default function VertexColoring() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">大学で試験の日程を組むとします。同じ学生が受ける2つの科目は、同じ時間帯にできません。科目を頂点にして、同時にできない組を辺で結ぶと、問題は「隣り合う頂点が違う色になるように塗る」ことになります。色が時間帯にあたります。</p>

            <p className="leading-relaxed">できるだけ少ない時間帯で済ませたい、というのが彩色の問題です。携帯電話の基地局への周波数の割り当てや、コンパイラのレジスタ割り当ても、同じ形をしています。</p>

            <p className="leading-relaxed">この節では基本の言葉を定め、最も簡単な2色の場合を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">彩色と彩色数</h2>

            <p className="leading-relaxed">色は番号で表します。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (頂点彩色)">
                <p>写像 <InlineMath math="c : V \to \{1, 2, \dots, k\}" /> で、すべての辺 <InlineMath math="uv" /> について <InlineMath math="c(u) \neq c(v)" /> となるものを、<InlineMath math="G" /> の <b><InlineMath math="k" /> 彩色</b>（<InlineMath math="k" />-coloring、頂点彩色）という。<InlineMath math="k" /> 彩色があるとき、<InlineMath math="G" /> は <b><InlineMath math="k" /> 彩色可能</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (4頂点の輪の彩色)">
                <p><InlineMath math="C_4" /> の頂点を順に <InlineMath math="1, 2, 3, 4" /> とする。<InlineMath math="c(1) = c(3) = 1" />、<InlineMath math="c(2) = c(4) = 2" /> とすると、どの辺の両端も色が違うので、<InlineMath math="2" /> 彩色である。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ色の頂点の間には辺がありません。辺で結ばれない頂点の集合を<b>独立集合</b>といいます。<InlineMath math="k" /> 彩色は、頂点を <InlineMath math="k" /> 個の独立集合に分けることと同じです。</p>

            <p className="leading-relaxed">使う色の数の最小値が、この章の主な対象です。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (彩色数)">
                <p><InlineMath math="G" /> が <InlineMath math="k" /> 彩色可能となる最小の <InlineMath math="k" /> を <InlineMath math="G" /> の<b>彩色数</b>（chromatic number）といい、<InlineMath math="\chi(G)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (完全グラフと奇数の輪)">
                <p><InlineMath math="K_n" /> ではどの2頂点も隣接するので <InlineMath math="n" /> 色が必要で、<InlineMath math="\chi(K_n) = n" /> である。<InlineMath math="C_5" /> は、2色を交互に塗ると最後の頂点が同じ色の頂点と隣接するので2色では足りず、3色目を使えば塗れる。よって <InlineMath math="\chi(C_5) = 3" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<><InlineMath math="C_5" /> の <InlineMath math="3" /> 彩色。2色では最後の1頂点が塗れない</>}>
                <FigA1cc />
            </Figure>

            <p className="leading-relaxed">彩色数を求めるには、2つのことを示す必要があります。<InlineMath math="k" /> 色で塗れること（実際に塗ってみせる）と、<InlineMath math="k - 1" /> 色では塗れないことです。後者の方が一般に難しくなります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2彩色と二部グラフ</h2>

            <p className="leading-relaxed">2色で塗れるグラフは、すでに調べたグラフです。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (彩色数が2のグラフ)">
                <p>辺を持つグラフ <InlineMath math="G" /> について、<InlineMath math="\chi(G) = 2" /> であることと <InlineMath math="G" /> が二部グラフであることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>辺があるので <InlineMath math="\chi(G) \geq 2" /> である。<InlineMath math="2" /> 彩色があれば、色 <InlineMath math="1" /> の頂点を <InlineMath math="X" />、色 <InlineMath math="2" /> の頂点を <InlineMath math="Y" /> とすると、すべての辺は <InlineMath math="X" /> と <InlineMath math="Y" /> を結ぶ。逆に二部グラフ <InlineMath math="(X, Y, E)" /> では、<InlineMath math="X" /> を色 <InlineMath math="1" />、<InlineMath math="Y" /> を色 <InlineMath math="2" /> で塗れば <InlineMath math="2" /> 彩色になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">二部グラフは奇閉路のないグラフだったので、次が分かります。辺を持つグラフの彩色数が <InlineMath math="3" /> 以上であることと、奇閉路があることは同値です。</p>

            <ContentBox type="example" title="Example 7.1-3 (偶数と奇数の輪)">
                <p>偶数長の輪 <InlineMath math="C_6" /> は二部グラフで <InlineMath math="\chi = 2" />、奇数長の輪 <InlineMath math="C_5" /> は二部グラフでないので <InlineMath math="\chi \geq 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">2色で塗れるかは、近い順に色を交互に塗れば判定できました。ところが3色になると、事情は一変します。</p>

            <ContentBox type="remark" title="3色問題の難しさ">
                <p>与えられたグラフが3色で塗れるかを判定する問題は NP 完全であり、平面グラフに限っても同じです。2色と3色の間に、計算の難しさの大きな境目があります。</p>
            </ContentBox>

            <p className="leading-relaxed">彩色の問題では、色そのものに意味はありません。重要なのは、どの頂点が同じ色になるかという分け方だけです。</p>

            <p className="leading-relaxed">次の節では、彩色数を次数で上から、クリークの大きさで下から評価します。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>隣接する頂点が異なる色になる塗り方を彩色という</li>
                    <li>必要な色の最小の個数が彩色数である</li>
                    <li>同じ色の頂点の集合は独立集合である</li>
                    <li><InlineMath math="\chi(G) = 2" /> は、辺のある二部グラフと同値である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
