import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420kk } from '../figures/Figures';

export default function ModelSelection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">説明変数を増やすほど、手元のデータへの当てはまりは必ずよくなります。それでは変数は多いほどよいのでしょうか。新しいデータの予測では、余分な変数が誤差を増やします。当てはまりと複雑さの釣り合いをとる基準が必要です。</p>

            <p className="leading-relaxed">また、ここまでの結果はモデルの仮定が成り立つことを前提にしていました。残差を調べることで、仮定の破れや、結果を大きく左右する特別な点を見つけることができます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">決定係数と予測の誤差</h2>

            <p className="leading-relaxed">定数の列があるモデルで考えます。</p>

            <ContentBox type="definition" title="Definition 8.4-1 (決定係数)">
                <p><InlineMath math="\displaystyle \mathrm{TSS} = \sum (y_i - \bar{y})^2" /> とする。次をそれぞれ<b>決定係数</b>、<b>自由度調整済み決定係数</b>という。</p>
                <BlockMath math="R^2 = 1 - \frac{\mathrm{RSS}}{\mathrm{TSS}}" />
                <BlockMath math="R_{adj}^2 = 1 - \frac{\mathrm{RSS}/(n-p)}{\mathrm{TSS}/(n-1)}" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (5点のデータの決定係数)">
                <p><InlineMath math="\mathrm{TSS} = 6" />、<InlineMath math="\mathrm{RSS} = 2.4" /> だから <InlineMath math="R^2 = 0.6" /> である。調整済みの値は <InlineMath math="1 - 0.8/1.5 = 0.47" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="R^2" /> は変数を追加すると減らないので、変数の個数の違うモデルの比較には使えません。予測の誤差を直接考えます。</p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (予測の誤差の期待値)">
                <p><InlineMath math="E y = \mu" />、<InlineMath math="\mathrm{Cov}(y) = \sigma^2 I" /> とし、<InlineMath math="q" /> 次元の射影 <InlineMath math="H_M" /> で当てはめる。同じ分布をもつ独立な新しい応答 <InlineMath math="y^*" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} E |y^* - H_M y|^2 &= n \sigma^2 + q \sigma^2 \\ &\quad + |(I - H_M) \mu|^2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y^* - H_M y = (y^* - \mu) + (\mu - H_M \mu) - H_M (y - \mu)" /> と分ける。交差する項の期待値は <InlineMath math="0" /> になる。最後の項の2乗の期待値は <InlineMath math="\sigma^2 \, \mathrm{tr}(H_M) = q \sigma^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第2項は変数が多いほど増え、第3項の偏りは減ります。この釣り合いが最適な大きさを決めます。</p>

            <Figure label="Figure 8.4-1" caption={<>変数の個数に対する残差平方和と予測の誤差（模式図）</>}>
                <Fig420kk />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モデル選択の基準</h2>

            <p className="leading-relaxed">予測の誤差を手元のデータから推定すると、残差平方和に変数の個数の罰則を加えた形になります。</p>

            <ContentBox type="definition" title="Definition 8.4-2 (情報量規準)">
                <p>次の量を<b>マローズの</b><InlineMath math="C_p" /><b>規準</b>という。<InlineMath math="\hat{\sigma}^2" /> は最大のモデルから推定する。</p>
                <BlockMath math="C_p = \frac{\mathrm{RSS}_M}{\hat{\sigma}^2} - n + 2 q" />
                <p className="mt-2">尤度の最大値を <InlineMath math="L" />、パラメータの個数を <InlineMath math="k" /> とする <InlineMath math="-2 \log L + 2 k" /> を<b>赤池情報量規準</b>（AIC）、<InlineMath math="2k" /> を <InlineMath math="k \log n" /> に変えたものを<b>ベイズ情報量規準</b>（BIC）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-2 (正規モデルのAIC)">
                <p>正規線形モデルでは、定数を除いて <InlineMath math="\mathrm{AIC} = n \log (\mathrm{RSS}/n) + 2 (q + 1)" /> である。どの基準も値が小さいモデルを選ぶ。</p>
            </ContentBox>

            <p className="leading-relaxed">AIC は予測の誤差を小さくすることを、BIC は正しいモデルを見つけることを目指す性質があります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">残差とてこ比</h2>

            <ContentBox type="definition" title="Definition 8.4-3 (てこ比)">
                <p><InlineMath math="H" /> の対角成分 <InlineMath math="h_{ii}" /> を点 <InlineMath math="i" /> の<b>てこ比</b>（leverage）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-3 (単回帰のてこ比)">
                <p>単回帰では <InlineMath math="h_{ii}" /> は <InlineMath math="\displaystyle 1/n + (x_i - \bar{x})^2 / \sum (x_j - \bar{x})^2" /> である。5点のデータでは <InlineMath math="0.6, 0.3, 0.2, 0.3, 0.6" /> で、和は <InlineMath math="p = 2" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">一般に <InlineMath math="0 \leq h_{ii} \leq 1" /> で和は <InlineMath math="p" /> です。残差の分散は <InlineMath math="\sigma^2 (1 - h_{ii})" /> で、てこ比の大きい点では残差が小さくなりがちです。そのため残差は <InlineMath math="\hat{\sigma} \sqrt{1 - h_{ii}}" /> で割って標準化します。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (1点を除いた予測誤差)">
                <p>点 <InlineMath math="i" /> を除いて当てはめた係数による予測を <InlineMath math="\hat{y}_{(i)}" /> とし、<InlineMath math="h_{ii} < 1" /> とする。次が成り立つ。</p>
                <BlockMath math="y_i - \hat{y}_{(i)} = \frac{e_i}{1 - h_{ii}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y" /> の第 <InlineMath math="i" /> 成分を <InlineMath math="\hat{y}_{(i)}" /> に置きかえた <InlineMath math="y'" /> を作る。除いた当てはめの係数は、第 <InlineMath math="i" /> 項が <InlineMath math="0" /> になるので、<InlineMath math="y'" /> に対する最小二乗解でもある。よって次が成り立つ。</p>
                <BlockMath math="\hat{y}_{(i)} = (H y')_i = \hat{y}_i - h_{ii} (y_i - \hat{y}_{(i)})" />
                <p className="mt-2">これを <InlineMath math="y_i - \hat{y}_{(i)}" /> について解く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">各点を順に除いて誤差を測る方法を<b>交差検証</b>といいます。線形回帰では、この公式により1回の当てはめで計算できます。</p>

            <ContentBox type="remark" title="診断の実際">
                <p>残差を当てはめ値や説明変数に対して描くと、曲がった関係や分散の変化が見えます。影響の大きい点はクックの距離で調べます。説明変数どうしの相関が強いと <InlineMath math="X^\top X" /> が特異に近くなり、係数の分散が膨らみます。これを多重共線性といいます。</p>
            </ContentBox>

            <p className="leading-relaxed">モデルを選んだ後に同じデータでその係数を検定すると、p値は実態より小さくなりがちです。選択に使うデータと推測に使うデータを分けるのが、簡単な対策です。</p>

            <p className="leading-relaxed">次の節では、応答が正規分布に従わない場合へ回帰を広げます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>決定係数は変数を増やすと減らないので、モデル選択には向かない。</li>
                    <li>予測の誤差は、誤差の分散、偏り、変数の個数に比例する分散の和である。</li>
                    <li>てこ比と残差を調べると、仮定の破れや影響の大きい点が分かる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
