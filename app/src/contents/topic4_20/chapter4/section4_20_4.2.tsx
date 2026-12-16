import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420q } from '../figures/Figures';

export default function LossRisk() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">推定量を比べるには、外れたときの痛手を数で表す必要があります。誤差の2乗を使うのが平均二乗誤差でした。しかし場面によっては、大きく外れることだけが問題だったり、過大評価と過小評価で損害の大きさが違ったりします。</p>

            <p className="leading-relaxed">決定理論は、推定も検定も「データを見て行動を1つ選ぶ」という同じ形で扱います。行動と真のパラメータの組に損失を割り当て、その平均で方法を評価します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">損失とリスク</h2>

            <ContentBox type="definition" title="Definition 4.2-1 (損失関数とリスク)">
                <p>行動の集合を <InlineMath math="\mathcal{A}" /> とする。非負の関数 <InlineMath math="L(\theta, a)" /> を<b>損失関数</b>、データから行動を定める可測写像 <InlineMath math="\delta : \mathcal{X} \to \mathcal{A}" /> を<b>決定関数</b>という。次の関数を<b>リスク関数</b>という。</p>
                <BlockMath math="R(\theta, \delta) = E_\theta L(\theta, \delta(X))" />
                <p className="mt-2">事前分布 <InlineMath math="\pi" /> について <InlineMath math="\displaystyle r(\pi, \delta) = \int R(\theta, \delta) \, \pi(d\theta)" /> を<b>ベイズリスク</b>といい、これを最小にする <InlineMath math="\delta" /> を<b>ベイズ決定関数</b>（推定の場合は<b>ベイズ推定量</b>）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (縮小した推定量のリスク)">
                <p><InlineMath math="X" /> が <InlineMath math="N(\theta, 1)" /> に従い、<InlineMath math="\delta_c(X) = cX" /> とする。2乗損失のリスクは次のとおりである。</p>
                <BlockMath math="R(\theta, \delta_c) = c^2 + (1-c)^2 \theta^2" />
                <p className="mt-2"><InlineMath math="\theta" /> が <InlineMath math="0" /> の近くでは <InlineMath math="c < 1" /> が有利で、遠くでは <InlineMath math="c = 1" /> が有利である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の図のように、リスク関数は互いに交差します。すべての <InlineMath math="\theta" /> で最良の推定量は、ふつう存在しません。</p>

            <Figure label="Figure 4.2-1" caption={<>推定量 <InlineMath math="cX" /> のリスク関数（<InlineMath math="c" /> が <InlineMath math="1, 0.7, 0.4" />）</>}>
                <Fig420q />
            </Figure>

            <p className="leading-relaxed">比較をするには、関数を1つの数にまとめる必要があります。事前分布で平均するのがベイズの立場、最悪の値をとるのが次の節のミニマックスの立場です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベイズ推定量の求め方</h2>

            <p className="leading-relaxed">ベイズリスクの最小化は、観測値ごとの最小化に分解できます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (事後期待損失の最小化)">
                <p>可測な <InlineMath math="\delta^*" /> が、ほとんどすべての <InlineMath math="x" /> で事後期待損失 <InlineMath math="\displaystyle \int L(\theta, a) \, \pi(d\theta \mid x)" /> を <InlineMath math="a = \delta^*(x)" /> で最小にするならば、<InlineMath math="\delta^*" /> はベイズ決定関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>トネリの定理とベイズの公式より、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} r(\pi, \delta) &= \int \left( \int L(\theta, \delta(x)) \, \pi(d\theta \mid x) \right) \\ &\quad \times m(x) \, \nu(dx) \end{aligned}" />
                <p className="mt-2">内側の積分はどの <InlineMath math="x" /> でも <InlineMath math="\delta^*" /> が最小なので、<InlineMath math="r(\pi, \delta^*) \leq r(\pi, \delta)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理により、複雑に見える最小化が、1変数の最小化になります。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (代表的な損失のベイズ推定量)">
                <p>事後分布について、次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>2乗損失 <InlineMath math="(\theta - a)^2" /> では、2次モーメントが有限ならば事後平均がベイズ推定量である。</li>
                    <li>絶対値損失 <InlineMath math="|\theta - a|" /> では、事後分布の中央値がベイズ推定量である。</li>
                    <li><InlineMath math="\Theta" /> が有限集合で、<InlineMath math="a \neq \theta" /> のとき損失 <InlineMath math="1" /> の場合は、事後確率が最大の値がベイズ推定量である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2乗損失の事後期待値は、事後平均を <InlineMath math="\mu_x" /> として、事後分散と <InlineMath math="(\mu_x - a)^2" /> の和である。</p>
                <p className="mt-2">絶対値損失では、中央値 <InlineMath math="m" /> と <InlineMath math="a > m" /> について、<InlineMath math="|\theta - a| - |\theta - m|" /> は <InlineMath math="\theta \leq m" /> で <InlineMath math="a - m" />、その他で <InlineMath math="-(a-m)" /> 以上である。<InlineMath math="P(\theta \leq m \mid x) \geq 1/2" /> だから期待値は非負で、<InlineMath math="a < m" /> も同様である。</p>
                <p className="mt-2">第3の場合の事後期待損失は <InlineMath math="1 - \pi(a \mid x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">損失の違いが推定値にどう現れるかを、具体的な事後分布で見ます。</p>

            <ContentBox type="example" title="Example 4.2-2 (事後平均と事後最頻値)">
                <p>事後分布が <InlineMath math="\mathrm{Be}(3, 7)" /> のとき、事後平均は <InlineMath math="0.3" />、最頻値は <InlineMath math="(3-1)/(10-2) = 0.25" /> である。中央値はその間にあり、約 <InlineMath math="0.286" /> である。損失の選び方で推定値が変わる。</p>
            </ContentBox>

            <p className="leading-relaxed">事後分布が左右対称で山が1つならば、3つの値は一致します。非対称なときは、何を重視するかで選びます。</p>

            <ContentBox type="remark" title="検定を決定問題とみる">
                <p>行動を「仮説を採択する」「棄却する」の2つにすると、検定も決定問題になります。誤りの種類ごとに損失を決めれば、ベイズ決定関数は事後確率の比がしきい値を超えるかで判定する形になります。第6章の尤度比による検定と、同じ形をしています。</p>
            </ContentBox>

            <p className="leading-relaxed">損失関数の選び方は、数学だけでは決まりません。需要の予測で、品切れによる損害が売れ残りによる損害より大きいならば、非対称な損失を使うのが自然です。過大と過小に異なる重みをつけた絶対値の損失では、ベイズ推定量は中央値ではなく、重みの比に応じた事後分布の分位点になります。問題の事情を損失に反映させることが、決定理論の役割の一つです。</p>

            <p className="leading-relaxed">次の節では、事前分布を決めずに推定量を比べる基準を調べます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リスク関数は、パラメータごとの平均損失である。</li>
                    <li>ベイズリスクの最小化は、観測値ごとの事後期待損失の最小化でできる。</li>
                    <li>2乗損失では事後平均、絶対値損失では事後中央値がベイズ推定量になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
