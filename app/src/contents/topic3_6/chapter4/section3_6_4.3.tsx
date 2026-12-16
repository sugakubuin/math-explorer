import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function JacobiEquationAndConjugatePoints() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §4.2 で見たように、<InlineMath math="P > 0" /> であっても区間が長いと第二変分が負になることがあります（Example 4.2-3）。では、どこまで区間を伸ばすと極小性が失われるのでしょうか。この節では、第二変分そのものの E-L 方程式であるヤコビ方程式を導入し、その解の零点（共役点）によって、第二変分の正値性が判定できることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤコビ方程式</h2>

            <p className="leading-relaxed">
                以下、<InlineMath math="F" /> は <InlineMath math="C^3" /> 級、<InlineMath math="u" /> は E-L 方程式を満たす <InlineMath math="C^2" /> 級関数とし、Proposition 4.1-2 の <InlineMath math="P = F_{u'u'}" />、<InlineMath math="Q = F_{uu} - \frac{d}{dx}F_{uu'}" /> を使います。<InlineMath math="P" /> は <InlineMath math="C^1" /> 級、<InlineMath math="Q" /> は連続です。第二変分 <InlineMath math="\int(P\eta'^2 + Q\eta^2)\,dx" /> は <InlineMath math="\eta" /> についての 2 次の汎関数なので、その E-L 方程式を考えることができます。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (ヤコビ方程式)">
                <p><InlineMath math="[a, b]" /> で <InlineMath math="P > 0" /> とする。線形の 2 階常微分方程式</p>
                <BlockMath math="-(Ph')' + Qh = 0" />
                <p>を、極値曲線 <InlineMath math="u" /> に沿った<b>ヤコビ方程式（Jacobi equation）</b>という。これは 2 次汎関数 <InlineMath math="\int(Ph'^2 + Qh^2)\,dx" /> の E-L 方程式である。<InlineMath math="P > 0" /> なので、初期値 <InlineMath math="h(a)" />、<InlineMath math="h'(a)" /> を与えると <InlineMath math="[a, b]" /> 全体で解がただ一つ存在する（線形常微分方程式の解の存在と一意性、微分方程式）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (ヤコビ方程式の計算)">
                <p><InlineMath math="F = u'^2 - u^2" /> では <InlineMath math="P = 2" />、<InlineMath math="Q = -2" />（Example 4.1-2）なので、どの極値曲線に沿っても、ヤコビ方程式は <InlineMath math="-2h'' - 2h = 0" />、すなわち</p>
                <BlockMath math="h'' + h = 0" />
                <p>である。一般解は <InlineMath math="h = A\cos x + B\sin x" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ヤコビ方程式には幾何学的な意味があります。極値曲線を少しずつ変形した族を考えると、その変化の速さがヤコビ方程式の解になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (極値曲線の族とヤコビ方程式)">
                <p><InlineMath math="u(x, s)" /> は <InlineMath math="(x, s)" /> について <InlineMath math="C^3" /> 級で、各 <InlineMath math="s" /> について <InlineMath math="x \mapsto u(x, s)" /> が極値曲線であり、<InlineMath math="u(x, 0) = u(x)" /> とする。このとき <InlineMath math="h(x) = \partial_su(x, 0)" /> は、<InlineMath math="u" /> に沿ったヤコビ方程式を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>恒等式 <InlineMath math="F_u(x, u, u_x) - \frac{d}{dx}F_{u'}(x, u, u_x) = 0" /> を <InlineMath math="s" /> で微分して <InlineMath math="s = 0" /> とおく。<InlineMath math="u" /> は <InlineMath math="C^3" /> 級なので微分の順序を交換でき、<InlineMath math="\partial_su_x = h'" /> である。連鎖律から</p>
                <BlockMath math="\begin{aligned} 0 &= F_{uu}h + F_{uu'}h' - \frac{d}{dx}\big(F_{u'u}h + F_{u'u'}h'\big) \\ &= F_{uu}h + F_{uu'}h' - (F_{uu'})'h - F_{uu'}h' - (Ph')' \\ &= \big(F_{uu} - (F_{uu'})'\big)h - (Ph')' \end{aligned}" />
                <p>で、最後の式は <InlineMath math="Qh - (Ph')'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                最も簡単な族として、弧長汎関数の極値曲線である直線の族で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.3-2 (原点を通る直線の族)">
                <p>弧長汎関数の極値曲線 <InlineMath math="u = 0" /> に沿っては、<InlineMath math="P = F_{u'u'}(0) = 1" />、<InlineMath math="Q = 0" /> なので、ヤコビ方程式は <InlineMath math="h'' = 0" /> である。原点を通る直線の族 <InlineMath math="u(x, s) = sx" /> はすべて極値曲線で、<InlineMath math="h = \partial_s(sx) = x" /> は確かに <InlineMath math="h'' = 0" /> を満たす。この <InlineMath math="h" /> は <InlineMath math="x = 0" /> 以外で 0 にならない。原点から出た直線は、互いに再び交わることがない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共役点とヤコビの条件</h2>

            <p className="leading-relaxed">
                Example 4.3-2 とは逆に、点 <InlineMath math="a" /> から出た近くの極値曲線が再び集まってくる点があると、極小性が失われます。これを、ヤコビ方程式の解の零点として定義します。
            </p>

            <ContentBox type="definition" title="Definition 4.3-2 (共役点)">
                <p><InlineMath math="h_a" /> を、初期条件 <InlineMath math="h(a) = 0" />、<InlineMath math="h'(a) = 1" /> を満たすヤコビ方程式の解とする。<InlineMath math="c > a" /> で <InlineMath math="h_a(c) = 0" /> となるとき、<InlineMath math="c" /> を <InlineMath math="a" /> の<b>共役点（conjugate point）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-3 (周期的な共役点)">
                <p><InlineMath math="h'' + h = 0" />（Example 4.3-1）では <InlineMath math="h_a = \sin(x - a)" /> なので、<InlineMath math="a" /> の共役点は <InlineMath math="a + \pi, a + 2\pi, \ldots" /> である。最初の共役点は <InlineMath math="a + \pi" /> である。Example 4.3-2 の <InlineMath math="h'' = 0" /> では <InlineMath math="h_a = x - a" /> で、共役点はない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                共役点が区間の内部にあると、極小になりえません。証明では、ヤコビ方程式の解を共役点で打ち切った折れ線状の関数を使い、それが角条件（Theorem 3.4-1）と同じ理由で最適になりえないことを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (ヤコビの条件：必要性)">
                <p><InlineMath math="F" /> を <InlineMath math="C^3" /> 級とし、<InlineMath math="u \in \mathcal{A}" /> が弱極小で、<InlineMath math="[a, b]" /> 上で <InlineMath math="P > 0" /> とする。このとき、開区間 <InlineMath math="(a, b)" /> に <InlineMath math="a" /> の共役点はない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle K[\eta] = \int_a^b(P\eta'^2 + Q\eta^2)\,dx" /> とおく。</p>
                <p><b>Step 1（<InlineMath math="K \ge 0" /> の拡張）</b> Theorem 4.1-1 と Proposition 4.1-2 から、<InlineMath math="\eta \in C^2_0" /> なら <InlineMath math="K[\eta] \ge 0" /> である。<InlineMath math="\eta" /> が両端で 0 で、有限個の点を除いて <InlineMath math="C^2" /> 級（各小区間で <InlineMath math="C^2" /> 級）な連続関数の場合にも <InlineMath math="K[\eta] \ge 0" /> である。実際、各折れ点 <InlineMath math="c" /> の近くの区間 <InlineMath math="[c - \delta, c + \delta]" /> で、<InlineMath math="\eta" /> を両端での値と 1 階・2 階導関数が一致する 5 次多項式に置き換えると <InlineMath math="\eta_\delta \in C^2_0" /> が得られる。<InlineMath math="\eta_\delta'" /> は <InlineMath math="\delta" /> によらず有界で、<InlineMath math="\eta_\delta" /> と <InlineMath math="\eta" /> は長さ <InlineMath math="2\delta" /> の区間でしか異ならないので、<InlineMath math="0 \le K[\eta_\delta] \to K[\eta]" />（<InlineMath math="\delta \to 0" />）である。</p>
                <p><b>Step 2（打ち切った解）</b> <InlineMath math="c \in (a, b)" /> が共役点だとし、<InlineMath math="h = h_a" /> とする。<InlineMath math="[a, c]" /> で <InlineMath math="\hat{\eta} = h" />、<InlineMath math="[c, b]" /> で <InlineMath math="\hat{\eta} = 0" /> とおく。部分積分とヤコビ方程式から</p>
                <BlockMath math="\begin{aligned} K[\hat{\eta}] &= \big[Phh'\big]_a^c - \int_a^c h\big((Ph')' - Qh\big)\,dx \\ &= 0 \end{aligned}" />
                <p>である（<InlineMath math="h(a) = h(c) = 0" />）。Step 1 から、<InlineMath math="\hat{\eta}" /> は Step 1 の関数の中で <InlineMath math="K" /> の最小点である。</p>
                <p><b>Step 3（矛盾）</b> <InlineMath math="\zeta = (x - a)(b - x)" /> とおき、<InlineMath math="\displaystyle B(\eta, \zeta) = \int_a^b(P\eta'\zeta' + Q\eta\zeta)\,dx" /> とすると</p>
                <BlockMath math="K[\hat{\eta} + \varepsilon\zeta] = 2\varepsilon B(\hat{\eta}, \zeta) + \varepsilon^2K[\zeta]" />
                <p>は Step 1、2 からすべての <InlineMath math="\varepsilon" /> で 0 以上なので、<InlineMath math="B(\hat{\eta}, \zeta) = 0" /> である。一方、部分積分とヤコビ方程式から</p>
                <BlockMath math="\begin{aligned} B(\hat{\eta}, \zeta) &= \big[Ph'\zeta\big]_a^c - \int_a^c\big((Ph')' - Qh\big)\zeta\,dx \\ &= P(c)h'(c)\zeta(c) \end{aligned}" />
                <p>である。<InlineMath math="\zeta(c) > 0" />、<InlineMath math="P(c) > 0" /> である。また、<InlineMath math="h'(c) = 0" /> なら <InlineMath math="h(c) = h'(c) = 0" /> と解の一意性から <InlineMath math="h \equiv 0" /> となり <InlineMath math="h'(a) = 1" /> に反するので、<InlineMath math="h'(c) \ne 0" /> である。よって <InlineMath math="B(\hat{\eta}, \zeta) \ne 0" /> となり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Step 3 の矛盾は、<InlineMath math="K" /> のラグランジアン <InlineMath math="P\eta'^2 + Q\eta^2" /> について、第 1 の角条件 <InlineMath math="2P\eta'" /> の連続性が <InlineMath math="c" /> で破れていることにほかなりません。逆に、共役点がなければ第二変分は正になります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (ヤコビの条件：十分性)">
                <p><InlineMath math="F" /> を <InlineMath math="C^3" /> 級、<InlineMath math="u" /> を極値曲線とし、<InlineMath math="[a, b]" /> 上で <InlineMath math="P > 0" />、半開区間 <InlineMath math="(a, b]" /> に <InlineMath math="a" /> の共役点がないとする。このとき、<InlineMath math="\eta \ne 0" /> であるすべての <InlineMath math="\eta \in C^2_0[a, b]" /> について</p>
                <BlockMath math="\delta^2J[u; \eta] > 0" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（正の解の構成）</b> <InlineMath math="h_0 = h_a" /> とし、<InlineMath math="h_1" /> を <InlineMath math="h(a) = 1" />、<InlineMath math="h'(a) = 0" /> を満たす解とする。<InlineMath math="h_0'(a) = 1" /> で、<InlineMath math="(a, b]" /> に零点がないので、<InlineMath math="h_0 > 0" />（<InlineMath math="a < x \le b" />）である。連続性から、<InlineMath math="[a, a + \delta]" /> で <InlineMath math="h_0' \ge 1/2" /> かつ <InlineMath math="h_1 \ge 1/2" /> となる <InlineMath math="\delta > 0" /> がある。<InlineMath math="\displaystyle m = \min_{[a + \delta, b]}h_0 > 0" />、<InlineMath math="M_1 = \max|h_1|" /> とし、<InlineMath math="0 < \varepsilon < m/M_1" /> とする。線形性から <InlineMath math="h = h_0 + \varepsilon h_1" /> もヤコビ方程式の解で、<InlineMath math="[a, a + \delta]" /> では <InlineMath math="h \ge 0 + \varepsilon/2 > 0" />、<InlineMath math="[a + \delta, b]" /> では <InlineMath math="h \ge m - \varepsilon M_1 > 0" /> である。よって <InlineMath math="[a, b]" /> 全体で <InlineMath math="h > 0" /> である。</p>
                <p><b>Step 2（平方完成）</b> <InlineMath math="w = Ph'/h" /> は <InlineMath math="C^1" /> 級で、ヤコビ方程式 <InlineMath math="(Ph')' = Qh" /> から</p>
                <BlockMath math="w' = \frac{(Ph')'}{h} - \frac{Ph'^2}{h^2} = Q - \frac{w^2}{P}" />
                <p>を満たす（リッカチ型の方程式）。<InlineMath math="\eta \in C^2_0" /> について <InlineMath math="\displaystyle \int_a^b(w\eta^2)'\,dx = 0" /> なので、Proposition 4.1-2 から</p>
                <BlockMath math="\begin{aligned} \delta^2J &= \int_a^b\big(P\eta'^2 + Q\eta^2 - (w\eta^2)'\big)\,dx \\ &= \int_a^b\Big(P\eta'^2 - 2w\eta\eta' + \frac{w^2}{P}\eta^2\Big)\,dx \\ &= \int_a^b P\Big(\eta' - \frac{h'}{h}\eta\Big)^2\,dx \end{aligned}" />
                <p>である（2 行目で <InlineMath math="Q - w' = w^2/P" /> を使った）。</p>
                <p><b>Step 3（正値性）</b> 右辺は 0 以上である。0 なら <InlineMath math="P > 0" /> から <InlineMath math="\eta' = (h'/h)\eta" />、すなわち <InlineMath math="(\eta/h)' = (\eta'h - \eta h')/h^2 = 0" /> なので <InlineMath math="\eta = kh" />（<InlineMath math="k" /> は定数）である。<InlineMath math="\eta(a) = 0" />、<InlineMath math="h(a) = \varepsilon \ne 0" /> から <InlineMath math="k = 0" />、すなわち <InlineMath math="\eta \equiv 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                2 つの定理を、§4.1 から調べてきた例に当てはめます。
            </p>

            <ContentBox type="example" title="Example 4.3-4 (区間の長さによる違い)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^T(u'^2 - u^2)\,dx" />、<InlineMath math="u(0) = u(T) = 0" />、停留関数 <InlineMath math="u = 0" /> とする。<InlineMath math="P = 2 > 0" /> で、<InlineMath math="0" /> の共役点は <InlineMath math="\pi" />（Example 4.3-3）である。<InlineMath math="J" /> は 2 次式なので <InlineMath math="J[\eta] = \frac{1}{2}\delta^2J[0; \eta]" /> である。</p>
                <p>(1) <InlineMath math="T < \pi" />：<InlineMath math="(0, T]" /> に共役点がないので、Theorem 4.3-2 から <InlineMath math="\eta \ne 0" /> で <InlineMath math="J[\eta] > 0" /> であり、<InlineMath math="u = 0" /> は唯一の最小点である。言い換えると <InlineMath math="\displaystyle \int_0^T\eta'^2\,dx > \int_0^T\eta^2\,dx" /> が成り立つ。</p>
                <p>(2) <InlineMath math="T = \pi" />：<InlineMath math="\eta = \sin x" /> で <InlineMath math="\displaystyle J[\eta] = \int_0^\pi(\cos^2x - \sin^2x)\,dx = 0" /> となり、最小点は一意でない。</p>
                <p>(3) <InlineMath math="T > \pi" />：共役点 <InlineMath math="\pi" /> が <InlineMath math="(0, T)" /> にあるので、Theorem 4.3-1 から弱極小でない（Example 4.1-3 と一致）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-5 (球面の測地線と対蹠点)">
                <p>単位球面の赤道を、経度 <InlineMath math="\varphi" /> と余緯度 <InlineMath math="\theta(\varphi)" /> で表す。弧長は <InlineMath math="\int\sqrt{\theta'^2 + \sin^2\theta}\,d\varphi" /> で、赤道 <InlineMath math="\theta \equiv \pi/2" /> は極値曲線である（<InlineMath math="F_\theta = \sin\theta\cos\theta/F = 0" />）。赤道に沿って計算すると</p>
                <BlockMath math="\begin{aligned} P &= \frac{\sin^2\theta}{(\theta'^2 + \sin^2\theta)^{3/2}} = 1, \\ F_{\theta\theta} &= \frac{\cos^2\theta - \sin^2\theta}{F} - \frac{\sin\theta\cos\theta\,F_\theta}{F^2} = -1 \end{aligned}" />
                <p>で、<InlineMath math="F_{\theta\theta'} = -\sin\theta\cos\theta\,\theta'/F^3 = 0" /> なので <InlineMath math="Q = -1" /> である。ヤコビ方程式は <InlineMath math="h'' + h = 0" /> で、<InlineMath math="\varphi = 0" /> の共役点は <InlineMath math="\varphi = \pi" />、すなわち対蹠点である。Theorem 4.3-1 から、半周（長さ <InlineMath math="\pi" />）を超える大円の弧は弱極小でなく、最短経路ではない。対蹠点では、北極から南極への経線がすべて同じ長さになるように、極値曲線の族が一点に集まる。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>球面の赤道（赤）と、<InlineMath math="\varphi=0" /> を通る他の大円（青）。すべて対蹠点 <InlineMath math="\varphi=\pi" /> で再び交わる。</>}>
                <Fig4_3_1 />
            </Figure>

            <p className="leading-relaxed">
                共役点で極値曲線が集まる様子は、光学の現象と同じ構造をしています。
            </p>

            <ContentBox type="remark" title="共役点と焦点">
                <p>一点から出た光線がレンズを通って再び一点に集まるとき、その点を焦点といいます。共役点はまさに極値曲線（光線）の焦点で、焦点を越えた光線は光路長が最小でなくなります。なお、強化されたルジャンドル条件と <InlineMath math="(a, b]" /> に共役点がないことを合わせると、極値曲線は実際に弱極小になることが知られています（ヤコビの十分条件）。その証明には、Theorem 4.3-2 の平方完成を極値曲線の近くで一様に行う評価が必要です。共役点の個数は、測地線の長さを減らす変分の方向の数（指数）に等しいというモースの指数定理につながり、微分幾何学やシンプレクティック幾何学で一般化されます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「ヤコビ方程式と共役点」を学びました。大切な点を次に整理します。続く §4.4 では「極値曲線の場とワイエルシュトラスの十分条件」に進みます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヤコビ方程式 <InlineMath math="-(Ph')' + Qh = 0" /> は第二変分の E-L 方程式であり、極値曲線の族の変化率が満たす方程式である。</li>
                    <li><InlineMath math="h(a) = 0" />、<InlineMath math="h'(a) = 1" /> の解の零点を <InlineMath math="a" /> の共役点という。</li>
                    <li><InlineMath math="P > 0" /> のもとで、弱極小なら <InlineMath math="(a, b)" /> に共役点はない。</li>
                    <li><InlineMath math="P > 0" /> で <InlineMath math="(a, b]" /> に共役点がなければ、第二変分は正である。</li>
                    <li>球面では対蹠点が共役点であり、半周を超える大円の弧は最短でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
