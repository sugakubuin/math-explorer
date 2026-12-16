import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_2, Fig3_3_3 } from '../figures/Figures';

export default function ExponentialMap() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">点 <InlineMath math="p" /> から出る測地線を、すべての方向と速さについて集めると、接空間 <InlineMath math="T_pM" /> から多様体への写像が得られます。これが指数写像です。この写像は <InlineMath math="p" /> の近くで座標系を与え、そこでは計量が非常に扱いやすくなります。また、ガウスの補題により、測地線が局所的に最短であることが示されます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数写像と法座標</h2>
            <p className="leading-relaxed">測地線 <InlineMath math="\gamma_v" /> は、初速度 <InlineMath math="v" /> の方向に進み、時刻 <InlineMath math="1" /> までに距離 <InlineMath math="|v|" /> を進みます。時刻 <InlineMath math="1" /> の位置を対応させます。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (指数写像)">
                <p>点 <InlineMath math="p \in M" /> に対し、<InlineMath math="\mathcal{E}_p = \{v \in T_pM : 1 \in I_v\}" /> とおき、次の写像を<b>指数写像（exponential map）</b>という。</p>
                <BlockMath math="\exp_p : \mathcal{E}_p \to M, \qquad \exp_p(v) = \gamma_v(1)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (ユークリッド空間)">
                <p><InlineMath math="\mathbb{R}^n" /> では <InlineMath math="\gamma_v(t) = p + tv" /> なので、<InlineMath math="\mathcal{E}_p = T_p\mathbb{R}^n = \mathbb{R}^n" /> で、<InlineMath math="\exp_p(v) = p + v" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (球面)">
                <p><InlineMath math="S^2" /> の測地線は大円で（Example 3.1-5）、<InlineMath math="v \ne 0" />、<InlineMath math="u = v/|v|" /> に対し <InlineMath math="\gamma_v(t) = \cos(|v|t)\,p + \sin(|v|t)\,u" /> は <InlineMath math="p" /> での速度が <InlineMath math="v" /> の測地線である。よって <InlineMath math="\mathcal{E}_p = T_pS^2" /> で、次を得る。</p>
                <BlockMath math="\exp_p(v) = \cos|v|\;p + \sin|v|\;\frac{v}{|v|}" />
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>球面の指数写像。</>}>
                <Fig3_3_2 />
            </Figure>

            <p className="leading-relaxed">つぎに、測地線が延びない例を見ます。</p>

            <ContentBox type="example" title="Example 3.3-3 (穴のある平面)">
                <p><InlineMath math="M = \mathbb{R}^2\setminus\{0\}" /> で <InlineMath math="p = (1,0)" /> とする。<InlineMath math="v" /> を始点とする線分 <InlineMath math="p + tv" />（<InlineMath math="0 \le t \le 1" />）が原点を通らないとき、<InlineMath math="v \in \mathcal{E}_p" /> である。たとえば <InlineMath math="v = (-1,0)" /> は <InlineMath math="p + tv" /> が <InlineMath math="t = 1" /> で原点に達するので、<InlineMath math="\mathcal{E}_p" /> に含まれない（Example 3.1-4）。</p>
            </ContentBox>

            <Figure label="Figure 3.3-2" caption={<>穴のある平面で <InlineMath math="\mathcal{E}_p" /> に含まれない方向。</>}>
                <Fig3_3_3 />
            </Figure>
            <p className="leading-relaxed">指数写像の基本的な性質を、測地線の再パラメータ化（Proposition 3.1-2）と、測地線の滑らかな依存（Theorem 3.1-1）から導きます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (指数写像の性質)">
                <p>(1) <InlineMath math="\mathcal{E}_p" /> は <InlineMath math="T_pM" /> の開集合で、<InlineMath math="0" /> に関して星形である（<InlineMath math="v \in \mathcal{E}_p" /> ならば <InlineMath math="tv \in \mathcal{E}_p" />、<InlineMath math="0 \le t \le 1" />）。</p>
                <p>(2) <InlineMath math="\exp_p" /> は滑らかで、<InlineMath math="\gamma_v(t) = \exp_p(tv)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.1-1 より、<InlineMath math="\{v : 1 \in I_v\}" /> は開集合で、<InlineMath math="v \mapsto \gamma_v(1)" /> は滑らかである。Proposition 3.1-2 より <InlineMath math="\gamma_{tv}(1) = \gamma_v(t)" /> で、<InlineMath math="I_{tv} = t^{-1}I_v" /> である。<InlineMath math="1 \in I_v" /> で <InlineMath math="I_v" /> は <InlineMath math="0" /> を含む区間なので、<InlineMath math="0 < t \le 1" /> では <InlineMath math="t \in I_v" />、すなわち <InlineMath math="1 \in I_{tv}" /> である。これで (1)、(2) を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">原点での微分が恒等写像であることから、指数写像は原点の近くで座標系を与えます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (指数写像は原点で局所微分同相)">
                <p><InlineMath math="d(\exp_p)_0 = \mathrm{id} : T_pM \to T_pM" /> である。したがって、<InlineMath math="0" /> の開近傍 <InlineMath math="U \subset \mathcal{E}_p" /> と <InlineMath math="p" /> の開近傍 <InlineMath math="W" /> があって、<InlineMath math="\exp_p : U \to W" /> は微分同相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v \in T_pM" /> に対し、Proposition 3.3-1 (2) より <InlineMath math="d(\exp_p)_0(v) = \frac{d}{dt}\big|_{t=0}\exp_p(tv) = \frac{d}{dt}\big|_{t=0}\gamma_v(t) = v" /> である。逆関数定理（4-6 多様体論 の Theorem 3.1-1）より、後半を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この微分同相で、<InlineMath math="T_pM" /> の座標を <InlineMath math="W" /> に移したものが法座標です。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (法座標)">
                <p><InlineMath math="T_pM" /> の正規直交基底 <InlineMath math="e_1,\ldots,e_n" /> をとり、Theorem 3.3-1 の <InlineMath math="W" /> 上で次のように座標 <InlineMath math="x = (x^1,\ldots,x^n)" /> を定める。</p>
                <BlockMath math="\exp_p\Bigl(\sum_ix^ie_i\Bigr) \longmapsto (x^1,\ldots,x^n)" />
                <p>これを <InlineMath math="p" /> を中心とする<b>法座標（normal coordinates）</b>、<b>リーマン法座標（Riemann normal coordinates）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-4 (球面の法座標)">
                <p><InlineMath math="S^2" /> の北極 <InlineMath math="p" /> を中心に、<InlineMath math="e_1,e_2" /> を赤道面の基底とし、<InlineMath math="x = r(\cos\alpha,\sin\alpha)" /> とする。Example 3.3-2 より <InlineMath math="\exp_p(x) = (\sin r\cos\alpha,\ \sin r\sin\alpha,\ \cos r)" /> である。<InlineMath math="\partial_r = (\cos r\cos\alpha,\cos r\sin\alpha,-\sin r)" /> は単位ベクトルで、<InlineMath math="\partial_\alpha = (-\sin r\sin\alpha,\sin r\cos\alpha,0)" /> は長さが <InlineMath math="\sin r" /> で <InlineMath math="\partial_r" /> と直交する。よって</p>
                <BlockMath math="g = dr^2 + \sin^2r\,d\alpha^2" />
                <p>である。<InlineMath math="dr^2 = \sum(x_ix_j/r^2)dx^idx^j" />、<InlineMath math="r^2d\alpha^2 = \sum(\delta_{ij} - x_ix_j/r^2)dx^idx^j" />、<InlineMath math="\sin^2r/r^2 = 1 - r^2/3 + O(r^4)" /> より、法座標での成分は次のとおりで、原点で <InlineMath math="g_{ij} = \delta_{ij}" /> である。</p>
                <BlockMath math="g_{ij} = \delta_{ij} - \frac13\bigl(r^2\delta_{ij} - x_ix_j\bigr) + O(r^4)" />
            </ContentBox>
            <p className="leading-relaxed">法座標の中心での計量とクリストッフェル記号が、ユークリッド空間と同じ形になることを示します。</p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (法座標の性質)">
                <p>法座標で、次が成り立つ。</p>
                <p>(1) 原点を通る直線 <InlineMath math="t \mapsto tv" /> は測地線である。</p>
                <p>(2) <InlineMath math="g_{ij}(p) = \delta_{ij}" />、<InlineMath math="\Gamma^k_{ij}(p) = 0" /> で、<InlineMath math="\partial_kg_{ij}(p) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 3.3-1 (2) より、<InlineMath math="\exp_p(tv) = \gamma_v(t)" /> である。(2) <InlineMath math="d(\exp_p)_0 = \mathrm{id}" /> で、<InlineMath math="e_i" /> が正規直交なので <InlineMath math="g_{ij}(p) = \delta_{ij}" /> である。(1) の曲線 <InlineMath math="x(t) = tv" /> を測地線方程式に代入すると <InlineMath math="\sum\Gamma^k_{ij}(tv)\,v^iv^j = 0" /> である。<InlineMath math="t = 0" /> とすると、すべての <InlineMath math="v" /> に対し <InlineMath math="\sum\Gamma^k_{ij}(p)v^iv^j = 0" /> で、<InlineMath math="\Gamma^k_{ij}" /> は <InlineMath math="i,j" /> について対称なので、<InlineMath math="\Gamma^k_{ij}(p) = 0" /> を得る。最後の式は、<InlineMath math="\Gamma^k_{ij}(p) = 0" /> とクリストッフェルの公式（Proposition 2.3-1）から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウスの補題</h2>
            <p className="leading-relaxed">法座標の中心から離れると、座標ベクトルは直交ではなくなります。しかし、中心から放射状に出る測地線の方向と、中心を囲む球面の方向は、いつまでも直交しています。これがガウスの補題です。</p>

            <ContentBox type="definition" title="Definition 3.3-3 (測地球と測地極座標)">
                <p><InlineMath math="\exp_p" /> が <InlineMath math="T_pM" /> の開球 <InlineMath math="B_\varepsilon(0)" /> から像への微分同相になるような <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="B_\varepsilon(p) = \exp_p(B_\varepsilon(0))" /> を<b>測地球（geodesic ball）</b>、<InlineMath math="S_r(p) = \exp_p(\{|v| = r\})" /> を<b>測地球面（geodesic sphere）</b>という。<InlineMath math="B_\varepsilon(p)\setminus\{p\}" /> の点は、<InlineMath math="\exp_p(ru)" />（<InlineMath math="0 < r < \varepsilon" />、<InlineMath math="u" /> は <InlineMath math="T_pM" /> の単位球面 <InlineMath math="S^{n-1}" /> の元）と一意に書ける。<InlineMath math="(r,u)" /> を<b>測地極座標</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-5 (球面の測地球)">
                <p><InlineMath math="S^2" /> では <InlineMath math="\exp_p" /> は <InlineMath math="B_\pi(0)" /> から <InlineMath math="S^2\setminus\{-p\}" /> への微分同相である（Example 3.3-2）。測地球 <InlineMath math="B_r(p)" /> は、<InlineMath math="p" /> を中心とする球冠で、測地球面 <InlineMath math="S_r(p)" /> は、<InlineMath math="p" /> から角距離 <InlineMath math="r" /> の緯線である。長さは <InlineMath math="2\pi\sin r" /> で、Example 1.2-1 と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">ガウスの補題は、指数写像の微分が、動径方向の内積を保つことを述べます。</p>

            <ContentBox type="lemma" title="Lemma 3.3-1 (ガウスの補題)">
                <p><InlineMath math="v \in \mathcal{E}_p" /> と <InlineMath math="w \in T_pM" /> に対し、<InlineMath math="T_v(T_pM)" /> を <InlineMath math="T_pM" /> と同一視して、次が成り立つ。</p>
                <BlockMath math="g\bigl(d(\exp_p)_v(v),\ d(\exp_p)_v(w)\bigr) = g_p(v,w)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = av + w^\perp" />（<InlineMath math="w^\perp \perp v" />）と分ける。<InlineMath math="d(\exp_p)_v(v) = \gamma_v'(1)" /> で <InlineMath math="|\gamma_v'(1)| = |v|" /> なので、<InlineMath math="w = av" /> では <InlineMath math="g(\gamma_v'(1),a\gamma_v'(1)) = a|v|^2 = g(v,av)" /> である。残りは <InlineMath math="w \perp v" /> のとき、左辺が <InlineMath math="0" /> になることである。</p>
                <p><InlineMath math="T_pM" /> の曲線 <InlineMath math="v(s)" /> で、<InlineMath math="v(0) = v" />、<InlineMath math="v'(0) = w" />、<InlineMath math="|v(s)| = |v|" /> となるものをとる（<InlineMath math="v" /> と <InlineMath math="w" /> の張る平面内の円弧）。<InlineMath math="H(s,t) = \exp_p(tv(s))" /> は、各 <InlineMath math="s" /> で測地線 <InlineMath math="t \mapsto H(s,t)" /> からなる。Lemma 3.2-1 と測地線の方程式 <InlineMath math="D_t\partial_tH = 0" /> より</p>
                <BlockMath math="\begin{aligned} \partial_tg(\partial_tH,\partial_sH) &= g(\partial_tH,D_t\partial_sH) \\ &= g(\partial_tH,D_s\partial_tH) \\ &= \tfrac12\,\partial_s|\partial_tH|^2 \\ &= \tfrac12\,\partial_s|v(s)|^2 = 0 \end{aligned}" />
                <p>である。よって <InlineMath math="g(\partial_tH,\partial_sH)" /> は <InlineMath math="t" /> によらない。<InlineMath math="t = 0" /> では <InlineMath math="H(s,0) = p" /> なので <InlineMath math="\partial_sH = 0" /> で、この値は <InlineMath math="0" /> である。<InlineMath math="s = 0" />、<InlineMath math="t = 1" /> では、<InlineMath math="\partial_tH = d(\exp_p)_v(v)" />、<InlineMath math="\partial_sH = d(\exp_p)_v(w)" /> なので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題を、測地極座標で表した形にします。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (計量の極座標表示)">
                <p>測地球 <InlineMath math="B_\varepsilon(p)\setminus\{p\}" /> で、動径方向のベクトル場 <InlineMath math="\partial_r" /> は単位ベクトル場で、各測地球面 <InlineMath math="S_r(p)" /> の接ベクトルと直交する。したがって、<InlineMath math="g = dr^2 + g_r" /> と書ける。ここで <InlineMath math="g_r" /> は、測地球面の接ベクトルにだけ作用する正定値な形式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = \exp_p(ru)" /> で、<InlineMath math="\partial_r = d(\exp_p)_{ru}(u) = \gamma_{u}'(r)" /> は速さ <InlineMath math="1" /> である。<InlineMath math="S_r(p)" /> の接ベクトルは、<InlineMath math="w \perp u" /> による <InlineMath math="d(\exp_p)_{ru}(w)" /> の形で、Lemma 3.3-1 より <InlineMath math="g(\partial_r,d(\exp_p)_{ru}(w)) = g(u,w) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測地線の局所最短性</h2>
            <p className="leading-relaxed">ガウスの補題から、動径方向の測地線が、中心と終点を結ぶ曲線の中で最短であることがわかります。曲線が動径方向以外にも動けば、その分だけ長くなるからです。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (測地線の局所最短性)">
                <p><InlineMath math="B_\varepsilon(p)" /> を測地球とする。<InlineMath math="q = \exp_p(v)" />（<InlineMath math="|v| < \varepsilon" />）に対し、動径方向の測地線 <InlineMath math="c(t) = \exp_p(tv)" />（<InlineMath math="0 \le t \le 1" />）の長さは <InlineMath math="|v|" /> で、<InlineMath math="p" /> から <InlineMath math="q" /> への任意の区分的に滑らかな曲線 <InlineMath math="\sigma" /> に対し <InlineMath math="L(\sigma) \ge |v|" /> が成り立つ。等号は、<InlineMath math="\sigma" /> が <InlineMath math="c" /> の単調な再パラメータ化のときに限る。特に <InlineMath math="d(p,q) = |v|" /> で、<InlineMath math="B_\varepsilon(p) = \{q : d(p,q) < \varepsilon\}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L(c) = |v|" /> は、<InlineMath math="|c'| = |v|" /> から従う。<InlineMath math="\sigma : [0,1] \to M" /> を <InlineMath math="p" /> から <InlineMath math="q" /> への曲線とする。</p>
                <p>まず <InlineMath math="\sigma" /> が <InlineMath math="B_\varepsilon(p)" /> にとどまる場合を考える。<InlineMath math="\sigma" /> が <InlineMath math="p" /> に最後にいる時刻を <InlineMath math="t_0" /> とすると、<InlineMath math="(t_0,1]" /> では <InlineMath math="\sigma" /> は測地極座標 <InlineMath math="(r(t),u(t))" /> で書ける。Corollary 3.3-1 より <InlineMath math="\sigma' = r'\partial_r + \sigma'_T" />（<InlineMath math="\sigma'_T" /> は測地球面に接する成分）で、<InlineMath math="|\sigma'|^2 = r'^2 + |\sigma'_T|^2 \ge r'^2" /> である。<InlineMath math="t_0 < t_1 < 1" /> に対し <InlineMath math="\displaystyle L(\sigma) \ge \int_{t_1}^1|r'|\,dt \ge r(1) - r(t_1)" /> で、<InlineMath math="t_1 \to t_0" />、<InlineMath math="r(t_1) \to 0" /> として <InlineMath math="L(\sigma) \ge r(1) = |v|" /> を得る。等号のとき、<InlineMath math="\sigma'_T = 0" /> かつ <InlineMath math="r' \ge 0" /> なので、<InlineMath math="u" /> は一定で <InlineMath math="r" /> は単調増加であり、<InlineMath math="\sigma" /> は <InlineMath math="c" /> の再パラメータ化である。</p>
                <p>次に <InlineMath math="\sigma" /> が <InlineMath math="B_\varepsilon(p)" /> を出る場合を考える。任意の <InlineMath math="\delta < \varepsilon" /> に対し、<InlineMath math="\sigma" /> は <InlineMath math="S_\delta(p)" /> を横切るので、そこまでの部分に上の評価を使うと <InlineMath math="L(\sigma) \ge \delta" /> である。<InlineMath math="\delta \to \varepsilon" /> として <InlineMath math="L(\sigma) \ge \varepsilon > |v|" /> を得る。最後の主張は、これらから従う（<InlineMath math="d(p,q) \ge \varepsilon" /> は <InlineMath math="q \notin B_\varepsilon(p)" /> を意味する）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面での最短性の限界を見ます。</p>

            <ContentBox type="example" title="Example 3.3-6 (球面での最短性の限界)">
                <p><InlineMath math="S^2" /> で、<InlineMath math="\gamma_v" />（<InlineMath math="|v| = 1" />）は <InlineMath math="p" /> から出る単位速さの測地線である。<InlineMath math="0 < t \le \pi" /> では、Theorem 3.3-2 の半径を <InlineMath math="\varepsilon = \pi" /> にとれるので、<InlineMath math="\gamma_v|_{[0,t]}" /> は最短で、<InlineMath math="d(p,\gamma_v(t)) = t" /> である。<InlineMath math="\pi < t < 2\pi" /> では、<InlineMath math="\gamma_v(t) = \exp_p((2\pi - t)(-v))" /> なので、反対向きの長さ <InlineMath math="2\pi - t < t" /> の測地線のほうが短い。したがって <InlineMath math="\gamma_v|_{[0,t]}" /> は最短でない。<InlineMath math="t = \pi" /> では、<InlineMath math="p" /> の対点 <InlineMath math="-p" /> に、すべての方向の測地線が同じ長さ <InlineMath math="\pi" /> で到達する。<InlineMath math="\varepsilon = \pi" /> は最良の値である。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、指数写像のもう1つの応用として、等長写像が1点での値と微分で決まることを示します。Example 1.3-4 で予告した事実です。</p>

            <ContentBox type="proposition" title="Proposition 3.3-3 (等長写像の剛性)">
                <p><InlineMath math="M" /> が連結で、<InlineMath math="f,h : (M,g) \to (N,k)" /> が局所等長写像、<InlineMath math="f(p) = h(p)" />、<InlineMath math="df_p = dh_p" /> ならば、<InlineMath math="f = h" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A = \{x \in M : f(x) = h(x),\ df_x = dh_x\}" /> とおく。<InlineMath math="A" /> は <InlineMath math="p" /> を含み、<InlineMath math="f,h" /> が <InlineMath math="C^1" /> なので閉集合である。<InlineMath math="x \in A" /> とする。Proposition 3.1-3 より、<InlineMath math="f" /> は測地線 <InlineMath math="\gamma_v" /> を、<InlineMath math="f(x)" /> での速度が <InlineMath math="df_xv" /> の測地線に写すので、測地線の一意性（Theorem 3.1-1）より <InlineMath math="f(\gamma_v(t)) = \gamma_{df_xv}(t)" />、すなわち <InlineMath math="f\circ\exp_x = \exp_{f(x)}\circ df_x" /> が小さい球の上で成り立つ。<InlineMath math="h" /> についても同じ式が成り立つ。<InlineMath math="df_x = dh_x" /> なので、<InlineMath math="f = h" /> が <InlineMath math="x" /> の測地球の上で成り立つ。そこで微分も等しいので、測地球は <InlineMath math="A" /> に含まれ、<InlineMath math="A" /> は開集合である。<InlineMath math="M" /> は連結なので <InlineMath math="A = M" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、ユークリッド空間と球面の等長変換群を述べます。</p>

            <ContentBox type="corollary" title="Corollary 3.3-2 (ユークリッド空間と球面の等長変換群)">
                <p>(1) <InlineMath math="\mathrm{Isom}(\mathbb{R}^n) = \{x \mapsto Ax + b : A \in O(n),\ b \in \mathbb{R}^n\}" /> である。</p>
                <p>(2) <InlineMath math="\mathrm{Isom}(S^n) = O(n+1)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f" /> を等長変換とし、<InlineMath math="b = f(0)" />、<InlineMath math="A = df_0 \in O(n)" /> とおく。<InlineMath math="x \mapsto Ax + b" /> も等長変換で、<InlineMath math="0" /> での値と微分が <InlineMath math="f" /> と等しいので、Proposition 3.3-3 より <InlineMath math="f(x) = Ax + b" /> である。(2) <InlineMath math="f" /> を等長変換とし、<InlineMath math="p = e_{n+1}" /> とする。<InlineMath math="df_p : p^\perp \to f(p)^\perp" /> は線形等長写像なので、<InlineMath math="A \in O(n+1)" /> で <InlineMath math="Ap = f(p)" />、<InlineMath math="A|_{p^\perp} = df_p" /> となるものがとれる。<InlineMath math="A|_{S^n}" /> と <InlineMath math="f" /> は <InlineMath math="p" /> での値と微分が等しいので、Proposition 3.3-3 より一致する。逆の包含は Example 1.3-5 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、指数写像という名前の由来に触れておきます。</p>

            <ContentBox type="remark" title="指数写像という名前">
                <p>行列の群 <InlineMath math="G" /> では、接空間（リー代数）から <InlineMath math="G" /> への写像として、行列指数関数 <InlineMath math="A \mapsto e^A" /> があります。これは、<InlineMath math="e^{tA}" /> が <InlineMath math="G" /> の1パラメータ部分群で、<InlineMath math="t = 0" /> での速度が <InlineMath math="A" /> であることから定まります。リーマン多様体の指数写像は、1パラメータ部分群を、測地線に置き換えたものです。とくに、<InlineMath math="G" /> に両側不変な計量があるときは、2つの指数写像が一致します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指数写像は <InlineMath math="\exp_p(v) = \gamma_v(1)" /> で、原点で局所微分同相である（Definition 3.3-1、Theorem 3.3-1）。</li>
                    <li>法座標では、中心で <InlineMath math="g_{ij} = \delta_{ij}" />、<InlineMath math="\Gamma^k_{ij} = 0" /> である（Proposition 3.3-2）。</li>
                    <li>ガウスの補題より、<InlineMath math="g = dr^2 + g_r" /> と書ける（Lemma 3.3-1、Corollary 3.3-1）。</li>
                    <li>測地線は局所的に最短で、測地球は距離の球に一致する（Theorem 3.3-2）。</li>
                    <li>等長写像は1点での値と微分で決まる（Proposition 3.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
