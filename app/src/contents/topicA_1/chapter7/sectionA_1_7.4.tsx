import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1ee } from '../figures/Figures';

export default function EdgeColoring() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">総当たり戦の日程を考えます。どのチームも1日に1試合しかできないとすると、何日必要でしょうか。チームを頂点、試合を辺とすると、同じ頂点を持つ辺が違う色になるように辺を塗る問題になります。色が日にちです。</p>

            <p className="leading-relaxed">頂点の彩色では必要な色の数に大きな幅がありましたが、辺の彩色では驚くほど狭い範囲に決まります。</p>

            <p className="leading-relaxed">この節では、必要な色が最大次数か、それより1つ多いかのどちらかであることを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">辺彩色</h2>

            <p className="leading-relaxed">辺の色の条件を定めます。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (辺彩色と辺彩色数)">
                <p>端点を共有するどの2辺も異なる色になるように辺に色を割り当てることを<b>辺彩色</b>（edge coloring）という。辺彩色に必要な色の最小の個数を<b>辺彩色数</b>（chromatic index、edge chromatic number）といい、<InlineMath math="\chi'(G)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (三角形と4頂点の完全グラフ)">
                <p><InlineMath math="K_3" /> は3本の辺がどの2本も端点を共有するので <InlineMath math="\chi' = 3" /> である。<InlineMath math="K_4" /> の辺は、向かい合う2辺ずつの3組に分かれ、組ごとに同じ色を塗れるので <InlineMath math="\chi' = 3" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.4-1" caption={<><InlineMath math="K_4" /> の <InlineMath math="3" /> 辺彩色。向かい合う辺が同じ色になる</>}>
                <FigA1ee />
            </Figure>

            <p className="leading-relaxed">次数が最大の頂点に集まる辺はすべて違う色が必要なので、下界は簡単に分かります。<InlineMath math="\chi'(G) \geq \Delta(G)" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヴィジングの定理</h2>

            <p className="leading-relaxed">上界が、この定理の内容です。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (ヴィジングの定理)">
                <p>単純グラフ <InlineMath math="G" /> について、次が成り立つ。</p>
                <BlockMath math="\Delta(G) \leq \chi'(G) \leq \Delta(G) + 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>下界は明らかである。上界を辺の本数の帰納法で示す。色は <InlineMath math="\Delta + 1" /> 色とする。辺 <InlineMath math="x y_0" /> を除いて塗り、これに色を付ける。どの頂点にも、使われていない色（空き色）がある。</p>
                <p className="mt-2"><InlineMath math="x" /> の隣の異なる頂点の列 <InlineMath math="y_0, y_1, \dots, y_k" /> で、辺 <InlineMath math="x y_{i+1}" /> の色 <InlineMath math="\alpha_i" /> が <InlineMath math="y_i" /> の空き色であるものを扇とよび、これ以上延ばせないものをとる。<InlineMath math="y_k" /> の空き色 <InlineMath math="\beta" /> をとる。</p>
                <p className="mt-2"><InlineMath math="\beta" /> が <InlineMath math="x" /> の空き色なら、<InlineMath math="i \lt k" /> の辺 <InlineMath math="x y_i" /> を色 <InlineMath math="\alpha_i" /> に塗り替え、<InlineMath math="x y_k" /> を <InlineMath math="\beta" /> で塗る（扇の回転）。これは正しい辺彩色である。</p>
                <p className="mt-2">そうでなければ、<InlineMath math="x" /> には色 <InlineMath math="\beta" /> の辺 <InlineMath math="x z" /> がある。<InlineMath math="z" /> が扇になければ扇を延ばせるので、<InlineMath math="z = y_{j+1}" />（<InlineMath math="\beta = \alpha_j" />）となる <InlineMath math="j \lt k" /> がある。<InlineMath math="x" /> の空き色を <InlineMath math="\alpha" /> とする。色が <InlineMath math="\alpha" /> と <InlineMath math="\beta" /> の辺からなる成分は道か閉路である。<InlineMath math="x" /> を含む成分 <InlineMath math="P" /> は、<InlineMath math="x" /> を端とする道である。<InlineMath math="y_j" /> と <InlineMath math="y_k" /> はどちらも <InlineMath math="\beta" /> が空きなので、この道の上にあれば端点である。端点は <InlineMath math="x" /> のほかに1つなので、少なくとも一方は <InlineMath math="P" /> の上にない。</p>
                <p className="mt-2"><InlineMath math="y_j" /> が <InlineMath math="P" /> の上にない場合。<InlineMath math="y_j" /> を含む成分の2色を入れ替えると、<InlineMath math="y_j" /> の空き色が <InlineMath math="\alpha" /> になる。扇の <InlineMath math="y_0, \dots, y_j" /> の部分を回転し、<InlineMath math="x y_j" /> を <InlineMath math="\alpha" /> で塗る。</p>
                <p className="mt-2"><InlineMath math="y_j" /> が <InlineMath math="P" /> の上にある場合。<InlineMath math="y_k" /> は <InlineMath math="P" /> の上にないので、<InlineMath math="y_k" /> を含む成分の2色を入れ替えると、<InlineMath math="y_k" /> の空き色が <InlineMath math="\alpha" /> になる。この入れ替えで <InlineMath math="x" /> の辺と <InlineMath math="y_j" /> の辺の色は変わらないので、扇の条件は保たれる。扇全体を回転し、<InlineMath math="x y_k" /> を <InlineMath math="\alpha" /> で塗る。どちらの場合も <InlineMath math="G" /> の <InlineMath math="\Delta + 1" /> 辺彩色が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理により、グラフは2種類に分けられます。</p>

            <ContentBox type="definition" title="Definition 7.4-2 (クラス1とクラス2)">
                <p><InlineMath math="\chi'(G) = \Delta(G)" /> のグラフを<b>クラス1</b>、<InlineMath math="\chi'(G) = \Delta(G) + 1" /> のグラフを<b>クラス2</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-2 (完全グラフの分類)">
                <p><InlineMath math="K_4" /> はクラス1、<InlineMath math="K_3" /> はクラス2である。一般に <InlineMath math="K_n" /> は、<InlineMath math="n" /> が偶数ならクラス1、奇数ならクラス2である。<InlineMath math="n" /> が奇数のとき、1つの色の辺は高々 <InlineMath math="(n-1)/2" /> 本なので、<InlineMath math="\Delta = n - 1" /> 色では <InlineMath math="n(n-1)/2" /> 本を塗りきれない。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="n" /> が偶数の場合の塗り方は、総当たり戦の日程表そのものです。<InlineMath math="n" /> チームなら <InlineMath math="n - 1" /> 日で全試合が終わります。</p>

            <ContentBox type="remark" title="判定の難しさ">
                <p>辺彩色数は <InlineMath math="\Delta" /> か <InlineMath math="\Delta + 1" /> の2通りしかありませんが、どちらかを判定する問題は NP 完全です。一方、二部グラフはつねにクラス1です（ケーニヒの辺彩色定理）。</p>
            </ContentBox>

            <p className="leading-relaxed">頂点の彩色と比べると、結果の形の違いが際立ちます。頂点の彩色数は次数からは大まかにしか分かりませんが、辺の彩色数は2つの値のどちらかに絞られます。</p>

            <p className="leading-relaxed">証明は、塗れない状況を局所的な組み替えで解消するというものでした。2色の道の入れ替えは、ケンペ鎖の考え方と同じです。入れ替えても正しい彩色のままであることが、この操作の利点です。</p>

            <p className="leading-relaxed">証明の手順に従えば、実際に色を割り当てられます。辺を1本ずつ追加し、そのたびに高々いくつかの辺を塗り替えればよいので、効率のよいアルゴリズムになります。時間割の作成などでは、この手順がそのまま使えます。</p>

            <p className="leading-relaxed">次の節では、彩色の方法の個数を数えます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>端点を共有する辺が異なる色になる塗り方を辺彩色という</li>
                    <li>単純グラフの辺彩色数は <InlineMath math="\Delta" /> か <InlineMath math="\Delta + 1" /> である</li>
                    <li><InlineMath math="\Delta" /> 色で済むグラフをクラス1、そうでないものをクラス2という</li>
                </ul>
            </ContentBox>
        </section>
    );
}
