import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1tt } from '../figures/Figures';

export default function Perspectives() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">代数的グラフ理論は、今も盛んに研究されている分野です。固有値は、データの分類や、乱数の生成、通信網の設計など、幅広い場面で使われています。</p>

            <p className="leading-relaxed">最後の節では、そのいくつかの入り口を紹介します。</p>

            <p className="leading-relaxed">中心にあるのは、代数的連結度が「グラフを2つに切り分けるのがどれほど大変か」を測るという事実です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分割とランダムウォーク</h2>

            <p className="leading-relaxed">頂点の集合 <InlineMath math="U" /> と残りを結ぶ辺の本数を <InlineMath math="e(U)" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 10.4-1 (カットと第2固有値)">
                <p><InlineMath math="n" /> 頂点のグラフの任意の頂点の集合 <InlineMath math="U" /> について、次が成り立つ。</p>
                <BlockMath math="e(U) \geq \mu_2 \frac{|U| (n - |U|)}{n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> の指示ベクトルを <InlineMath math="\chi" />、<InlineMath math="a = |U|" /> として <InlineMath math="y = \chi - (a/n) \mathbf{1}" /> とする。<InlineMath math="L \mathbf{1} = 0" /> と二次形式の式より <InlineMath math="y^T L y = \chi^T L \chi = e(U)" /> である。<InlineMath math="y" /> は固有ベクトル <InlineMath math="\mathbf{1}" /> に直交するので、固有ベクトルの直交基底で展開すると <InlineMath math="y^T L y \geq \mu_2 y^T y" /> である。<InlineMath math="y^T y = a (n - a)/n" /> を代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を使うと、次のグラフの代数的連結度が小さいことが分かります。</p>

            <ContentBox type="example" title="Example 10.4-1 (2つの塊をつなぐグラフ)">
                <p>2つの <InlineMath math="K_5" /> を1本の辺で結んだグラフでは、片方の塊を <InlineMath math="U" /> とすると <InlineMath math="e(U) = 1" />、<InlineMath math="a = 5" />、<InlineMath math="n = 10" /> なので、定理から <InlineMath math="\mu_2 \leq 1 \cdot 10 / 25 = 0.4" /> である。</p>
            </ContentBox>

            <Figure label="Figure 10.4-1" caption={<>1本の橋でつながる2つの塊。固有ベクトルの符号が2つの塊を分ける</>}>
                <FigA1tt />
            </Figure>

            <p className="leading-relaxed"><InlineMath math="\mu_2" /> に対応する固有ベクトルを<b>フィードラーベクトル</b>といいます。その成分の正負で頂点を分けると、切る辺の少ないよい分割が得られることが多く、データの分類に使われます（<b>スペクトルクラスタリング</b>）。</p>

            <p className="leading-relaxed">次はランダムウォークです。</p>

            <ContentBox type="definition" title="Definition 10.4-1 (ランダムウォーク)">
                <p>孤立点のないグラフで、今の頂点の隣を等確率で1つ選んで移る過程を、グラフの<b>ランダムウォーク</b>（random walk、乱歩）という。<InlineMath math="u" /> から <InlineMath math="v" /> へ移る確率を並べた行列は <InlineMath math="P = D^{-1} A" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-2 (次数と滞在の割合)">
                <p><InlineMath math="\pi_v = \deg(v) / (2m)" />（<InlineMath math="m" /> は辺の本数）とすると、次が成り立つ。</p>
                <BlockMath math="\sum_u \pi_u P_{uv} = \sum_{u \sim v} \frac{1}{2m} = \pi_v" />
                <p className="mt-2">つまりこの分布は1歩進んでも変わらない。次数の多い頂点ほど長く滞在する。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="L = D (I - P)" /> なので、ランダムウォークの混ざる速さも、固有値で調べられます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エクスパンダーグラフ</h2>

            <p className="leading-relaxed">辺が少ないのに、どこを切っても多くの辺を切ることになるグラフがあります。</p>

            <ContentBox type="definition" title="Definition 10.4-2 (エクスパンダー族)">
                <p>頂点数が限りなく大きくなる <InlineMath math="d" /> 正則グラフの列で、ある定数 <InlineMath math="c \gt 0" /> がすべてのグラフで <InlineMath math="\mu_2 \geq c" /> をみたすものを、<b>エクスパンダー族</b>（expander family）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-3 (エクスパンダーでない例)">
                <p>輪 <InlineMath math="C_n" /> は <InlineMath math="2" /> 正則だが、半分の <InlineMath math="n/2" /> 頂点の弧を <InlineMath math="U" /> とすると切る辺は <InlineMath math="2" /> 本である。定理から <InlineMath math="\mu_2 \leq 2 n / (n^2/4) = 8/n" /> で、<InlineMath math="n" /> が大きいと <InlineMath math="0" /> に近づくので、エクスパンダー族ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">エクスパンダー族は存在します。実際、ランダムに選んだ正則グラフは高い確率でこの性質を持ちます。具体的な構成は、整数論や群の表現を使って与えられます。</p>

            <ContentBox type="remark" title="組合せ論との接続">
                <p>エクスパンダーグラフは、少ない乱数で誤りを減らす方法、誤り訂正符号、通信網の設計に使われます。組合せ論の確率的な方法は、「そのようなグラフが存在する」ことを、具体的に作らずに示す強力な道具です。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、固有値はグラフの全体的な形を少ない数値に要約する働きを持っています。</p>

            <p className="leading-relaxed">固有値による下界は、切り口が必ず大きいことを保証する側の道具です。逆に、代数的連結度が小さいときには、切る辺の少ない分割が実際に存在することも知られており、チーガーの不等式と呼ばれます。</p>

            <p className="leading-relaxed">以上で、グラフ理論の基本的な内容を一通り学びました。</p>

            <ContentBox type="note" title="§10.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分割を横切る辺の本数は、<InlineMath math="\mu_2" /> で下から抑えられる</li>
                    <li>ランダムウォークの定常な分布は、次数に比例する</li>
                    <li>次数が一定で <InlineMath math="\mu_2" /> が下から抑えられるグラフの列をエクスパンダー族という</li>
                </ul>
            </ContentBox>
        </section>
    );
}
