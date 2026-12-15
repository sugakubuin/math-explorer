import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4173 } from '../figures/Figures';

export default function BasicExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">一般論を進める前に、代表的な例をそろえておきます。ここで扱う例は、以後の章で定理を試すための実験台になります。同じ定義から、まったく異なる長時間の振る舞いが現れることを確かめてください。</p>

            <p className="leading-relaxed">状態空間が無限の例では、連鎖がどこまでも遠くへ行ってしまう可能性があります。有限の例では、行ったり来たりを繰り返しながら、ある分布へ落ち着くことがあります。この違いを意識しながら、遷移確率を書き下していきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ランダムウォーク</h2>

            <p className="leading-relaxed">最も基本的な無限状態の例は、格子の上を動くランダムな歩みです。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (単純ランダムウォーク)">
                <p>状態空間を <InlineMath math="\mathbb{Z}^d" /> とし、<InlineMath math="|x - y| = 1" /> のとき <InlineMath math="p(x,y) = 1/(2d)" />、それ以外で <InlineMath math="0" /> とする連鎖を、<InlineMath math="d" /> 次元の<b>単純ランダムウォーク</b>（simple random walk）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (1次元で原点に戻る確率)">
                <p><InlineMath math="d = 1" /> では、<InlineMath math="2n" /> 回後に原点にいるのは右と左が <InlineMath math="n" /> 回ずつのときである。</p>
                <BlockMath math="p^{(2n)}(0,0) = \binom{2n}{n} \frac{1}{4^n}" />
                <p className="mt-2"><InlineMath math="n = 1" /> では <InlineMath math="1/2" />、<InlineMath math="n = 2" /> では <InlineMath math="3/8" /> である。奇数回後には戻れない。</p>
            </ContentBox>

            <p className="leading-relaxed">原点に戻る確率は <InlineMath math="n" /> とともに減っていきますが、<InlineMath math="0" /> に近づく速さが重要です。この和が発散するかどうかで、何度でも戻ってくるかが決まることを第2章で示します。有限のグラフの上でも、同じように歩みを考えられます。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (グラフ上のランダムウォーク)">
                <p>有限グラフの各頂点が少なくとも1本の辺をもつとする。頂点 <InlineMath math="x" /> の次数を <InlineMath math="\deg x" /> とし、隣接する <InlineMath math="y" /> へ <InlineMath math="p(x,y) = 1/\deg x" /> で移る連鎖を、<b>グラフ上のランダムウォーク</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (3頂点の道)">
                <p>頂点 <InlineMath math="1, 2, 3" /> が <InlineMath math="1 - 2 - 3" /> とつながるとする。<InlineMath math="p(1,2) = p(3,2) = 1" />、<InlineMath math="p(2,1) = p(2,3) = 1/2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">グラフの場合、定常分布は次数を見るだけで分かります。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (グラフの定常分布)">
                <p>グラフ上のランダムウォークは、次の分布を定常分布にもつ。</p>
                <BlockMath math="\pi(x) = \frac{\deg x}{\sum_{z} \deg z}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y" /> に移れるのは <InlineMath math="y" /> の隣の <InlineMath math="x" /> だけである。<InlineMath math="\deg x \cdot p(x,y) = 1" /> だから</p>
                <BlockMath math="\sum_x \pi(x) p(x,y) = \frac{\deg y}{\sum_z \deg z}" />
                <p className="mt-2">となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明は、ある頂点に流れ込む確率を、隣の頂点について足し合わせるだけです。辺1本あたりを通る流れが、どの辺でも向きによらず同じになっていることに注目してください。</p>

            <ContentBox type="example" title="Example 1.3-3 (道グラフの定常分布)">
                <p>3頂点の道では次数が <InlineMath math="1, 2, 1" /> だから、<InlineMath math="\pi = (1/4, 1/2, 1/4)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">よく通る頂点ほど定常分布の値が大きい、という直感どおりの結果です。次の例は、物理学に由来します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エーレンフェストの壺と待ち行列の原型</h2>

            <p className="leading-relaxed">2つの箱に <InlineMath math="N" /> 個の玉があり、毎回ランダムに1個の玉を選んで、もう一方の箱へ移します。気体の分子が壁の穴を行き来する様子の模型で、エーレンフェスト夫妻が熱力学の第2法則を説明するために考えました。</p>

            <ContentBox type="definition" title="Definition 1.3-3 (エーレンフェストの壺)">
                <p>状態空間を <InlineMath math="\lbrace 0, 1, \ldots, N \rbrace" /> とし</p>
                <BlockMath math="p(k, k-1) = \frac{k}{N}, \quad p(k, k+1) = \frac{N-k}{N}" />
                <p className="mt-2">とする連鎖を<b>エーレンフェストの壺</b>（Ehrenfest urn model）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (玉が4個の場合)">
                <p><InlineMath math="N = 4" /> で左の箱が空なら、次は確率 <InlineMath math="1" /> で1個になる。3個なら、確率 <InlineMath math="3/4" /> で2個に戻り、確率 <InlineMath math="1/4" /> で4個になる。</p>
            </ContentBox>

            <p className="leading-relaxed">玉が偏るほど、均等に戻る向きの確率が大きくなります。長時間の後には、各玉がでたらめに箱を選んだ状態に落ち着くと予想できます。</p>

            <Figure label="Figure 1.3-1" caption={<>玉が4個の場合の遷移図。偏った状態からは中央へ戻る矢印の確率が大きい。</>}>
                <Fig4173 />
            </Figure>

            <ContentBox type="proposition" title="Proposition 1.3-2 (壺の定常分布)">
                <p>エーレンフェストの壺の定常分布として、二項分布がとれる。</p>
                <BlockMath math="\pi(k) = \binom{N}{k} \frac{1}{2^N}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直接の計算により</p>
                <BlockMath math="\pi(k) \frac{N-k}{N} = \pi(k+1) \frac{k+1}{N}" />
                <p className="mt-2">が成り立つ。両辺は <InlineMath math="\displaystyle \binom{N-1}{k} 2^{-N}" /> である。よって <InlineMath math="k" /> から上へ出る量と上から入る量が等しく、下側も同様だから、<InlineMath math="\pi P = \pi" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">二項分布は、各玉が独立に、左右どちらかの箱を半々の確率で選んだときの分布です。連鎖の操作は、この状態を変えません。玉の数が多い場合の値を見ると、定常状態の意味がはっきりします。</p>

            <ContentBox type="example" title="Example 1.3-5 (100個の場合)">
                <p><InlineMath math="N = 100" /> では、定常状態で左が空である確率は <InlineMath math="2^{-100}" /> で、約 <InlineMath math="8 \times 10^{-31}" /> である。可能ではあるが、実際にはまず観察されない。</p>
            </ContentBox>

            <p className="leading-relaxed">逆向きには戻れるのに、実際には戻らないように見える。これが、可逆な力学から不可逆な現象が現れる仕組みの説明です。次の例は、待ち行列の最も簡単な形です。</p>

            <ContentBox type="example" title="Example 1.3-6 (待ち行列の原型)">
                <p>客の数を状態とする。<InlineMath math="x \geq 1" /> では確率 <InlineMath math="p" /> で1人増え、確率 <InlineMath math="1 - p" /> で1人減る。<InlineMath math="x = 0" /> では確率 <InlineMath math="p" /> で1人になり、確率 <InlineMath math="1 - p" /> で <InlineMath math="0" /> のままとする。<InlineMath math="p" /> が <InlineMath math="1/2" /> より大きいか小さいかで、長時間の様子が大きく変わる。</p>
            </ContentBox>

            <p className="leading-relaxed">この最後の例は、第3章で定常分布をもつ条件を調べ、第6章で連続時間の待ち行列へ発展させます。次の節では、「初めて0になる時刻」のような、ランダムな時刻を扱う道具を用意します。</p>

            <ContentBox type="remark" title="再帰のパラドックス">
                <p>力学の再帰定理によれば、孤立した系はいつか初期状態の近くへ戻ります。これは熱が一方向に流れるという経験と矛盾するように見えます。エーレンフェストの壺では、戻ることは確実でも、戻るまでの平均時間が <InlineMath math="2^N" /> 程度と途方もなく長いことで説明されます。</p>
            </ContentBox>

            <p className="leading-relaxed">これらの例は、後の章で繰り返し登場します。ランダムウォークは再帰性の判定に、壺は定常分布と可逆性に、待ち行列の原型は連続時間の模型につながります。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単純ランダムウォークは、隣の格子点へ等確率で移る連鎖である。</li>
                    <li>グラフ上のランダムウォークの定常分布は、次数に比例する。</li>
                    <li>エーレンフェストの壺の定常分布は二項分布である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
