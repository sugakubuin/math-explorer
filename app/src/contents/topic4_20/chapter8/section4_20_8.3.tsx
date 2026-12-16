import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420jj } from '../figures/Figures';

export default function RegressionInference() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">回帰の結果を使うには、係数が本当に <InlineMath math="0" /> でないか、当てはめた値や新しい観測の予測がどのくらい信頼できるかを述べる必要があります。正規線形モデルでは、第1章の分布がそのまま使えます。</p>

            <p className="leading-relaxed">個々の係数にはt検定、いくつかの係数をまとめて調べるにはF検定を使います。考え方は分散分析と同じで、制約を置いたモデルと置かないモデルの残差平方和を比べます。予測の区間は、推定の不確かさに、新しい観測そのもののばらつきを加えたものになります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">係数の検定と区間</h2>

            <ContentBox type="proposition" title="Proposition 8.3-1 (係数のt統計量)">
                <p>正規線形モデルで <InlineMath math="a \in \mathbb{R}^p" />、<InlineMath math="a \neq 0" /> とする。次の量は <InlineMath math="t_{n-p}" /> に従う。</p>
                <BlockMath math="T = \frac{a^\top \hat{\beta} - a^\top \beta}{\hat{\sigma} \sqrt{a^\top (X^\top X)^{-1} a}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>分子を <InlineMath math="\sigma \sqrt{a^\top (X^\top X)^{-1} a}" /> で割ったものは標準正規分布に従う。<InlineMath math="(n-p) \hat{\sigma}^2/\sigma^2" /> は <InlineMath math="\chi^2_{n-p}" /> に従い、分子と独立である。t分布の定義を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">例のデータで、傾きが <InlineMath math="0" /> かどうかを調べます。</p>

            <ContentBox type="example" title="Example 8.3-1 (傾きの検定)">
                <p>傾き <InlineMath math="0.6" />、標準誤差 <InlineMath math="0.283" /> なので、<InlineMath math="\beta_1 = 0" /> の検定の統計量は約 <InlineMath math="2.12" /> である。<InlineMath math="t_3" /> の両側5パーセント点 <InlineMath math="3.18" /> を超えないので棄却しない。95パーセント信頼区間は <InlineMath math="0.6 \pm 0.90" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">点が少ないと、傾きがはっきり見えても有意にならないことがあります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制約の検定と信頼域</h2>

            <ContentBox type="theorem" title="Theorem 8.3-1 (線形な制約のF検定)">
                <p><InlineMath math="C" /> を階数 <InlineMath math="q" /> の <InlineMath math="q \times p" /> 行列、<InlineMath math="\mathrm{RSS}_0" /> を <InlineMath math="C \beta = d" /> のもとの最小の残差平方和とする。この制約が正しいとき、次の量は <InlineMath math="F_{q, n-p}" /> に従う。</p>
                <BlockMath math="F = \frac{(\mathrm{RSS}_0 - \mathrm{RSS}) / q}{\mathrm{RSS} / (n - p)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\beta_0" /> を <InlineMath math="C \beta_0 = d" /> を満たすものとし、<InlineMath math="y - X \beta_0" /> を考えると、制約は <InlineMath math="C \beta = 0" /> になる。制約を満たす <InlineMath math="X \beta" /> の全体は、列空間の <InlineMath math="p - q" /> 次元の部分空間 <InlineMath math="M" /> である。その射影を <InlineMath math="H_0" /> とすると、<InlineMath math="\mathrm{RSS}_0 - \mathrm{RSS} = |(H - H_0) \varepsilon|^2" /> である。<InlineMath math="H - H_0" /> と <InlineMath math="I - H" /> は直交する射影で、階数は <InlineMath math="q" /> と <InlineMath math="n-p" /> である。射影の分解の定理を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定数以外のすべての係数が <InlineMath math="0" /> という仮説の F 値が、回帰全体の有意性の検定です。</p>

            <ContentBox type="corollary" title="Corollary 8.3-1 (信頼楕円体)">
                <p>次の集合は、<InlineMath math="\beta" /> の信頼係数 <InlineMath math="1 - \alpha" /> の信頼域である。</p>
                <BlockMath math="\{ \beta : |X (\beta - \hat{\beta})|^2 \leq p \hat{\sigma}^2 F_{p, n-p}(\alpha) \}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C = I" />、<InlineMath math="d = \beta" /> とすると <InlineMath math="\mathrm{RSS}_0 - \mathrm{RSS} = |X (\beta - \hat{\beta})|^2" /> である。定理より、左辺を <InlineMath math="p \hat{\sigma}^2" /> で割った量は <InlineMath math="F_{p, n-p}" /> に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この領域は楕円体で、説明変数の相関が強いほど細長くなります。個々の区間を組み合わせた長方形とは形が違います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">当てはめ値と予測の区間</h2>

            <ContentBox type="proposition" title="Proposition 8.3-2 (信頼区間と予測区間)">
                <p>新しい説明変数の値を <InlineMath math="x_0" /> とし、<InlineMath math="h_0 = x_0^\top (X^\top X)^{-1} x_0" /> とする。次はそれぞれ信頼係数 <InlineMath math="1 - \alpha" /> の区間である。</p>
                <BlockMath math="x_0^\top \hat{\beta} \pm t_{n-p}(\alpha/2) \, \hat{\sigma} \sqrt{h_0}" />
                <BlockMath math="x_0^\top \hat{\beta} \pm t_{n-p}(\alpha/2) \, \hat{\sigma} \sqrt{1 + h_0}" />
                <p className="mt-2">前者は平均 <InlineMath math="x_0^\top \beta" /> を、後者は独立な新しい観測 <InlineMath math="y_0" /> を含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1は係数のt統計量の命題である。<InlineMath math="y_0 - x_0^\top \hat{\beta}" /> は平均 <InlineMath math="0" />、分散 <InlineMath math="\sigma^2 (1 + h_0)" /> の正規分布に従い、<InlineMath math="\hat{\sigma}" /> と独立である。同じ比が <InlineMath math="t_{n-p}" /> に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">予測区間は、標本をいくら増やしても幅が <InlineMath math="0" /> になりません。誤差そのもののばらつきが残るからです。下の図で2種類の帯を比べます。</p>

            <Figure label="Figure 8.3-1" caption={<>5点のデータの 95 パーセント信頼帯（内側）と予測帯（外側）</>}>
                <Fig420jj />
            </Figure>

            <ContentBox type="remark" title="外挿の危険">
                <p><InlineMath math="x_0" /> がデータから遠いと <InlineMath math="h_0" /> が大きく、区間が広がります。さらに、直線の関係が範囲外でも成り立つ保証はありません。この区間はモデルが正しいという仮定のもとでのみ有効です。</p>
            </ContentBox>

            <p className="leading-relaxed">検定の解釈では、他の変数を固定したときの関係を調べている点に注意します。ある係数が有意でないことは、その変数が応答と無関係だという意味ではありません。相関の強い別の変数がすでにモデルに入っていれば、追加の説明力が小さいだけのこともあります。係数の意味は、モデルに含める変数の組によって変わります。</p>

            <p className="leading-relaxed">係数を読むときは、モデル全体を併せて示すのが望ましいでしょう。</p>

            <p className="leading-relaxed">次の節では、モデルを選び、仮定を点検する方法を扱います。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>係数の1次式は、t分布にもとづいて検定し、区間を作れる。</li>
                    <li>線形な制約は、残差平方和の増加量を使うF検定で調べる。</li>
                    <li>予測区間は、平均の区間に新しい誤差の分散を加えた幅をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
