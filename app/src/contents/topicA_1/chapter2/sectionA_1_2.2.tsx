import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1i } from '../figures/Figures';

export default function ConnectivityAndComponents() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">通信網で、どの2地点も通信できるかどうかは、最も基本的な性質です。また、1本の回線や1つの拠点が壊れただけで通信が分断されるなら、そこは弱点です。</p>

            <p className="leading-relaxed">グラフの言葉では、前者は連結性、後者の弱点は橋と切断点にあたります。</p>

            <p className="leading-relaxed">この節では、グラフを連結な部分に分割できることを示したうえで、橋を閉路の言葉で特徴づけます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連結グラフと連結成分</h2>

            <p className="leading-relaxed">まず、全体がひとつながりであることを定めます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (連結グラフ)">
                <p>任意の2頂点 <InlineMath math="u, v" /> に対して <InlineMath math="u" /> から <InlineMath math="v" /> への道があるグラフを<b>連結</b>（connected）であるという。そうでないグラフは<b>非連結</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (連結と非連結)">
                <p><InlineMath math="P_4" /> や <InlineMath math="C_5" /> は連結である。<InlineMath math="K_3 \cup K_3" /> は、異なる三角形の頂点の間に道がないので非連結である。</p>
            </ContentBox>

            <p className="leading-relaxed">非連結なグラフは、いくつかの連結な塊に分かれます。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (連結成分)">
                <p>頂点 <InlineMath math="v" /> から道で到達できる頂点の全体を <InlineMath math="C(v)" /> とする。<InlineMath math="G" /> の誘導部分グラフ <InlineMath math="G[C(v)]" /> を<b>連結成分</b>（connected component、成分）という。<InlineMath math="G" /> の連結成分の個数を <InlineMath math="c(G)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (連結成分の計算)">
                <p>頂点 <InlineMath math="1, \dots, 5" />、辺 <InlineMath math="12, 23, 45" /> のグラフでは、<InlineMath math="C(1) = \{1,2,3\}" />、<InlineMath math="C(4) = \{4,5\}" /> なので、成分は2個で <InlineMath math="c(G) = 2" /> である。<InlineMath math="C(1) = C(2) = C(3)" /> であることに注意する。</p>
            </ContentBox>

            <p className="leading-relaxed">上の例で見たように、同じ成分に属する頂点からは同じ成分が得られます。これは一般に正しいことです。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (成分による分割)">
                <p>任意の2頂点 <InlineMath math="u, v" /> について、<InlineMath math="C(u) = C(v)" /> か <InlineMath math="C(u) \cap C(v) = \emptyset" /> のいずれか一方が成り立つ。したがって、<InlineMath math="V" /> は互いに交わらない成分の頂点集合の和になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w \in C(u) \cap C(v)" /> とする。<InlineMath math="x \in C(u)" /> をとると、<InlineMath math="x" /> から <InlineMath math="u" />、<InlineMath math="u" /> から <InlineMath math="w" />、<InlineMath math="w" /> から <InlineMath math="v" /> への道があるので、つないで <InlineMath math="v" /> から <InlineMath math="x" /> への歩道が得られ、したがって道がある。よって <InlineMath math="C(u) \subset C(v)" /> であり、同様に逆の包含も成り立つ。また <InlineMath math="v \in C(v)" /> なので、すべての頂点はどれかの成分に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">橋と切断点</h2>

            <p className="leading-relaxed">次に、取り除くとつながりが壊れる場所を調べます。</p>

            <ContentBox type="definition" title="Definition 2.2-3 (橋と切断点)">
                <p>辺 <InlineMath math="e" /> で <InlineMath math="c(G - e) \gt c(G)" /> となるものを<b>橋</b>（bridge、切断辺）という。頂点 <InlineMath math="v" /> で <InlineMath math="c(G - v) \gt c(G)" /> となるものを<b>切断点</b>（cut vertex、関節点）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (道グラフの橋と切断点)">
                <p><InlineMath math="P_4" /> の頂点を順に <InlineMath math="v_1, v_2, v_3, v_4" /> とする。どの辺を除いても2つに分かれるので、3本の辺はすべて橋である。<InlineMath math="v_2" /> か <InlineMath math="v_3" /> を除くと2つに分かれるので、これらは切断点である。<InlineMath math="v_1" /> や <InlineMath math="v_4" /> を除いても残りは連結なので、切断点ではない。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>2つの三角形を1本の辺で結んだグラフ。赤い辺が橋、黄色の頂点が切断点</>}>
                <FigA1i />
            </Figure>

            <p className="leading-relaxed">橋は、別の回り道がない辺です。この直感を正確に述べたのが次の命題です。</p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (橋の特徴づけ)">
                <p>辺 <InlineMath math="e" /> が橋であることと、<InlineMath math="e" /> がどの閉路にも含まれないことは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e = uv" /> とする。<InlineMath math="e" /> がある閉路に含まれるなら、その閉路から <InlineMath math="e" /> を除いた残りは <InlineMath math="u" /> と <InlineMath math="v" /> を結ぶ <InlineMath math="G - e" /> の道である。<InlineMath math="G" /> の道が <InlineMath math="e" /> を使うときは、その部分をこの道に置き換えれば <InlineMath math="G - e" /> の歩道になるので、<InlineMath math="G - e" /> でも到達できる頂点は変わらない。よって <InlineMath math="e" /> は橋でない。</p>
                <p className="mt-2">逆に <InlineMath math="e" /> が橋でないとする。<InlineMath math="G - e" /> で <InlineMath math="u" /> と <InlineMath math="v" /> が別の成分にあると、成分の個数が増えてしまうので、<InlineMath math="G - e" /> に <InlineMath math="u" /> から <InlineMath math="v" /> への道がある。この道は <InlineMath math="e" /> を使わず長さ <InlineMath math="2" /> 以上なので、<InlineMath math="e" /> を加えると <InlineMath math="e" /> を含む閉路になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この特徴づけによって、橋を見つける問題は、閉路を調べる問題に置き換わります。特に、閉路を持たないグラフではすべての辺が橋になります。これは Chapter 4 で扱う木の性質です。</p>

            <ContentBox type="remark" title="切断点と2連結性">
                <p>切断点を持たない3頂点以上の連結グラフは、2連結であるといいます。通信網を1拠点の故障に耐えるようにするには、2連結にすればよいことになります。一般に <InlineMath math="k" /> 個の頂点の除去に耐える性質と、独立な道の本数との関係は、ネットワークフローの章のメンガーの定理で明らかになります。</p>
            </ContentBox>

            <p className="leading-relaxed">連結成分に分けておくと、多くの問題は連結なグラフの場合に帰着できます。成分の間には辺がないので、各成分を別々に調べ、結果を合わせればよいからです。以後の章で「連結とする」と仮定することが多いのは、このためです。</p>

            <p className="leading-relaxed">橋と切断点は、数の上では小さな存在ですが、グラフの弱点を示します。実際の通信網を設計するときは、これらがないかをまず確認します。深さ優先探索を使うと、辺の本数に比例する手間ですべて見つけられます。</p>

            <p className="leading-relaxed">次の節では、閉路の長さの偶奇が、グラフの構造を決めることを見ます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>どの2頂点も道で結べるグラフを連結という</li>
                    <li>頂点集合は連結成分に分割される</li>
                    <li>除くと成分が増える辺を橋、頂点を切断点という</li>
                    <li>辺が橋であることは、どの閉路にも含まれないことと同値である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
