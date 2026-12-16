import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41713 } from '../figures/Figures';

export default function GamblersRuin() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">所持金 <InlineMath math="i" /> 円の人が、1回ごとに1円を勝つか負けるかの賭けを続けます。所持金が <InlineMath math="0" /> になるか、目標の <InlineMath math="N" /> 円に達したら終了です。目標を達成できる確率はどのくらいでしょうか。勝負は何回くらい続くでしょうか。</p>

            <p className="leading-relaxed">この問題は、パスカルとフェルマーの往復書簡にさかのぼる、確率論の古典です。わずかに不利な賭けが、長く続けるとどれほど不利になるかを、数値で示してくれます。前の節の方程式は、この場合には差分方程式になり、完全に解けます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">破産確率</h2>

            <p className="leading-relaxed">設定を明確にします。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (ギャンブラーの破産の模型)">
                <p><InlineMath math="\lbrace 0, 1, \ldots, N \rbrace" /> 上で、<InlineMath math="0 < i < N" /> では確率 <InlineMath math="p" /> で <InlineMath math="i+1" />、確率 <InlineMath math="q = 1 - p" /> で <InlineMath math="i - 1" /> へ移り、<InlineMath math="0" /> と <InlineMath math="N" /> は吸収状態とする連鎖を考える。<InlineMath math="0 < p < 1" /> とする。<InlineMath math="N" /> に吸収される確率を<b>勝つ確率</b>、<InlineMath math="0" /> に吸収される確率を<b>破産確率</b>（ruin probability）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (目標が2の場合)">
                <p><InlineMath math="N = 2" />、<InlineMath math="i = 1" /> では1回で終わり、勝つ確率は <InlineMath math="p" />、破産確率は <InlineMath math="q" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般の場合は、隣り合う値の差に注目します。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (勝つ確率の公式)">
                <p>所持金 <InlineMath math="i" /> から出発して勝つ確率 <InlineMath math="h(i)" /> は、<InlineMath math="p = 1/2" /> なら <InlineMath math="i/N" /> であり、<InlineMath math="p \neq 1/2" /> なら <InlineMath math="r = q/p" /> とおいて次で与えられる。</p>
                <BlockMath math="h(i) = \frac{1 - r^i}{1 - r^N}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h(i) = p \, h(i+1) + q \, h(i-1)" /> を変形すると</p>
                <BlockMath math="h(i+1) - h(i) = r \, (h(i) - h(i-1))" />
                <p className="mt-2">となる。よって <InlineMath math="h(i) = h(1) (1 + r + \cdots + r^{i-1})" /> である。<InlineMath math="h(N) = 1" /> から <InlineMath math="h(1)" /> が定まり、主張を得る。解の一意性は Proposition 4.1-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">偏りの影響の大きさを、ルーレットで確かめます。</p>

            <ContentBox type="example" title="Example 4.2-2 (ルーレット)">
                <p>赤に賭けるときの勝つ確率は <InlineMath math="p = 18/38" /> である。<InlineMath math="i = 10" />、<InlineMath math="N = 20" /> では <InlineMath math="r = 10/9" /> で、<InlineMath math="h = 1/(1 + r^{10}) \approx 0.26" /> となる。公平なら <InlineMath math="0.5" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">1回あたりの不利は約5パーセントですが、倍にできる確率は半分近くまで下がりました。</p>

            <Figure label="Figure 4.2-1" caption={<>目標が20のときの勝つ確率。1回の勝率が少し下がるだけで、曲線は大きく下に曲がる。</>}>
                <Fig41713 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">継続時間</h2>

            <p className="leading-relaxed">次に、勝負が終わるまでの回数の期待値を求めます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (勝負の継続時間)">
                <p>吸収されるまでの平均回数 <InlineMath math="D(i)" /> は、<InlineMath math="p = 1/2" /> なら <InlineMath math="i(N-i)" /> である。<InlineMath math="p \neq 1/2" /> なら次で与えられる。</p>
                <BlockMath math="D(i) = \frac{i - N h(i)}{q - p}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.1-2 の方程式は <InlineMath math="D(i) = 1 + p D(i+1) + q D(i-1)" />、<InlineMath math="D(0) = D(N) = 0" /> である。<InlineMath math="p = 1/2" /> では <InlineMath math="i(N-i)" /> がこれを満たす。<InlineMath math="p \neq 1/2" /> では、<InlineMath math="i/(q-p)" /> が非斉次の式を、<InlineMath math="h(i)" /> が斉次の式を満たし、与えた式は両端で <InlineMath math="0" /> になる。解は Proposition 4.1-1 より一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公平な賭けでは、中央から出発した勝負が最も長く続きます。</p>

            <ContentBox type="example" title="Example 4.2-3 (継続時間の比較)">
                <p><InlineMath math="i = 10" />、<InlineMath math="N = 20" /> では、公平な賭けは平均 <InlineMath math="100" /> 回、ルーレットは平均約 <InlineMath math="92" /> 回続く。</p>
            </ContentBox>

            <p className="leading-relaxed">相手の資金が非常に大きい場合は、<InlineMath math="N" /> を大きくした極限を考えます。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (無限の資金をもつ相手)">
                <p>相手が無限の資金をもつとき、破産確率は <InlineMath math="p \leq 1/2" /> なら <InlineMath math="1" /> で、<InlineMath math="p > 1/2" /> なら <InlineMath math="(q/p)^i" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N" /> より先に <InlineMath math="0" /> に着く事象は <InlineMath math="N" /> とともに増え、和集合は「いつか <InlineMath math="0" /> に着く」事象である。よって破産確率は <InlineMath math="1 - h(i)" /> の <InlineMath math="N \to \infty" /> の極限である。Theorem 4.2-1 の式から主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公平な賭けであっても、資金に限りのある側は、いつかは必ず破産します。</p>

            <ContentBox type="example" title="Example 4.2-4 (有利な賭け)">
                <p><InlineMath math="p = 0.6" />、<InlineMath math="i = 10" /> では、破産確率は <InlineMath math="(2/3)^{10} \approx 0.017" /> である。有利でも、所持金が少なければ破産の危険は無視できない。</p>
            </ContentBox>

            <p className="leading-relaxed">差分方程式を解くことで、すべてが明示的に求まりました。次の節では、同じ結果を、まったく別の考え方で導きます。</p>

            <ContentBox type="remark" title="大胆な賭け方">
                <p>不利な賭けで目標額を目指すなら、少しずつ賭けるより、一度に大きく賭けるほうが達成確率は高くなります。賭ける回数が多いほど、大数の法則によって不利が確実に現れるからです。</p>
            </ContentBox>

            <p className="leading-relaxed">継続時間の公式は、直感に反することがあります。公平な賭けで所持金1、目標100なら、勝つ確率は1パーセントですが、平均継続回数は99回です。大部分はすぐに破産し、ごく一部の非常に長い勝負が平均を押し上げます。期待値だけで典型的な長さを判断してはいけません。分布の偏りにも注意を向けてください。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>勝つ確率は、公平なら <InlineMath math="i/N" />、偏りがあれば <InlineMath math="(1-r^i)/(1-r^N)" /> である。</li>
                    <li>公平な賭けの平均継続時間は <InlineMath math="i(N-i)" /> である。</li>
                    <li>無限の資金をもつ相手には、勝率が半分以下なら必ず破産する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
