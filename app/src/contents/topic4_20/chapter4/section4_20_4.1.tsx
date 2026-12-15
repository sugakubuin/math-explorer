import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420p } from '../figures/Figures';

export default function PriorPosterior() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでは、パラメータは固定された未知の定数でした。偶然に左右されるのはデータだけです。ベイズ統計学では、パラメータについての不確かさも確率で表します。データを見る前の見込みを分布で表し、データを見た後でその分布を更新します。</p>

            <p className="leading-relaxed">この立場では、推測の結果は1つの値ではなく分布です。「パラメータがこの範囲にある確率」を直接述べることができます。更新の規則は、確率論で学んだベイズの定理を密度で書いたものです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">事前分布と事後分布</h2>

            <ContentBox type="definition" title="Definition 4.1-1 (事前分布と事後分布)">
                <p><InlineMath math="\Theta" /> の上の確率分布 <InlineMath math="\pi" /> を<b>事前分布</b>という。<InlineMath math="\theta" /> が <InlineMath math="\pi" /> に従い、<InlineMath math="\theta" /> を与えたとき <InlineMath math="X" /> が密度 <InlineMath math="p(x \mid \theta)" /> をもつとする。<InlineMath math="\displaystyle m(x) = \int p(x \mid \theta) \, \pi(d\theta)" /> を<b>周辺尤度</b>といい、<InlineMath math="0 < m(x) < \infty" /> のとき、次の分布を<b>事後分布</b>という。</p>
                <BlockMath math="\pi(d\theta \mid x) = \frac{p(x \mid \theta) \, \pi(d\theta)}{m(x)}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (2つの仮説)">
                <p>コインの表の確率が <InlineMath math="0.5" /> か <InlineMath math="0.8" /> のどちらかで、事前の見込みは半々とする。表が3回続くと、尤度は <InlineMath math="0.125" /> と <InlineMath math="0.512" /> である。事後確率は <InlineMath math="0.5" /> が約 <InlineMath math="0.196" />、<InlineMath math="0.8" /> が約 <InlineMath math="0.804" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">この公式が条件付き分布を与えていることは、積分の順序交換で確かめられます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (ベイズの公式)">
                <p><InlineMath math="p(x \mid \theta)" /> は <InlineMath math="(x, \theta)" /> について可測とする。任意の可測集合 <InlineMath math="A, B" /> について次が成り立つ。</p>
                <BlockMath math="\begin{aligned} & P(X \in A, \, \theta \in B) \\ &= \int_A \pi(B \mid x) \, m(x) \, \nu(dx) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺は <InlineMath math="p(x \mid \theta)" /> を <InlineMath math="A \times B" /> の上で <InlineMath math="\nu" /> と <InlineMath math="\pi" /> について積分した値である。トネリの定理で <InlineMath math="\theta" /> の積分を先にすると、内側は <InlineMath math="\pi(B \mid x) m(x)" /> である。<InlineMath math="m(x) = 0" /> となる <InlineMath math="x" /> の集合は、<InlineMath math="X" /> の分布の零集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実際の計算では、<InlineMath math="\theta" /> によらない定数は後で決まるので省略します。「事後分布は尤度と事前分布の積に比例する」という形です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共役事前分布</h2>

            <p className="leading-relaxed">積の形がもとの分布の族に戻ると、更新はパラメータの計算だけで済みます。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (共役事前分布)">
                <p>事前分布の族 <InlineMath math="\mathcal{P}" /> が、尤度の族に対して<b>共役</b>であるとは、<InlineMath math="\pi \in \mathcal{P}" /> ならばどんなデータについても事後分布が <InlineMath math="\mathcal{P}" /> に属することをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (ベータ分布とベルヌーイ標本)">
                <p>事前分布が <InlineMath math="\mathrm{Be}(a, b)" /> で、成功が <InlineMath math="t" /> 回、失敗が <InlineMath math="n - t" /> 回観測されたとする。事後分布は <InlineMath math="\theta^{a+t-1} (1-\theta)^{b+n-t-1}" /> に比例するので、<InlineMath math="\mathrm{Be}(a+t, b+n-t)" /> である。事後平均は次のとおりである。</p>
                <BlockMath math="\frac{a + t}{a + b + n}" />
            </ContentBox>

            <p className="leading-relaxed">事後平均は、事前の平均 <InlineMath math="a/(a+b)" /> と標本の割合 <InlineMath math="t/n" /> を、重み <InlineMath math="a + b" /> と <InlineMath math="n" /> で混ぜた値です。<InlineMath math="a + b" /> は「仮想的な観測の個数」と読めます。データが増えると、事前分布の影響は小さくなります。</p>

            <Figure label="Figure 4.1-1" caption={<>事前分布 <InlineMath math="\mathrm{Be}(2, 2)" />、尤度（定数倍）、10回中8回成功の後の事後分布</>}>
                <Fig420p />
            </Figure>

            <ContentBox type="example" title="Example 4.1-3 (正規分布の平均)">
                <p><InlineMath math="X_i" /> が <InlineMath math="N(\theta, \sigma^2)" />（分散は既知）で、<InlineMath math="\theta" /> の事前分布が <InlineMath math="N(\mu_0, \tau^2)" /> とする。指数部を <InlineMath math="\theta" /> の2次式として平方完成すると、事後分布は次の平均と分散の正規分布になる。</p>
                <BlockMath math="\begin{aligned} \mu_n &= \frac{n \tau^2 \bar{x} + \sigma^2 \mu_0}{n \tau^2 + \sigma^2} \\ \tau_n^2 &= \frac{\sigma^2 \tau^2}{n \tau^2 + \sigma^2} \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">指数型分布族では、尤度が <InlineMath math="\displaystyle \exp(\eta^\top \sum T(x_i) - n A(\eta))" /> の形なので、<InlineMath math="\exp(\eta^\top t_0 - n_0 A(\eta))" /> に比例する事前分布が共役になります。ポアソン分布の平均に対するガンマ分布もその例です。</p>

            <ContentBox type="remark" title="事前分布の選び方">
                <p>事前の知識がないときは、全積分が無限大の一様な密度を使うことがあります。これを非正則な事前分布といいます。事後分布が確率分布になるかを個別に確かめる必要があります。フィッシャー情報量の行列式の平方根を密度にするジェフリーズの事前分布は、パラメータの取りかえに対して整合的です。</p>
            </ContentBox>

            <p className="leading-relaxed">事後分布は、次のデータが来たときの事前分布になります。観測を何回かに分けて順に更新しても、まとめて一度に更新しても、結果は同じです。独立な観測の尤度は積になり、掛け算の順序は結果に影響しないからです。データが次々に届く場面では、この性質が便利です。</p>

            <p className="leading-relaxed">次の節では、事後分布から1つの値を選ぶ方法を、損失の考えで定めます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>事後分布は、尤度と事前分布の積を周辺尤度で割ったものである。</li>
                    <li>共役事前分布では、更新がパラメータの簡単な計算になる。</li>
                    <li>ベルヌーイ標本とベータ分布では、事後平均は事前平均と標本の割合の重み付き平均である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
