import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1jj } from '../figures/Figures';

export default function KonigTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">道路の交差点に監視カメラを置いて、すべての道路を見張るとします。できるだけ少ないカメラで済ませるには、どこに置けばよいでしょうか。道路が辺、カメラの位置が頂点です。</p>

            <p className="leading-relaxed">この問題は、マッチングと表裏の関係にあります。端点を共有しない道路が5本あれば、カメラは少なくとも5台必要だからです。</p>

            <p className="leading-relaxed">二部グラフでは、この下界がちょうど達成されます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">頂点被覆</h2>

            <p className="leading-relaxed">すべての辺に触れる頂点の集合を定めます。</p>

            <ContentBox type="definition" title="Definition 8.4-1 (頂点被覆)">
                <p>頂点の集合 <InlineMath math="C" /> で、すべての辺が <InlineMath math="C" /> の頂点を端点に持つものを<b>頂点被覆</b>（vertex cover）という。頂点被覆の大きさの最小値を <InlineMath math="\tau(G)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (三角形の被覆)">
                <p><InlineMath math="K_3" /> では、1頂点を除いても残りの2頂点の間の辺が残るので <InlineMath math="\tau = 2" /> である。一方、最大マッチングは1本で <InlineMath math="\nu = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般に、次の不等式が成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (弱い双対性)">
                <p>任意のグラフで次が成り立つ。</p>
                <BlockMath math="\nu(G) \leq \tau(G)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>頂点被覆はマッチングの各辺の端点を少なくとも1つ含む。辺は端点を共有しないので、それらは異なる頂点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ケーニヒの定理</h2>

            <p className="leading-relaxed">二部グラフでは、等号になります。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (ケーニヒの定理)">
                <p>二部グラフでは次が成り立つ。</p>
                <BlockMath math="\nu(G) = \tau(G)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> を最大マッチング、<InlineMath math="U" /> を <InlineMath math="X" /> の自由な頂点の全体とする。<InlineMath math="U" /> の頂点から交互道で到達できる頂点の全体を <InlineMath math="Z" /> とし、次の集合を考える。</p>
                <BlockMath math="C = (X - Z) \cup (Y \cap Z)" />
                <p className="mt-2">辺 <InlineMath math="xy" />（<InlineMath math="x \in X" />）が覆われないとすると、<InlineMath math="x \in Z" />、<InlineMath math="y \notin Z" /> である。<InlineMath math="xy \notin M" /> なら、<InlineMath math="x" /> への交互道に <InlineMath math="xy" /> を足せるので <InlineMath math="y \in Z" /> となる。<InlineMath math="xy \in M" /> なら、<InlineMath math="x" /> は <InlineMath math="U" /> になく、<InlineMath math="x" /> への交互道は最後に <InlineMath math="y" /> から来るので <InlineMath math="y \in Z" /> となる。どちらも矛盾するので、<InlineMath math="C" /> は頂点被覆である。</p>
                <p className="mt-2">次に <InlineMath math="|C| \leq |M|" /> を示す。<InlineMath math="X - Z" /> の頂点は <InlineMath math="U" /> にないので <InlineMath math="M" /> に覆われる。<InlineMath math="Y \cap Z" /> の頂点も、覆われなければ増加路ができるので、ベルゲの定理から覆われる。また <InlineMath math="y \in Y \cap Z" /> の相手は <InlineMath math="Z" /> に属するので、<InlineMath math="X - Z" /> にはない。よって <InlineMath math="C" /> の各頂点は <InlineMath math="M" /> の異なる辺の端点である。弱い双対性と合わせて <InlineMath math="|C| = |M| = \nu = \tau" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 8.4-1" caption={<>二部グラフの最大マッチング（赤）と最小頂点被覆（黄）。どちらも大きさ2</>}>
                <FigA1jj />
            </Figure>

            <ContentBox type="example" title="Example 8.4-2 (完全二部グラフと小さな例)">
                <p><InlineMath math="K_{3,3}" /> では <InlineMath math="\nu = 3" /> で、<InlineMath math="X" /> 全体が大きさ <InlineMath math="3" /> の頂点被覆なので <InlineMath math="\tau = 3" /> である。<InlineMath math="X = \{a, b, c\}" />、<InlineMath math="Y = \{d, e\}" />、辺 <InlineMath math="ad, bd, cd, ce" /> では、被覆 <InlineMath math="\{d, c\}" /> とマッチング <InlineMath math="\{ad, ce\}" /> がともに大きさ <InlineMath math="2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最小の被覆は、マッチングが最大であることの証明書にもなります。大きさが同じ被覆を示せば、それより大きいマッチングは存在しないと分かるからです。</p>

            <ContentBox type="remark" title="線形計画の双対性">
                <p>ケーニヒの定理は、線形計画法の双対定理が整数の解で成り立つ例です。2つの問題の一方の最大と他方の最小が一致するという現象は、次の章の最大流と最小カットにも現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">被覆とマッチングは、互いの最適性を保証し合う関係にあります。大きさの等しい組が1つ見つかれば、両方の問題が同時に解けたことになります。</p>

            <p className="leading-relaxed">定理の証明は、最大マッチングから最小の被覆を実際に作る手順になっています。増加路の探索が失敗したとき、到達できた範囲を見れば、被覆が読み取れます。</p>

            <p className="leading-relaxed">二部でないグラフで等号が崩れるのは、奇閉路があるためです。長さ5の閉路では、マッチングは2本ですが、被覆には3頂点が必要です。</p>

            <p className="leading-relaxed">ケーニヒの定理は、行列の言葉でも述べられます。0と1の行列で、すべての1を覆う行と列の最小本数は、同じ行にも列にもない1の最大個数に一致します。1931年にケーニヒとエゲルヴァーリが示した形です。</p>

            <p className="leading-relaxed">次の節では、二部でないグラフの完全マッチングを調べます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての辺の端点を含む頂点の集合を頂点被覆という</li>
                    <li>任意のグラフで <InlineMath math="\nu \leq \tau" /> である</li>
                    <li>二部グラフでは <InlineMath math="\nu = \tau" /> である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
