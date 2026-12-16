import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1g } from '../figures/Figures';

export default function DegreeAndHandshaking() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">グラフについて最初に数えたくなる量は、各頂点から何本の辺が出ているかです。通信網なら各拠点の回線の数、人間関係なら各人の知り合いの数にあたります。</p>

            <p className="leading-relaxed">個々の次数は自由に決められるように見えますが、全体では強い制約があります。たとえば、奇数人の知り合いを持つ人は、世の中に必ず偶数人います。</p>

            <p className="leading-relaxed">この節では、その理由となる握手補題を証明し、次数がすべて等しいグラフの例を見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次数の定義</h2>

            <p className="leading-relaxed">次数の最大値と最小値には、よく使う記号があります。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (次数)">
                <p>頂点 <InlineMath math="v" /> に接続する辺の本数を <InlineMath math="v" /> の<b>次数</b>（degree、価数）といい、<InlineMath math="\deg(v)" /> または <InlineMath math="d(v)" /> と書く。<InlineMath math="G" /> の次数の最大値と最小値を次の記号で表し、それぞれ<b>最大次数</b>、<b>最小次数</b>という。</p>
                <BlockMath math="\begin{aligned} \Delta(G) &= \max_{v \in V} \deg(v), \\ \delta(G) &= \min_{v \in V} \deg(v) \end{aligned}" />
                <p className="mt-2">次数 <InlineMath math="0" /> の頂点を<b>孤立点</b>という。多重グラフでは、ループは次数に <InlineMath math="2" /> を加えるものと数える。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (次数の計算)">
                <p>辺が <InlineMath math="12, 23, 31, 34" /> のグラフでは、次数は順に <InlineMath math="2, 2, 3, 1" /> である。よって <InlineMath math="\Delta = 3" />、<InlineMath math="\delta = 1" /> で、次数の和は <InlineMath math="8" />、辺は <InlineMath math="4" /> 本である。</p>
            </ContentBox>

            <p className="leading-relaxed">すべての頂点が同じ次数を持つグラフは、特に扱いやすく、また重要な例が多くあります。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (正則グラフ)">
                <p>すべての頂点の次数が <InlineMath math="k" /> であるグラフを <b><InlineMath math="k" /> 正則グラフ</b>（<InlineMath math="k" />-regular graph）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (代表的な正則グラフ)">
                <p><InlineMath math="K_n" /> は <InlineMath math="(n-1)" /> 正則、<InlineMath math="C_n" />（<InlineMath math="n \geq 3" />）は <InlineMath math="2" /> 正則である。<InlineMath math="5" /> 個の文字 <InlineMath math="1, \dots, 5" /> から2個を選んでできる <InlineMath math="10" /> 個の組を頂点とし、共通の文字を持たない2組を結んだグラフを<b>ペテルセングラフ</b>（Petersen graph）という。たとえば <InlineMath math="\{1,2\}" /> に隣接するのは <InlineMath math="\{3,4\}, \{3,5\}, \{4,5\}" /> なので、これは <InlineMath math="3" /> 正則である。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>ペテルセングラフ。各頂点の2文字は選んだ組を表し、共通の文字のない組が隣接する</>}>
                <FigA1g />
            </Figure>

            <p className="leading-relaxed">ペテルセングラフは10頂点の小さなグラフですが、多くの予想の反例として現れます。これからの章でも何度も登場します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">握手補題</h2>

            <p className="leading-relaxed">宴会で握手をした回数を全員分足すと、握手の総回数のちょうど2倍になります。グラフでも同じことが成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (握手補題)">
                <p>グラフ <InlineMath math="G = (V, E)" /> について、次が成り立つ。</p>
                <BlockMath math="\sum_{v \in V} \deg(v) = 2 |E|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>頂点 <InlineMath math="v" /> と、<InlineMath math="v" /> を端点に持つ辺 <InlineMath math="e" /> の組 <InlineMath math="(v, e)" /> の個数を2通りに数える。頂点ごとに数えると、<InlineMath math="v" /> を含む組は <InlineMath math="\deg(v)" /> 個なので、総数は左辺である。辺ごとに数えると、各辺は端点を2つ持つので、総数は <InlineMath math="2|E|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1つの対象を2通りに数えるこの方法は、組合せの議論の基本です。直ちに次の系が得られます。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (奇数次の頂点の個数)">
                <p>次数が奇数の頂点の個数は偶数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>握手補題より、次数の総和は偶数である。次数が偶数の頂点の次数の和は偶数なので、次数が奇数の頂点の次数の和も偶数である。奇数を足した和が偶数になるのは、足す個数が偶数のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この系は、ある条件のグラフが存在しないことを示すのに使えます。</p>

            <ContentBox type="example" title="Example 1.4-3 (正則グラフの存在)">
                <p><InlineMath math="n" /> 頂点の <InlineMath math="3" /> 正則グラフでは、握手補題より <InlineMath math="3n = 2|E|" /> なので、<InlineMath math="n" /> は偶数で <InlineMath math="|E| = 3n/2" /> となる。したがって <InlineMath math="5" /> 頂点の <InlineMath math="3" /> 正則グラフは存在しない。一方、<InlineMath math="n = 4" /> では <InlineMath math="K_4" />、<InlineMath math="n = 6" /> では辺が <InlineMath math="9" /> 本の例がある。</p>
            </ContentBox>

            <p className="leading-relaxed">握手補題は短い定理ですが、後の章で、葉の存在やオイラー路の条件、平面グラフの性質を導くたびに使います。</p>

            <ContentBox type="remark" title="次数列として実現できる条件">
                <p>与えられた数の列を次数列に持つ単純グラフがあるためには、和が偶数であることが必要です。しかし十分ではありません。たとえば列 <InlineMath math="(1, 3, 3, 3)" /> は和が偶数ですが、次数 <InlineMath math="3" /> の頂点は他の3頂点すべてと隣接するため、次数 <InlineMath math="1" /> の頂点が作れません。必要十分条件は、エルデシュとガライの定理として知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">次数はグラフの情報のうち、最も手軽に調べられるものです。全体を知らなくても、各頂点の周りを見るだけで分かります。それでも握手補題のように、全体についての結論が引き出せる点に注目してください。</p>

            <p className="leading-relaxed">次の章では、辺を次々にたどる歩き方を考え、グラフの「つながり」を調べます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>頂点に接続する辺の本数を次数という</li>
                    <li>次数の総和は辺数の <InlineMath math="2" /> 倍である</li>
                    <li>次数が奇数の頂点は偶数個ある</li>
                    <li>全頂点の次数が <InlineMath math="k" /> のグラフを <InlineMath math="k" /> 正則グラフという</li>
                </ul>
            </ContentBox>
        </section>
    );
}
