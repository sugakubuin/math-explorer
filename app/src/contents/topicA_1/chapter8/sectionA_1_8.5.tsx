import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1kk } from '../figures/Figures';

export default function TutteTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">二部でないグラフでは、ホール条件に当たる障害は何でしょうか。</p>

            <p className="leading-relaxed">いくつかの頂点を取り除くと、残りがたくさんの塊に分かれることがあります。頂点が奇数個の塊は、内部だけでは組を作りきれないので、少なくとも1つの頂点が、取り除いた頂点と組になる必要があります。</p>

            <p className="leading-relaxed">チュッテの定理は、完全マッチングがない原因はこれだけであることを述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チュッテの定理</h2>

            <p className="leading-relaxed">奇数個の頂点を持つ成分を数えます。</p>

            <ContentBox type="definition" title="Definition 8.5-1 (奇成分の個数)">
                <p><InlineMath math="S \subset V" /> に対し、<InlineMath math="G - S" /> の連結成分のうち頂点の個数が奇数のものの個数を <InlineMath math="o(G - S)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.5-1 (星グラフ)">
                <p><InlineMath math="K_{1,3}" /> の中心を <InlineMath math="S" /> とすると、<InlineMath math="G - S" /> は孤立点3個で <InlineMath math="o(G-S) = 3 \gt 1 = |S|" /> である。このとき中心は葉のうち1つとしか組めないので、完全マッチングはない。</p>
            </ContentBox>

            <Figure label="Figure 8.5-1" caption={<>頂点集合 <InlineMath math="S" /> を除くと奇数の塊が3個残る。<InlineMath math="S" /> は1個なので組が足りない</>}>
                <FigA1kk />
            </Figure>

            <ContentBox type="theorem" title="Theorem 8.5-1 (チュッテの定理)">
                <p>グラフ <InlineMath math="G" /> が完全マッチングを持つことと、すべての <InlineMath math="S \subset V" /> について次が成り立つことは同値である。</p>
                <BlockMath math="o(G - S) \leq |S|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：完全マッチングでは、奇成分の少なくとも1頂点が <InlineMath math="S" /> の頂点と組になり、相手は異なるので <InlineMath math="o(G-S) \leq |S|" /> である。</p>
                <p className="mt-2">十分性：条件をみたすのに完全マッチングのないグラフがあるとする。辺を足すと成分がまとまるだけで奇成分の数は増えないので、条件は保たれる。そこで、辺をどれか1本足すと完全マッチングができる状態の <InlineMath math="G" /> をとる。<InlineMath math="S = \emptyset" /> の条件から頂点は偶数個である。</p>
                <p className="mt-2"><InlineMath math="S" /> を、他のすべての頂点と隣接する頂点の全体とする。<InlineMath math="G - S" /> の成分がすべて完全グラフなら、奇成分の1頂点ずつを <InlineMath math="S" /> と組にし（<InlineMath math="o \leq |S|" />）、残りを成分の中と <InlineMath math="S" /> の中で組にできる。頂点数が偶数なので余りは出ず、矛盾する。</p>
                <p className="mt-2">よって完全でない成分があり、<InlineMath math="ab, bc \in E" />、<InlineMath math="ac \notin E" /> の3頂点がある。<InlineMath math="b \notin S" /> なので、<InlineMath math="b" /> と隣接しない <InlineMath math="d" /> がある。<InlineMath math="G + ac" /> の完全マッチング <InlineMath math="M_1" />（<InlineMath math="ac" /> を含む）と、<InlineMath math="G + bd" /> の完全マッチング <InlineMath math="M_2" />（<InlineMath math="bd" /> を含む）をとる。<InlineMath math="M_1 \triangle M_2" /> は偶数長の交互閉路の集まりである。<InlineMath math="bd" /> を含む閉路が <InlineMath math="ac" /> を含まなければ、その閉路では <InlineMath math="M_1" /> の辺、他では <InlineMath math="M_2" /> の辺を使うと <InlineMath math="G" /> の完全マッチングになり、矛盾する。</p>
                <p className="mt-2"><InlineMath math="ac" /> と <InlineMath math="bd" /> が同じ閉路 <InlineMath math="C" /> にあるとする。<InlineMath math="d" /> から <InlineMath math="b" /> と反対向きに <InlineMath math="C" /> をたどり、最初に着く <InlineMath math="a" /> か <InlineMath math="c" /> を <InlineMath math="a" /> としてよい。<InlineMath math="d" /> から <InlineMath math="a" /> までの部分は <InlineMath math="M_1" /> の辺で始まり <InlineMath math="M_2" /> の辺で終わる。ここで <InlineMath math="M_1" /> の辺を使うと、<InlineMath math="a" /> 以外が覆える。<InlineMath math="a" /> は辺 <InlineMath math="ab" /> で <InlineMath math="b" /> と組にする。残りは <InlineMath math="c" /> から <InlineMath math="b" /> の手前までの道で、<InlineMath math="M_2" /> の辺で覆える。<InlineMath math="C" /> の外では <InlineMath math="M_2" /> を使う。こうして <InlineMath math="ac" /> も <InlineMath math="bd" /> も使わない完全マッチングが得られ、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">条件が成り立つ側の例も確かめます。</p>

            <ContentBox type="example" title="Example 8.5-2 (完全グラフとペテルセングラフ)">
                <p><InlineMath math="K_4" /> では、<InlineMath math="S" /> を除いた残りは完全グラフで成分は高々1個なので <InlineMath math="o(K_4 - S) \leq |S|" /> が成り立つ（<InlineMath math="S = \emptyset" /> では <InlineMath math="0" />）。ペテルセングラフは、5本のスポーク <InlineMath math="u_i v_i" /> が完全マッチングなので、定理の条件もすべての <InlineMath math="S" /> で成り立つ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最大マッチングの大きさ</h2>

            <p className="leading-relaxed">完全マッチングがないときは、何本まで選べるでしょうか。</p>

            <ContentBox type="theorem" title="Theorem 8.5-2 (チュッテ＝ベルゲの公式)">
                <p>頂点が <InlineMath math="n" /> 個のグラフの最大マッチングの本数は、次の値である。最小は <InlineMath math="S \subset V" /> の全体にわたる。</p>
                <BlockMath math="\nu(G) = \min_{S} \frac{n + |S| - o(G - S)}{2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意のマッチングで、<InlineMath math="S" /> を除いた奇成分のうち少なくとも <InlineMath math="o(G-S) - |S|" /> 個には自由な頂点が残るので、<InlineMath math="2 \nu \leq n - (o(G-S) - |S|)" /> である。</p>
                <p className="mt-2">逆向きを示す。<InlineMath math="\displaystyle d = \max_S (o(G-S) - |S|)" /> とする。<InlineMath math="S = \emptyset" /> から <InlineMath math="d \geq 0" /> で、<InlineMath math="d" /> と <InlineMath math="n" /> の偶奇は一致する。<InlineMath math="d" /> 個の新しい頂点を加え、互いに、また <InlineMath math="G" /> のすべての頂点と結んだグラフ <InlineMath math="G'" /> がチュッテの条件をみたすことを示す。<InlineMath math="S'" /> が新しい頂点をすべて含まなければ、残った新しい頂点が全体をつなぐので、奇成分は高々1個である。<InlineMath math="S' = \emptyset" /> では頂点数 <InlineMath math="n + d" /> が偶数なので <InlineMath math="0" /> 個である。<InlineMath math="S'" /> が新しい頂点をすべて含めば、<InlineMath math="S = S' \cap V" /> として <InlineMath math="o(G' - S') = o(G - S) \leq |S| + d = |S'|" /> である。</p>
                <p className="mt-2">よって <InlineMath math="G'" /> は完全マッチングを持つ。新しい頂点を含む辺を除くと、<InlineMath math="G" /> の自由な頂点が高々 <InlineMath math="d" /> 個のマッチングが残るので、<InlineMath math="2\nu \geq n - d" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式が具体的な値を与えることを、星グラフで見ます。</p>

            <ContentBox type="example" title="Example 8.5-3 (星グラフの公式)">
                <p><InlineMath math="K_{1,3}" /> では <InlineMath math="n = 4" /> で、<InlineMath math="S" /> を中心とすると <InlineMath math="(4 + 1 - 3)/2 = 1" /> である。実際 <InlineMath math="\nu = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">二部グラフの場合との関係も整理しておきます。</p>

            <ContentBox type="remark" title="ホールの定理との関係">
                <p>二部グラフでチュッテの条件が崩れているときは、ホール条件も崩れています。チュッテの定理は、ホールの定理を一般のグラフに広げたものと見ることができます。</p>
            </ContentBox>

            <p className="leading-relaxed">頂点を取り除いて残りの塊を数える、という見方を身につけておくと役に立ちます。具体的なグラフで完全マッチングがないことを示すときは、条件を破る頂点集合を1つ探すだけで十分です。</p>

            <p className="leading-relaxed">定理の形は、ホールの定理と同じです。完全マッチングがあるならそれを示し、ないなら奇成分が多すぎる頂点集合を示せば、どちらの場合も短い証拠になります。</p>

            <p className="leading-relaxed">証明では、辺を足せるだけ足した状態を考えました。このような極端なグラフは構造が単純になり、完全グラフの部分と、すべてと隣接する部分に分かれることが分かります。そうならない場合には、2つのマッチングを組み合わせて矛盾を出しました。</p>

            <p className="leading-relaxed">この定理は1947年にタットが証明し、公式の形は1958年にベルジュが与えました。</p>

            <p className="leading-relaxed">次の節では、最大マッチングを実際に求める方法を考えます。</p>

            <ContentBox type="note" title="§8.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完全マッチングがあることは、<InlineMath math="o(G - S) \leq |S|" /> がつねに成り立つことと同値である</li>
                    <li>最大マッチングの本数は、奇成分の超過で表せる</li>
                    <li>奇数の塊が多すぎることが、唯一の障害である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
