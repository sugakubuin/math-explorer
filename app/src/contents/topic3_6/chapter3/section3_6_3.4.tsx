import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function BrokenExtremals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                これまでは許容関数を <InlineMath math="C^2" /> 級としてきました。しかし、光が鏡で反射する経路のように、自然な解が角（折れ点）を持つことがあります。さらに、滑らかな関数の中には最小点がなく、折れ線を許したときにはじめて最小点が現れる問題もあります。この節では、区分的に滑らかな許容関数を導入し、折れ点で満たされるべき条件であるワイエルシュトラス＝エルドマンの角条件を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">区分的に滑らかな許容関数</h2>

            <p className="leading-relaxed">
                折れ線を許容関数に含めるため、有限個の点で導関数が跳ぶことを許します。
            </p>

            <ContentBox type="definition" title={<span>Definition 3.4-1 (区分的 <InlineMath math="C^1" /> 級関数と折れ点)</span>}>
                <p>連続関数 <InlineMath math="u : [a, b] \to \mathbb{R}" /> と分割 <InlineMath math="a = c_0 < c_1 < \cdots < c_N = b" /> があって、各 <InlineMath math="[c_{i-1}, c_i]" /> への制限が（端点では片側微分係数を用いて）<InlineMath math="C^1" /> 級であるとき、<InlineMath math="u" /> を<b>区分的 <InlineMath math="C^1" /> 級関数</b>という。内部の分点 <InlineMath math="c" /> で片側微分係数 <InlineMath math="u'(c-)" /> と <InlineMath math="u'(c+)" /> が異なるとき、<InlineMath math="c" /> を<b>折れ点（corner）</b>という。固定端条件を満たす区分的 <InlineMath math="C^1" /> 級関数の全体を <InlineMath math="\mathcal{A}_{\mathrm{pw}}" /> と書き、強極小（Definition 1.3-2）をこのクラスで考える。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (折れ線でしか達成されない最小値)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^2 u'^2(1 - u')^2\,dx" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(2) = 1" /> とする。<InlineMath math="J \ge 0" /> である。折れ線</p>
                <BlockMath math="u = \begin{cases} 0 & (0 \le x \le 1) \\ x - 1 & (1 \le x \le 2) \end{cases}" />
                <p>は傾きが 0 と 1 だけなので被積分関数が 0 となり、<InlineMath math="J[u] = 0" /> で最小点である。一方、<InlineMath math="C^1" /> 級の許容関数で <InlineMath math="J = 0" /> なら、連続関数 <InlineMath math="u'" /> が 0 か 1 の値しかとらないので、中間値の定理から <InlineMath math="u'" /> は定数であり、<InlineMath math="u(2)" /> は 0 か 2 になって条件に反する。よって <InlineMath math="C^1" /> 級の最小点は存在しない。たとえば直線 <InlineMath math="u = x/2" /> では <InlineMath math="J = 2 \cdot (1/2)^2(1/2)^2 = 1/8" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>折れ線（赤、<InlineMath math="J=0" />）と直線 <InlineMath math="u=x/2" />（青破線、<InlineMath math="J=1/8" />）。境界条件は <InlineMath math="u(0)=0" />、<InlineMath math="u(2)=1" /> である。</>}>
                <Fig3_4_1 />
            </Figure>

            <p className="leading-relaxed">
                折れ点を持つ関数では <InlineMath math="F_{u'}" /> が微分できるとは限らないので、E-L 方程式の導出で行った部分積分の向きを逆にします。そのための道具が次の補題です。区分的に連続とは、有限個の点を除いて連続で、それらの点で片側極限を持つことをいいます。
            </p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (デュ・ボア＝レーモンの補題)">
                <p><InlineMath math="g" /> を <InlineMath math="[a, b]" /> 上の区分的に連続な関数とする。<InlineMath math="\eta(a) = \eta(b) = 0" /> を満たす任意の区分的 <InlineMath math="C^1" /> 級関数 <InlineMath math="\eta" /> に対して</p>
                <BlockMath math="\int_a^b g(x)\eta'(x)\,dx = 0" />
                <p>が成り立つならば、ある定数 <InlineMath math="C" /> があって、有限個の点を除いて <InlineMath math="g = C" /> である。この補題を<b>デュ・ボア＝レーモンの補題（du Bois-Reymond lemma）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle C = \frac{1}{b - a}\int_a^b g\,dx" /> とし、<InlineMath math="\displaystyle \eta(x) = \int_a^x(g(t) - C)\,dt" /> とおく。<InlineMath math="\eta" /> は連続で、<InlineMath math="g" /> の不連続点を分点とする区分的 <InlineMath math="C^1" /> 級関数であり、<InlineMath math="\eta(a) = 0" />、<InlineMath math="\displaystyle \eta(b) = \int_a^b g\,dx - C(b - a) = 0" /> である。仮定と <InlineMath math="\displaystyle \int_a^b(g - C)\,dx = 0" /> から</p>
                <BlockMath math="\begin{aligned} 0 &= \int_a^b g(g - C)\,dx \\ &= \int_a^b(g - C)^2\,dx + C\int_a^b(g - C)\,dx \\ &= \int_a^b(g - C)^2\,dx \end{aligned}" />
                <p>である。<InlineMath math="(g - C)^2" /> は非負で区分的に連続なので、連続な各点で 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワイエルシュトラス＝エルドマンの角条件</h2>

            <p className="leading-relaxed">
                折れ点で何が成り立つかを調べます。<InlineMath math="u + \varepsilon\eta" /> という通常の変分からは 1 つ目の条件が、独立変数 <InlineMath math="x" /> を少しずらす変分（折れ点の位置を動かす変分）からは 2 つ目の条件が得られます。後者の変分では導関数の差は小さくならないので、強極小を仮定します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (ワイエルシュトラス＝エルドマンの角条件)">
                <p><InlineMath math="F" /> を <InlineMath math="C^2" /> 級とし、<InlineMath math="u \in \mathcal{A}_{\mathrm{pw}}" /> が強極小であるとする。このとき、ある定数 <InlineMath math="C_1, C_2" /> があって、折れ点以外のすべての <InlineMath math="x" /> で</p>
                <BlockMath math="\begin{aligned} F_{u'} - \int_a^x F_u\,dt &= C_1, \\ F - u'F_{u'} - \int_a^x F_x\,dt &= C_2 \end{aligned}" />
                <p>が成り立つ（<InlineMath math="F" /> とその偏導関数は <InlineMath math="(x, u(x), u'(x))" /> で評価する）。したがって、各折れ点 <InlineMath math="c" /> で</p>
                <BlockMath math="\begin{aligned} F_{u'}\big|_{c-} &= F_{u'}\big|_{c+}, \\ \big(F - u'F_{u'}\big)\big|_{c-} &= \big(F - u'F_{u'}\big)\big|_{c+} \end{aligned}" />
                <p>が成り立つ。これを<b>ワイエルシュトラス＝エルドマンの角条件（Weierstrass–Erdmann corner conditions）</b>という。また、<InlineMath math="u" /> が <InlineMath math="C^2" /> 級となる各小区間で、<InlineMath math="u" /> は E-L 方程式を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（第 1 の条件）</b> <InlineMath math="\eta" /> を両端で 0 の区分的 <InlineMath math="C^1" /> 級関数とする。<InlineMath math="u + \varepsilon\eta \in \mathcal{A}_{\mathrm{pw}}" /> で <InlineMath math="\max|\varepsilon\eta| \to 0" /> なので、<InlineMath math="\varepsilon \mapsto J[u + \varepsilon\eta]" /> は 0 で極小である。<InlineMath math="u" /> と <InlineMath math="\eta" /> の分点を合わせた各小区間で積分記号下で微分すると</p>
                <BlockMath math="0 = \int_a^b(F_u\eta + F_{u'}\eta')\,dx" />
                <p>である。<InlineMath math="\displaystyle G(x) = \int_a^x F_u\,dt" /> は連続で区分的 <InlineMath math="C^1" /> 級なので、部分積分と <InlineMath math="\eta(a) = \eta(b) = 0" /> から <InlineMath math="\int F_u\eta\,dx = -\int G\eta'\,dx" /> である。よって <InlineMath math="\int(F_{u'} - G)\eta'\,dx = 0" /> で、Lemma 3.4-1 から <InlineMath math="F_{u'} - G" /> は有限個の点を除いて定数 <InlineMath math="C_1" /> である。<InlineMath math="F_{u'} - G" /> は各小区間で連続なので、折れ点以外のすべての点で <InlineMath math="C_1" /> に等しい。</p>
                <p><b>Step 2（独立変数の変分）</b> <InlineMath math="\xi" /> を両端で 0 の区分的 <InlineMath math="C^1" /> 級関数とし、<InlineMath math="\tau_\varepsilon(t) = t + \varepsilon\xi(t)" /> とおく。<InlineMath math="|\varepsilon|\sup|\xi'| < 1" /> なら <InlineMath math="\tau_\varepsilon" /> は <InlineMath math="[a, b]" /> からそれ自身への狭義単調増加な全単射である。<InlineMath math="u_\varepsilon = u \circ \tau_\varepsilon^{-1}" /> は <InlineMath math="\mathcal{A}_{\mathrm{pw}}" /> に属し、<InlineMath math="M = \sup|u'|" /> とすると <InlineMath math="x = \tau_\varepsilon(t)" /> で</p>
                <BlockMath math="|u_\varepsilon(x) - u(x)| = |u(t) - u(\tau_\varepsilon(t))| \le M|\varepsilon|\max|\xi|" />
                <p>なので、<InlineMath math="\max|u_\varepsilon - u| \to 0" /> である。強極小の仮定から <InlineMath math="\varepsilon \mapsto J[u_\varepsilon]" /> は 0 で極小である。</p>
                <p><b>Step 3（変数変換と微分）</b> <InlineMath math="x = \tau_\varepsilon(t)" /> と置換すると <InlineMath math="u_\varepsilon'(x) = u'(t)/\tau_\varepsilon'(t)" /> なので</p>
                <BlockMath math="J[u_\varepsilon] = \int_a^b F\Big(t + \varepsilon\xi,\ u,\ \frac{u'}{1 + \varepsilon\xi'}\Big)(1 + \varepsilon\xi')\,dt" />
                <p>である。各小区間で <InlineMath math="\varepsilon = 0" /> で微分すると、<InlineMath math="\frac{d}{d\varepsilon}\frac{u'}{1 + \varepsilon\xi'}\big|_0 = -u'\xi'" /> から</p>
                <BlockMath math="0 = \int_a^b\big(F_x\xi + (F - u'F_{u'})\xi'\big)\,dt" />
                <p>を得る。Step 1 と同様に <InlineMath math="\displaystyle H(x) = \int_a^x F_x\,dt" /> を使って <InlineMath math="\int F_x\xi = -\int H\xi'" /> と書き直し、Lemma 3.4-1 を適用すると、<InlineMath math="F - u'F_{u'} - H" /> は折れ点以外で定数 <InlineMath math="C_2" /> である。</p>
                <p><b>Step 4（角条件と E-L 方程式）</b> <InlineMath math="G" />、<InlineMath math="H" /> は連続なので、Step 1、3 の等式で折れ点の左右から極限をとれば、<InlineMath math="F_{u'}" /> と <InlineMath math="F - u'F_{u'}" /> の片側極限が一致する。<InlineMath math="u" /> が <InlineMath math="C^2" /> 級の小区間では <InlineMath math="F_{u'} = G + C_1" /> が微分可能で、<InlineMath math="\frac{d}{dx}F_{u'} = G' = F_u" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 3.4-1 の折れ線で、2 つの角条件を確かめます。
            </p>

            <ContentBox type="example" title="Example 3.4-2 (角条件の確認)">
                <p><InlineMath math="F = p^2(1 - p)^2" />（<InlineMath math="p = u'" />）は <InlineMath math="x" />、<InlineMath math="u" /> を含まないので、角条件は「<InlineMath math="F_{u'}" /> と <InlineMath math="F - pF_{u'}" /> が折れ点の両側で等しい」となる。計算すると</p>
                <BlockMath math="\begin{aligned} F_{u'} &= 2p(1 - p)(1 - 2p), \\ F - pF_{u'} &= p^2(1 - p)(3p - 1) \end{aligned}" />
                <p>で、<InlineMath math="p = 0" /> と <InlineMath math="p = 1" /> ではどちらも 0 である。傾き 0 と 1 をつないだ折れ点は角条件を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">
                逆に、<InlineMath math="F" /> が <InlineMath math="u'" /> について狭義凸なら、第 1 の角条件だけで折れ点が排除されます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (折れ点が生じない条件)">
                <p>すべての <InlineMath math="(x, u, p)" /> で <InlineMath math="F_{u'u'}(x, u, p) > 0" /> ならば、<InlineMath math="\mathcal{A}_{\mathrm{pw}}" /> における強極小は折れ点を持たない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>折れ点 <InlineMath math="c" /> があったとし、<InlineMath math="p_- = u'(c-)" />、<InlineMath math="p_+ = u'(c+)" />（<InlineMath math="p_- \ne p_+" />）とする。<InlineMath math="F_{u'u'} > 0" /> なので、<InlineMath math="p \mapsto F_{u'}(c, u(c), p)" /> は狭義単調増加であり、<InlineMath math="F_{u'}(c, u(c), p_-) \ne F_{u'}(c, u(c), p_+)" /> である。これは Theorem 3.4-1 の第 1 の角条件に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                最短経路の問題に使うと、折れ線まで許容関数を広げても答えが変わらないことがわかります。
            </p>

            <ContentBox type="example" title="Example 3.4-3 (最短経路は折れない)">
                <p>弧長汎関数では <InlineMath math="F_{u'u'} = (1 + u'^2)^{-3/2} > 0" /> なので、Corollary 3.4-1 から最短経路は折れ点を持たない。各小区間では E-L 方程式から直線なので、折れ点のない直線、すなわち線分になる。折れ線まで許しても、2 点間の最短経路は線分である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 3.4-1 のように <InlineMath math="F" /> が <InlineMath math="u'" /> について凸でないと、折れ点を持つ解が現れます。この現象は物理的にも重要です。
            </p>

            <ContentBox type="remark" title="非凸なラグランジアンと微細構造">
                <p>Example 3.4-1 と同じ種類の非凸なラグランジアン <InlineMath math="F = (u'^2 - 1)^2 + u^2" />（ボルツァの例）に <InlineMath math="u(0) = u(1) = 0" /> を課すと、傾き <InlineMath math="\pm 1" /> を細かく切り替えて <InlineMath math="u" /> を 0 に近づけるほど値が小さくなり、最小点が存在しなくなります。最小化列は激しく振動する「微細構造」を作ります。形状記憶合金の結晶に見られる双晶（2 種類の結晶の向きが細かく交互に並ぶ構造）は、このような非凸なエネルギーの最小化として説明されます。凸でない問題を扱う理論（緩和や凸包の方法）は、凸解析につながります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「折れ角をもつ極値曲線」を学びました。大切な点を次に整理します。次の第4章では「第二変分と極値条件」を学びます。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>区分的 <InlineMath math="C^1" /> 級関数を許すと、<InlineMath math="C^1" /> 級では存在しない最小点が現れることがある。</li>
                    <li>強極小の折れ点では、<InlineMath math="F_{u'}" /> と <InlineMath math="F - u'F_{u'}" /> がそれぞれ連続である（ワイエルシュトラス＝エルドマンの角条件）。</li>
                    <li>第 1 の条件は通常の変分から、第 2 の条件は独立変数をずらす変分から得られる。</li>
                    <li><InlineMath math="F_{u'u'} > 0" /> なら強極小は折れ点を持たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
