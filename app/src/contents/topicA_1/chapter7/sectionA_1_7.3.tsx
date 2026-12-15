import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1dd } from '../figures/Figures';

export default function FiveAndFourColorTheorems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">地図を塗るとき、隣り合う国を違う色にするには何色必要でしょうか。1852年にガスリーが「4色で足りるのではないか」と問いかけました。</p>

            <p className="leading-relaxed">国を頂点にし、国境を接する国どうしを結ぶと、平面グラフができます。地図の塗り分けは、平面グラフの頂点彩色です。</p>

            <p className="leading-relaxed">この素朴な問いが解決するまでに、120年以上かかりました。この節では、5色で足りることを証明し、4色の定理を紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">五色定理</h2>

            <p className="leading-relaxed">まず6色なら簡単です。平面グラフには次数5以下の頂点があるので、その頂点を除いて帰納的に塗れば、戻すときに1色残ります。5色にするには工夫が要ります。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (五色定理)">
                <p>単純平面グラフは <InlineMath math="5" /> 彩色可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>頂点数の帰納法で示す。次数が <InlineMath math="5" /> 以下の頂点 <InlineMath math="v" /> がある。帰納法の仮定により <InlineMath math="G - v" /> を <InlineMath math="5" /> 色で塗る。<InlineMath math="v" /> の隣接頂点に現れない色があれば、それを <InlineMath math="v" /> に塗る。</p>
                <p className="mt-2">そうでなければ、<InlineMath math="v" /> の次数は <InlineMath math="5" /> で、隣接頂点は5色すべてを持つ。平面埋め込みで <InlineMath math="v" /> の周りに現れる順に <InlineMath math="u_1, \dots, u_5" /> とし、<InlineMath math="u_i" /> の色を <InlineMath math="i" /> とする。色 <InlineMath math="1" /> と <InlineMath math="3" /> の頂点が誘導するグラフで、<InlineMath math="u_1" /> を含む成分を考える。この成分に <InlineMath math="u_3" /> がなければ、成分の色 <InlineMath math="1" /> と <InlineMath math="3" /> を入れ替えると <InlineMath math="u_1" /> の色が <InlineMath math="3" /> になり、<InlineMath math="v" /> に <InlineMath math="1" /> を塗れる。</p>
                <p className="mt-2"><InlineMath math="u_3" /> があれば、色 <InlineMath math="1, 3" /> を交互にたどる <InlineMath math="u_1" /> から <InlineMath math="u_3" /> への道があり、<InlineMath math="v" /> と合わせて閉路になる。この閉路は <InlineMath math="u_2" /> と <InlineMath math="u_4" /> を内側と外側に分ける。よって、色 <InlineMath math="2" /> と <InlineMath math="4" /> の頂点が誘導するグラフで <InlineMath math="u_2" /> を含む成分は、閉路を越えられず <InlineMath math="u_4" /> に届かない。この成分の色 <InlineMath math="2" /> と <InlineMath math="4" /> を入れ替えると <InlineMath math="u_2" /> の色が <InlineMath math="4" /> になり、<InlineMath math="v" /> に <InlineMath math="2" /> を塗れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>色 <InlineMath math="1" /> と <InlineMath math="3" /> の鎖が <InlineMath math="u_2" /> と <InlineMath math="u_4" /> を分ける。<InlineMath math="2" /> と <InlineMath math="4" /> の鎖は越えられない</>}>
                <FigA1dd />
            </Figure>

            <p className="leading-relaxed">証明で使った2色の交互の塊を<b>ケンペ鎖</b>（Kempe chain）といいます。</p>

            <ContentBox type="example" title="Example 7.3-1 (正八面体の塗り分け)">
                <p>正八面体のグラフは、向かい合う3組の頂点だけが隣接しない <InlineMath math="6" /> 頂点のグラフである。向かい合う組を同じ色にすれば <InlineMath math="3" /> 色で塗れる。<InlineMath math="5" /> 色どころか、ずっと少ない色で足りる例である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">四色定理</h2>

            <p className="leading-relaxed">実は、色は4色で足ります。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (四色定理)">
                <p>単純平面グラフは <InlineMath math="4" /> 彩色可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完全な証明は計算機による大量の確認を含むので、方針だけを述べる。(1) どの平面三角形分割にも、有限個の配置の一覧のうちのどれかが現れることを示す（放電法）。(2) 一覧の各配置は、それを含むグラフを、より小さいグラフの <InlineMath math="4" /> 彩色から塗れるという意味で可約であることを確かめる。(1) と (2) が示されれば、最小の反例は存在できない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">4色より少なくできない理由は、次の簡単な例で分かります。</p>

            <ContentBox type="example" title="Example 7.3-2 (4色が必要な地図)">
                <p><InlineMath math="K_4" /> は平面的で <InlineMath math="\chi = 4" /> である。互いに接する4つの国がある地図は3色では塗れないので、4という数はこれ以上減らせない。</p>
            </ContentBox>

            <p className="leading-relaxed">1976年にアッペルとハーケンが発表した最初の証明は、約1500個の配置を計算機で確認するものでした。のちにロバートソンらは、約600個で済む証明を与えています。</p>

            <ContentBox type="remark" title="計算機を使った証明">
                <p>四色定理は、人の手では確かめきれない計算に依存する証明の、最初の重要な例になりました。2005年にはゴンティエが、証明支援系を使って論理の全体を機械的に検証しています。</p>
            </ContentBox>

            <p className="leading-relaxed">五色定理の証明には、この節より前の結果が集約されています。次数5以下の頂点の存在はオイラーの公式から、色の鎖が交差できないことはジョルダンの曲線定理から来ています。</p>

            <p className="leading-relaxed">同じ方法で4色を示そうとすると、次数5の頂点の場合にうまくいきません。2組の鎖の入れ替えが干渉することがあるからです。ケンペは1879年に4色定理の証明を発表しましたが、この点に誤りがあることが11年後に指摘されました。</p>

            <p className="leading-relaxed">次の節では、辺を塗る問題を考えます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>平面グラフは <InlineMath math="5" /> 色で塗れ、ケンペ鎖の入れ替えで証明する</li>
                    <li>四色定理は、<InlineMath math="4" /> 色で塗れることを主張する</li>
                    <li>四色定理の証明には、計算機による確認が使われる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
