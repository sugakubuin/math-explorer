import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1h } from '../figures/Figures';

export default function WalksPathsAndCycles() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">地図で目的地までの行き方を調べるとき、私たちは道路を順にたどります。グラフでも、辺を順にたどる列を考えると、「行けるかどうか」や「どれだけ離れているか」を議論できます。</p>

            <p className="leading-relaxed">ただし、たどり方には種類があります。同じ場所を何度通ってもよいのか、通ってはいけないのか、出発点に戻るのか。これらを区別しないと、定理の主張があいまいになります。</p>

            <p className="leading-relaxed">この節では言葉を整理し、2頂点の間の距離を定めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">歩道と道</h2>

            <p className="leading-relaxed">まずは制限のない歩き方を定めます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (歩道と道)">
                <p>頂点と辺を交互に並べた列 <InlineMath math="v_0, e_1, v_1, \dots, e_k, v_k" /> で、各 <InlineMath math="e_i" /> が <InlineMath math="v_{i-1}" /> と <InlineMath math="v_i" /> を結ぶものを、<InlineMath math="v_0" /> から <InlineMath math="v_k" /> への<b>歩道</b>（walk）といい、<InlineMath math="k" /> をその<b>長さ</b>という。単純グラフでは頂点の列 <InlineMath math="v_0 v_1 \cdots v_k" /> だけで歩道が定まる。辺が重複しない歩道を<b>小道</b>（trail、路）、頂点が重複しない歩道を<b>道</b>（path）という。<InlineMath math="v_0 = v_k" /> である歩道は<b>閉じている</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (完全グラフの歩道)">
                <p><InlineMath math="K_4" /> の頂点を <InlineMath math="1, 2, 3, 4" /> とする。<InlineMath math="1 2 1 3" /> は辺 <InlineMath math="12" /> を2回通るので、歩道だが小道ではない。<InlineMath math="1 2 3 1 4" /> は辺の重複はないが頂点 <InlineMath math="1" /> を2回通るので、小道だが道ではない。<InlineMath math="1 2 3 4" /> は道である。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>小道 <InlineMath math="1 2 3 1 4" />（左）と道 <InlineMath math="1 2 3 4" />（右）。数字は通る順</>}>
                <FigA1h />
            </Figure>

            <p className="leading-relaxed">次の事実は、「行ける」ことを示すには歩道を見つければ十分であることを保証します。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (歩道から道を取り出す)">
                <p><InlineMath math="u" /> から <InlineMath math="v" /> への歩道があれば、<InlineMath math="u" /> から <InlineMath math="v" /> への道がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u" /> から <InlineMath math="v" /> への歩道のうち、長さが最小のもの <InlineMath math="v_0 v_1 \cdots v_k" /> をとる。もし <InlineMath math="i \lt j" /> で <InlineMath math="v_i = v_j" /> となれば、<InlineMath math="v_0 \cdots v_i v_{j+1} \cdots v_k" /> はより短い歩道になり、最小性に反する。よってこの歩道は道である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">このように「最小のものをとる」論法は、グラフ理論で繰り返し使う強力な方法です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">閉路と距離</h2>

            <p className="leading-relaxed">出発点に戻る歩き方のうち、途中で同じ頂点を通らないものが閉路です。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (閉路)">
                <p>長さが <InlineMath math="3" /> 以上の閉じた歩道で、<InlineMath math="v_0 = v_k" /> のほかに頂点の重複がないものを<b>閉路</b>（cycle、サイクル）という。長さが偶数の閉路を<b>偶閉路</b>、奇数の閉路を<b>奇閉路</b>という。閉路を含まないグラフは<b>非巡回</b>であるという。</p>
            </ContentBox>

            <p className="leading-relaxed">長さの条件は、<InlineMath math="u v u" /> のように行って戻るだけの列を閉路に含めないためのものです。</p>

            <ContentBox type="example" title="Example 2.1-2 (三角形と四角形)">
                <p><InlineMath math="K_4" /> には、三角形（長さ <InlineMath math="3" /> の閉路）が、3頂点の選び方の数だけあり <InlineMath math="4" /> 個ある。長さ <InlineMath math="4" /> の閉路は、4頂点を一周する順序の数で <InlineMath math="3" /> 個ある（出発点と回る向きを区別しない）。</p>
            </ContentBox>

            <p className="leading-relaxed">歩道と閉路の関係を、後で使う形にまとめておきます。</p>

            <ContentBox type="lemma" title="Lemma 2.1-1 (奇数長の閉じた歩道)">
                <p>長さが奇数の閉じた歩道があれば、奇閉路がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さ <InlineMath math="k" /> についての帰納法で示す。長さ <InlineMath math="1" /> の閉じた歩道は単純グラフにはない。奇数長の閉じた歩道 <InlineMath math="v_0 v_1 \cdots v_k" /> をとる。<InlineMath math="v_0 = v_k" /> のほかに頂点の重複がなければ、長さは <InlineMath math="3" /> 以上なので奇閉路そのものである。<InlineMath math="i \lt j \lt k" /> で <InlineMath math="v_i = v_j" /> となる重複があれば、<InlineMath math="v_i \cdots v_j" /> と、残りの <InlineMath math="v_0 \cdots v_i v_{j+1} \cdots v_k" /> の2つの閉じた歩道に分かれる。長さの和は <InlineMath math="k" /> で奇数なので、一方は奇数長で <InlineMath math="k" /> より短い。帰納法の仮定からそこに奇閉路がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">偶数長の閉じた歩道には、同じ結論は成り立ちません。<InlineMath math="u v u" /> は長さ <InlineMath math="2" /> の閉じた歩道ですが、閉路を含みません。</p>

            <p className="leading-relaxed">次に、頂点の間の隔たりを数で表します。</p>

            <ContentBox type="definition" title="Definition 2.1-3 (距離と直径)">
                <p><InlineMath math="u" /> から <InlineMath math="v" /> への道の長さの最小値を <InlineMath math="u" /> と <InlineMath math="v" /> の<b>距離</b>（distance）といい、<InlineMath math="d(u, v)" /> と書く。道がないときは <InlineMath math="d(u, v) = \infty" /> とする。距離が最小値をとる道を<b>最短路</b>（shortest path）という。距離の最大値を <InlineMath math="G" /> の<b>直径</b>（diameter）といい、次のように書く。</p>
                <BlockMath math="\mathrm{diam}(G) = \max_{u, v \in V} d(u, v)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (6頂点の輪の距離)">
                <p><InlineMath math="C_6" /> の頂点を順に <InlineMath math="1, \dots, 6" /> とする。<InlineMath math="1" /> から <InlineMath math="4" /> へは <InlineMath math="1234" /> と <InlineMath math="1654" /> の2つの道があり、どちらも長さ <InlineMath math="3" /> なので <InlineMath math="d(1, 4) = 3" /> である。どの2頂点も距離は <InlineMath math="3" /> 以下なので、直径は <InlineMath math="3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この距離は、ふつうの距離と同じ性質を持ちます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (距離の公理)">
                <p>道で結べる頂点 <InlineMath math="u, v, w" /> について次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="d(u, v) \geq 0" /> であり、<InlineMath math="d(u, v) = 0" /> となるのは <InlineMath math="u = v" /> のときに限る。</p>
                <p className="mt-2">(2) <InlineMath math="d(u, v) = d(v, u)" /> である。</p>
                <p className="mt-2">(3) 次の三角不等式が成り立つ。</p>
                <BlockMath math="d(u, w) \leq d(u, v) + d(v, w)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 道の長さは <InlineMath math="0" /> 以上で、長さ <InlineMath math="0" /> の道は頂点1個だけからなる。</p>
                <p className="mt-2">(2) <InlineMath math="u" /> から <InlineMath math="v" /> への道を逆順にたどると、同じ長さの <InlineMath math="v" /> から <InlineMath math="u" /> への道になる。</p>
                <p className="mt-2">(3) <InlineMath math="u" /> から <InlineMath math="v" /> への最短路と、<InlineMath math="v" /> から <InlineMath math="w" /> への最短路をつなぐと、長さ <InlineMath math="d(u,v) + d(v,w)" /> の歩道になる。歩道があればそれ以下の長さの道があるので、不等式が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最短路は、実際の経路案内の中心にある考え方です。辺に長さが付いた場合の最短路は、ダイクストラ法などのアルゴリズムで求めます。</p>

            <ContentBox type="remark" title="六次の隔たり">
                <p>世界中の人を知人関係で結んだグラフでは、任意の2人の距離がとても小さいという観察があり、「六次の隔たり」と呼ばれます。頂点の数が膨大でも距離が小さいという性質は、多くの現実のネットワークに共通しています。</p>
            </ContentBox>

            <p className="leading-relaxed">用語の使い分けは、本によって少しずつ異なります。歩道を「路」と呼んだり、道を「パス」と呼んだりします。読むときは、頂点の重複と辺の重複のどちらを禁じているかを確かめると、混乱を避けられます。</p>

            <p className="leading-relaxed">次の節では、互いに行き来できる頂点の集まりに注目して、グラフ全体を分割します。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>歩道は頂点の重複を許し、道は許さない</li>
                    <li>歩道があれば道がある</li>
                    <li>奇数長の閉じた歩道があれば奇閉路がある</li>
                    <li>最短の道の長さが距離であり、三角不等式をみたす</li>
                </ul>
            </ContentBox>
        </section>
    );
}
