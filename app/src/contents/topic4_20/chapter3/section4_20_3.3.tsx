import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420m } from '../figures/Figures';

export default function DeltaMethod() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">知りたい量は、推定しやすいパラメータそのものではなく、その関数であることがよくあります。成功確率を推定した後でオッズの対数を知りたい場合や、2つの平均の比を知りたい場合です。推定値を関数に代入すればよいのですが、その誤差はどのくらいでしょうか。</p>

            <p className="leading-relaxed">誤差が小さいとき、滑らかな関数は1次式で近似できます。1次式で変換した正規分布はまた正規分布だから、極限分布が求まります。この単純な考え方がデルタ法です。確率論では1次元の場合を示しました。ここでは多次元に広げます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多次元のデルタ法</h2>

            <ContentBox type="theorem" title="Theorem 3.3-1 (多次元のデルタ法)">
                <p><InlineMath math="T_n" /> は <InlineMath math="\mathbb{R}^k" /> に値をとり、<InlineMath math="\sqrt{n} (T_n - \theta)" /> が <InlineMath math="Z" /> に分布収束するとする。<InlineMath math="g" /> が <InlineMath math="\theta" /> で全微分可能でヤコビ行列 <InlineMath math="J" /> をもつならば、次が成り立つ。</p>
                <BlockMath math="\sqrt{n} \, (g(T_n) - g(\theta)) \to J Z" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h = T_n - \theta" /> とおく。分布収束する列は緊密だから、<InlineMath math="h" /> は <InlineMath math="0" /> に確率収束する。微分可能性より、<InlineMath math="g(\theta + h) - g(\theta) = J h + r(h) |h|" /> で、<InlineMath math="r(h)" /> は <InlineMath math="h \to 0" /> で <InlineMath math="0" /> に近づく。<InlineMath math="\sqrt{n} \, r(h) |h|" /> は <InlineMath math="0" /> に確率収束する量と緊密な量の積だから、<InlineMath math="0" /> に確率収束する。多次元のスルツキーの定理を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の使い方を、2つの割合の比の対数で確かめます。</p>

            <ContentBox type="example" title="Example 3.3-1 (2つの割合の比)">
                <p>独立な2つの標本の割合を <InlineMath math="\hat{p}, \hat{q}" />（それぞれ大きさ <InlineMath math="n" />）とし、<InlineMath math="\log (\hat{p}/\hat{q})" /> を考える。勾配は <InlineMath math="(1/p, -1/q)" /> だから、漸近分散は次のとおりである。</p>
                <BlockMath math="\frac{1-p}{p} + \frac{1-q}{q}" />
            </ContentBox>

            <p className="leading-relaxed">正規の極限 <InlineMath math="Z \sim N(0, \Sigma)" /> では、結論は <InlineMath math="N(0, J \Sigma J^\top)" /> です。次の図は、接線による近似の様子です。</p>

            <Figure label="Figure 3.3-1" caption={<>変換を接線で近似すると、ばらつきは傾きの倍率で伝わる</>}>
                <Fig420m />
            </Figure>

            <p className="leading-relaxed">最尤推定量に使うと、関数の推定量の漸近分散が情報量で書けます。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (変換したパラメータの最尤推定量)">
                <p>最尤推定量の漸近正規性の仮定のもとで、<InlineMath math="g" /> が微分可能ならば次が成り立つ。</p>
                <BlockMath math="\begin{aligned} & \sqrt{n} \, (g(\hat{\theta}_n) - g(\theta_0)) \\ &\to N(0, J I(\theta_0)^{-1} J^\top) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>漸近正規性の定理の極限 <InlineMath math="Z \sim N(0, I(\theta_0)^{-1})" /> にデルタ法を使う。<InlineMath math="JZ" /> の共分散は <InlineMath math="J I^{-1} J^\top" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">右辺は多次元のクラメール＝ラオの下界と同じ形です。変換しても、有効性は保たれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2次のデルタ法</h2>

            <p className="leading-relaxed">微分が <InlineMath math="0" /> になる点では、1次の近似は情報を与えません。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (2次のデルタ法)">
                <p>1次元で <InlineMath math="\sqrt{n} (T_n - \theta)" /> が <InlineMath math="N(0, \sigma^2)" /> に分布収束し、<InlineMath math="g" /> が <InlineMath math="\theta" /> で2回微分可能で <InlineMath math="g'(\theta) = 0" /> とする。このとき、<InlineMath math="\chi^2_1" /> に従う <InlineMath math="U" /> について次が成り立つ。</p>
                <BlockMath math="n \, (g(T_n) - g(\theta)) \to \frac{\sigma^2 g''(\theta)}{2} U" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h = T_n - \theta" /> とすると <InlineMath math="g(\theta + h) - g(\theta) = g''(\theta) h^2 / 2 + r(h) h^2" /> で <InlineMath math="r(h) \to 0" /> である。<InlineMath math="n h^2" /> は <InlineMath math="\sigma^2 U" /> に分布収束し、残りの項は <InlineMath math="0" /> に確率収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">二項分布の分散の推定では、この特別な場合が実際に起こります。</p>

            <ContentBox type="example" title="Example 3.3-2 (分散の推定量)">
                <p><InlineMath math="g(p) = p (1-p)" /> は <InlineMath math="p = 1/2" /> で微分が <InlineMath math="0" /> である。このとき <InlineMath math="n (g(\hat{p}) - 1/4)" /> は <InlineMath math="-U/4" /> に分布収束し、誤差は <InlineMath math="1/n" /> の大きさになる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分散安定化変換</h2>

            <p className="leading-relaxed">漸近分散がパラメータに依存すると、区間推定や比較に不便です。変換で一定にできることがあります。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (分散安定化変換)">
                <p><InlineMath math="\sqrt{n} (T_n - \theta) \to N(0, v(\theta))" /> のとき、<InlineMath math="g'(\theta) = c / \sqrt{v(\theta)}" />（<InlineMath math="c" /> は定数）を満たす <InlineMath math="g" /> を<b>分散安定化変換</b>という。このとき <InlineMath math="g(T_n)" /> の漸近分散は <InlineMath math="c^2" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (比率と回数)">
                <p>ベルヌーイ分布では <InlineMath math="v(p) = p (1-p)" /> で、<InlineMath math="g(p) = \arcsin \sqrt{p}" /> の漸近分散は <InlineMath math="1/4" /> になる。ポアソン分布では <InlineMath math="v(\lambda) = \lambda" /> で、<InlineMath math="g(\lambda) = \sqrt{\lambda}" /> の漸近分散は <InlineMath math="1/4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、デルタ法の使える範囲について注意します。</p>

            <ContentBox type="remark" title="近似の精度">
                <p>デルタ法は極限の主張なので、標本が小さいときや、推定値が定義域の端に近いときは近似が悪くなります。比率が <InlineMath math="0" /> や <InlineMath math="1" /> に近い場合は、変換後の分散の近似を数値的に確かめるのがよいでしょう。第5章のブートストラップ法は、そのための道具にもなります。</p>
            </ContentBox>

            <p className="leading-relaxed">デルタ法の結論は、誤差の大きさがおよそ傾きの絶対値の倍になる、と読めます。傾きが大きい点では、小さな推定誤差が関数の値の大きな誤差になります。比の分母が <InlineMath math="0" /> に近い場合や、<InlineMath math="0" /> に近い確率の対数がその例で、区間の幅が急に広がります。</p>

            <p className="leading-relaxed">次の節では、尤度を使わない簡単な推定法を扱います。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>デルタ法は、漸近正規な量の滑らかな関数の極限分布を与える。</li>
                    <li>微分が <InlineMath math="0" /> の点では、誤差は <InlineMath math="1/n" /> の大きさでカイ二乗型の極限をもつ。</li>
                    <li>分散安定化変換は、漸近分散がパラメータによらないようにする。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
