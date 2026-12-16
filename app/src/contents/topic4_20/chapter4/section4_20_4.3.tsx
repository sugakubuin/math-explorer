import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420r } from '../figures/Figures';

export default function AdmissibilityMinimax() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">リスク関数は関数なので、2つの推定量の優劣は一般には決まりません。それでも、明らかに劣っている推定量は除くべきです。どのパラメータでも相手以下のリスクにならず、どこかで大きいならば、その推定量を使う理由はありません。</p>

            <p className="leading-relaxed">一方、何も知らないときの慎重な方針として、最悪の場合のリスクを小さくする考え方があります。この節では、この2つの基準を定め、ベイズ推定量を道具にして調べる方法を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">許容性</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (許容性とミニマックス性)">
                <p>すべての <InlineMath math="\theta" /> で <InlineMath math="R(\theta, \delta') \leq R(\theta, \delta)" /> で、ある <InlineMath math="\theta" /> で不等号が真に成り立つとき、<InlineMath math="\delta'" /> は <InlineMath math="\delta" /> を<b>優越する</b>という。優越する決定関数がない <InlineMath math="\delta" /> を<b>許容的</b>という。また <InlineMath math="\displaystyle \sup_\theta R(\theta, \delta)" /> を最小にする <InlineMath math="\delta" /> を<b>ミニマックス</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (定数の推定量)">
                <p>2乗損失で、データを無視して <InlineMath math="\delta = \theta_0" /> とする推定量は、<InlineMath math="\theta = \theta_0" /> でリスクが <InlineMath math="0" /> である。これを優越するには <InlineMath math="\theta_0" /> でリスク <InlineMath math="0" /> でなければならず、正規分布のような場合は同じ推定量になる。よって許容的だが、最悪のリスクは非常に大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">許容性は最低限の条件であり、よい推定量の十分な条件ではありません。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (ベイズ推定量の許容性)">
                <p><InlineMath math="\pi" /> に関するベイズ決定関数 <InlineMath math="\delta_\pi" /> がほとんど確実な意味で一意で、ベイズリスクが有限ならば、<InlineMath math="\delta_\pi" /> は許容的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\delta'" /> が <InlineMath math="\delta_\pi" /> を優越すると、<InlineMath math="r(\pi, \delta') \leq r(\pi, \delta_\pi)" /> である。よって <InlineMath math="\delta'" /> もベイズ決定関数で、一意性より <InlineMath math="\delta_\pi" /> と一致し、リスクも等しい。これは優越に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ミニマックス推定</h2>

            <p className="leading-relaxed">ベイズリスクは最悪のリスクを超えません。このことから、ミニマックス性の判定法が得られます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (ミニマックス性の判定)">
                <p>事前分布の列 <InlineMath math="\pi_m" /> の最小ベイズリスク <InlineMath math="r_m" /> が <InlineMath math="r_m \to r" /> で、決定関数 <InlineMath math="\delta" /> が <InlineMath math="\displaystyle \sup_\theta R(\theta, \delta) \leq r" /> を満たすならば、<InlineMath math="\delta" /> はミニマックスである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="\delta'" /> について、<InlineMath math="\displaystyle \sup_\theta R(\theta, \delta') \geq r(\pi_m, \delta') \geq r_m" /> である。<InlineMath math="m \to \infty" /> として <InlineMath math="\displaystyle \sup_\theta R(\theta, \delta') \geq r" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特に、ベイズ推定量のリスクが <InlineMath math="\theta" /> によらず一定ならば、それはミニマックスです。</p>

            <ContentBox type="example" title="Example 4.3-2 (成功確率のミニマックス推定量)">
                <p><InlineMath math="t" /> を成功の回数とする。事前分布 <InlineMath math="\mathrm{Be}(\sqrt{n}/2, \sqrt{n}/2)" /> の事後平均のリスクは、2乗損失で <InlineMath math="p" /> によらない。</p>
                <BlockMath math="\delta(t) = \frac{t + \sqrt{n}/2}{n + \sqrt{n}}" />
                <BlockMath math="R(p, \delta) = \frac{1}{4 (\sqrt{n} + 1)^2}" />
                <p className="mt-2">よって <InlineMath math="\delta" /> はミニマックスである。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="n" /> が大きいと、この推定量は <InlineMath math="p" /> が <InlineMath math="1/2" /> の近くを除いて標本の割合より大きいリスクをもちます。ミニマックスは最悪の場合を重視した結果で、常に望ましいわけではありません。</p>

            <Figure label="Figure 4.3-1" caption={<>大きさ 100 のときの標本比率とミニマックス推定量のリスク</>}>
                <Fig420r />
            </Figure>

            <ContentBox type="example" title="Example 4.3-3 (正規分布の平均)">
                <p><InlineMath math="\sigma^2" /> が既知の正規標本で、事前分布 <InlineMath math="N(0, \tau^2)" /> の最小ベイズリスクは事後分散 <InlineMath math="\tau_n^2" /> である。<InlineMath math="\tau \to \infty" /> で <InlineMath math="\sigma^2/n" /> に近づき、これは <InlineMath math="\bar{X}" /> の一定のリスクである。よって <InlineMath math="\bar{X}" /> はミニマックスである。</p>
            </ContentBox>

            <p className="leading-relaxed">では、<InlineMath math="\bar{X}" /> は許容的でもあるのでしょうか。1次元の場合は肯定的な答えが得られます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-3 (正規分布の平均の許容性)">
                <p>分散が既知の1次元の正規標本で、2乗損失のもとで <InlineMath math="\bar{X}" /> は許容的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性より、優越する推定量は <InlineMath math="\bar{X}" /> で条件づけた平均に取りかえてもリスクが増えない。そこで尺度を変えて、<InlineMath math="X \sim N(\theta, 1)" /> の推定 <InlineMath math="\delta(X) = X" /> を考えればよい。<InlineMath math="\delta'" /> が優越するとする。<InlineMath math="\delta'" /> のリスクは有限で、指数関数の評価とルベーグの収束定理より <InlineMath math="\theta" /> について連続なので、ある区間 <InlineMath math="J" /> と <InlineMath math="\varepsilon > 0" /> があって、<InlineMath math="J" /> の上で <InlineMath math="R(\theta, \delta') \leq 1 - \varepsilon" /> となる。<InlineMath math="\pi_\tau = N(0, \tau^2)" /> の最小ベイズリスクは <InlineMath math="\tau^2/(1+\tau^2)" /> だから、次が成り立つ。</p>
                <BlockMath math="\frac{\tau^2}{1 + \tau^2} \leq r(\pi_\tau, \delta') \leq 1 - \varepsilon \, \pi_\tau(J)" />
                <p className="mt-2">したがって <InlineMath math="\varepsilon \, \pi_\tau(J) \leq 1/(1+\tau^2)" /> である。左辺は <InlineMath math="\tau" /> の大きいとき <InlineMath math="1/\tau" /> の大きさ、右辺は <InlineMath math="1/\tau^2" /> の大きさなので、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この方法はブライスの方法と呼ばれます。ベイズ推定量の列で近似することで、ベイズでない推定量の許容性を示すのです。</p>

            <ContentBox type="remark" title="次元による違い">
                <p>同じ議論は2次元でも工夫すれば通用しますが、3次元以上では通用しません。実際、3次元以上では標本平均は許容的でないことが、次の節で分かります。直感に反するこの事実は、1956年にスタインが示しました。</p>
            </ContentBox>

            <p className="leading-relaxed">ミニマックス推定量を直接の最小化で求めるのは、ふつう困難です。そこで、候補の推定量を見つけ、その最悪のリスクがベイズリスクの極限を超えないことを示すという間接的な道をとります。最も不利な事前分布を探す問題と、よい推定量を探す問題が、表裏の関係にあるのです。</p>

            <p className="leading-relaxed">次の節では、この現象を具体的な推定量で確かめます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>他の決定関数に優越されないことを許容性、最悪のリスクが最小であることをミニマックス性という。</li>
                    <li>一意なベイズ決定関数は許容的で、リスクが一定のベイズ推定量はミニマックスである。</li>
                    <li>1次元の正規分布の平均では、標本平均は許容的かつミニマックスである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
