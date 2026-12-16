import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EulerFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">立方体には頂点が8個、辺が12本、面が6枚あります。<InlineMath math="8 - 12 + 6 = 2" /> です。正四面体では <InlineMath math="4 - 6 + 4 = 2" />、正二十面体では <InlineMath math="12 - 30 + 20 = 2" /> となります。</p>

            <p className="leading-relaxed">どの凸多面体でもこの値は <InlineMath math="2" /> になります。これがオイラーの多面体公式です。多面体の辺と頂点は平面グラフとして描けるので、公式はグラフの定理として証明できます。</p>

            <p className="leading-relaxed">この節では、その証明を辺の本数の帰納法で与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラーの多面体公式</h2>

            <p className="leading-relaxed">連結な平面グラフについての等式です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (オイラーの多面体公式)">
                <p>連結な平面グラフの頂点、辺、面の個数をそれぞれ <InlineMath math="V, E, F" /> とすると、次が成り立つ。</p>
                <BlockMath math="V - E + F = 2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E" /> の帰納法で示す。グラフが木ならば <InlineMath math="E = V - 1" /> である。木の辺はすべて橋なので、辺を1本ずつ取り除いても面の個数は変わらず、辺のないグラフの面は1つだから <InlineMath math="F = 1" /> である。よって <InlineMath math="V - (V-1) + 1 = 2" /> となる。</p>
                <p className="mt-2">木でなければ閉路があり、閉路上の辺 <InlineMath math="e" /> を除いても連結である。面の個数は、辺の両側の面についての命題より <InlineMath math="F - 1" /> になり、辺は <InlineMath math="E - 1" /> 本になる。帰納法の仮定から <InlineMath math="V - (E-1) + (F-1) = 2" /> であり、これは求める等式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">多面体のグラフで、公式の値を確かめます。</p>

            <ContentBox type="example" title="Example 6.2-1 (4頂点の完全グラフと正二十面体)">
                <p><InlineMath math="K_4" /> の平面埋め込みでは <InlineMath math="4 - 6 + 4 = 2" /> である。正二十面体のグラフは <InlineMath math="12" /> 頂点 <InlineMath math="30" /> 辺で、面は三角形が <InlineMath math="20" /> 枚なので <InlineMath math="12 - 30 + 20 = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">公式から、面の個数は埋め込みの仕方によらないことが分かります。<InlineMath math="F = E - V + 2" /> だからです。描き方を変えると個々の面の形は変わりますが、枚数は変わりません。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (成分が複数の場合)">
                <p><InlineMath math="c" /> 個の連結成分を持つ平面グラフでは、次が成り立つ。</p>
                <BlockMath math="V - E + F = 1 + c" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>異なる成分を、面の内部を通る辺で順につないでいく。そのように辺を <InlineMath math="c - 1" /> 本加えて連結にできる。加えた辺は橋なので面の個数は変わらない。連結なグラフに公式を使うと <InlineMath math="V - (E + c - 1) + F = 2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">球面との対応</h2>

            <p className="leading-relaxed">平面の外面は特別に見えますが、実は他の面と区別する理由がありません。</p>

            <ContentBox type="example" title="Example 6.2-2 (球面への移し替え)">
                <p>球面を、北極を通る直線で赤道面に対応させる写像（立体射影）を使うと、平面グラフは球面上のグラフに移る。外面は北極を含む面になる。球面を回してから戻せば、好きな面を外面にした平面埋め込みが得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">したがって、球面に交差なく描けるグラフと、平面に交差なく描けるグラフは同じものです。凸多面体は中心から球面に投影できるので、多面体の公式はグラフの公式の特別な場合になります。</p>

            <p className="leading-relaxed">値 <InlineMath math="2" /> は球面という図形に固有の数で、<b>オイラー標数</b>（Euler characteristic）といいます。ドーナツの表面に描いたグラフでは、面がすべて円板の形ならば <InlineMath math="V - E + F = 0" /> となります。</p>

            <p className="leading-relaxed">オイラーの公式を使うと、正多面体が5種類しかないことも示せます。</p>

            <ContentBox type="example" title="Example 6.2-3 (正多面体の分類)">
                <p>すべての頂点の次数が <InlineMath math="p" />、すべての面が <InlineMath math="q" /> 角形なら、<InlineMath math="pV = 2E = qF" /> である。これを公式に入れると <InlineMath math="\dfrac{1}{p} + \dfrac{1}{q} = \dfrac{1}{2} + \dfrac{1}{E}" /> を得る。<InlineMath math="p, q \geq 3" /> では、解は <InlineMath math="(p, q) = (3,3), (3,4), (4,3), (3,5), (5,3)" /> の5通りだけである。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、公式の値が何を意味するのかに触れておきます。</p>

            <ContentBox type="remark" title="曲面の分類への入り口">
                <p>穴が <InlineMath math="g" /> 個ある閉じた曲面では、この値は <InlineMath math="2 - 2g" /> になります。グラフを描いて数えるだけで曲面の形が分かるという考えは、位相幾何学の出発点の一つです。</p>
            </ContentBox>

            <p className="leading-relaxed">公式は、3つの量のうち2つが分かれば残りが決まることを意味します。面を数えるのが難しいときは、頂点と辺の個数から計算できます。</p>

            <p className="leading-relaxed">次の節では、公式を使って、平面グラフの辺の本数に上限があることを示します。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連結な平面グラフでは <InlineMath math="V - E + F = 2" /> が成り立つ</li>
                    <li>面の個数は埋め込みの仕方によらない</li>
                    <li>平面に描けることと球面に描けることは同じである</li>
                </ul>
            </ContentBox>
        </section>
    );
}
