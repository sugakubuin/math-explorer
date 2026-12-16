import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_1 } from '../figures/Figures';

export default function ContinuousRandomVariables() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                待ち時間や身長、測定誤差のような連続的な量では、1 点の確率はふつう 0 です。そのため確率質量関数の代わりに、確率の「密度」を考え、区間の確率をその積分で表します。この節では、確率密度関数を導入し、指数分布・正規分布などの代表的な連続分布を扱います。最後に、確率変数を変換したときの密度の変化を表す変数変換公式を導きます。積分はルベーグ積分（3-3 測度論 Chapter 3）であり、区間上の連続関数ではリーマン積分と一致します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率密度関数</h2>

            <p className="leading-relaxed">
                Example 2.2-1 (2) の一様な確率変数では、区間の確率がその長さ、すなわち定数関数 1 の積分に等しくなっていました。これを一般の非負関数に広げます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-1 (確率密度関数)">
                <p>非負のボレル可測関数 <InlineMath math="f" /> で <InlineMath math="\displaystyle \int_{-\infty}^\infty f(x)\,dx = 1" /> となるものが存在して、すべてのボレル集合 <InlineMath math="B" /> について</p>
                <BlockMath math="P(X \in B) = \int_B f(x)\,dx" />
                <p>が成り立つとき、<InlineMath math="X" /> は<b>確率密度関数（probability density function、密度）</b><InlineMath math="f" /> をもつといい、<InlineMath math="f_X" /> と書く。このような確率変数を<b>連続型（絶対連続型）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (一様分布)">
                <p><InlineMath math="a < b" /> とし、<InlineMath math="f(x) = 1/(b-a)" />（<InlineMath math="a \le x \le b" />）、それ以外で 0 とする。<InlineMath math="\int f = 1" /> であり、この密度をもつ分布を<b>一様分布</b> <InlineMath math="U(a, b)" /> という。<InlineMath math="a \le c \le d \le b" /> なら</p>
                <BlockMath math="P(c \le X \le d) = \int_c^d \frac{dx}{b - a} = \frac{d - c}{b - a}" />
                <p>であり、確率は区間の長さに比例する。分布関数は <InlineMath math="a \le x \le b" /> で <InlineMath math="F(x) = (x - a)/(b - a)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                密度があれば分布関数はその積分で書け、逆に分布関数を微分すれば密度が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (密度と分布関数)">
                <p><InlineMath math="X" /> が密度 <InlineMath math="f" /> をもつとする。</p>
                <p>(1) <InlineMath math="\displaystyle F_X(x) = \int_{-\infty}^x f(t)\,dt" /> であり、<InlineMath math="F_X" /> は連続である。とくに各点で <InlineMath math="P(X = x) = 0" /> である。</p>
                <p>(2) <InlineMath math="f" /> が点 <InlineMath math="x_0" /> で連続なら、<InlineMath math="F_X" /> は <InlineMath math="x_0" /> で微分可能で <InlineMath math="F_X'(x_0) = f(x_0)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 前半は定義で <InlineMath math="B = (-\infty, x]" /> とおいたものである。1 点集合はルベーグ測度 0 なので <InlineMath math="\displaystyle P(X = x) = \int_{\{x\}} f = 0" /> であり、Theorem 2.2-1 (4) より <InlineMath math="F_X(x) = F_X(x-)" />、すなわち <InlineMath math="F_X" /> は左連続でもある。右連続性とあわせて連続である。</p>
                <p>(2) <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="|t - x_0| < \delta" /> なら <InlineMath math="|f(t) - f(x_0)| < \varepsilon" /> となる <InlineMath math="\delta > 0" /> をとる。<InlineMath math="0 < |h| < \delta" /> なら</p>
                <BlockMath math="\begin{aligned} &\left|\frac{F_X(x_0 + h) - F_X(x_0)}{h} - f(x_0)\right| \\ &\quad = \left|\frac{1}{h}\int_{x_0}^{x_0 + h}(f(t) - f(x_0))\,dt\right| \le \varepsilon \end{aligned}" />
                <p>である（<InlineMath math="h < 0" /> のときは積分の向きを逆にした意味）。よって <InlineMath math="F_X'(x_0) = f(x_0)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な密度で、分布関数と確率を計算してみます。
            </p>

            <ContentBox type="example" title={<span>Example 2.4-2 (密度 <InlineMath math="2x" />)</span>}>
                <p><InlineMath math="f(x) = 2x" />（<InlineMath math="0 \le x \le 1" />）、それ以外で 0 とする。<InlineMath math="\displaystyle \int_0^1 2x\,dx = 1" /> なので密度である。分布関数は <InlineMath math="0 \le x \le 1" /> で <InlineMath math="\displaystyle F(x) = \int_0^x 2t\,dt = x^2" /> であり</p>
                <BlockMath math="P(1/4 < X \le 1/2) = \frac{1}{4} - \frac{1}{16} = \frac{3}{16}" />
                <p>である。<InlineMath math="(0,1)" /> の各点で <InlineMath math="f" /> は連続で、<InlineMath math="F'(x) = 2x = f(x)" /> となり Proposition 2.4-1 (2) と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                密度の値の意味については、誤解しやすい点があります。
            </p>

            <ContentBox type="remark" title="密度の値は確率ではない">
                <p>密度 <InlineMath math="f(x)" /> は確率ではなく、「<InlineMath math="x" /> の近くの単位長さあたりの確率」です。そのため 1 を超えることもあります。たとえば <InlineMath math="U(0, 1/2)" /> の密度は区間上で 2 です。また、密度は零集合上で値を変えても同じ確率を与えるので、一意には決まりません。2 つの密度は「ほとんどいたるところ等しい」という意味でのみ一意です。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代表的な連続分布</h2>

            <p className="leading-relaxed">
                Example 2.3-4 の幾何分布は離散的な待ち時間で、無記憶性をもっていました。連続時間で同じ性質をもつ待ち時間の分布が指数分布です。
            </p>

            <ContentBox type="definition" title="Definition 2.4-2 (指数分布)">
                <p><InlineMath math="\lambda > 0" /> とする。密度</p>
                <BlockMath math="f(x) = \begin{cases} \lambda e^{-\lambda x} & (x \ge 0) \\ 0 & (x < 0) \end{cases}" />
                <p>をもつ分布を<b>指数分布（exponential distribution）</b>といい、<InlineMath math="\mathrm{Exp}(\lambda)" /> と書く。分布関数は <InlineMath math="x \ge 0" /> で <InlineMath math="F(x) = 1 - e^{-\lambda x}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (指数分布の無記憶性)">
                <p><InlineMath math="X \sim \mathrm{Exp}(\lambda)" /> とすると、<InlineMath math="t \ge 0" /> で <InlineMath math="P(X > t) = e^{-\lambda t}" /> である。<InlineMath math="s, t \ge 0" /> に対して <InlineMath math="\{X > s + t\} \subset \{X > s\}" /> なので</p>
                <BlockMath math="\begin{aligned} P(X > s + t \mid X > s) &= \frac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = e^{-\lambda t} \\ &= P(X > t) \end{aligned}" />
                <p>となる。たとえば部品の寿命が指数分布に従うなら、すでに <InlineMath math="s" /> 時間使った部品の残りの寿命は新品と同じ分布をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次の正規分布は、Chapter 9 の中心極限定理により、多数の小さな要因の和として自然に現れる分布です。確率論と統計学で最も重要な分布といえます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-3 (正規分布)">
                <p><InlineMath math="\mu \in \mathbb{R}" />、<InlineMath math="\sigma > 0" /> とする。密度</p>
                <BlockMath math="f(x) = \frac{1}{\sqrt{2\pi}\,\sigma}\exp\Big(-\frac{(x - \mu)^2}{2\sigma^2}\Big)" />
                <p>をもつ分布を<b>正規分布（ガウス分布、normal distribution、Gaussian distribution）</b>といい、<InlineMath math="\mathcal{N}(\mu, \sigma^2)" />（または <InlineMath math="N(\mu, \sigma^2)" />）と書く。<InlineMath math="\mathcal{N}(0, 1)" /> を<b>標準正規分布</b>といい、その密度を <InlineMath math="\phi(x) = e^{-x^2/2}/\sqrt{2\pi}" />、分布関数を <InlineMath math="\displaystyle \Phi(x) = \int_{-\infty}^x \phi(t)\,dt" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-4 (正規化と標準正規分布の値)">
                <p>ガウス積分 <InlineMath math="\displaystyle \int_{-\infty}^\infty e^{-t^2/2}\,dt = \sqrt{2\pi}" />（3-3 測度論 の Example 5.4-1 で、極座標とフビニの定理を用いて計算した）に、置換 <InlineMath math="t = (x - \mu)/\sigma" /> を施すと</p>
                <BlockMath math="\begin{aligned} &\int_{-\infty}^\infty \frac{1}{\sqrt{2\pi}\,\sigma}e^{-(x-\mu)^2/(2\sigma^2)}\,dx \\ &\quad = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^\infty e^{-t^2/2}\,dt = 1 \end{aligned}" />
                <p>となり、<InlineMath math="f" /> は密度である。<InlineMath math="\Phi" /> は初等関数で表せないので数値表で与えられ、<InlineMath math="\Phi(1) \approx 0.841" />、<InlineMath math="\Phi(1.96) \approx 0.975" /> である。<InlineMath math="\phi" /> は偶関数なので <InlineMath math="\Phi(-x) = 1 - \Phi(x)" /> であり、たとえば</p>
                <BlockMath math="P(-1.96 \le Z \le 1.96) = 2\Phi(1.96) - 1 \approx 0.95" />
                <p>となる（<InlineMath math="Z \sim \mathcal{N}(0,1)" />）。この値は §9.3 の信頼区間で使われる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-5 (コーシー分布)">
                <p><InlineMath math="f(x) = \dfrac{1}{\pi(1 + x^2)}" /> は、<InlineMath math="\arctan" /> が原始関数なので</p>
                <BlockMath math="\int_{-\infty}^\infty \frac{dx}{\pi(1 + x^2)} = \frac{1}{\pi}\Big(\frac{\pi}{2} - \Big(-\frac{\pi}{2}\Big)\Big) = 1" />
                <p>となり密度である。この分布を<b>コーシー分布</b>という。分布関数は <InlineMath math="F(x) = 1/2 + \arctan(x)/\pi" /> である。正規分布と同じく左右対称の釣鐘形だが、裾が <InlineMath math="x^{-2}" /> の速さでしか減衰しない。このため §3.1 で見るように期待値が存在せず、大数の法則が成り立たない例（§8.2）として重要である。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>コーシー分布の密度（赤）と標準正規分布の密度（青）。どちらも左右対称の釣鐘形だが、コーシー分布の裾は <InlineMath math="x^{-2}" /> の速さでしか減衰しない。</>}>
                <Fig2_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率変数の変換</h2>

            <p className="leading-relaxed">
                <InlineMath math="X" /> の密度がわかっているとき、<InlineMath math="Y = g(X)" /> の密度を求めたい場面がよくあります。<InlineMath math="g" /> が単調で滑らかなら、置換積分によって密度が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (変数変換公式)">
                <p><InlineMath math="X" /> が密度 <InlineMath math="f_X" /> をもち、開区間 <InlineMath math="I" /> で <InlineMath math="P(X \in I) = 1" /> とする。<InlineMath math="g : I \to J" /> を開区間 <InlineMath math="J" /> への <InlineMath math="C^1" /> 級の全単射で <InlineMath math="g' \ne 0" /> とし、<InlineMath math="h = g^{-1}" /> とする。このとき <InlineMath math="Y = g(X)" /> は密度</p>
                <BlockMath math="f_Y(y) = \begin{cases} f_X(h(y))\,|h'(y)| & (y \in J) \\ 0 & (y \notin J) \end{cases}" />
                <p>をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g'" /> は連続で 0 にならないので、<InlineMath math="g" /> は狭義単調であり、<InlineMath math="h" /> も <InlineMath math="C^1" /> 級で <InlineMath math="h'(y) = 1/g'(h(y))" /> である。<InlineMath math="X \notin I" /> となる零集合を除いて <InlineMath math="Y" /> は定義され、<InlineMath math="g" /> が連続なので <InlineMath math="Y" /> は確率変数である。</p>
                <p>右辺の関数を <InlineMath math="q" /> とおき、確率測度 <InlineMath math="\displaystyle \nu(B) = \int_B q(y)\,dy" /> を考える。1 次元の変数変換公式（3-3 測度論 の Theorem 5.5-2）を <InlineMath math="h : J \to I" /> に適用すると、ボレル集合 <InlineMath math="C \subset J" /> について</p>
                <BlockMath math="\int_{h(C)} f_X(x)\,dx = \int_C f_X(h(y))\,|h'(y)|\,dy" />
                <p>が成り立つ。<InlineMath math="C = J" /> とすると <InlineMath math="\nu(\mathbb{R}) = P(X \in I) = 1" /> なので <InlineMath math="\nu" /> は確率測度である。<InlineMath math="C = J \cap (-\infty, y]" /> とすると、<InlineMath math="\{Y \le y\} = \{X \in h(C)\}" />（零集合を除く）なので</p>
                <BlockMath math="P(Y \le y) = \int_{h(C)} f_X(x)\,dx = \nu((-\infty, y])" />
                <p>となる。よって <InlineMath math="Y" /> の分布と <InlineMath math="\nu" /> は分布関数が一致し、Theorem 2.2-2 の証明と同じく測度の一意性定理によりすべてのボレル集合で一致する。すなわち <InlineMath math="q" /> は <InlineMath math="Y" /> の密度である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                最も基本的な応用は、1 次変換による正規分布の標準化です。
            </p>

            <ContentBox type="example" title="Example 2.4-6 (正規分布の 1 次変換)">
                <p><InlineMath math="Z \sim \mathcal{N}(0,1)" />、<InlineMath math="\sigma > 0" /> とし、<InlineMath math="g(z) = \mu + \sigma z" />（<InlineMath math="I = J = \mathbb{R}" />）を考える。<InlineMath math="h(y) = (y - \mu)/\sigma" />、<InlineMath math="h'(y) = 1/\sigma" /> なので</p>
                <BlockMath math="f_Y(y) = \frac{1}{\sigma}\phi\Big(\frac{y - \mu}{\sigma}\Big) = \frac{1}{\sqrt{2\pi}\,\sigma}e^{-(y-\mu)^2/(2\sigma^2)}" />
                <p>であり、<InlineMath math="\mu + \sigma Z \sim \mathcal{N}(\mu, \sigma^2)" /> である。逆に <InlineMath math="X \sim \mathcal{N}(\mu, \sigma^2)" /> なら <InlineMath math="(X - \mu)/\sigma \sim \mathcal{N}(0,1)" /> となる（<b>標準化</b>）。よって <InlineMath math="P(X \le x) = \Phi((x - \mu)/\sigma)" /> であり、すべての正規分布の確率が <InlineMath math="\Phi" /> の数値表から計算できる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.4-7 (<InlineMath math="Z^2" /> の密度)</span>}>
                <p><InlineMath math="Z \sim \mathcal{N}(0,1)" />、<InlineMath math="Y = Z^2" /> とする。<InlineMath math="z \mapsto z^2" /> は <InlineMath math="\mathbb{R}" /> 上で単調でないので、分布関数から直接計算する。<InlineMath math="y > 0" /> なら</p>
                <BlockMath math="F_Y(y) = P(-\sqrt{y} \le Z \le \sqrt{y}) = 2\Phi(\sqrt{y}) - 1" />
                <p>であり、<InlineMath math="y \le 0" /> なら <InlineMath math="F_Y(y) = 0" /> である。<InlineMath math="y > 0" /> で微分すると</p>
                <BlockMath math="F_Y'(y) = 2\phi(\sqrt{y}) \cdot \frac{1}{2\sqrt{y}} = \frac{e^{-y/2}}{\sqrt{2\pi y}}" />
                <p>となる。この関数 <InlineMath math="q" /> は <InlineMath math="(0, \infty)" /> で可積分で、<InlineMath math="0 < a < y" /> について <InlineMath math="\displaystyle F_Y(y) - F_Y(a) = \int_a^y q" />（微分積分学の基本定理）が成り立つ。<InlineMath math="a \downarrow 0" /> として <InlineMath math="\displaystyle F_Y(y) = \int_0^y q" /> を得るので、Proposition 2.4-2 の証明と同様に <InlineMath math="q" /> は <InlineMath math="Y" /> の密度である。この分布を自由度 1 の <b><InlineMath math="\chi^2" /> 分布（カイ二乗分布）</b>という。</p>
            </ContentBox>

            <p className="leading-relaxed">
                確率変数はいつも離散型か連続型のどちらかになるわけではありません。
            </p>

            <ContentBox type="remark" title="離散型でも連続型でもない分布">
                <p>カントール関数（3-3 測度論 §6.5）は連続で単調非減少、<InlineMath math="0" /> から <InlineMath math="1" /> まで増加するので、Theorem 2.2-3 により分布関数です。連続なので 1 点の確率はすべて 0 で、離散型ではありません。一方、その導関数はほとんどいたるところ 0 なので、密度をもつ連続型でもありません。このような分布を<b>特異分布</b>といいます。また、確率 <InlineMath math="1/2" /> で 0 をとり、確率 <InlineMath math="1/2" /> で <InlineMath math="\mathrm{Exp}(1)" /> に従う値をとる、といった混合分布もあります。ルベーグ分解定理（3-3 測度論 §7.4）によれば、どんな分布も離散部分・絶対連続部分・特異部分の和に分けられます。§3.1 の期待値を積分 <InlineMath math="\int X\,dP" /> で定義するのは、これらすべてを一つの枠組みで扱うためです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「連続型確率変数と確率密度関数」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §2.5 では「多次元確率変数と周辺分布」を扱います。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>密度 <InlineMath math="f" /> をもつ確率変数では <InlineMath math="\displaystyle P(X \in B) = \int_B f" /> で、分布関数は連続、密度の連続点では <InlineMath math="F' = f" /> である。</li>
                    <li>代表的な連続分布として一様分布、指数分布（無記憶性）、正規分布、コーシー分布がある。</li>
                    <li>単調で滑らかな変換 <InlineMath math="Y = g(X)" /> の密度は <InlineMath math="f_X(g^{-1}(y))|(g^{-1})'(y)|" /> で、正規分布は標準化で <InlineMath math="\mathcal{N}(0,1)" /> に帰着する。</li>
                    <li>離散型でも連続型でもない特異分布や混合分布も存在する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
