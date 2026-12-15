import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GreedyColoringAndBrooks() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">彩色数を正確に求めるのは難しいので、上と下から挟んで見積もることを考えます。</p>

            <p className="leading-relaxed">上からの見積もりは、実際に塗ってみせることで得られます。最も素朴な塗り方は、頂点を順に見て、使える色のうち番号が最小のものを選ぶ方法です。下からの見積もりには、互いに隣接する頂点の塊が使えます。</p>

            <p className="leading-relaxed">この節では、この2つの見積もりと、上界を1だけ改良するブルックスの定理を学びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">貪欲彩色</h2>

            <p className="leading-relaxed">素朴な方法にも、次の保証があります。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (貪欲彩色の上界)">
                <p>頂点を <InlineMath math="v_1, \dots, v_n" /> の順に並べ、各 <InlineMath math="v_i" /> に、すでに塗った隣接頂点が使っていない最小の番号の色を割り当てる（<b>貪欲彩色</b>、greedy coloring）。この方法により、次が成り立つ。</p>
                <BlockMath math="\chi(G) \leq \Delta(G) + 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v_i" /> を塗るとき、使えない色は、すでに塗った隣接頂点の色で、高々 <InlineMath math="\deg(v_i) \leq \Delta(G)" /> 色である。よって色 <InlineMath math="1, \dots, \Delta(G) + 1" /> のどれかは使える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上界の値が実際に使われる例を見ます。</p>

            <ContentBox type="example" title="Example 7.2-1 (奇数の輪の貪欲彩色)">
                <p><InlineMath math="C_5" /> の頂点を順に <InlineMath math="v_1, \dots, v_5" /> とすると、色は <InlineMath math="1, 2, 1, 2, 3" /> となる。<InlineMath math="\Delta + 1 = 3" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">貪欲彩色の結果は、頂点の順番で変わります。うまい順番を選べば最適な彩色が得られますが、悪い順番では二部グラフでも多くの色を使います。この順番の工夫が、後の定理の証明の鍵になります。</p>

            <p className="leading-relaxed">下からの見積もりに進みます。</p>

            <ContentBox type="definition" title="Definition 7.2-1 (クリークとクリーク数)">
                <p>どの2頂点も隣接する頂点の集合を<b>クリーク</b>（clique）という。クリークの頂点の個数の最大値を<b>クリーク数</b>（clique number）といい、<InlineMath math="\omega(G)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-2 (三角形を含むグラフ)">
                <p><InlineMath math="K_4" /> から辺を1本除いたグラフは、三角形を持つが4頂点のクリークはないので <InlineMath math="\omega = 3" /> である。<InlineMath math="C_5" /> は三角形がないので <InlineMath math="\omega = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">クリークの頂点はすべて違う色が必要なので、<InlineMath math="\chi(G) \geq \omega(G)" /> が成り立ちます。等号が成り立たないこともあります。</p>

            <ContentBox type="example" title="Example 7.2-3 (クリーク数より彩色数が大きいグラフ)">
                <p><InlineMath math="C_5" /> は <InlineMath math="\omega = 2" />、<InlineMath math="\chi = 3" /> である。さらに、三角形を含まないのに彩色数がいくらでも大きいグラフを作る方法が知られている（マイセルスキーの構成）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブルックスの定理</h2>

            <p className="leading-relaxed">上界 <InlineMath math="\Delta + 1" /> に一致するのは、完全グラフと奇数の輪だけです。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (ブルックスの定理)">
                <p>連結グラフ <InlineMath math="G" /> が、完全グラフでも奇閉路でもないならば、次が成り立つ。</p>
                <BlockMath math="\chi(G) \leq \Delta(G)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k = \Delta(G)" /> とおく。<InlineMath math="k \leq 2" /> なら <InlineMath math="G" /> は道か閉路で、道と偶閉路は <InlineMath math="2" /> 色で塗れる。以下 <InlineMath math="k \geq 3" /> とする。</p>
                <p className="mt-2">(1) 次数が <InlineMath math="k" /> 未満の頂点 <InlineMath math="u" /> がある場合。<InlineMath math="u" /> からの距離が大きい順に頂点を並べて貪欲彩色する。<InlineMath math="u" /> 以外の頂点には、<InlineMath math="u" /> に近い隣接頂点がまだ塗られずに残るので、<InlineMath math="k" /> 色で足りる。最後の <InlineMath math="u" /> は次数が <InlineMath math="k" /> 未満なので塗れる。</p>
                <p className="mt-2">(2) <InlineMath math="k" /> 正則で切断点 <InlineMath math="x" /> がある場合。<InlineMath math="G - x" /> の各成分に <InlineMath math="x" /> を加えたグラフでは <InlineMath math="x" /> の次数が <InlineMath math="k" /> 未満なので、(1) により <InlineMath math="k" /> 色で塗れる。色の名前を入れ替えて <InlineMath math="x" /> の色をそろえれば、全体の <InlineMath math="k" /> 彩色になる。</p>
                <p className="mt-2">(3) <InlineMath math="k" /> 正則で切断点がない場合。次の条件をみたす <InlineMath math="u, v_1, v_2" /> を見つける。<InlineMath math="v_1, v_2" /> は <InlineMath math="u" /> に隣接し、互いに隣接せず、<InlineMath math="G - \{v_1, v_2\}" /> は連結である。見つかれば、<InlineMath math="v_1, v_2" /> に色 <InlineMath math="1" /> を塗り、残りを <InlineMath math="u" /> からの距離が大きい順に貪欲彩色する。<InlineMath math="u" /> の隣には色 <InlineMath math="1" /> が2回現れるので、<InlineMath math="u" /> にも色が残る。</p>
                <p className="mt-2"><InlineMath math="u, v_1, v_2" /> の見つけ方を示す。<InlineMath math="G" /> は完全でないので、隣接しない2頂点がある。ある頂点 <InlineMath math="x" /> が他のすべてと隣接するなら、<InlineMath math="G" /> の正則性からすべての頂点がそうなり完全グラフになるので、<InlineMath math="x" /> と距離 <InlineMath math="2" /> の頂点 <InlineMath math="y" /> がある。<InlineMath math="G - x" /> に切断点がなければ、<InlineMath math="x" /> と <InlineMath math="y" /> の共通の隣を <InlineMath math="u" />、<InlineMath math="v_1 = x" />、<InlineMath math="v_2 = y" /> とすれば、<InlineMath math="G - \{x, y\} = (G - x) - y" /> は連結である。</p>
                <p className="mt-2"><InlineMath math="H = G - x" /> に切断点 <InlineMath math="d" /> があるとする。<InlineMath math="H - d" /> の2つの成分 <InlineMath math="D_1, D_2" /> をとる。各 <InlineMath math="D_i" /> の中で、<InlineMath math="H" /> のある切断点を除いてできる成分のうち、<InlineMath math="D_i" /> に含まれる最小のもの <InlineMath math="E_i" /> を選び、対応する切断点を <InlineMath math="d_i" /> とする。<InlineMath math="E_i" /> に <InlineMath math="H" /> の切断点 <InlineMath math="e" /> があれば、<InlineMath math="H - e" /> の <InlineMath math="d_i" /> を含まない成分は <InlineMath math="E_i - \{e\}" /> に含まれ、最小性に反するので、<InlineMath math="E_i" /> には切断点がない。<InlineMath math="G - d_i" /> は連結なので、<InlineMath math="x" /> は <InlineMath math="E_i" /> に隣接頂点 <InlineMath math="v_i" /> を持つ。<InlineMath math="v_1, v_2" /> は隣接しない。<InlineMath math="D_1" /> の外の頂点は <InlineMath math="H - v_1 - v_2" /> の中で <InlineMath math="d" /> に到達でき、<InlineMath math="D_1" /> の頂点も <InlineMath math="H - v_1" /> の道が <InlineMath math="D_2" /> を通らないので <InlineMath math="d" /> に到達できるので、<InlineMath math="H - \{v_1, v_2\}" /> は連結である（<InlineMath math="D_2" /> についても同様である）。<InlineMath math="x" /> の次数は <InlineMath math="3" /> 以上なので、<InlineMath math="G - \{v_1, v_2\}" /> も連結である。<InlineMath math="u = x" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">下界と実際の彩色数がずれる場合を確かめます。</p>

            <ContentBox type="example" title="Example 7.2-4 (定理の適用)">
                <p><InlineMath math="C_6" /> は完全グラフでも奇閉路でもないので <InlineMath math="\chi \leq 2" /> である。ペテルセングラフは <InlineMath math="3" /> 正則で完全グラフでないので <InlineMath math="\chi \leq 3" /> である。奇閉路を含むので <InlineMath math="\chi = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ブルックスの定理の上界は、多くのグラフでは彩色数よりずっと大きくなります。星 <InlineMath math="K_{1,n}" /> は <InlineMath math="\Delta = n" /> ですが <InlineMath math="2" /> 色で塗れます。</p>

            <ContentBox type="remark" title="例外の意味">
                <p>完全グラフと奇閉路では <InlineMath math="\chi = \Delta + 1" /> です。定理は、貪欲彩色の上界が本当に必要になる連結グラフは、この2種類だけだと述べています。</p>
            </ContentBox>

            <p className="leading-relaxed">順番の選び方に注目しながら、次の定理の証明を読んでください。</p>

            <p className="leading-relaxed">上界と下界が一致すれば、彩色数が確定します。たとえば区間の重なりを表すグラフでは、左端の順に貪欲彩色すると、色の数がクリーク数に一致します。教室の割り当てが、順に決めるだけで最適になるのはこのためです。</p>

            <p className="leading-relaxed">次の節では、平面グラフに限ると色の数がぐっと少なくなることを見ます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>貪欲彩色により <InlineMath math="\chi(G) \leq \Delta(G) + 1" /> である</li>
                    <li>クリーク数により <InlineMath math="\chi(G) \geq \omega(G)" /> である</li>
                    <li>連結で完全グラフでも奇閉路でもなければ <InlineMath math="\chi(G) \leq \Delta(G)" /> である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
