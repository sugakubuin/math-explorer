import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConnectionsOnPrincipalBundles() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">主束 <InlineMath math="P \to M" /> の各点で、ファイバー方向の接ベクトル（垂直ベクトル）は、はじめから決まっています。接続とは、これに補う形で、「水平方向」を、群の作用と両立するように選ぶことです。本節では、リー代数値の1次形式として接続を定義し、その曲率を構造方程式で調べ、レビ＝チビタ接続の曲率が、その特別な場合であることを確かめます。以下、<InlineMath math="G" /> は行列群とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">接続形式</h2>
            <p className="leading-relaxed"><InlineMath math="\xi \in \mathfrak{g}" /> に対し、右作用が生成する <InlineMath math="P" /> 上のベクトル場を、<InlineMath math="\xi^*(p) = \dfrac{d}{dt}\Big|_{t=0} p\,e^{t\xi}" /> と書きます。これは、各ファイバーに接しており、<InlineMath math="\xi \mapsto \xi^*(p)" /> は、<InlineMath math="\mathfrak{g}" /> から垂直ベクトルの空間 <InlineMath math="V_p = \ker d\pi_p" /> への同型を与えます。</p>

            <ContentBox type="definition" title="Definition 7.3-1 (接続形式)">
                <p>主束 <InlineMath math="P \to M" /> 上の<b>接続形式（connection form）</b>とは、<InlineMath math="\mathfrak{g}" /> 値の1次形式 <InlineMath math="\omega \in \Omega^1(P;\mathfrak{g})" /> で、次の2条件を満たすものである。</p>
                <BlockMath math="\omega(\xi^*) = \xi, \qquad R_g^*\omega = \mathrm{Ad}_{g^{-1}}\omega" />
                <p><InlineMath math="H_p = \ker\omega_p" /> を、<b>水平空間</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (自明な束とホップ接続)">
                <p>自明束 <InlineMath math="P = M\times G" /> と、<InlineMath math="M" /> 上の <InlineMath math="\mathfrak{g}" /> 値1次形式 <InlineMath math="A" /> に対し、<InlineMath math="\omega_{(x,g)} = g^{-1}A_xg + g^{-1}dg" /> は、接続形式である。実際、<InlineMath math="\xi^*(x,g) = (0,g\xi)" /> なので <InlineMath math="\omega(\xi^*) = g^{-1}g\xi = \xi" /> で、<InlineMath math="R_h^*\omega = h^{-1}(g^{-1}Ag + g^{-1}dg)h" /> である。</p>
                <p>ホップ束 <InlineMath math="S^3 \to S^2" /> では、<InlineMath math="\omega = \bar z_1dz_1 + \bar z_2dz_2" /> が接続形式である。<InlineMath math="\mathfrak{u}(1) = i\mathbb{R}" /> を考えると、<InlineMath math="\xi = i" /> に対し、<InlineMath math="\xi^*(z) = (iz_1,iz_2)" /> で、<InlineMath math="\omega(\xi^*) = i(|z_1|^2 + |z_2|^2) = i" /> である。<InlineMath math="U(1)" /> は可換で、<InlineMath math="\mathrm{Ad}" /> は自明なので、<InlineMath math="R_g^*\omega = \omega" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">接続は、常に存在します。</p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (接続の存在)">
                <p>任意の主束は、接続形式をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>局所自明化 <InlineMath math="\pi^{-1}(U_\alpha) \cong U_\alpha\times G" /> 上では、Example 7.3-1 で <InlineMath math="A = 0" /> とした接続形式 <InlineMath math="\omega_\alpha" /> がある。<InlineMath math="\{\rho_\alpha\}" /> を <InlineMath math="\{U_\alpha\}" /> に従う1の分割として、<InlineMath math="\displaystyle \omega = \sum_\alpha(\rho_\alpha\circ\pi)\,\omega_\alpha" /> とおく。<InlineMath math="\omega(\xi^*) = \sum\rho_\alpha\xi = \xi" /> で、同変性も各項が満たすので、<InlineMath math="\omega" /> は接続形式である（条件は <InlineMath math="\omega" /> に関するアフィン条件で、凸結合で保たれる）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲率形式と構造方程式</h2>
            <p className="leading-relaxed">接続形式の外微分を、水平方向に制限したものが曲率です。次の補題は、垂直ベクトル場の括弧積を与えます。</p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (基本ベクトル場の括弧積)">
                <p><InlineMath math="\xi,\eta \in \mathfrak{g}" /> に対し、次が成り立つ。さらに、<InlineMath math="Y" /> が水平ベクトル場ならば、<InlineMath math="[\xi^*,Y]" /> も水平である。</p>
                <BlockMath math="[\xi^*,\eta^*] = [\xi,\eta]^*" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>局所自明化 <InlineMath math="U\times G" /> では、<InlineMath math="\xi^*(x,g) = (0,g\xi)" /> で、<InlineMath math="G" /> 上の左不変ベクトル場 <InlineMath math="X_\xi" /> である。よって括弧積は、Definition 7.2-1 により <InlineMath math="X_{[\xi,\eta]}" /> である。後半は、水平分布が <InlineMath math="R_g" /> で不変（<InlineMath math="R_g^*\omega = \mathrm{Ad}_{g^{-1}}\omega" /> の核）で、<InlineMath math="[\xi^*,Y] = \dfrac{d}{dt}\Big|_{t=0}(R_{e^{-t\xi}})_*Y" /> が、水平ベクトル場の極限だからである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、曲率形式を定義します。</p>

            <ContentBox type="definition" title="Definition 7.3-2 (曲率形式)">
                <p>接続形式 <InlineMath math="\omega" /> の<b>曲率形式（curvature form）</b>を、次の <InlineMath math="\mathfrak{g}" /> 値の2次形式で定める。</p>
                <BlockMath math="\Omega = d\omega + \omega\wedge\omega" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-2 (自明束とホップ接続の曲率)">
                <p>Example 7.3-1 の自明束では、<InlineMath math="d\omega = -g^{-1}dg\,g^{-1}\wedge Ag + g^{-1}dA\,g - g^{-1}A\wedge dg + \cdots" /> を整理して、<InlineMath math="\Omega = g^{-1}(dA + A\wedge A)g" /> となる（Theorem 7.3-1 の局所版）。</p>
                <p>ホップ接続では、<InlineMath math="U(1)" /> が可換で <InlineMath math="\omega\wedge\omega = 0" /> なので、<InlineMath math="\Omega = d\omega = d\bar z_1\wedge dz_1 + d\bar z_2\wedge dz_2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">曲率形式は、水平方向にだけ値をとり、群の作用に関して同変です。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (曲率の構造)">
                <p>曲率形式 <InlineMath math="\Omega" /> は、垂直ベクトルを代入すると <InlineMath math="0" /> で、次を満たす。</p>
                <BlockMath math="R_g^*\Omega = \mathrm{Ad}_{g^{-1}}\Omega" />
                <p>さらに、水平ベクトル場 <InlineMath math="X,Y" /> に対して、次が成り立つ。</p>
                <BlockMath math="\Omega(X,Y) = -\omega([X,Y])" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同変性は、<InlineMath math="R_g^*(d\omega + \omega\wedge\omega) = d(\mathrm{Ad}_{g^{-1}}\omega) + \mathrm{Ad}_{g^{-1}}\omega\wedge\mathrm{Ad}_{g^{-1}}\omega = \mathrm{Ad}_{g^{-1}}\Omega" /> による（<InlineMath math="g" /> は定数）。</p>
                <p>垂直ベクトルとの値を調べる。<InlineMath math="X = \xi^*" /> とする。<InlineMath math="Y = \eta^*" /> ならば、<InlineMath math="\omega(\eta^*) = \eta" /> が定数なので、Lemma 7.3-1 より <InlineMath math="d\omega(\xi^*,\eta^*) = -\omega([\xi^*,\eta^*]) = -[\xi,\eta]" /> で、<InlineMath math="(\omega\wedge\omega)(\xi^*,\eta^*) = [\xi,\eta]" /> なので、和は <InlineMath math="0" /> である。<InlineMath math="Y" /> が水平ならば、<InlineMath math="d\omega(\xi^*,Y) = \xi^*\omega(Y) - Y\omega(\xi^*) - \omega([\xi^*,Y]) = 0" />（<InlineMath math="[\xi^*,Y]" /> は水平）で、<InlineMath math="(\omega\wedge\omega)(\xi^*,Y) = \xi\,\omega(Y) - \omega(Y)\,\xi = 0" /> である。</p>
                <p>水平ベクトル場 <InlineMath math="X,Y" /> では、<InlineMath math="\omega(X) = \omega(Y) = 0" /> なので、<InlineMath math="\Omega(X,Y) = d\omega(X,Y) = -\omega([X,Y])" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理により、<InlineMath math="\Omega" /> は、水平分布の積分可能性（括弧積が水平に留まるか）を測る量だと分かります。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (ビアンキ恒等式)">
                <p>曲率形式は、次を満たす。</p>
                <BlockMath math="d\Omega = \Omega\wedge\omega - \omega\wedge\Omega" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d\omega = \Omega - \omega\wedge\omega" /> を使うと、<InlineMath math="d\Omega = d(d\omega + \omega\wedge\omega) = d\omega\wedge\omega - \omega\wedge d\omega" /> で、<InlineMath math="d\omega" /> を代入して、次を得る。</p>
                <BlockMath math="\begin{aligned} d\Omega &= (\Omega - \omega\wedge\omega)\wedge\omega \\ &\quad - \omega\wedge(\Omega - \omega\wedge\omega) \\ &= \Omega\wedge\omega - \omega\wedge\Omega \end{aligned}" />
                <p>（<InlineMath math="\omega\wedge\omega\wedge\omega" /> の項は、打ち消し合う。）</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、可換な構造群を見ます。</p>

            <ContentBox type="example" title="Example 7.3-3 (可換な構造群)">
                <p><InlineMath math="G = U(1)" /> では <InlineMath math="\omega\wedge\omega = 0" /> で、<InlineMath math="\Omega = d\omega" />、<InlineMath math="d\Omega = 0" /> である。曲率形式は閉形式で、構造群が可換ならば、曲率は、ド・ラーム・コホモロジーの類を定める。第8章で、これが第1チャーン類になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ゲージ変換と局所表示</h2>
            <p className="leading-relaxed">切断 <InlineMath math="\sigma : U \to P" /> を1つとると、<InlineMath math="P" /> 上の形式を、<InlineMath math="U" /> 上の形式に引き戻せます。</p>

            <ContentBox type="definition" title="Definition 7.3-3 (ゲージポテンシャルと場の強さ)">
                <p>切断 <InlineMath math="\sigma : U \to P" /> に対し、<InlineMath math="A = \sigma^*\omega" /> を<b>ゲージポテンシャル（gauge potential）</b>、<InlineMath math="F = \sigma^*\Omega" /> を<b>場の強さ（field strength）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-4 (ホップ接続の局所表示)">
                <p><InlineMath math="w = z_2/z_1" /> を座標とする <InlineMath math="U_1 = \{z_1 \ne 0\}" /> の切断 <InlineMath math="\sigma(w) = (1,w)/\sqrt{1+|w|^2}" /> に対し、次を得る。</p>
                <BlockMath math="A = \frac{\bar w\,dw - w\,d\bar w}{2(1+|w|^2)}, \qquad F = \frac{d\bar w\wedge dw}{(1+|w|^2)^2}" />
                <p><InlineMath math="w = u + iv" /> とすると、<InlineMath math="F = 2i\,du\wedge dv/(1+u^2+v^2)^2" /> で、<InlineMath math="\mathbb{C}" /> 上の積分は、<InlineMath math="\displaystyle\int F = 2i\cdot\pi = 2\pi i" /> である（極座標で <InlineMath math="\displaystyle\int_0^\infty\frac{2\pi r\,dr}{(1+r^2)^2} = \pi" />）。</p>
            </ContentBox>
            <p className="leading-relaxed">切断の取り替えによる変化を、ゲージ変換として求めます。</p>

            <ContentBox type="proposition" title="Proposition 7.3-2 (ゲージ変換則と局所構造方程式)">
                <p>(1) <InlineMath math="F = dA + A\wedge A" /> が成り立つ。</p>
                <p>(2) 切断を <InlineMath math="\sigma' = \sigma g" />（<InlineMath math="g : U \to G" />）に取り替えると、次が成り立つ。</p>
                <BlockMath math="A' = g^{-1}Ag + g^{-1}dg, \qquad F' = g^{-1}Fg" />
                <p>(3) <InlineMath math="dF = F\wedge A - A\wedge F" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 引き戻しは外微分とウェッジ積に可換なので、<InlineMath math="\sigma^*\Omega = d\sigma^*\omega + \sigma^*\omega\wedge\sigma^*\omega" /> である。</p>
                <p>(2) <InlineMath math="\sigma' = R_{g(x)}\circ\sigma" /> の微分は、<InlineMath math="d\sigma'(X) = d(R_g)\,d\sigma(X) + (g^{-1}dg(X))^*" /> である（<InlineMath math="g" /> が動く方向が垂直成分）。<InlineMath math="\omega" /> に代入して、<InlineMath math="A'(X) = \mathrm{Ad}_{g^{-1}}A(X) + g^{-1}dg(X)" /> である。<InlineMath math="F'" /> は Theorem 7.3-1 の同変性から従う。</p>
                <p>(3) Theorem 7.3-2 を <InlineMath math="\sigma" /> で引き戻す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、ゲージ変換でホップ接続を変えるを見ます。</p>

            <ContentBox type="example" title="Example 7.3-5 (ゲージ変換でホップ接続を変える)">
                <p>Example 7.3-4 で <InlineMath math="g = e^{i\lambda(w)}" /> とすると、<InlineMath math="A' = A + i\,d\lambda" /> で、<InlineMath math="U(1)" /> が可換なので <InlineMath math="F' = F" /> である。ゲージ変換でポテンシャルは変わるが、場の強さは変わらない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レビ＝チビタ接続との関係</h2>
            <p className="leading-relaxed">付随ベクトル束 <InlineMath math="E = P\times_\rho V" /> の切断 <InlineMath math="s" /> に対し、切断 <InlineMath math="\sigma" /> による局所表現 <InlineMath math="s_\sigma : U \to V" /> の共変微分を、次で定めます（Theorem 7.2-1 (3) の同変写像に水平射影をほどこしたものと同じ）。</p>
            <BlockMath math="\nabla s_\sigma = ds_\sigma + \rho_*(A)\,s_\sigma" />
            <p className="leading-relaxed">ゲージ変換則 <InlineMath math="A' = g^{-1}Ag + g^{-1}dg" /> と <InlineMath math="s_{\sigma'} = \rho(g)^{-1}s_\sigma" /> により、これは、切断の取り方によらず定まります。</p>

            <ContentBox type="proposition" title="Proposition 7.3-3 (リーマン接続の曲率)">
                <p>リーマン多様体 <InlineMath math="(M,g)" /> の正規直交標構 <InlineMath math="(e_1,\ldots,e_n)" /> に対し、<InlineMath math="\displaystyle \nabla e_j = \sum_ie_iA^i{}_j" />（<InlineMath math="A \in \mathfrak{o}(n)" /> 値1次形式）とすると、曲率テンソルは、次で与えられる。</p>
                <BlockMath math="R(X,Y)e_j = \sum_ie_i\,F^i{}_j(X,Y), \qquad F = dA + A\wedge A" />
                <p>つまり、<InlineMath math="A" /> は、<InlineMath math="O(M)" /> 上の接続形式 <InlineMath math="\omega" /> の、この標構による局所表示であり、<InlineMath math="F" /> は、その曲率形式の局所表示である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \nabla_Ye_j = \sum_ie_iA^i{}_j(Y)" /> を <InlineMath math="\nabla_X" /> で微分して、<InlineMath math="\displaystyle \nabla_X\nabla_Ye_j = \sum_k e_k\sum_iA^k{}_i(X)A^i{}_j(Y) + \sum_ie_i\,X(A^i{}_j(Y))" /> である。<InlineMath math="X" /> と <InlineMath math="Y" /> を入れ替えて引き、<InlineMath math="\displaystyle \nabla_{[X,Y]}e_j = \sum_ie_iA^i{}_j([X,Y])" /> を引くと、次を得る。</p>
                <BlockMath math="R(X,Y)e_j = \sum_ie_i\big(dA(X,Y) + (A\wedge A)(X,Y)\big)^i{}_j" />
                <p>計量との両立性（<InlineMath math="\nabla g = 0" />）から、<InlineMath math="A^i{}_j = -A^j{}_i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面 S^2 の曲率を見ます。</p>

            <ContentBox type="example" title={<span>Example 7.3-6 (球面 <InlineMath math="S^2" /> の曲率)</span>}>
                <p>単位球面 <InlineMath math="S^2" /> の標構 <InlineMath math="e_1 = \partial_\theta" />、<InlineMath math="e_2 = \partial_\varphi/\sin\theta" /> では、<InlineMath math="\nabla_{\partial_\varphi}e_1 = \cos\theta\,e_2" /> なので、<InlineMath math="A^2{}_1 = \cos\theta\,d\varphi = -A^1{}_2" /> である。次を得る。</p>
                <BlockMath math="F^2{}_1 = dA^2{}_1 = -\sin\theta\,d\theta\wedge d\varphi" />
                <p><InlineMath math="F^2{}_1(e_1,e_2) = -1" /> なので、<InlineMath math="R(e_1,e_2)e_1 = -e_2" /> で、断面曲率は <InlineMath math="K = \langle R(e_1,e_2)e_2,e_1\rangle = 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">補足を述べます。</p>

            <ContentBox type="remark" title="接続の3つの見方">
                <p>接続には、3つの見方があります。(a) 主束上の接続形式 <InlineMath math="\omega" />（水平分布）、(b) 付随ベクトル束上の共変微分 <InlineMath math="\nabla" />、(c) 局所的には、ゲージポテンシャル <InlineMath math="A" /> です。これらは、Proposition 7.3-2 のゲージ変換則でつながっています。リーマン幾何での曲率 <InlineMath math="R" /> は、<InlineMath math="O(n)" /> 主束の曲率形式を、ベクトル束の言葉で書いたものです。曲率が <InlineMath math="0" /> であることは、水平分布が積分可能であることと同値で、次の §7.4 で、ホロノミーと結びつきます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>接続形式は、<InlineMath math="\omega(\xi^*) = \xi" /> と同変性で定まり、常に存在する（Definition 7.3-1、Proposition 7.3-1）。</li>
                    <li>曲率形式 <InlineMath math="\Omega = d\omega + \omega\wedge\omega" /> は、水平で同変であり、ビアンキ恒等式を満たす（Definition 7.3-2、Theorem 7.3-1、Theorem 7.3-2）。</li>
                    <li>局所では <InlineMath math="F = dA + A\wedge A" /> で、ゲージ変換則 <InlineMath math="A' = g^{-1}Ag + g^{-1}dg" /> に従う（Proposition 7.3-2）。</li>
                    <li>リーマン曲率は、<InlineMath math="O(n)" /> 主束の曲率形式の局所表示である（Proposition 7.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
