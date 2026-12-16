import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420w } from '../figures/Figures';

export default function Bootstrap() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">推定量の分布を知るには、母集団から何度も標本を取って、そのたびに推定値を計算できればよいでしょう。しかし実際に手元にあるのは、1組の標本だけです。そこで、標本そのものを母集団の代わりにして、そこから復元抽出を繰り返します。</p>

            <p className="leading-relaxed">この方法をブートストラップ法といいます。エフロンが1979年に提案しました。公式で分散を導けない複雑な推定量にも使えるのが利点です。ただし、いつでも正しいわけではありません。この節では、根拠となる定理と、失敗する例の両方を見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">経験分布</h2>

            <ContentBox type="definition" title="Definition 5.4-1 (経験分布)">
                <p>データ <InlineMath math="X_1, \dots, X_n" /> の各点に確率 <InlineMath math="1/n" /> を与える分布を<b>経験分布</b>といい、次の関数を<b>経験分布関数</b>という。</p>
                <BlockMath math="F_n(x) = \frac{1}{n} \sum_{i=1}^n 1_{\{ X_i \leq x \}}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (3点のデータ)">
                <p>データが <InlineMath math="1, 3, 3" /> のとき、<InlineMath math="F_n" /> は <InlineMath math="x < 1" /> で <InlineMath math="0" />、<InlineMath math="1 \leq x < 3" /> で <InlineMath math="1/3" />、<InlineMath math="x \geq 3" /> で <InlineMath math="1" /> の階段関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">経験分布が母集団の分布をよく近似することは、次の定理が保証します。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (グリベンコ＝カンテリの定理)">
                <p>独立同分布な標本について、確率 <InlineMath math="1" /> で次が成り立つ。</p>
                <BlockMath math="\sup_x |F_n(x) - F(x)| \to 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> をとる。点 <InlineMath math="t_1 < \dots < t_k" /> を、隣り合う点の間（両端の外側を含む）で <InlineMath math="F" /> の増加が <InlineMath math="\varepsilon" /> 以下になるように選ぶ。ここで区間は端点を含まない開区間とし、大きいジャンプの点は分割点にする。各分割点で、強大数の法則より <InlineMath math="F_n(t_j) \to F(t_j)" /> と左極限 <InlineMath math="F_n(t_j -) \to F(t_j -)" /> が成り立つ。単調性より、区間の内部の <InlineMath math="x" /> では <InlineMath math="F_n(x) - F(x)" /> は両端の誤差と <InlineMath math="\varepsilon" /> の和以下になる。よって上限の極限は <InlineMath math="\varepsilon" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">下の図は、標本の大きさを増やすと経験分布関数が母集団の分布関数に重なる様子です。</p>

            <Figure label="Figure 5.4-1" caption={<>標準正規分布の分布関数と、大きさ 10 と 100 の経験分布関数</>}>
                <Fig420w />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブートストラップ法</h2>

            <ContentBox type="definition" title="Definition 5.4-2 (ブートストラップ法)">
                <p>データを固定し、経験分布からの大きさ <InlineMath math="n" /> の無作為標本 <InlineMath math="X_1^*, \dots, X_n^*" /> を<b>ブートストラップ標本</b>という。推定量 <InlineMath math="\hat{\theta} = T(X)" /> に対し、<InlineMath math="T(X^*) - \hat{\theta}" /> の（データを固定した）分布で、<InlineMath math="\hat{\theta} - \theta" /> の分布を近似する方法を<b>ブートストラップ法</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (標準誤差の近似)">
                <p>ブートストラップ標本を <InlineMath math="B" /> 組（たとえば <InlineMath math="1000" /> 組）作り、各組で <InlineMath math="T(X^*)" /> を計算する。これらの標準偏差を <InlineMath math="\hat{\theta}" /> の標準誤差の推定値とする。中央値のように公式のない推定量にもそのまま使える。</p>
            </ContentBox>

            <p className="leading-relaxed">上の分布は理屈では有限の組合せから決まりますが、実際には乱数でシミュレーションします。平均の場合に、この近似が正しいことを証明します。<InlineMath math="P^*" /> はデータを固定した確率とします。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (平均のブートストラップの一致性)">
                <p>分散 <InlineMath math="\sigma^2" /> が有限で正とする。このとき、確率 <InlineMath math="1" /> で次が成り立つ。</p>
                <BlockMath math="\sup_x \left| P^*(\sqrt{n} (\bar{X}^* - \bar{X}) \leq x) - \Phi (x / \sigma) \right| \to 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y_i = X_i - \bar{X}" /> とおく。<InlineMath math="P^*" /> のもとの特性関数は <InlineMath math="\psi_n(t/\sqrt{n})^n" />、<InlineMath math="\displaystyle \psi_n(u) = \sum_i e^{i u Y_i}/n" /> である。<InlineMath math="\displaystyle \sum Y_i = 0" /> より、<InlineMath math="\psi_n(u)" /> は <InlineMath math="1 - u^2 \hat{\sigma}^2 / 2" /> に剰余を加えた値である。剰余の評価（3-7 確率論I の Lemma 7.2-1）より、<InlineMath math="n" /> 倍した剰余は次の量以下である。</p>
                <BlockMath math="\frac{t^2}{n} \sum_i Y_i^2 \min \left( 1, \frac{|t \, Y_i|}{\sqrt{n}} \right)" />
                <p className="mt-2"><InlineMath math="E X^2 < \infty" /> とボレル＝カンテリの補題より、確率 <InlineMath math="1" /> で <InlineMath math="\displaystyle \max_{i \leq n} |X_i| / \sqrt{n} \to 0" /> である。また <InlineMath math="\hat{\sigma}^2 \to \sigma^2" /> だから、剰余は消え、特性関数は <InlineMath math="e^{-\sigma^2 t^2 / 2}" /> に収束する。レヴィの連続性定理とポリアの定理（3-7 確率論I の Proposition 9.1-1）から、一様収束を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\sqrt{n} (\bar{X} - \mu)" /> も同じ極限をもちます。したがって再抽出で得た分位点は、正しい分位点を近似します。</p>

            <ContentBox type="corollary" title="Corollary 5.4-1 (ブートストラップ信頼区間)">
                <p><InlineMath math="q^*(\beta)" /> を <InlineMath math="\bar{X}^* - \bar{X}" /> の <InlineMath math="\beta" /> 分位点とする。次の区間は <InlineMath math="\mu" /> の信頼係数 <InlineMath math="1 - \alpha" /> の漸近信頼区間である。</p>
                <BlockMath math="[\bar{X} - q^*(1 - \alpha/2), \; \bar{X} - q^*(\alpha/2)]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定理より <InlineMath math="\sqrt{n} \, q^*(\beta)" /> は確率 <InlineMath math="1" /> で正規分布の分位点 <InlineMath math="\sigma \Phi^{-1}(\beta)" /> に収束する。<InlineMath math="\sqrt{n} (\bar{X} - \mu) - \sqrt{n} \, q^*(\beta)" /> はスルツキーの定理より分布収束するので、<InlineMath math="P(\bar{X} - \mu \leq q^*(\beta)) \to \beta" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これを<b>基本ブートストラップ区間</b>といいます。再抽出した推定値の分位点をそのまま区間にする<b>百分位点法</b>も使われます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブートストラップが失敗する例</h2>

            <ContentBox type="example" title="Example 5.4-3 (一様分布の最大値)">
                <p>区間 <InlineMath math="(0, \theta)" /> の一様分布で <InlineMath math="T = X_{(n)}" /> とする。ブートストラップ標本が元の最大値を含む確率は <InlineMath math="1 - (1 - 1/n)^n" /> で、約 <InlineMath math="0.632" /> に近づく。よって <InlineMath math="X^*_{(n)} - X_{(n)}" /> は <InlineMath math="0" /> に大きい確率を集中させる。一方、<InlineMath math="n (\theta - X_{(n)})" /> の極限は連続な指数分布である。</p>
            </ContentBox>

            <p className="leading-relaxed">端の値は、経験分布が母集団を近似しにくい場所に依存するためです。パラメトリックなモデルから再抽出するパラメトリックブートストラップや、大きさを小さくした再抽出で回避できます。</p>

            <ContentBox type="remark" title="計算と理論">
                <p>再抽出の回数 <InlineMath math="B" /> を大きくしても、減るのはシミュレーションの誤差だけです。データの不確かさ自体は減りません。裾が重くて分散が無限大の母集団では、平均のブートストラップも失敗します。</p>
            </ContentBox>

            <p className="leading-relaxed">なお、ここでの再抽出は観測値が独立同分布であることを前提にしています。時系列のように依存があるデータには、そのままでは使えません。</p>

            <p className="leading-relaxed">次の節では、ベイズの立場の区間を扱い、これまでの区間と比べます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>経験分布関数は母集団の分布関数に一様に収束する。</li>
                    <li>ブートストラップ法は、経験分布からの再抽出で推定量の分布を近似する。</li>
                    <li>分散が有限ならば平均では正当化できるが、最大値のような場合は失敗する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
