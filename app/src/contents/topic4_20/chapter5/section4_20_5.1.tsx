import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420t } from '../figures/Figures';

export default function ConfidenceIntervals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">推定値を1つ述べるだけでは、どのくらい信用できるかが分かりません。世論調査の支持率が40パーセントだとしても、誤差が1ポイントなのか10ポイントなのかで、意味は大きく違います。推定には幅を添える必要があります。</p>

            <p className="leading-relaxed">その幅を、確率の言葉で保証するのが信頼区間です。区間はデータから作るので、区間の両端が確率変数になります。固定された真の値を、偶然に決まる区間がどのくらいの確率で覆うかを問うのです。この節では定義と解釈を整えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と解釈</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (信頼区間)">
                <p><InlineMath math="0 < \alpha < 1" /> とする。データの関数 <InlineMath math="C(X)" />（<InlineMath math="g(\theta)" /> の値の集合）が、すべての <InlineMath math="\theta" /> で次を満たすとき、<b>信頼係数</b> <InlineMath math="1 - \alpha" /> の<b>信頼集合</b>という。</p>
                <BlockMath math="P_\theta(g(\theta) \in C(X)) \geq 1 - \alpha" />
                <p className="mt-2"><InlineMath math="C(X)" /> が区間 <InlineMath math="[L(X), U(X)]" /> のとき、<b>信頼区間</b>（confidence interval）という。左辺の確率を<b>被覆確率</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (分散が既知の正規平均)">
                <p><InlineMath math="X_i" /> が <InlineMath math="N(\mu, \sigma^2)" />（<InlineMath math="\sigma" /> は既知）とし、<InlineMath math="z_\alpha" /> を標準正規分布の上側 <InlineMath math="\alpha" /> 点とする。次の区間の被覆確率は、ちょうど <InlineMath math="1 - \alpha" /> である。</p>
                <BlockMath math="\bar{X} - z_{\alpha/2} \frac{\sigma}{\sqrt{n}} \leq \mu \leq \bar{X} + z_{\alpha/2} \frac{\sigma}{\sqrt{n}}" />
                <p className="mt-2"><InlineMath math="n = 25" />、<InlineMath math="\sigma = 10" />、<InlineMath math="\bar{x} = 52" /> ならば <InlineMath math="95" /> パーセント区間は <InlineMath math="[48.08, 55.92]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで注意が必要です。計算した区間 <InlineMath math="[48.08, 55.92]" /> について「<InlineMath math="\mu" /> がこの中にある確率が95パーセント」と言うことはできません。<InlineMath math="\mu" /> は定数なので、中にあるかないかのどちらかです。95パーセントとは、同じ手順を繰り返したときに、区間が <InlineMath math="\mu" /> を含む割合を指します。</p>

            <p className="leading-relaxed">下の図は、同じ母集団から何度も標本を取って区間を作った結果です。いくつかは真の値を外れます。</p>

            <Figure label="Figure 5.1-1" caption={<>同じ母集団から作った 20 本の 90 パーセント信頼区間（縦線が真の平均、赤は外れた区間）</>}>
                <Fig420t />
            </Figure>

            <p className="leading-relaxed">信頼係数を上げると区間は長くなり、標本を増やすと短くなります。長さは <InlineMath math="1/\sqrt{n}" /> に比例するので、幅を半分にするには標本が4倍必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">区間の変換と片側区間</h2>

            <ContentBox type="proposition" title="Proposition 5.1-1 (単調な変換)">
                <p><InlineMath math="[L, U]" /> が <InlineMath math="g(\theta)" /> の信頼係数 <InlineMath math="1 - \alpha" /> の信頼区間で、<InlineMath math="h" /> が単調増加な関数ならば、<InlineMath math="[h(L), h(U)]" /> は <InlineMath math="h(g(\theta))" /> の信頼係数 <InlineMath math="1 - \alpha" /> 以上の信頼区間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L \leq g(\theta) \leq U" /> ならば、単調性より <InlineMath math="h(L) \leq h(g(\theta)) \leq h(U)" /> である。よって後者の事象の確率は前者の確率以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不偏性は変換で失われましたが、信頼区間は変換できます。片側だけに興味があるときは、<InlineMath math="g(\theta) \geq L(X)" /> の形の<b>下側信頼限界</b>を使います。安全性の保証のように、下限だけが問題となる場面で有用です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中央値の区間</h2>

            <p className="leading-relaxed">母集団の分布の形を仮定せずに、正確な区間を作れる例があります。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (順序統計量による中央値の信頼区間)">
                <p>母集団の分布関数は連続で、中央値 <InlineMath math="m" /> がただ1つに定まるとする。<InlineMath math="j < k" /> について次が成り立つ。</p>
                <BlockMath math="\begin{aligned} & P(X_{(j)} \leq m < X_{(k)}) \\ &= \sum_{i=j}^{k-1} \binom{n}{i} \frac{1}{2^n} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N" /> を <InlineMath math="m" /> 以下の観測の個数とする。連続性より <InlineMath math="N" /> は成功確率 <InlineMath math="1/2" /> の二項分布に従う。<InlineMath math="X_{(j)} \leq m < X_{(k)}" /> は <InlineMath math="j \leq N < k" /> と同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、具体的な大きさで当てはめると分かりやすくなります。</p>

            <ContentBox type="example" title="Example 5.1-2 (大きさ10の標本)">
                <p><InlineMath math="n = 10" /> で <InlineMath math="j = 2" />、<InlineMath math="k = 9" /> とすると、確率は <InlineMath math="1 - (1 + 10) \cdot 2 / 1024" />、すなわち約 <InlineMath math="0.979" /> である。区間は2番目に小さい値と2番目に大きい値の間になる。</p>
            </ContentBox>

            <p className="leading-relaxed">離散的な確率の和なので、95パーセントちょうどには調整できません。そこで定義では「以上」としています。</p>

            <ContentBox type="remark" title="被覆確率の保守性">
                <p>離散型の分布では、正確な区間を作ると被覆確率が目標より大きくなる傾向があります。二項分布の正確な区間（クロッパー＝ピアソン区間）はその例で、安全側ですが長めになります。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、正確な区間を系統的に作る方法を調べます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>信頼係数は、手順を繰り返したときに区間が真の値を含む割合の下限である。</li>
                    <li>信頼区間は単調な変換で写せる。</li>
                    <li>中央値については、順序統計量を使って分布によらない区間が作れる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
