import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigSubSuper } from '../figures/Figures';

export default function SubSuperSolutions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">非線形方程式の解を見つける方法の 1 つに、<b>上解と下解の方法</b>があります。方程式を満たしてはいないが、「不等号の向きだけ」を満たす関数を 2 つ見つけ、その間に本物の解が挟まれていることを示す方法です。たとえば、温度分布の方程式で、実際の分布は分からなくても、「これ以上は熱くならない」という上限の分布と、「これ以下には冷えない」という下限の分布が見つかれば、本物の分布は、その間のどこかにあります。</p>

            <p className="leading-relaxed">5-2 偏微分方程式 の Theorem 6.1-3 では、非線形項がリプシッツ連続な場合に、弱解の枠組みで、この方法を示しました。この節では、見通しのよい 1 次元の問題 <InlineMath math="-u'' = f(x, u)" />、<InlineMath math="u(0) = u(1) = 0" /> に絞り、古典解（<InlineMath math="C^2" /> 級の解）で、次の 3 つを示します。非線形項が連続なだけの場合の存在（シャウダーの不動点定理による）、リプシッツ連続な場合の単調反復による最小解と最大解の構成、そして、<InlineMath math="f = \lambda u(1 - u^2)" /> の場合の、解の個数が変わる閾値（いきち）<InlineMath math="\lambda = \pi^2" /> です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">上解と下解</h2>

            <ContentBox type="definition" title="Definition 5.3-1 (上解と下解)">
                <p><InlineMath math="f: [0, 1] \times \mathbb{R} \to \mathbb{R}" /> を連続とする。<InlineMath math="\alpha, \beta \in C^2[0, 1]" /> が次を満たすとき、<InlineMath math="\alpha" /> を<b>下解</b>、<InlineMath math="\beta" /> を<b>上解</b>という。</p>
                <BlockMath math="\begin{aligned} -\alpha'' &\le f(x, \alpha), & \alpha(0) &\le 0, & \alpha(1) &\le 0 \\ -\beta'' &\ge f(x, \beta), & \beta(0) &\ge 0, & \beta(1) &\ge 0 \end{aligned}" />
                <p>さらに <InlineMath math="\alpha \le \beta" /> が <InlineMath math="[0, 1]" /> で成り立つとき、<InlineMath math="(\alpha, \beta)" /> を、<b>順序づけられた</b>下解と上解の組という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (ロジスティック型の非線形項)">
                <p><InlineMath math="f(x, u) = \lambda u(1 - u^2)" />、<InlineMath math="\lambda = 15" /> とする。<InlineMath math="\beta = 1" /> は、<InlineMath math="-\beta'' = 0 = f(x, 1)" />、<InlineMath math="\beta(0) = \beta(1) = 1 \ge 0" /> なので、上解である。<InlineMath math="\alpha = \varepsilon\sin\pi x" />（<InlineMath math="0 < \varepsilon \le 1" />）について、<InlineMath math="-\alpha'' = \pi^2\varepsilon\sin\pi x" />、<InlineMath math="f(x, \alpha) = \lambda\varepsilon\sin\pi x\,(1 - \varepsilon^2\sin^2\pi x)" /> である。<InlineMath math="\sin\pi x \ge 0" /> なので、次の条件で <InlineMath math="-\alpha'' \le f(x, \alpha)" /> が成り立つ。</p>
                <BlockMath math="\pi^2 \le \lambda(1 - \varepsilon^2)" />
                <p><InlineMath math="\lambda = 15" /> では、<InlineMath math="1 - \pi^2/15 \approx 0.342" /> なので、<InlineMath math="\varepsilon^2 \le 0.342" /> が条件で、たとえば <InlineMath math="\varepsilon = 0.5" /> は条件を満たす。<InlineMath math="\alpha(0) = \alpha(1) = 0" /> で、<InlineMath math="\alpha \le 1 = \beta" /> である。したがって、<InlineMath math="\alpha = 0.5\sin\pi x" /> は下解で、<InlineMath math="(\alpha, \beta)" /> は順序づけられた組である。</p>
            </ContentBox>

            <p className="leading-relaxed">上解と下解は、解の候補を、不等式で挟み込む道具です。次に、挟まれた領域の外で非線形項を修正する際に必要な、比較の補題とグリーン作用素の性質を用意します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">比較原理とグリーン作用素</h2>

            <ContentBox type="lemma" title="Lemma 5.3-1 (比較原理とグリーン作用素)">
                <p>(1) <InlineMath math="M \ge 0" /> とする。<InlineMath math="w \in C^2[0, 1]" /> が <InlineMath math="-w'' + Mw \ge 0" />（<InlineMath math="[0, 1]" /> 上）、<InlineMath math="w(0) \ge 0" />、<InlineMath math="w(1) \ge 0" /> を満たすならば、<InlineMath math="w \ge 0" /> である。</p>
                <p>(2) <InlineMath math="h \in C[0, 1]" /> に対し、<InlineMath math="-w'' = h" />、<InlineMath math="w(0) = w(1) = 0" /> の解 <InlineMath math="w = Gh \in C^2[0, 1]" /> がただ 1 つ存在し、次が成り立つ。</p>
                <BlockMath math="\|Gh\|_\infty \le \tfrac18\|h\|_\infty, \qquad \|(Gh)'\|_\infty \le \|h\|_\infty" />
                <p>(3) <InlineMath math="G: C[0, 1] \to C[0, 1]" /> は、線形、連続、コンパクトで、<InlineMath math="h \ge 0" /> ならば <InlineMath math="Gh \ge 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="M = 0" /> のとき、<InlineMath math="w'' \le 0" /> なので <InlineMath math="w" /> は凹で、凹関数の最小値は端点でとられ、<InlineMath math="w \ge \min(w(0), w(1)) \ge 0" /> である。<InlineMath math="M > 0" /> のとき、<InlineMath math="\min w < 0" /> とすると、最小点 <InlineMath math="x_0" /> は内点で、<InlineMath math="w''(x_0) \ge 0" />、<InlineMath math="w(x_0) < 0" /> から、<InlineMath math="-w''(x_0) + Mw(x_0) < 0" /> となり矛盾する。</p>
                <p>(2) 方程式 <InlineMath math="-w'' = h" /> を 2 回積分すると、一般解は <InlineMath math="w = -\iint h + c_1x + c_2" /> で、境界条件から <InlineMath math="c_1" />、<InlineMath math="c_2" /> が一意に決まる。具体的には、次の形で表される。</p>
                <BlockMath math="\begin{aligned} Gh(x) &= \int_0^1g(x, y)h(y)\,dy, \\ g(x, y) &= \begin{cases}x(1 - y) & (x \le y) \\ y(1 - x) & (y \le x)\end{cases} \end{aligned}" />
                <p><InlineMath math="g \ge 0" /> で、<InlineMath math="\displaystyle \int_0^1g(x, y)\,dy = x(1 - x)/2 \le 1/8" /> から、第 1 の評価が出る。微分すると、<InlineMath math="\displaystyle (Gh)'(x) = -\int_0^xyh(y)\,dy + \int_x^1(1 - y)h(y)\,dy" /> で、<InlineMath math="|(Gh)'(x)| \le \|h\|_\infty(x^2 + (1 - x)^2)/2 \le \|h\|_\infty/2" /> である。</p>
                <p>(3) 線形性は定義から明らか。<InlineMath math="h \ge 0" /> なら <InlineMath math="g \ge 0" /> から <InlineMath math="Gh \ge 0" /> である。<InlineMath math="C[0, 1]" /> の有界集合の像は、(2) の評価により、一様有界で、導関数も一様有界（したがって同程度連続）なので、アスコリ＝アルツェラの定理（2-3 実解析 の Theorem 7.5-1）により、相対コンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、上解と下解から、連続な非線形項に対する存在定理が導けます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続な非線形項の場合</h2>

            <ContentBox type="theorem" title="Theorem 5.3-1 (上下解の方法)">
                <p><InlineMath math="f: [0, 1] \times \mathbb{R} \to \mathbb{R}" /> を連続とし、<InlineMath math="(\alpha, \beta)" /> を、順序づけられた下解と上解の組とする。このとき、次の境界値問題は、<InlineMath math="C^2" /> 級の解 <InlineMath math="u" /> で、<InlineMath math="\alpha \le u \le \beta" /> を満たすものをもつ。</p>
                <BlockMath math="-u'' = f(x, u) \quad (0 < x < 1), \qquad u(0) = u(1) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma(x, s) = \max(\alpha(x), \min(s, \beta(x)))" />（<InlineMath math="s" /> を <InlineMath math="[\alpha(x), \beta(x)]" /> に切り詰めたもの）とおき、次のように非線形項を修正する。</p>
                <BlockMath math="F(x, s) = f(x, \gamma(x, s)) + \frac{\gamma(x, s) - s}{1 + |\gamma(x, s) - s|}" />
                <p><InlineMath math="F" /> は連続で、有界である。実際、<InlineMath math="\alpha \le \gamma \le \beta" /> の範囲の <InlineMath math="f" /> は、コンパクト集合上の連続関数で有界で、第 2 項の絶対値は 1 未満である。<InlineMath math="\|F\|_\infty \le K" /> とおく。<InlineMath math="T v = G\bigl(F(\cdot, v(\cdot))\bigr)" /> とすると、Lemma 5.3-1 より、<InlineMath math="T" /> は <InlineMath math="C[0, 1]" /> から、閉球 <InlineMath math="B = \{\|v\|_\infty \le K/8\}" /> の中への連続で、コンパクトな写像である。シャウダーの不動点定理（Theorem 1.2-1）により、<InlineMath math="u = Tu \in B" /> が存在する。<InlineMath math="u \in C^2" />、<InlineMath math="-u'' = F(x, u)" />、<InlineMath math="u(0) = u(1) = 0" /> である。</p>
                <p><InlineMath math="u \le \beta" /> を示す。そうでないとすると、<InlineMath math="w = u - \beta" /> は <InlineMath math="[0, 1]" /> で正の最大値をとる。端点では <InlineMath math="u = 0 \le \beta" /> なので、最大点 <InlineMath math="x_0" /> は内点で、<InlineMath math="w''(x_0) \le 0" /> である。一方、<InlineMath math="u(x_0) > \beta(x_0)" /> から <InlineMath math="\gamma = \beta" /> で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} -u''(x_0) &= f(x_0, \beta) - \frac{u - \beta}{1 + (u - \beta)} \\ &< f(x_0, \beta(x_0)) \le -\beta''(x_0) \end{aligned}" />
                <p>これは <InlineMath math="w''(x_0) > 0" /> を意味し、矛盾する。同様にして、<InlineMath math="u \ge \alpha" /> である。<InlineMath math="\alpha \le u \le \beta" /> から <InlineMath math="\gamma(x, u) = u" /> で、<InlineMath math="F(x, u) = f(x, u)" /> なので、<InlineMath math="u" /> は、もとの方程式の解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的に、Example 5.3-1 の組から、正の解の存在を得ます。</p>

            <ContentBox type="example" title="Example 5.3-2 (正の解の存在)">
                <p><InlineMath math="f = 15u(1 - u^2)" /> で、Example 5.3-1 の <InlineMath math="(\alpha, \beta) = (0.5\sin\pi x, 1)" /> に Theorem 5.3-1 を適用すると、<InlineMath math="0.5\sin\pi x \le u \le 1" /> を満たす解 <InlineMath math="u" /> が存在する。とくに、<InlineMath math="(0, 1)" /> で <InlineMath math="u > 0" /> で、自明解 <InlineMath math="u = 0" /> とは異なる正の解である。</p>
                <p>実際に求めると、<InlineMath math="u'(0) = a" /> を未知数とする初期値問題 <InlineMath math="u'' = -15u(1 - u^2)" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u'(0) = a" /> を、高精度の数値積分で解き、<InlineMath math="u(1; a) = 0" /> となる <InlineMath math="a" /> を探すと、<InlineMath math="a \approx 2.2810" /> である。このとき、<InlineMath math="u(\tfrac12) \approx 0.6683" />、<InlineMath math="u(\tfrac14) \approx 0.4921" /> で、<InlineMath math="\max u = u(\tfrac12) \approx 0.6683" /> である。確かに、<InlineMath math="0.5\sin(\pi/2) = 0.5 \le 0.6683 \le 1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<><InlineMath math="-u'' = 15u(1 - u^2)" /> の正の解 <InlineMath math="u" />（Example 5.3-2。下解 <InlineMath math="\alpha = 0.5\sin\pi x" /> と上解 <InlineMath math="\beta = 1" /> の間にあり、<InlineMath math="u(\tfrac12) = 0.6683" /> である）</>}>
                <FigSubSuper />
            </Figure>

            <p className="leading-relaxed">非線形項がリプシッツ連続であれば、不動点定理を使わなくても、単調な反復で、最小の解と最大の解が構成できます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調反復と最小解・最大解</h2>

            <ContentBox type="theorem" title="Theorem 5.3-2 (単調反復法)">
                <p><InlineMath math="(\alpha, \beta)" /> を順序づけられた下解と上解の組とし、<InlineMath math="M > 0" /> が存在して、各 <InlineMath math="x" /> について、<InlineMath math="\alpha(x) \le s \le t \le \beta(x)" /> ならば次が成り立つとする。</p>
                <BlockMath math="f(x, t) - f(x, s) \ge -M(t - s)" />
                <p>すなわち、<InlineMath math="s \mapsto f(x, s) + Ms" /> は非減少である。<InlineMath math="v_0 = \beta" /> とし、<InlineMath math="v_{n+1}" /> を次の問題の解とする。</p>
                <BlockMath math="\begin{aligned} -v_{n+1}'' + Mv_{n+1} &= f(x, v_n) + Mv_n, \\ v_{n+1}(0) &= v_{n+1}(1) = 0 \end{aligned}" />
                <p>このとき、<InlineMath math="\alpha \le \cdots \le v_2 \le v_1 \le \beta" /> で、<InlineMath math="v_n" /> は一様収束し、極限 <InlineMath math="\bar{u}" /> は問題の解である。さらに、<InlineMath math="\alpha \le u \le \beta" /> を満たすすべての解 <InlineMath math="u" /> について <InlineMath math="u \le \bar{u}" /> である（<InlineMath math="\bar{u}" /> は<b>最大解</b>）。同様に、<InlineMath math="v_0 = \alpha" /> から始めると、単調増加で、最小解 <InlineMath math="\underline{u}" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R = (-d^2/dx^2 + M)^{-1}" />（境界値 0）を、<InlineMath math="h \mapsto w" /> とする。Lemma 5.3-1 (1) の比較原理を、<InlineMath math="M > 0" /> で使う。以下、<InlineMath math="g_n = f(x, v_n) + Mv_n" /> とおく。</p>
                <p>(i) <InlineMath math="v_1 \le v_0" />。<InlineMath math="z = \beta - v_1" /> とすると、<InlineMath math="-z'' + Mz = -\beta'' - f(x, \beta) \ge 0" /> で、<InlineMath math="z(0) = \beta(0) \ge 0" />、<InlineMath math="z(1) \ge 0" /> から、<InlineMath math="z \ge 0" /> である。</p>
                <p>(ii) <InlineMath math="\alpha \le v_{n+1}" />（<InlineMath math="\alpha \le v_n \le \beta" /> のとき）。<InlineMath math="z = v_{n+1} - \alpha" /> とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} -z'' + Mz &= f(x, v_n) + Mv_n + \alpha'' - M\alpha \\ &\ge \bigl(f(x, v_n) + Mv_n\bigr) \\ &\quad - \bigl(f(x, \alpha) + M\alpha\bigr) \ge 0 \end{aligned}" />
                <p>初めの不等号は <InlineMath math="\alpha'' \ge -f(x, \alpha)" />、次の不等号は <InlineMath math="s \mapsto f(x, s) + Ms" /> が非減少で <InlineMath math="v_n \ge \alpha" /> であることによる。<InlineMath math="z(0) = -\alpha(0) \ge 0" /> なので、<InlineMath math="z \ge 0" /> である。</p>
                <p>(iii) <InlineMath math="v_{n+1} \le v_n" />。<InlineMath math="n = 0" /> は (i)。<InlineMath math="v_n \le v_{n-1}" /> とすると、<InlineMath math="z = v_n - v_{n+1}" /> について <InlineMath math="-z'' + Mz = g_{n-1} - g_n \ge 0" />（<InlineMath math="s \mapsto f + Ms" /> が非減少で、<InlineMath math="\alpha \le v_n \le v_{n-1} \le \beta" />）で、<InlineMath math="z(0) = z(1) = 0" /> から、<InlineMath math="z \ge 0" /> である。</p>
                <p>(iv) 収束。(i) から (iii) で、<InlineMath math="v_n" /> は、<InlineMath math="\alpha" /> で下から押さえられた単調減少列で、各点収束する。さらに、<InlineMath math="v_n'' = Mv_n - g_{n-1}" /> は一様有界で、Lemma 5.3-1 (2) と同様に <InlineMath math="v_n'" /> も一様有界なので、アスコリ＝アルツェラの定理から、一様収束する部分列が取れる。単調性から、列全体が、同じ極限 <InlineMath math="\bar{u}" /> に一様収束する。<InlineMath math="v_{n+1} = R(g_n)" /> の両辺で <InlineMath math="n \to \infty" /> とすると、<InlineMath math="\bar{u} = R\bigl(f(x, \bar{u}) + M\bar{u}\bigr)" /> で、<InlineMath math="\bar{u} \in C^2" />、<InlineMath math="-\bar{u}'' = f(x, \bar{u})" /> である。</p>
                <p>(v) 最大性。<InlineMath math="\alpha \le u \le \beta" /> の解 <InlineMath math="u" /> をとる。<InlineMath math="u \le v_0 = \beta" /> である。<InlineMath math="u \le v_n" /> とすると、<InlineMath math="z = v_{n+1} - u" /> について、<InlineMath math="-z'' + Mz = g_n - \bigl(f(x, u) + Mu\bigr) \ge 0" />、<InlineMath math="z(0) = z(1) = 0" /> から、<InlineMath math="u \le v_{n+1}" /> である。したがって、<InlineMath math="u \le \bar{u}" /> である。<InlineMath math="v_0 = \alpha" /> からの反復も、同様に示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な数値で、反復が、実際に上と下から同じ解に挟み込まれていく様子を見ます。</p>

            <ContentBox type="example" title="Example 5.3-3 (単調反復の数値例)">
                <p><InlineMath math="f = 15u(1 - u^2)" />、<InlineMath math="(\alpha, \beta) = (0.5\sin\pi x, 1)" /> とする。<InlineMath math="[0, 1]" /> で <InlineMath math="f_u = 15(1 - 3u^2) \ge -30" /> なので、<InlineMath math="M = 30" /> にとれる。400 分割の差分法で、<InlineMath math="x = \tfrac12" /> での反復値を計算すると、上からの反復（<InlineMath math="v_0 = \beta" />）と、下からの反復（<InlineMath math="v_0 = \alpha" />）は、次のようになる。</p>
                <BlockMath math="\begin{array}{c|cccccc} n & 1 & 2 & 3 & 4 & 6 & 8 \\ \hline \text{上から} & 0.8712 & 0.8097 & 0.7681 & 0.7395 & 0.7057 & 0.6886 \\ \text{下から} & 0.5251 & 0.5498 & 0.5720 & 0.5913 & 0.6208 & 0.6400 \end{array}" />
                <p>上からの値は単調に減少し、下からの値は単調に増加し、200 回の反復後には、どちらも <InlineMath math="0.66828" /> に収束して、差は <InlineMath math="10^{-14}" /> 以下である。したがって、<InlineMath math="[\alpha, \beta]" /> の中の解は、数値的には、ただ 1 つ（Example 5.3-2 の <InlineMath math="u(\tfrac12) \approx 0.6683" /> に一致）であり、最小解と最大解が一致している。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、非線形項 <InlineMath math="f = \lambda u(1 - u^2)" /> で、パラメータ <InlineMath math="\lambda" /> を動かして、解の個数が変わる様子を調べます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\lambda" /> の閾値と 3 つの解</h2>

            <ContentBox type="proposition" title="Proposition 5.3-1 (解の個数の閾値)">
                <p><InlineMath math="f(x, u) = \lambda u(1 - u^2)" />（<InlineMath math="\lambda > 0" />）の問題について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\lambda \le \pi^2" /> ならば、解は <InlineMath math="u = 0" /> のみである。</p>
                <p>(2) <InlineMath math="\lambda > \pi^2" /> ならば、少なくとも 3 個の解 <InlineMath math="0" />、<InlineMath math="u^+" />、<InlineMath math="-u^+" />（<InlineMath math="u^+ > 0" />）が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="u" /> を解とし、方程式に <InlineMath math="u" /> をかけて <InlineMath math="[0, 1]" /> で積分する。境界項は <InlineMath math="u(0) = u(1) = 0" /> により消えるので、次が成り立つ。</p>
                <BlockMath math="\int_0^1u'^2\,dx = \lambda\int_0^1u^2\,dx - \lambda\int_0^1u^4\,dx" />
                <p><InlineMath math="u" /> をフーリエ正弦級数 <InlineMath math="u = \sum b_k\sqrt{2}\sin k\pi x" /> に展開すると、パーセバルの等式から、<InlineMath math="\int u'^2 = \sum k^2\pi^2b_k^2 \ge \pi^2\sum b_k^2 = \pi^2\int u^2" /> である。したがって、<InlineMath math="\lambda \le \pi^2" /> のとき、<InlineMath math="\lambda\int u^2 \le \pi^2\int u^2 \le \int u'^2" /> で、上の等式から <InlineMath math="\lambda\int u^4 \le 0" /> となる。<InlineMath math="\lambda > 0" /> なので、<InlineMath math="u = 0" /> である。</p>
                <p>(2) <InlineMath math="\varepsilon^2 \le 1 - \pi^2/\lambda" /> をとる。<InlineMath math="\lambda > \pi^2" /> なので、そのような <InlineMath math="\varepsilon \in (0, 1)" /> が存在する。Example 5.3-1 と同じ計算で、<InlineMath math="\alpha = \varepsilon\sin\pi x" /> は下解、<InlineMath math="\beta = 1" /> は上解である。Theorem 5.3-1 により、解 <InlineMath math="u^+" /> で、<InlineMath math="u^+ \ge \varepsilon\sin\pi x > 0" />（<InlineMath math="(0, 1)" /> 上）を満たすものが存在する。<InlineMath math="f(x, -u) = -f(x, u)" /> なので、<InlineMath math="-u^+" /> も解で、<InlineMath math="0" />、<InlineMath math="u^+" />、<InlineMath math="-u^+" /> は互いに異なる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題は、<InlineMath math="\lambda" /> を <InlineMath math="\pi^2" /> より大きくすると、自明解 <InlineMath math="u = 0" /> から、正と負の解の組が分岐することを意味します。この現象は、第 4 章の分岐理論で扱った、固有値 <InlineMath math="\pi^2" /> からの分岐に対応しています。</p>

            <ContentBox type="remark" title="多次元への拡張と、解の安定性">
                <p>領域 <InlineMath math="\Omega \subset \mathbb{R}^n" /> での方程式 <InlineMath math="-\Delta u = f(x, u)" /> でも、上解と下解の方法は成り立ちます。ただし、古典解を得るには、ヘルダー評価やシャウダー評価という、楕円型方程式の正則性理論（5-2 偏微分方程式 で扱った正則性）が必要になります。5-2 偏微分方程式 の Theorem 6.1-3 は、これを回避して、弱解の枠組みで、リプシッツ連続な場合を扱ったものです。</p>
                <p>Theorem 5.3-2 の最小解と最大解は、解の集合の、順序についての端点であり、実は、「安定な解」（線形化作用素の最小固有値が正になる解）とも関係します。一般に、最小解と最大解の間には、他の解（不安定な解）が存在しえますが、その存在を示すには、写像度（第 2 章）や、ミニマックス法（第 3 章）が必要です。たとえば、アマンの 3 解定理は、2 組の上解と下解が、入れ子にならないとき、それらの間に 3 つ目の解があることを、写像度によって示すものです。</p>
                <p>Proposition 5.3-1 の <InlineMath math="\lambda = \pi^2" /> は、この問題の線形化 <InlineMath math="-u'' = \lambda u" /> の第 1 固有値で、非線形項 <InlineMath math="u(1 - u^2)" /> の、原点での傾きが 1 であることを反映した、解の個数の閾値です。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、上解と下解の組が見つかれば、非線形方程式の解の存在が、簡単な不等式の確認で済むことを見ました。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>下解 <InlineMath math="\alpha" /> と上解 <InlineMath math="\beta" /> は、不等式 <InlineMath math="-\alpha'' \le f(x, \alpha)" />、<InlineMath math="-\beta'' \ge f(x, \beta)" /> と境界での符号条件を満たす関数である（Definition 5.3-1）。<InlineMath math="f = 15u(1 - u^2)" /> では、<InlineMath math="\alpha = 0.5\sin\pi x" />、<InlineMath math="\beta = 1" /> がとれる（Example 5.3-1）。</li>
                    <li>非線形項が連続ならば、非線形項を <InlineMath math="[\alpha, \beta]" /> に切り詰めて、シャウダーの不動点定理を適用し、<InlineMath math="\alpha \le u \le \beta" /> の解が存在する（Theorem 5.3-1）。</li>
                    <li>非線形項に <InlineMath math="f(x, t) - f(x, s) \ge -M(t - s)" /> があれば、単調反復が最大解（上から）と最小解（下から）に収束する（Theorem 5.3-2）。<InlineMath math="f = 15u(1 - u^2)" /> の例では、<InlineMath math="u(\tfrac12) \approx 0.66828" /> に挟み込まれる（Example 5.3-3）。</li>
                    <li><InlineMath math="f = \lambda u(1 - u^2)" /> では、<InlineMath math="\lambda \le \pi^2" /> のとき解は <InlineMath math="0" /> のみで、<InlineMath math="\lambda > \pi^2" /> のとき <InlineMath math="0" />、<InlineMath math="u^+" />、<InlineMath math="-u^+" /> の 3 つ以上の解がある（Proposition 5.3-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
