import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CovariantDerivativeOfTensors() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">レビ＝チビタ接続は、ベクトル場の微分を与えました。本節では、これを1次形式や計量など、一般のテンソル場の微分に拡張します。そして、勾配・ヘッセ行列・発散・ラプラシアンを、リーマン多様体上で定義します。最後に、閉じた多様体上の発散定理を示します。これは、後の章で変分や調和解析を扱うときの基本道具になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テンソル場への拡張</h2>
            <p className="leading-relaxed">関数 <InlineMath math="f" /> の共変微分は方向微分 <InlineMath math="Xf" /> とします。1次形式 <InlineMath math="\omega" /> の共変微分は、ベクトル場 <InlineMath math="Y" /> との組 <InlineMath math="\omega(Y)" /> に対する積の法則が成り立つように定めます。同じ考え方で、一般のテンソル場に拡張できます。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (テンソル場の共変微分)">
                <p>アフィン接続 <InlineMath math="\nabla" /> と、<InlineMath math="(r,s)" /> テンソル場 <InlineMath math="T" /> に対し、<InlineMath math="T" /> の <InlineMath math="X" /> 方向の<b>共変微分</b> <InlineMath math="\nabla_XT" /> を、次で定める。ここで <InlineMath math="\omega^a" /> は1次形式、<InlineMath math="Y_b" /> はベクトル場である。</p>
                <BlockMath math="\begin{aligned} (\nabla_XT)(\omega^1,\ldots,\omega^r,Y_1,\ldots,Y_s) &= X\bigl(T(\omega^1,\ldots,Y_s)\bigr) \\ &\quad - \sum_aT(\ldots,\nabla_X\omega^a,\ldots) \\ &\quad - \sum_bT(\ldots,\nabla_XY_b,\ldots) \end{aligned}" />
                <p>ここで1次形式の共変微分は <InlineMath math="(\nabla_X\omega)(Y) = X(\omega(Y)) - \omega(\nabla_XY)" /> で定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (1次形式の共変微分)">
                <p><InlineMath math="\omega = \sum\omega_i\,dx^i" /> に対し、<InlineMath math="X = \partial_j" />、<InlineMath math="Y = \partial_i" /> を代入すると、</p>
                <BlockMath math="(\nabla_{\partial_j}\omega)(\partial_i) = \partial_j\omega_i - \omega(\nabla_{\partial_j}\partial_i) = \frac{\partial\omega_i}{\partial x^j} - \sum_k\Gamma^k_{ji}\,\omega_k" />
                <p>である。ベクトル場では <InlineMath math="+\Gamma^k_{ji}V^i" />（Proposition 2.1-2）、1次形式では <InlineMath math="-\Gamma^k_{ji}\omega_k" /> と符号が逆になる。</p>
            </ContentBox>
            <p className="leading-relaxed">この定義が、期待する性質を満たすことを確認します。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (共変微分の基本的な性質)">
                <p>(1) <InlineMath math="\nabla_XT" /> は <InlineMath math="(r,s)" /> テンソル場で、<InlineMath math="X" /> について関数係数で線形である。</p>
                <p>(2) 積の法則 <InlineMath math="\nabla_X(S\otimes T) = (\nabla_XS)\otimes T + S\otimes\nabla_XT" /> が成り立つ。</p>
                <p>(3) <InlineMath math="\nabla_X" /> は縮約と可換である。</p>
                <p>(4) <InlineMath math="\nabla" /> が計量的であることと、<InlineMath math="\nabla_Xg = 0" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\omega^a" /> や <InlineMath math="Y_b" /> を関数倍すると、積の法則で出る項が、<InlineMath math="X(T(\ldots))" /> の項から出る <InlineMath math="(Xf)\,T(\ldots)" /> と打ち消し合うので、関数係数で線形になる。<InlineMath math="X" /> についても、各項が <InlineMath math="X" /> について関数係数で線形である。(2) は、定義を展開すれば直接わかる。(3) は、<InlineMath math="T = \omega\otimes Y" /> で縮約が <InlineMath math="\omega(Y)" /> のとき、<InlineMath math="X(\omega(Y)) = (\nabla_X\omega)(Y) + \omega(\nabla_XY)" /> が定義そのものであることによる。一般の <InlineMath math="T" /> は局所的にそのような積の和で書けるので、線形性より従う。</p>
                <p>(4) 定義より <InlineMath math="(\nabla_Xg)(Y,Z) = X\,g(Y,Z) - g(\nabla_XY,Z) - g(Y,\nabla_XZ)" /> で、これが <InlineMath math="0" /> であることが計量的の定義（Definition 2.2-2）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">共変微分は方向 <InlineMath math="X" /> について関数係数で線形なので、方向を引数に加えた1つのテンソル場にまとめられます。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (共変微分のテンソル場)">
                <p><InlineMath math="(r,s)" /> テンソル場 <InlineMath math="T" /> に対し、次で定まる <InlineMath math="(r,s+1)" /> テンソル場を <InlineMath math="\nabla T" /> と書く。</p>
                <BlockMath math="\begin{aligned} &(\nabla T)(\omega^1,\ldots,\omega^r,Y_1,\ldots,Y_s,X) \\ &\quad = (\nabla_XT)(\omega^1,\ldots,\omega^r,Y_1,\ldots,Y_s) \end{aligned}" />
                <p>その成分を、<InlineMath math="\nabla_kT^{i\cdots}_{j\cdots}" /> と書く。たとえば <InlineMath math="(1,1)" /> テンソルでは次のとおりである。</p>
                <BlockMath math="\nabla_kT^i_j = \frac{\partial T^i_j}{\partial x^k} + \sum_l\Gamma^i_{kl}\,T^l_j - \sum_l\Gamma^l_{kj}\,T^i_l" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 (極座標で計量を微分する)">
                <p>極座標で <InlineMath math="g_{\theta\theta} = r^2" /> である。レビ＝チビタ接続では <InlineMath math="\nabla g = 0" /> のはずである。実際、Example 2.1-2 のクリストッフェル記号を使って、<InlineMath math="(0,2)" /> テンソルの成分の式を書くと</p>
                <BlockMath math="\nabla_rg_{\theta\theta} = \partial_rg_{\theta\theta} - 2\,\Gamma^\theta_{r\theta}\,g_{\theta\theta} = 2r - 2\cdot\frac1r\cdot r^2 = 0" />
                <p>となる。<InlineMath math="\nabla_\theta g_{r\theta} = -\Gamma^\theta_{\theta r}\,g_{\theta\theta} - \Gamma^r_{\theta\theta}\,g_{rr} = -\frac1r\cdot r^2 + r = 0" /> も確かめられる。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、リーマン多様体では計量でベクトルと1次形式を同一視できることを使い、微分の演算をいくつか定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">勾配・ヘッセ行列・ラプラシアン</h2>
            <p className="leading-relaxed">以下、<InlineMath math="\nabla" /> はレビ＝チビタ接続とします。ユークリッド空間の勾配、ヘッセ行列、発散、ラプラシアンを、計量を使って一般の多様体に拡張します。</p>

            <ContentBox type="definition" title="Definition 2.4-3 (勾配・ヘッセ行列・発散・ラプラシアン)">
                <p>滑らかな関数 <InlineMath math="f" /> とベクトル場 <InlineMath math="X" /> に対し、次を定める。</p>
                <p>(1) <b>勾配（gradient）</b> <InlineMath math="\mathrm{grad}\,f" />：<InlineMath math="g(\mathrm{grad}\,f,Y) = Yf" /> を満たすベクトル場。成分は <InlineMath math="\displaystyle \sum_jg^{ij}\partial_jf" /> である。</p>
                <p>(2) <b>ヘッセ行列（Hessian）</b> <InlineMath math="\mathrm{Hess}\,f = \nabla df" />：成分は <InlineMath math="\displaystyle \partial_i\partial_jf - \sum_k\Gamma^k_{ij}\partial_kf" /> である。</p>
                <p>(3) <b>発散（divergence）</b> <InlineMath math="\mathrm{div}\,X = \mathrm{tr}(\nabla X)" />：成分は <InlineMath math="\displaystyle \sum_i\nabla_iX^i = \sum_i\partial_iX^i + \sum_{i,k}\Gamma^i_{ik}X^k" /> である。</p>
                <p>(4) <b>ラプラシアン（Laplacian）</b>、または<b>ラプラス＝ベルトラミ作用素（Laplace–Beltrami operator）</b> <InlineMath math="\Delta f = \mathrm{div}\,\mathrm{grad}\,f = \mathrm{tr}\,\mathrm{Hess}\,f" />。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (ユークリッド平面での計算)">
                <p><InlineMath math="\mathbb{R}^2" /> で、<InlineMath math="f = x^2 + y^2" />、<InlineMath math="X = x\partial_x + y\partial_y" /> とすると、次を得る。</p>
                <BlockMath math="\mathrm{grad}\,f = 2x\partial_x + 2y\partial_y, \qquad \mathrm{Hess}\,f = 2\,(dx^2 + dy^2)" />
                <BlockMath math="\mathrm{div}\,X = 2, \qquad \Delta f = 4" />
            </ContentBox>
            <p className="leading-relaxed">本コースでは <InlineMath math="\Delta = \mathrm{div}\,\mathrm{grad}" /> と定めます。ユークリッド空間では <InlineMath math="\Delta = \sum\partial_i^2" /> に一致する符号です。ホッジ理論（第9章）で現れる正のラプラシアンは、これと符号が逆になります。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (対称性と座標表示)">
                <p>(1) <InlineMath math="\mathrm{Hess}\,f" /> は対称で、<InlineMath math="(\mathrm{Hess}\,f)(X,Y) = X(Yf) - (\nabla_XY)f" /> である。</p>
                <p>(2) 発散とラプラシアンは、次のように書ける。</p>
                <BlockMath math="\begin{aligned} \mathrm{div}\,X &= \frac{1}{\sqrt{\det g}}\sum_i\frac{\partial}{\partial x^i}\bigl(\sqrt{\det g}\,X^i\bigr), \\ \Delta f &= \frac{1}{\sqrt{\det g}}\sum_{i,j}\frac{\partial}{\partial x^i}\Bigl(\sqrt{\det g}\,g^{ij}\frac{\partial f}{\partial x^j}\Bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(\nabla df)(Y,X) = X(df(Y)) - df(\nabla_XY) = X(Yf) - (\nabla_XY)f" /> である。<InlineMath math="X,Y" /> を入れ替えて引くと、ねじれなしより <InlineMath math="[X,Y]f - [X,Y]f = 0" /> となり、対称である。</p>
                <p>(2) Proposition 2.3-1 より <InlineMath math="\Gamma^k_{ik} = \tfrac12\sum g^{kl}(\partial_ig_{kl} + \partial_kg_{il} - \partial_lg_{ik}) = \tfrac12\sum g^{kl}\partial_ig_{kl}" /> である（後ろの2項は <InlineMath math="k,l" /> の入れ替えで打ち消し合う）。行列式の微分の公式 <InlineMath math="\partial_i\log\det g = \sum g^{kl}\partial_ig_{kl}" /> より、<InlineMath math="\Gamma^k_{ik} = \partial_i\log\sqrt{\det g}" /> を得る。したがって</p>
                <BlockMath math="\begin{aligned} &\frac{1}{\sqrt{\det g}}\partial_i\bigl(\sqrt{\det g}\,X^i\bigr) \\ &\quad = \partial_iX^i + X^i\,\partial_i\log\sqrt{\det g} \\ &\quad = \partial_iX^i + \Gamma^k_{ik}X^i \end{aligned}" />
                <p>となり、<InlineMath math="\mathrm{div}\,X" /> の成分の式と一致する。<InlineMath math="X = \mathrm{grad}\,f" /> を代入すれば、<InlineMath math="\Delta f" /> の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、極座標のラプラシアンを見ます。</p>

            <ContentBox type="example" title="Example 2.4-4 (極座標のラプラシアン)">
                <p><InlineMath math="g = dr^2 + r^2d\theta^2" /> では <InlineMath math="\sqrt{\det g} = r" />、<InlineMath math="g^{rr} = 1" />、<InlineMath math="g^{\theta\theta} = r^{-2}" /> である。Proposition 2.4-2 より</p>
                <BlockMath math="\Delta f = \frac1r\partial_r(rf_r) + \frac1r\partial_\theta\Bigl(\frac1rf_\theta\Bigr) = f_{rr} + \frac{f_r}{r} + \frac{f_{\theta\theta}}{r^2}" />
                <p>を得る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-5 (球面のラプラシアン)">
                <p><InlineMath math="S^2" /> では <InlineMath math="\sqrt{\det g} = \sin\theta" /> なので</p>
                <BlockMath math="\Delta f = \frac{1}{\sin\theta}\partial_\theta(\sin\theta\,f_\theta) + \frac{1}{\sin^2\theta}f_{\phi\phi}" />
                <p>である。<InlineMath math="f = \cos\theta" /> では <InlineMath math="f_\theta = -\sin\theta" /> なので、<InlineMath math="\Delta f = \frac{1}{\sin\theta}\partial_\theta(-\sin^2\theta) = -2\cos\theta = -2f" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、発散の積分が閉じた多様体上で零になることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">発散定理</h2>
            <p className="leading-relaxed">ユークリッド空間のガウスの発散定理は、領域の中での発散の積分が、境界での流出量に等しいと述べます。境界のない閉多様体では、流出量が無いので、発散の積分は零になります。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (発散定理)">
                <p><InlineMath math="(M,g)" /> を閉じた（コンパクトで境界のない）向きづけられたリーマン多様体とする。任意のベクトル場 <InlineMath math="X" /> に対し、次が成り立つ。</p>
                <BlockMath math="\int_M\mathrm{div}\,X\;dV = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>内部積 <InlineMath math="\iota_XdV" /> は、正の向きの座標で次のように書ける。</p>
                <BlockMath math="\iota_XdV = \sqrt{\det g}\sum_i(-1)^{i-1}X^i\,dx^1\wedge\cdots\wedge\widehat{dx^i}\wedge\cdots\wedge dx^n" />
                <p>外微分をとると、各項から <InlineMath math="\partial_i(\sqrt{\det g}\,X^i)\,dx^1\wedge\cdots\wedge dx^n" /> が出る。Proposition 2.4-2 (2) より</p>
                <BlockMath math="d(\iota_XdV) = (\mathrm{div}\,X)\,dV" />
                <p>である。ストークスの定理（4-6 多様体論 の Corollary 7.5-1、閉多様体）より、<InlineMath math="\displaystyle \int_M(\mathrm{div}\,X)\,dV = \int_Md(\iota_XdV) = 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理から、ラプラシアンに関する有用な積分公式が得られます。調和関数が定数になることも従います。</p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (グリーンの公式)">
                <p>閉じた向きづけられたリーマン多様体で、滑らかな関数 <InlineMath math="f,h" /> に対し、次が成り立つ。</p>
                <BlockMath math="\int_Mf\,\Delta h\;dV = -\int_Mg(\mathrm{grad}\,f,\mathrm{grad}\,h)\,dV" />
                <p>特に <InlineMath math="M" /> が連結で <InlineMath math="\Delta h = 0" /> ならば、<InlineMath math="h" /> は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{div}(f\,\mathrm{grad}\,h) = f\,\Delta h + g(\mathrm{grad}\,f,\mathrm{grad}\,h)" /> が、積の法則から従う。両辺を積分して Theorem 2.4-1 を使うと、公式を得る。<InlineMath math="f = h" /> とし <InlineMath math="\Delta h = 0" /> とすると、<InlineMath math="\int|\mathrm{grad}\,h|^2dV = 0" /> なので <InlineMath math="\mathrm{grad}\,h = 0" /> である。よって <InlineMath math="dh = 0" /> で、連結なので <InlineMath math="h" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面での確認を見ます。</p>

            <ContentBox type="example" title="Example 2.4-6 (球面での確認)">
                <p><InlineMath math="S^2" /> で <InlineMath math="f = \cos\theta" /> とすると、Example 2.4-5 より <InlineMath math="\Delta f = -2\cos\theta" /> である。<InlineMath math="dV = \sin\theta\,d\theta\wedge d\phi" /> について</p>
                <BlockMath math="\int_{S^2}\Delta f\,dV = -2\int_0^{2\pi}\!\!\int_0^\pi\cos\theta\sin\theta\,d\theta\,d\phi = 0" />
                <p>で、Theorem 2.4-1 と一致する。また Corollary 2.4-1 で <InlineMath math="f = h" /> とすると、<InlineMath math="\int f\,\Delta f\,dV = -2\int\cos^2\theta\,dV = -\tfrac{8\pi}{3}" /> で、<InlineMath math="-\int|\mathrm{grad}\,f|^2dV = -\int\sin^2\theta\,dV = -\tfrac{8\pi}{3}" /> と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、境界のある場合に触れておきます。</p>

            <ContentBox type="remark" title="境界のある領域での発散定理">
                <p>境界をもつコンパクトな領域 <InlineMath math="\Omega" /> では、同じ証明がストークスの定理を通して、<InlineMath math="\displaystyle \int_\Omega\mathrm{div}\,X\,dV = \int_{\partial\Omega}g(X,\nu)\,dA" /> を与えます（<InlineMath math="\nu" /> は外向き単位法線、<InlineMath math="dA" /> は境界の面積要素）。これはガウスの発散定理そのものです。Corollary 2.4-1 の証明のとおり、調和関数の性質は、積分公式から出ます。第6章の極小部分多様体の議論や、第9章のホッジ理論で、同じ方法を使います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>共変微分は、積の法則と縮約との可換性で、テンソル場に拡張される（Definition 2.4-1、Proposition 2.4-1）。</li>
                    <li>レビ＝チビタ接続では <InlineMath math="\nabla g = 0" /> である（Proposition 2.4-1、Example 2.4-2）。</li>
                    <li>勾配・ヘッセ行列・発散・ラプラシアンは、計量から座標によらず定まる（Definition 2.4-3、Proposition 2.4-2）。</li>
                    <li>閉じた多様体上で発散の積分は零で、グリーンの公式が成り立つ（Theorem 2.4-1、Corollary 2.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
