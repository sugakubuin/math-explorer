import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_1, Fig2_3_2 } from '../figures/Figures';

export default function DiscreteRandomVariables() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                サイコロの目、成功の回数、到着する客の数のように、高々可算個の値しかとらない確率変数を離散型といいます。離散型の分布は、各値の確率を並べた確率質量関数で完全に記述できます。この節では、確率質量関数の性質を確かめ、ベルヌーイ分布・二項分布・幾何分布・ポアソン分布を導入します。最後に、二項分布がポアソン分布で近似されるという、ポアソンの少数の法則を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率質量関数</h2>

            <p className="leading-relaxed">
                Example 2.2-2 では、分布関数が跳びだけで増加していました。このような分布では、跳びの大きさ、すなわち各点の確率を並べれば分布が完全にわかります。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (離散型確率変数と確率質量関数)">
                <p>確率変数 <InlineMath math="X" /> に対して、高々可算な集合 <InlineMath math="S \subset \mathbb{R}" /> で <InlineMath math="P(X \in S) = 1" /> となるものが存在するとき、<InlineMath math="X" /> を<b>離散型確率変数</b>という。関数</p>
                <BlockMath math="p_X(x) = P(X = x) \qquad (x \in \mathbb{R})" />
                <p>を <InlineMath math="X" /> の<b>確率質量関数（probability mass function）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (ベルヌーイ分布と 2 個のサイコロの和)">
                <p>(1) <InlineMath math="0 \le p \le 1" /> とする。<InlineMath math="p_X(1) = p" />、<InlineMath math="p_X(0) = 1 - p" /> をもつ分布を<b>ベルヌーイ分布</b> <InlineMath math="\mathrm{Ber}(p)" /> という。成功確率 <InlineMath math="p" /> の 1 回の試行で、成功なら 1、失敗なら 0 とする確率変数の分布である。事象 <InlineMath math="A" /> の指示関数 <InlineMath math="1_A" /> は <InlineMath math="\mathrm{Ber}(P(A))" /> に従う。</p>
                <p>(2) 2 個の公正なサイコロ（<InlineMath math="\Omega = \{1, \ldots, 6\}^2" /> 上の一様な確率）の目の和 <InlineMath math="S" /> は値 <InlineMath math="2, \ldots, 12" /> をとる。和が <InlineMath math="s" /> になる目の組の数を数えると</p>
                <BlockMath math="p_S(s) = \frac{6 - |s - 7|}{36} \qquad (s = 2, \ldots, 12)" />
                <p>である。たとえば <InlineMath math="p_S(7) = 6/36" />、<InlineMath math="p_S(2) = 1/36" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                確率質量関数がわかれば、どんなボレル集合の確率も和として計算できます。逆に、条件を満たす関数は必ずある離散分布の確率質量関数になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (確率質量関数の性質)">
                <p>(1) <InlineMath math="X" /> を離散型とし、<InlineMath math="S" /> を Definition 2.3-1 の集合とする。<InlineMath math="p_X \ge 0" />、<InlineMath math="\displaystyle \sum_{x \in S} p_X(x) = 1" /> であり、すべてのボレル集合 <InlineMath math="B" /> について</p>
                <BlockMath math="P(X \in B) = \sum_{x \in B \cap S} p_X(x)" />
                <p>が成り立つ。</p>
                <p>(2) 逆に、高々可算な集合 <InlineMath math="S" /> 上の関数 <InlineMath math="p \ge 0" /> が <InlineMath math="\displaystyle \sum_{x \in S} p(x) = 1" /> を満たせば、<InlineMath math="p" /> を確率質量関数とする離散型確率変数が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="P(X \in S) = 1" /> なので <InlineMath math="P(X \in B) = P(X \in B \cap S)" /> である（差は確率 0 の事象 <InlineMath math="\{X \in B \setminus S\}" /> に含まれる）。<InlineMath math="B \cap S" /> は高々可算なので、<InlineMath math="\{X \in B \cap S\}" /> は互いに素な事象 <InlineMath math="\{X = x\}" />（<InlineMath math="x \in B \cap S" />）の可算和であり、<InlineMath math="\sigma" />-加法性から主張の式を得る。<InlineMath math="B = \mathbb{R}" /> とすれば総和が 1 であることがわかる。</p>
                <p>(2) <InlineMath math="(\mathbb{R}, \mathcal{B}(\mathbb{R}))" /> 上に <InlineMath math="\displaystyle \mu(B) = \sum_{x \in B \cap S} p(x)" /> と定める。Example 1.3-2 と同じく、非負項の和は並べ方によらないので <InlineMath math="\mu" /> は <InlineMath math="\sigma" />-加法的で、<InlineMath math="\mu(\mathbb{R}) = 1" /> である。確率空間 <InlineMath math="(\mathbb{R}, \mathcal{B}(\mathbb{R}), \mu)" /> 上で恒等写像 <InlineMath math="X(x) = x" /> を考えれば、<InlineMath math="P(X = x) = \mu(\{x\}) = p(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                とくに分布関数は確率質量関数の和で書け、§2.2 の跳びの性質と一致します。
            </p>

            <ContentBox type="example" title="Example 2.3-2 (確率質量関数から分布関数へ)">
                <p>Example 2.3-1 (2) の和 <InlineMath math="S" /> について、Proposition 2.3-1 で <InlineMath math="B = (-\infty, x]" /> とすると <InlineMath math="\displaystyle F_S(x) = \sum_{s \le x} p_S(s)" /> である。たとえば</p>
                <BlockMath math="F_S(4) = \frac{1 + 2 + 3}{36} = \frac{1}{6}" />
                <p>であり、<InlineMath math="3 \le x < 4" /> では <InlineMath math="F_S(x) = 3/36" /> なので、<InlineMath math="x = 4" /> での跳びは <InlineMath math="F_S(4) - F_S(4-) = 3/36 = p_S(4)" /> となる。Theorem 2.2-1 (4) どおりである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代表的な離散分布</h2>

            <p className="leading-relaxed">
                成功確率 <InlineMath math="p" /> の試行を <InlineMath math="n" /> 回くり返したときの成功回数は、確率論で最も基本的な確率変数です。各回の結果が互いに影響しない（§4.2 で定義する独立性）とすると、成功回数が <InlineMath math="k" /> となるのは、成功する回の選び方 <InlineMath math="\binom{n}{k}" /> 通りそれぞれについて確率 <InlineMath math="p^k(1-p)^{n-k}" /> です。
            </p>

            <ContentBox type="definition" title="Definition 2.3-2 (二項分布)">
                <p><InlineMath math="n \ge 1" />、<InlineMath math="0 \le p \le 1" /> とする。確率質量関数</p>
                <BlockMath math="p(k) = \binom{n}{k}p^k(1-p)^{n-k} \qquad (k = 0, 1, \ldots, n)" />
                <p>をもつ分布を<b>二項分布（binomial distribution）</b>といい、<InlineMath math="B(n, p)" />（または <InlineMath math="\mathrm{Bin}(n, p)" />）と書く。<InlineMath math="B(1, p) = \mathrm{Ber}(p)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (二項分布の計算)">
                <p><InlineMath math="B(4, 1/2)" /> の確率は <InlineMath math="\binom{4}{k}/16" /> なので、<InlineMath math="k = 0, 1, 2, 3, 4" /> に対して</p>
                <BlockMath math="\frac{1}{16},\ \frac{4}{16},\ \frac{6}{16},\ \frac{4}{16},\ \frac{1}{16}" />
                <p>である。一般に、二項定理から</p>
                <BlockMath math="\sum_{k=0}^n \binom{n}{k}p^k(1-p)^{n-k} = (p + (1-p))^n = 1" />
                <p>となり、Proposition 2.3-1 (2) の条件が満たされる。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>二項分布 <InlineMath math="B(4,1/2)" /> の確率質量関数。値は <InlineMath math="1/16,4/16,6/16,4/16,1/16" /> である。</>}>
                <Fig2_3_1 />
            </Figure>

            <p className="leading-relaxed">
                次に、成功するまで試行をくり返すとき、何回目に初めて成功するかを考えます。<InlineMath math="k" /> 回目に初めて成功するのは、最初の <InlineMath math="k - 1" /> 回が失敗で <InlineMath math="k" /> 回目が成功する場合です。
            </p>

            <ContentBox type="definition" title="Definition 2.3-3 (幾何分布)">
                <p><InlineMath math="0 < p \le 1" /> とする。確率質量関数</p>
                <BlockMath math="p(k) = (1 - p)^{k-1}p \qquad (k = 1, 2, \ldots)" />
                <p>をもつ分布を<b>幾何分布（geometric distribution）</b>といい、<InlineMath math="\mathrm{Geo}(p)" /> と書く。総和は等比級数 <InlineMath math="\displaystyle p\sum_{k \ge 1}(1-p)^{k-1} = 1" /> である。失敗の回数 <InlineMath math="k - 1" /> を数える流儀もあるので、文献を読むときは注意を要する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-4 (幾何分布の無記憶性)">
                <p><InlineMath math="X \sim \mathrm{Geo}(p)" /> とする。<InlineMath math="P(X > m)" /> は最初の <InlineMath math="m" /> 回がすべて失敗する確率で、等比級数の和から</p>
                <BlockMath math="P(X > m) = \sum_{k > m}(1 - p)^{k-1}p = (1 - p)^m" />
                <p>である。よって <InlineMath math="m, n \ge 0" /> に対して</p>
                <BlockMath math="\begin{aligned} P(X > m + n \mid X > m) &= \frac{(1-p)^{m+n}}{(1-p)^m} \\ &= P(X > n) \end{aligned}" />
                <p>となる。すでに <InlineMath math="m" /> 回失敗していても、残りの待ち時間の分布は最初と変わらない。これを<b>無記憶性</b>という。</p>
            </ContentBox>

            <p className="leading-relaxed">
                3 つ目は、一定時間内に起こるまれな事象の回数のモデルです。その由来は第 3 項の少数の法則で明らかになります。
            </p>

            <ContentBox type="definition" title="Definition 2.3-4 (ポアソン分布)">
                <p><InlineMath math="\lambda > 0" /> とする。確率質量関数</p>
                <BlockMath math="p(k) = e^{-\lambda}\frac{\lambda^k}{k!} \qquad (k = 0, 1, 2, \ldots)" />
                <p>をもつ分布を<b>ポアソン分布（Poisson distribution）</b>といい、<InlineMath math="\mathrm{Po}(\lambda)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-5 (ポアソン分布の計算)">
                <p>指数関数の級数 <InlineMath math="\displaystyle e^\lambda = \sum_{k \ge 0}\lambda^k/k!" /> から <InlineMath math="\displaystyle \sum_k p(k) = e^{-\lambda}e^{\lambda} = 1" /> である。<InlineMath math="\lambda = 2" /> のとき</p>
                <BlockMath math="P(X \le 2) = e^{-2}\Big(1 + 2 + \frac{4}{2}\Big) = 5e^{-2} \approx 0.677" />
                <p>である。たとえば 1 時間に平均 2 件の問い合わせがある窓口で、ある 1 時間の問い合わせが 2 件以下である確率がこの値で見積もられる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアソンの少数の法則</h2>

            <p className="leading-relaxed">
                二項分布 <InlineMath math="B(n, p)" /> で、試行回数 <InlineMath math="n" /> が大きく成功確率 <InlineMath math="p" /> が小さく、平均的な成功回数 <InlineMath math="np" /> が一定程度であるとき、分布はポアソン分布に近づきます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (ポアソンの少数の法則)">
                <p><InlineMath math="0 \le p_n \le 1" /> が <InlineMath math="np_n \to \lambda > 0" />（<InlineMath math="n \to \infty" />）を満たすとする。このとき、各 <InlineMath math="k = 0, 1, 2, \ldots" /> について</p>
                <BlockMath math="\binom{n}{k}p_n^k(1 - p_n)^{n-k} \to e^{-\lambda}\frac{\lambda^k}{k!} \qquad (n \to \infty)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda_n = np_n" /> とおくと、<InlineMath math="n \ge k" /> で</p>
                <BlockMath math="\begin{aligned} &\binom{n}{k}p_n^k(1-p_n)^{n-k} \\ &\quad = \frac{\lambda_n^k}{k!} \cdot \frac{n(n-1)\cdots(n-k+1)}{n^k} \\ &\qquad \times \frac{(1 - p_n)^n}{(1 - p_n)^k} \end{aligned}" />
                <p>と書ける。<InlineMath math="k" /> を固定すると、第 2 因子は <InlineMath math="\displaystyle \prod_{j=0}^{k-1}(1 - j/n) \to 1" />、<InlineMath math="p_n = \lambda_n/n \to 0" /> より <InlineMath math="(1 - p_n)^k \to 1" />、<InlineMath math="\lambda_n^k \to \lambda^k" /> である。残る <InlineMath math="(1 - p_n)^n" /> について、<InlineMath math="p_n \to 0" /> なので十分大きな <InlineMath math="n" /> で <InlineMath math="p_n < 1/2" /> であり</p>
                <BlockMath math="\log(1 - p_n)^n = n\log(1 - p_n) = -\lambda_n \cdot \frac{\log(1 - p_n)}{-p_n}" />
                <p>となる。<InlineMath math="\displaystyle \lim_{t \to 0}\log(1 - t)/(-t) = 1" /> なので右辺は <InlineMath math="-\lambda" /> に収束し、<InlineMath math="(1 - p_n)^n \to e^{-\lambda}" /> である（<InlineMath math="p_n = 0" /> となる <InlineMath math="n" /> は、<InlineMath math="np_n \to \lambda > 0" /> より有限個しかない）。以上をあわせて主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                近似の精度を数値で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.3-6 (ポアソン近似の精度)">
                <p>不良率 2% の製品を 100 個検査するとき、不良品の数 <InlineMath math="X \sim B(100, 0.02)" /> が 0 である確率は</p>
                <BlockMath math="P(X = 0) = 0.98^{100} \approx 0.1326" />
                <p>である。<InlineMath math="\lambda = np = 2" /> のポアソン近似では <InlineMath math="e^{-2} \approx 0.1353" /> となり、誤差は約 <InlineMath math="0.003" /> である。<InlineMath math="P(X = 1)" /> は正確には <InlineMath math="100 \times 0.02 \times 0.98^{99} \approx 0.2707" />、近似は <InlineMath math="2e^{-2} \approx 0.2707" /> で、ほぼ一致する。</p>
            </ContentBox>

            <Figure label="Figure 2.3-2" caption={<>二項分布 <InlineMath math="B(100,0.02)" />（青）とポアソン分布 <InlineMath math="Po(2)" />（赤）。<InlineMath math="P(X=0)" /> は <InlineMath math="0.1326" /> と <InlineMath math="0.1353" />、<InlineMath math="P(X=1)" /> はどちらも <InlineMath math="0.2707" /> である。</>}>
                <Fig2_3_2 />
            </Figure>

            <p className="leading-relaxed">
                ポアソン分布が「まれな事象の回数」のモデルとして使われる理由は、まさにこの定理にあります。
            </p>

            <ContentBox type="remark" title="まれな事象のモデルとしてのポアソン分布">
                <p>1 時間を <InlineMath math="n" /> 個の短い区間に分け、各区間で問い合わせが 1 件来る確率を <InlineMath math="\lambda/n" />、2 件以上来る確率は無視できるとすれば、1 時間の件数は <InlineMath math="B(n, \lambda/n)" /> に従い、<InlineMath math="n \to \infty" /> でポアソン分布になります。放射性崩壊の数、交通事故の件数、ボルトキェヴィッチが調べた馬に蹴られて死んだ兵士の数などがその例です。二項分布の極限としては、<InlineMath math="np" /> が一定のときのポアソン分布のほかに、<InlineMath math="p" /> を固定して <InlineMath math="n \to \infty" /> とするときの正規分布（Chapter 9 の中心極限定理）があります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「離散型確率変数と確率質量関数」の内容を、次にまとめます。続く §2.4 では「連続型確率変数と確率密度関数」に進みます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>離散型確率変数の分布は確率質量関数 <InlineMath math="p_X(x) = P(X = x)" /> で決まり、確率は和 <InlineMath math="\displaystyle \sum_{x \in B} p_X(x)" /> で計算される。</li>
                    <li>代表的な離散分布として、ベルヌーイ分布、二項分布 <InlineMath math="B(n,p)" />、幾何分布 <InlineMath math="\mathrm{Geo}(p)" />（無記憶性をもつ）、ポアソン分布 <InlineMath math="\mathrm{Po}(\lambda)" /> がある。</li>
                    <li><InlineMath math="np_n \to \lambda" /> のとき <InlineMath math="B(n, p_n)" /> の確率は <InlineMath math="\mathrm{Po}(\lambda)" /> の確率に収束する（少数の法則）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
