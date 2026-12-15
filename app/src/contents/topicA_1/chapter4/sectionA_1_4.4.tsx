import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1r } from '../figures/Figures';

export default function MinimumSpanningTreeKruskal() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">町を電線で結ぶ工事を考えます。どの2つの町の間にも、工事費の見積もりがあります。すべての町がつながるようにして、総費用を最も小さくするには、どの区間を工事すればよいでしょうか。</p>

            <p className="leading-relaxed">答えは全域木の形になります。閉路があれば、その中の1区間を省いても全体はつながったままで、費用が減るからです。</p>

            <p className="leading-relaxed">全域木をすべて調べるのは、数が多すぎて現実的ではありません。この節では、安い辺から順に選ぶだけで最適な答えが得られることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小全域木</h2>

            <p className="leading-relaxed">辺に数を対応させます。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (重み付きグラフと最小全域木)">
                <p>各辺 <InlineMath math="e" /> に実数 <InlineMath math="w(e)" /> を割り当てたグラフを<b>重み付きグラフ</b>（weighted graph、ネットワーク）といい、<InlineMath math="w(e)" /> を辺の<b>重み</b>という。連結な重み付きグラフの全域木 <InlineMath math="T" /> のうち、次の値 <InlineMath math="w(T)" /> が最小のものを<b>最小全域木</b>（minimum spanning tree、<b>MST</b>）という。</p>
                <BlockMath math="w(T) = \sum_{e \in T} w(e)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (5頂点のグラフ)">
                <p>頂点 <InlineMath math="a, b, c, d, e" /> に、重み <InlineMath math="ab = 4" />、<InlineMath math="ac = 1" />、<InlineMath math="bc = 3" />、<InlineMath math="bd = 2" />、<InlineMath math="cd = 5" />、<InlineMath math="ce = 6" />、<InlineMath math="de = 7" /> の辺があるとする。全域木 <InlineMath math="\{ac, bc, bd, ce\}" /> の重みは <InlineMath math="1 + 3 + 2 + 6 = 12" /> である。以下で、これが最小であることを確かめる。</p>
            </ContentBox>

            <p className="leading-relaxed">最小全域木の性質は、頂点を2組に分けるときに見えます。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (カットの性質)">
                <p><InlineMath math="F" /> は、ある最小全域木に含まれる辺の集合とする。頂点を2組 <InlineMath math="S" /> と <InlineMath math="V - S" /> に分け、<InlineMath math="F" /> の辺はこの2組を横切らないとする。2組を横切る辺のうち重みが最小のものを <InlineMath math="e" /> とすると、<InlineMath math="F" /> に <InlineMath math="e" /> を加えた集合も、ある最小全域木に含まれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> を含む最小全域木を <InlineMath math="T" /> とする。<InlineMath math="e \in T" /> なら示すことはない。<InlineMath math="e \notin T" /> なら、<InlineMath math="T" /> に <InlineMath math="e" /> を加えると閉路ができる。<InlineMath math="e" /> は <InlineMath math="S" /> と <InlineMath math="V - S" /> を横切るので、閉路には他にも横切る辺 <InlineMath math="f" /> がある。<InlineMath math="T" /> から <InlineMath math="f" /> を除き <InlineMath math="e" /> を加えた <InlineMath math="T'" /> は、<InlineMath math="n - 1" /> 本の辺を持つ連結グラフなので全域木である。<InlineMath math="e" /> の最小性から <InlineMath math="w(e) \leq w(f)" /> なので <InlineMath math="w(T') \leq w(T)" /> であり、<InlineMath math="T'" /> も最小全域木である。<InlineMath math="F" /> の辺は横切らないので <InlineMath math="f \notin F" /> であり、<InlineMath math="T'" /> は <InlineMath math="F" /> と <InlineMath math="e" /> を含む。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クラスカル法</h2>

            <p className="leading-relaxed">安い辺から順に、閉路を作らない限り採用するという方法を考えます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (クラスカル法の正しさ)">
                <p>連結な重み付きグラフの辺を重みの小さい順に調べ、すでに選んだ辺と合わせて閉路ができないものを選んでいくと、最後に選ばれた辺の全体は最小全域木である。この手順を<b>クラスカル法</b>（Kruskal algorithm）という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>選んだ辺の全体 <InlineMath math="F" /> が、ある最小全域木に含まれることを、選ぶ順の帰納法で示す。最初の空集合は明らかである。次に辺 <InlineMath math="e = uv" /> を選ぶとき、<InlineMath math="S" /> を <InlineMath math="F" /> の辺だけで <InlineMath math="u" /> から到達できる頂点の全体とする。<InlineMath math="e" /> は閉路を作らないので <InlineMath math="v \notin S" /> である。<InlineMath math="F" /> の辺は <InlineMath math="S" /> と外側を横切らない。横切る辺で <InlineMath math="e" /> より軽いものは、調べた時点で閉路を作らないのに採用されなかったことになるので存在しない。よって <InlineMath math="e" /> は横切る辺のうちで最小であり、カットの性質から <InlineMath math="F" /> と <InlineMath math="e" /> を含む最小全域木がある。</p>
                <p className="mt-2">手順が終わったとき、<InlineMath math="F" /> が非連結なら、成分の間を結ぶ <InlineMath math="G" /> の辺は閉路を作らないので選ばれているはずである。よって <InlineMath math="F" /> は全域木であり、最小全域木に含まれるので、それ自身が最小全域木である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>5頂点の重み付きグラフ。青い辺がクラスカル法で選ばれる最小全域木</>}>
                <FigA1r />
            </Figure>

            <ContentBox type="example" title="Example 4.4-2 (クラスカル法の実行)">
                <p>上の5頂点のグラフで、辺を重み順に調べる。<InlineMath math="ac = 1" />、<InlineMath math="bd = 2" />、<InlineMath math="bc = 3" /> は採用する。<InlineMath math="ab = 4" /> は閉路 <InlineMath math="abc" /> を、<InlineMath math="cd = 5" /> は閉路 <InlineMath math="bcd" /> を作るので棄てる。<InlineMath math="ce = 6" /> を採用すると辺は <InlineMath math="4" /> 本になり、完成である。重みは <InlineMath math="12" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">目先で最もよいものを選び続ける方法を<b>貪欲法</b>（greedy algorithm）といいます。一般には最適な答えが得られるとは限りませんが、最小全域木では正しく働きます。</p>

            <ContentBox type="remark" title="重みが同じ辺があるとき">
                <p>重みがすべて異なれば、最小全域木はただ1つです。同じ重みの辺があると、最小全域木が複数できることがありますが、クラスカル法はそのうちの1つを返します。どれも重みの総和は同じです。</p>
            </ContentBox>

            <p className="leading-relaxed">重みは費用に限らず、距離や時間と読み替えることもできます。</p>

            <p className="leading-relaxed">カットの性質は、最小全域木の理論の中心にある考え方です。ある分け方に対して最も安い渡り方は、後悔せずに選んでよいという主張です。クラスカル法も次の節の方法も、この性質を繰り返し使っているにすぎません。</p>

            <p className="leading-relaxed">最小全域木は、通信網や電力網の設計だけでなく、データの分類にも使われます。点の間の距離を重みにして最小全域木を作り、長い辺を切ると、近い点どうしの塊が得られます。これは単連結法と呼ばれる分類の方法と同じものです。</p>

            <p className="leading-relaxed">次の節では、同じ問題を別の順番で解く方法を調べます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>重みの和が最小の全域木を最小全域木という</li>
                    <li>分割を横切る最小の辺は、最小全域木に入れてよい</li>
                    <li>クラスカル法は、軽い順に閉路を作らない辺を選ぶ</li>
                </ul>
            </ContentBox>
        </section>
    );
}
