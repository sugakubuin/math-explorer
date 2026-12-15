import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1s } from '../figures/Figures';

export default function PrimAlgorithm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">クラスカル法では、選んだ辺があちこちに散らばって育ち、最後に1つの木にまとまりました。これに対して、1つの頂点から木を少しずつ大きくしていく方法もあります。</p>

            <p className="leading-relaxed">途中の状態が常に1つの木なので、管理がしやすいという利点があります。</p>

            <p className="leading-relaxed">この節ではその方法の正しさを示し、2つの方法の手間を比較します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">プリム法</h2>

            <p className="leading-relaxed">今の木から外へ伸びる辺のうち、最も安いものを足していきます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (プリム法の正しさ)">
                <p>連結な重み付きグラフで、1つの頂点だけの木から始め、木の頂点と木にない頂点を結ぶ辺のうち重みが最小のものを木に加える操作を繰り返すと、最後に得られる木は最小全域木である。この手順を<b>プリム法</b>（Prim algorithm）という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>今の木の辺の集合 <InlineMath math="F" /> が最小全域木に含まれるとする。<InlineMath math="S" /> を今の木の頂点の全体とすると、<InlineMath math="F" /> の辺は <InlineMath math="S" /> と <InlineMath math="V - S" /> を横切らない。選ぶ辺 <InlineMath math="e" /> は横切る辺の中で最小なので、カットの性質より、<InlineMath math="F" /> と <InlineMath math="e" /> を含む最小全域木がある。<InlineMath math="G" /> は連結なので <InlineMath math="S \neq V" /> の間は横切る辺があり、最後には全頂点を含む。このとき得られる全域木は最小全域木に含まれるので、最小全域木である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">記号の意味を、多項式の例で確かめておきます。</p>

            <ContentBox type="example" title="Example 4.5-1 (プリム法の実行)">
                <p>前の節の5頂点のグラフで <InlineMath math="a" /> から始める。<InlineMath math="\{a\}" /> から出る最小の辺は <InlineMath math="ac = 1" />、次に <InlineMath math="\{a, c\}" /> から出る最小は <InlineMath math="bc = 3" />、次に <InlineMath math="bd = 2" />、最後に <InlineMath math="ce = 6" /> である。得られる辺の集合はクラスカル法と同じで、重みは <InlineMath math="12" /> である。選ぶ順は異なる。</p>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption={<>プリム法の途中。青い頂点が今の木、点線の辺が木と外を結ぶ候補</>}>
                <FigA1s />
            </Figure>

            <p className="leading-relaxed">図の段階では、候補の中で最も軽い辺が次に選ばれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算の手間の比較</h2>

            <p className="leading-relaxed">アルゴリズムの手間は、入力が大きくなったときの増え方で比べます。そのための記号を用意します。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (計算量の記号)">
                <p>正の値をとる関数 <InlineMath math="f, g" /> について、定数 <InlineMath math="C" /> があって十分大きいすべての入力で <InlineMath math="f \leq C g" /> となるとき、<InlineMath math="f = O(g)" /> と書く。アルゴリズムの基本操作の回数の増え方を<b>計算量</b>（computational complexity）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (増え方の比較)">
                <p><InlineMath math="f(n) = 3n^2 + 5n" /> は、<InlineMath math="n \geq 1" /> で <InlineMath math="f(n) \leq 8 n^2" /> なので <InlineMath math="f(n) = O(n^2)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この記号を使うと、2つの方法の手間は次のように表せます。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (2つの方法の手間)">
                <p>頂点が <InlineMath math="n" /> 個、辺が <InlineMath math="m" /> 本の連結グラフについて、次が成り立つ。</p>
                <p className="mt-2">(1) クラスカル法は <InlineMath math="O(m \log m)" /> の手間で実行できる。</p>
                <p className="mt-2">(2) プリム法は <InlineMath math="O(m \log n)" /> の手間で実行できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="m" /> 本の辺の並べ替えは <InlineMath math="O(m \log m)" /> でできる。閉路ができるかは、各頂点がどの成分にあるかを記録すれば分かる。2つの成分をまとめるときに小さい方の番号を書き換えると、1つの頂点の書き換えは成分の大きさが倍になるときだけなので高々 <InlineMath math="\log_2 n" /> 回、全体で <InlineMath math="O(n \log n)" /> である。連結なので <InlineMath math="n - 1 \leq m" /> であり、合計は <InlineMath math="O(m \log m)" /> である。</p>
                <p className="mt-2">(2) 木の外の頂点に、木との間の最小の辺の重みを持たせ、小さい順に取り出せる二分ヒープに入れる。取り出しは <InlineMath math="n" /> 回、重みの更新は辺ごとに高々1回で、1回の操作は <InlineMath math="O(\log n)" /> である。合計は <InlineMath math="O((n + m) \log n)" /> で、<InlineMath math="n - 1 \leq m" /> より <InlineMath math="O(m \log n)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単純グラフでは <InlineMath math="m \leq n(n-1)/2" /> なので <InlineMath math="\log m \leq 2 \log n" /> となり、2つの見積もりは定数倍の違いです。実際の速さは、グラフの形とデータ構造の工夫で変わります。</p>

            <ContentBox type="remark" title="歴史と使いどころ">
                <p>プリム法は、ヤルニークやダイクストラも独立に見つけています。辺が非常に多いグラフでは、ヒープを使わずに配列で最小値を探すと <InlineMath math="O(n^2)" /> となり、こちらの方が有利になります。</p>
            </ContentBox>

            <p className="leading-relaxed">どちらを使うかは、辺の本数とデータの持ち方を見て決めるとよいでしょう。結果として得られる重みは同じです。</p>

            <p className="leading-relaxed">2つの方法は、木の育て方が違います。一方は多数の小さな木を併合し、他方は1つの木を広げます。どちらも各段階でカットの性質をみたす辺を選んでいるので、正しい答えに到達します。</p>

            <p className="leading-relaxed">実装の面では、クラスカル法は辺の一覧があれば動き、プリム法は各頂点の隣の一覧があると都合がよいという違いがあります。入力の形に合わせて選ぶとよいでしょう。</p>

            <p className="leading-relaxed">以上で、木についての基本的な理論と応用を学びました。次の章では、辺や頂点をもれなく通る歩き方を考えます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>プリム法は、今の木から外へ出る最小の辺を加え続ける</li>
                    <li>正しさは、クラスカル法と同じくカットの性質から従う</li>
                    <li>二分ヒープを使うと手間は <InlineMath math="O(m \log n)" /> である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
