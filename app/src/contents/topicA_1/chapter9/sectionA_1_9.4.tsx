import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EdmondsKarp() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">フォード＝ファルカーソン法は、増加路の選び方を指定していません。選び方が悪いと、容量の大きさに比例する回数の増加が必要になります。</p>

            <p className="leading-relaxed">辺の本数が少なくても、容量が100万なら200万回の増加を要する例があります。</p>

            <p className="leading-relaxed">エドモンズとカープは、辺の本数が最も少ない増加路を選ぶだけで、回数が容量によらず抑えられることを示しました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エドモンズ＝カープ法</h2>

            <p className="leading-relaxed">選び方を指定します。</p>

            <ContentBox type="definition" title="Definition 9.4-1 (エドモンズ＝カープ法)">
                <p>フォード＝ファルカーソン法で、増加路として、残余グラフで弧の本数が最も少ないものを幅優先探索で選ぶ方法を<b>エドモンズ＝カープ法</b>（Edmonds–Karp algorithm）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-1 (ネットワークNでの実行)">
                <p>空のフローから始める。長さ <InlineMath math="2" /> の道 <InlineMath math="s a t" /> で <InlineMath math="2" />、長さ <InlineMath math="2" /> の道 <InlineMath math="s b t" /> で <InlineMath math="2" /> を流す。次の最短路は <InlineMath math="s a b t" /> で、残余容量の最小は <InlineMath math="1" /> なので <InlineMath math="1" /> 流す。値は <InlineMath math="5" /> になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算量の解析</h2>

            <p className="leading-relaxed">解析の鍵は、残余グラフでのソースからの距離が減らないことです。</p>

            <ContentBox type="lemma" title="Lemma 9.4-1 (距離の単調性)">
                <p>エドモンズ＝カープ法の増加で、各頂点 <InlineMath math="v" /> の、残余グラフでの <InlineMath math="s" /> からの距離は減らない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>増加の前後の距離を <InlineMath math="d, d'" /> とする。<InlineMath math="d'(v) \lt d(v)" /> となる頂点があるとして、その中で <InlineMath math="d'(v)" /> が最小のものを <InlineMath math="v" /> とする。増加後の最短路で <InlineMath math="v" /> の直前を <InlineMath math="u" /> とすると、<InlineMath math="d'(u) = d'(v) - 1" /> で <InlineMath math="d'(u) \geq d(u)" /> である。弧 <InlineMath math="u \to v" /> が増加前にあれば <InlineMath math="d(v) \leq d(u) + 1 \leq d'(v)" /> となり矛盾する。なければ、増加路が弧 <InlineMath math="v \to u" /> を使って <InlineMath math="u \to v" /> を作った。増加路は最短なので <InlineMath math="d(u) = d(v) + 1" /> である。よって <InlineMath math="d(v) = d(u) - 1 \leq d'(u) - 1 = d'(v) - 2" /> となり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">距離が減らないことから、回数の上界が得られます。</p>

            <ContentBox type="theorem" title="Theorem 9.4-1 (エドモンズ＝カープ法の計算量)">
                <p>頂点が <InlineMath math="n" /> 個、弧が <InlineMath math="m" /> 本（<InlineMath math="s" /> から到達できる部分で <InlineMath math="m \geq n - 1" />）のネットワークで、エドモンズ＝カープ法の増加の回数は <InlineMath math="O(nm)" /> であり、全体の手間は <InlineMath math="O(n m^2)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ボトルネックとなった残余の弧 <InlineMath math="u \to v" /> は、その増加で残余グラフから消える。このとき <InlineMath math="d(v) = d(u) + 1" /> である。再び現れるには、逆の弧 <InlineMath math="v \to u" /> を使う増加が必要で、そのとき <InlineMath math="d(u) = d(v) + 1" /> である。距離は減らないので、この <InlineMath math="d(u)" /> は前の <InlineMath math="d(u)" /> より <InlineMath math="2" /> 以上大きい。距離は <InlineMath math="n" /> 未満なので、同じ弧がボトルネックになるのは <InlineMath math="n/2" /> 回程度までである。残余の弧は高々 <InlineMath math="2m" /> 本で、増加のたびに少なくとも1本がボトルネックになるから、回数は <InlineMath math="O(nm)" /> である。1回の探索と更新は <InlineMath math="O(m)" /> なので、全体は <InlineMath math="O(n m^2)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">回数の上界には容量が現れません。したがって、容量が実数でも手順は有限回で終わり、増加路のないフローが得られます。</p>

            <ContentBox type="corollary" title="Corollary 9.4-1 (実数容量の最大流最小カット定理)">
                <p>非負の実数の容量を持つネットワークでは、最大フローが存在し、その値はカットの容量の最小値に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>エドモンズ＝カープ法は有限回で終了し、増加路のないフローを与える。最大性の特徴づけより、これは最大フローで、値に等しい容量のカットがある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最短路を選ぶことの効果は、次の例がよく示します。</p>

            <ContentBox type="example" title="Example 9.4-2 (選び方の悪い例)">
                <p><InlineMath math="s" /> から <InlineMath math="a, b" />、<InlineMath math="a, b" /> から <InlineMath math="t" /> への容量 <InlineMath math="100" /> の弧と、<InlineMath math="a \to b" /> の容量 <InlineMath math="1" /> の弧を持つネットワークでは、<InlineMath math="s a b t" /> と <InlineMath math="s b a t" /> を交互に選ぶと <InlineMath math="200" /> 回の増加が必要である。最短路を選べば <InlineMath math="2" /> 回で終わる。</p>
            </ContentBox>

            <p className="leading-relaxed">実用では、さらに速い方法も使われます。</p>

            <ContentBox type="remark" title="より速い方法">
                <p>ディニックの方法は <InlineMath math="O(n^2 m)" />、プッシュ＝再ラベル法は <InlineMath math="O(n^2 m)" /> 以下の手間で最大フローを求めます。近年は、ほぼ辺の本数に比例する時間のアルゴリズムも理論的に見つかっています。</p>
            </ContentBox>

            <p className="leading-relaxed">手間の保証は、最悪の場合についてのものである点にも注意してください。</p>

            <p className="leading-relaxed">解析では、1回の増加の手間と、増加の回数を分けて見積もりました。回数の評価が中心で、そこでは距離という量が単調に変化することを使いました。アルゴリズムの終了や手間を示すときは、一方向にしか変化しない量を見つけることが有効です。</p>

            <p className="leading-relaxed">最短の道を選ぶという指定は、実装の上では何の負担にもなりません。幅優先探索をそのまま使うだけです。小さな工夫で、手間の保証が大きく改善される例です。</p>

            <p className="leading-relaxed">容量の大きさに手間が依存しないアルゴリズムは、強多項式時間であるといわれます。</p>

            <p className="leading-relaxed">次の節では、定理をグラフの連結性の問題に応用します。</p>

            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最短の増加路を選ぶ方法をエドモンズ＝カープ法という</li>
                    <li>ソースからの距離は、増加で減らない</li>
                    <li>増加の回数は <InlineMath math="O(nm)" />、全体の手間は <InlineMath math="O(n m^2)" /> である</li>
                    <li>実数の容量でも、最大流最小カット定理が成り立つ</li>
                </ul>
            </ContentBox>
        </section>
    );
}
