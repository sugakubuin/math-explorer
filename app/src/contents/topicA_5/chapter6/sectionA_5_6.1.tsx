import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function MaximumEntropyAndExponentialFamily() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この章では、情報量の考えを、他の分野につなげます。最初の節では、統計学と物理学の両方に現れる、<b>最大エントロピー原理</b>を扱います。確率分布について、平均のような限られた情報だけがわかっているとき、それ以外の点では、できるだけ「偏りのない」分布を選ぶのが、自然な方針です。エントロピーは、分布の不確かさの大きさだったので、「偏りがない」とは、わかっている制約のもとで、エントロピーが最大になることだ、と定式化できます。</p>

            <p className="leading-relaxed">この節の主な結果は、その最大エントロピー分布が、必ず、指数型の形（ギブス分布）をとることです。この形の分布を集めたものが、<b>指数型分布族</b>で、ベルヌーイ分布、ポアソン分布、正規分布など、統計学で使われる多くの分布族が、この形に属します。この節では、対数の底を <InlineMath math="e" /> にとり、エントロピーや KL ダイバージェンスを、自然対数（単位はナット）で測ります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最大エントロピー原理</h2>

            <ContentBox type="definition" title="Definition 6.1-1 (最大エントロピー問題)">
                <p>有限集合（または可算集合）<InlineMath math="\mathcal{X}" /> 上の関数 <InlineMath math="f_1, \ldots, f_k" /> と、実数 <InlineMath math="c_1, \ldots, c_k" /> が与えられたとき、次の制約のもとで、エントロピー <InlineMath math="\displaystyle H(p) = -\sum_x p(x) \ln p(x)" /> を最大にする確率質量関数 <InlineMath math="p" /> を求める問題を、<b>最大エントロピー問題</b>という。</p>
                <BlockMath math="E_p[f_j(X)] = \sum_{x} p(x) f_j(x) = c_j \qquad (j = 1, \ldots, k)" />
                <p>制約がない（<InlineMath math="k = 0" />）場合も含める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (制約がない場合と、平均だけが与えられた場合)">
                <p>(1) <InlineMath math="\mathcal{X} = \{1, \ldots, m\}" /> で、制約がないとき、エントロピーを最大にするのは一様分布 <InlineMath math="p(x) = 1/m" /> である（Proposition 1.1-1）。</p>
                <p className="mt-2">(2) <InlineMath math="\mathcal{X} = \{0, 1, 2, \ldots\}" /> で、平均 <InlineMath math="E[X] = \mu" /> だけが与えられたとき、この後の Theorem 6.1-1 により、エントロピーを最大にするのは、公比 <InlineMath math="\theta = \mu/(1 + \mu)" /> の幾何分布である。</p>
                <BlockMath math="p^*(k) = \frac{1}{1 + \mu} \left( \frac{\mu}{1 + \mu} \right)^k \qquad (k = 0, 1, 2, \ldots)" />
                <p>たとえば <InlineMath math="\mu = 1" /> なら <InlineMath math="p^*(k) = 2^{-(k+1)}" /> で、平均は <InlineMath math="\sum k 2^{-(k+1)} = 1" />、エントロピーは <InlineMath math="2 \ln 2 \approx 1.386" /> ナット（2 ビット）である。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 6.1-1 (2) の結果は、一般の制約について、同じ形で述べられます。解は、各制約関数 <InlineMath math="f_j" /> の線形結合を指数に載せた形の、<b>ギブス分布</b>になります。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (ギブス分布の最大エントロピー性)">
                <p>実数 <InlineMath math="\lambda_1, \ldots, \lambda_k" /> について、<InlineMath math="\displaystyle Z(\lambda) = \sum_x \exp\bigl( -\sum_j \lambda_j f_j(x) \bigr) < \infty" /> とし、次の分布を考える。</p>
                <BlockMath math="p^*(x) = \frac{1}{Z(\lambda)} \exp\left( -\sum_{j=1}^{k} \lambda_j f_j(x) \right)" />
                <p><InlineMath math="p^*" /> が制約 <InlineMath math="E_{p^*}[f_j] = c_j" /> を満たすならば、<InlineMath math="p^*" /> は、同じ制約を満たす分布の中で、エントロピーが最大になる唯一の分布である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>制約を満たす任意の分布 <InlineMath math="p" /> をとる。<InlineMath math="\displaystyle \ln p^*(x) = -\sum_j \lambda_j f_j(x) - \ln Z" /> なので、次が成り立つ。</p>
                <BlockMath math="-\sum_x p(x) \ln p^*(x) = \sum_j \lambda_j E_p[f_j] + \ln Z = \sum_j \lambda_j c_j + \ln Z" />
                <p>この値は、制約を満たす分布 <InlineMath math="p" /> の選び方によらない。<InlineMath math="p = p^*" /> のとき、左辺は <InlineMath math="H(p^*)" /> である。したがって、<InlineMath math="\displaystyle H(p^*) = \sum_j \lambda_j c_j + \ln Z" /> である。一方、KL ダイバージェンスの定義から、次の等式を得る。</p>
                <BlockMath math="H(p) = -\sum_x p(x) \ln p^*(x) - D(p \,\|\, p^*) = H(p^*) - D(p \,\|\, p^*)" />
                <p>Theorem 1.2-1（ギブスの不等式。証明が Lemma 1.1-1 だけを使うので、可算集合でも成り立つ）により、<InlineMath math="D(p \,\|\, p^*) \ge 0" /> で、等号は <InlineMath math="p = p^*" /> に限る。よって <InlineMath math="H(p) \le H(p^*)" /> で、等号は <InlineMath math="p = p^*" /> のときだけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">最大エントロピー分布を、さいころの例で求めます。</p>

            <ContentBox type="example" title="Example 6.1-2 (平均 4.5 のさいころ)">
                <p>さいころの目 <InlineMath math="\{1, \ldots, 6\}" /> の分布で、平均が <InlineMath math="E[X] = 4.5" /> のものを考える（公平なさいころの平均 3.5 より大きい）。<InlineMath math="f(x) = x" /> とし、Theorem 6.1-1 の形から、<InlineMath math="p^*(x) \propto \theta^x" /> （<InlineMath math="\theta = e^{-\lambda}" />）である。平均の条件 <InlineMath math="\displaystyle \sum_{x=1}^{6} x \theta^x / \sum_{x=1}^{6} \theta^x = 4.5" /> を数値で解くと、<InlineMath math="\theta \approx 1.449" /> である。</p>
                <p className="mt-2">このとき、<InlineMath math="p^* \approx (0.054,\, 0.079,\, 0.114,\, 0.165,\, 0.240,\, 0.348)" /> で、隣り合う目の確率の比が一定（<InlineMath math="1.449" />）になる。エントロピーは約 2.328 ビットで、一様分布の <InlineMath math="\log_2 6 \approx 2.585" /> ビットより小さい。平均が 4.5 であるという情報のぶんだけ、不確かさが減っている。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>Example 6.1-2 の分布。公平なさいころの一様分布（灰色）と、平均が 4.5 の最大エントロピー分布（青）。確率は、目が大きくなるごとに、一定の比 1.449 で増える。</>}>
                <Fig6_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数型分布族</h2>

            <p className="leading-relaxed">Theorem 6.1-1 の分布は、パラメータ <InlineMath math="\lambda" /> を動かすと、1 つの分布の族を作ります。この形を、さらに一般化して定めたものが、指数型分布族です。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (指数型分布族)">
                <p><InlineMath math="\mathcal{X}" /> 上の確率質量関数の族 <InlineMath math="\{p_\theta\}" /> が、関数 <InlineMath math="h(x) > 0" />、<InlineMath math="T(x) = (T_1(x), \ldots, T_k(x))" /> を使って、次の形に書けるとき、<b>指数型分布族</b>（exponential family）という。</p>
                <BlockMath math="p_\theta(x) = h(x) \exp\bigl( \theta \cdot T(x) - A(\theta) \bigr)" />
                <p>ここで、<InlineMath math="\theta \in \mathbb{R}^k" /> を<b>自然パラメータ</b>、<InlineMath math="T" /> を<b>十分統計量</b>、<InlineMath math="\displaystyle A(\theta) = \ln \sum_x h(x) e^{\theta \cdot T(x)}" /> を<b>対数分配関数</b>という（和が収束する <InlineMath math="\theta" /> だけを考える）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 (ベルヌーイ分布とポアソン分布)">
                <p>(1) ベルヌーイ分布 <InlineMath math="p(x) = p^x (1 - p)^{1-x}" />（<InlineMath math="x \in \{0, 1\}" />）は、<InlineMath math="\theta = \ln \dfrac{p}{1 - p}" /> とおくと、次の形に書ける。</p>
                <BlockMath math="p_\theta(x) = \exp\bigl( \theta x - \ln (1 + e^\theta) \bigr)" />
                <p>よって、<InlineMath math="h = 1" />、<InlineMath math="T(x) = x" />、<InlineMath math="A(\theta) = \ln (1 + e^\theta)" /> である。</p>
                <p className="mt-2">(2) ポアソン分布 <InlineMath math="p(x) = e^{-\lambda} \lambda^x / x!" />（<InlineMath math="x = 0, 1, 2, \ldots" />）は、<InlineMath math="\theta = \ln \lambda" /> とおくと、次の形に書ける。</p>
                <BlockMath math="p_\theta(x) = \frac{1}{x!} \exp\bigl( \theta x - e^\theta \bigr)" />
                <p>よって、<InlineMath math="h(x) = 1/x!" />、<InlineMath math="T(x) = x" />、<InlineMath math="A(\theta) = e^\theta" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">指数型分布族では、対数分配関数 <InlineMath math="A" /> が、分布の平均や分散を、微分で与えます。これは、確率分布の様々な量を、1 つの関数 <InlineMath math="A" /> から計算できる、という便利な性質です。以下、有限集合の場合に示します（可算集合では、和と微分の交換に、収束の条件が必要になります）。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (対数分配関数の微分)">
                <p>有限集合上の指数型分布族で、次が成り立つ。</p>
                <BlockMath math="\nabla A(\theta) = E_\theta[T], \qquad \nabla^2 A(\theta) = \mathrm{Cov}_\theta(T)" />
                <p>ここで、<InlineMath math="\mathrm{Cov}_\theta(T)" /> は、<InlineMath math="T" /> の共分散行列である。特に、<InlineMath math="A" /> は凸関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A(\theta) = \ln Z(\theta)" />、<InlineMath math="\displaystyle Z(\theta) = \sum_x h(x) e^{\theta \cdot T(x)}" /> とおく。有限和なので、微分は和の中に入れられて、次を得る。</p>
                <BlockMath math="\begin{aligned} \frac{\partial A}{\partial \theta_i} &= \frac{1}{Z} \sum_x h(x)\, T_i(x)\, e^{\theta \cdot T(x)} \\ &= \sum_x p_\theta(x)\, T_i(x) = E_\theta[T_i] \end{aligned}" />
                <p>もう一度 <InlineMath math="\theta_j" /> で微分する。<InlineMath math="\partial p_\theta(x)/\partial \theta_j = p_\theta(x) \bigl( T_j(x) - E_\theta[T_j] \bigr)" /> なので、次のとおりである。</p>
                <BlockMath math="\frac{\partial^2 A}{\partial \theta_i \partial \theta_j} = E_\theta[T_i T_j] - E_\theta[T_i]\, E_\theta[T_j] = \mathrm{Cov}_\theta(T_i, T_j)" />
                <p>共分散行列は半正定値（任意の <InlineMath math="v" /> について <InlineMath math="v^\top \mathrm{Cov}(T)\, v = \mathrm{Var}(v \cdot T) \ge 0" />）なので、ヘッセ行列が半正定値であり、<InlineMath math="A" /> は凸である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">対数分配関数の微分を、ベルヌーイ分布で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-4 (ベルヌーイ分布の対数分配関数)">
                <p>Example 6.1-3 (1) の <InlineMath math="A(\theta) = \ln (1 + e^\theta)" /> を微分すると、次のとおりである。</p>
                <BlockMath math="A'(\theta) = \frac{e^\theta}{1 + e^\theta} = p, \qquad A''(\theta) = \frac{e^\theta}{(1 + e^\theta)^2} = p(1 - p)" />
                <p>ベルヌーイ分布の平均が <InlineMath math="p" />、分散が <InlineMath math="p(1 - p)" /> であることと一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">対数分配関数は、さらに、同じ族の 2 つの分布の KL ダイバージェンスを、<InlineMath math="A" /> の値と勾配だけで表します。式の右辺は、<InlineMath math="A" /> の <InlineMath math="\theta" /> での 1 次近似（接平面）と、<InlineMath math="\theta'" /> での値との差で、<InlineMath math="A" /> が凸であることから、非負です。</p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (KL ダイバージェンスと対数分配関数)">
                <p>有限集合上の指数型分布族の 2 つの分布 <InlineMath math="p_\theta, p_{\theta'}" /> について、次が成り立つ。</p>
                <BlockMath math="D(p_\theta \,\|\, p_{\theta'}) = A(\theta') - A(\theta) - \nabla A(\theta) \cdot (\theta' - \theta)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\ln \dfrac{p_\theta(x)}{p_{\theta'}(x)} = (\theta - \theta') \cdot T(x) - A(\theta) + A(\theta')" /> である。<InlineMath math="p_\theta" /> による期待値をとり、Proposition 6.1-1 の <InlineMath math="E_\theta[T] = \nabla A(\theta)" /> を使うと、次を得る。</p>
                <BlockMath math="D(p_\theta \,\|\, p_{\theta'}) = (\theta - \theta') \cdot \nabla A(\theta) - A(\theta) + A(\theta')" />
                <p>これは、求める式の右辺に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">KL ダイバージェンスと対数分配関数の関係を、ベルヌーイ分布で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-5 (ベルヌーイ分布の KL ダイバージェンスの再計算)">
                <p><InlineMath math="p = 1/2" /> は <InlineMath math="\theta = 0" />、<InlineMath math="p' = 3/4" /> は <InlineMath math="\theta' = \ln 3" /> に対応する。<InlineMath math="A(0) = \ln 2" />、<InlineMath math="A(\ln 3) = \ln 4" />、<InlineMath math="A'(0) = 1/2" /> なので、Proposition 6.1-2 により、次のとおりである。</p>
                <BlockMath math="D = \ln 4 - \ln 2 - \frac{1}{2} \ln 3 = \ln 2 - \frac{1}{2} \ln 3 \approx 0.1438" />
                <p>これは、定義から直接計算した値 <InlineMath math="\frac{1}{2} \ln \frac{1/2}{3/4} + \frac{1}{2} \ln \frac{1/2}{1/4} = \frac{1}{2} \ln \frac{4}{3} \approx 0.1438" /> ナット（約 0.2075 ビット）に一致する。</p>
            </ContentBox>


            <p className="leading-relaxed">最大エントロピー分布と統計力学の関係について、補足します。</p>

            <ContentBox type="remark" title="最大エントロピー分布と統計力学のギブス分布">
                <p>Theorem 6.1-1 は、制約を満たす最大エントロピー分布が、指数型分布族に属することを述べています。物理学では、これはよく知られた事実に対応します。温度 <InlineMath math="T" /> の熱浴につながれた系で、状態 <InlineMath math="x" /> のエネルギーを <InlineMath math="E(x)" /> とするとき、平均エネルギーが与えられた条件で、エントロピーを最大にする分布は、ボルツマン分布（ギブス分布）<InlineMath math="p(x) \propto e^{-E(x)/(k_B T)}" /> です。この場合、<InlineMath math="\lambda = 1/(k_B T)" /> は逆温度、<InlineMath math="Z" /> は分配関数、<InlineMath math="A = \ln Z" /> は（符号を除いて）自由エネルギーにあたります。Proposition 6.1-1 の <InlineMath math="\nabla A = E[T]" /> は、自由エネルギーの微分が、平均エネルギーなどの観測量を与える、という関係に対応します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、制約のもとでの最大エントロピー分布がギブス分布であることと、その分布を集めた指数型分布族の基本的な性質を示しました。次の節では、この分布族を、幾何的な空間とみなして、KL ダイバージェンスの構造を調べます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>期待値の制約のもとでエントロピーを最大にする分布は、ギブス分布 <InlineMath math="p^* \propto \exp(-\sum \lambda_j f_j)" /> である。証明は <InlineMath math="H(p) = H(p^*) - D(p \,\|\, p^*)" /> による（Theorem 6.1-1）。</li>
                    <li>指数型分布族 <InlineMath math="p_\theta = h\, e^{\theta \cdot T - A}" /> では、<InlineMath math="\nabla A = E_\theta[T]" />、<InlineMath math="\nabla^2 A = \mathrm{Cov}_\theta(T)" /> である（Proposition 6.1-1）。</li>
                    <li>KL ダイバージェンスは <InlineMath math="D(p_\theta \,\|\, p_{\theta'}) = A(\theta') - A(\theta) - \nabla A(\theta) \cdot (\theta' - \theta)" /> と書ける（Proposition 6.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
