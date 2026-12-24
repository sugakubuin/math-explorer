import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConformalChangeScalarCurvature() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">角度を保つ変換（共形変換）で、リーマン計量を動かすと、曲率はどう変わるでしょうか。2 次元の曲面では、計量を <InlineMath math="e^{2\varphi}" /> 倍すると、ガウス曲率が、<InlineMath math="K \mapsto e^{-2\varphi}(K - \Delta\varphi)" /> と変わります。平らな平面の計量を、ステレオ射影の逆写像で引き戻した計量が、単位球面の曲率 <InlineMath math="1" /> をもつことは、この公式から確かめられます。この節では、この公式を、一般の次元 <InlineMath math="n \ge 3" /> に拡張します。</p>

            <p className="leading-relaxed">主な結果は、スカラー曲率の変換公式です。<InlineMath math="g" /> に共形的な計量 <InlineMath math="\tilde g = u^{4/(n-2)}g" /> のスカラー曲率が、<InlineMath math="u" /> に関する線形の楕円型作用素 <InlineMath math="-a_n\Delta + s" />（共形ラプラシアン）で表されます。この公式は、次の節以降のヤマベ問題（スカラー曲率が定数の共形計量を探す問題）の出発点です。以下、<InlineMath math="(M, g)" /> は <InlineMath math="n \ge 3" /> 次元のリーマン多様体、<InlineMath math="\Delta = \mathrm{div}\,\mathrm{grad}" />、<InlineMath math="s" /> はスカラー曲率です。曲率の符号は、4-7 微分幾何II に従います。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共形計量の曲率</h2>

            <p className="leading-relaxed">共形計量（4-7 微分幾何II の Definition 1.1-3）<InlineMath math="\tilde g = e^{2\varphi}g" /> のレビ＝チビタ接続を、まず求めます。</p>

            <ContentBox type="lemma" title="Lemma 5.1-1 (共形変換でのレビ＝チビタ接続)">
                <p><InlineMath math="\varphi \in C^\infty(M)" /> に対し、<InlineMath math="\tilde g = e^{2\varphi}g" /> のレビ＝チビタ接続 <InlineMath math="\tilde\nabla" /> は、次で与えられる。</p>
                <BlockMath math="\tilde\nabla_XY = \nabla_XY + X(\varphi)Y + Y(\varphi)X - g(X, Y)\nabla\varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="\nabla'_XY" /> とおく。<InlineMath math="\nabla'" /> は接続で、ねじれがない（<InlineMath math="X(\varphi)Y + Y(\varphi)X - g(X, Y)\nabla\varphi" /> は <InlineMath math="X, Y" /> について対称）。<InlineMath math="\tilde g" /> に関して計量的であることを示す。<InlineMath math="Z(\tilde g(X, Y)) = e^{2\varphi}\bigl(2\varphi_Zg(X, Y) + g(\nabla_ZX, Y) + g(X, \nabla_ZY)\bigr)" /> である。一方、<InlineMath math="\tilde g(\nabla'_ZX, Y) = e^{2\varphi}\bigl(g(\nabla_ZX, Y) + \varphi_Zg(X, Y) + \varphi_Xg(Z, Y) - g(Z, X)\varphi_Y\bigr)" />、<InlineMath math="\tilde g(X, \nabla'_ZY) = e^{2\varphi}\bigl(g(X, \nabla_ZY) + \varphi_Zg(X, Y) + \varphi_Yg(Z, X) - g(Z, Y)\varphi_X\bigr)" /> で、2 つを足すと、<InlineMath math="\varphi_Xg(Z, Y)" /> などの項が打ち消し合い、<InlineMath math="Z(\tilde g(X, Y))" /> と一致する。リーマン幾何学の基本定理（4-7 微分幾何II の Theorem 2.2-1）の一意性により、<InlineMath math="\nabla' = \tilde\nabla" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">簡単な例として、平面の計量を共形変換して、接続の変化を調べます。</p>

            <ContentBox type="example" title="Example 5.1-1 (平面の共形変換)">
                <p><InlineMath math="M = \mathbb{R}^2" />（<InlineMath math="g = dx^2 + dy^2" />、<InlineMath math="\nabla" /> は平坦）に、<InlineMath math="\varphi = \log\dfrac{2}{1 + x^2 + y^2}" /> をとる。<InlineMath math="\varphi_x = -\dfrac{2x}{1 + x^2 + y^2}" />、<InlineMath math="\varphi_y = -\dfrac{2y}{1 + x^2 + y^2}" /> で、点 <InlineMath math="(1, 0)" /> では、<InlineMath math="\varphi_x = -1" />、<InlineMath math="\varphi_y = 0" /> である。Lemma 5.1-1 により、<InlineMath math="\tilde\nabla_{\partial_x}\partial_x = 2\varphi_x\partial_x - \nabla\varphi = (2\varphi_x - \varphi_x)\partial_x - \varphi_y\partial_y = -\partial_x" /> である（クリストッフェル記号 <InlineMath math="\tilde\Gamma_{xx}^x = -1" />）。同様に、<InlineMath math="\tilde\nabla_{\partial_x}\partial_y = \varphi_x\partial_y + \varphi_y\partial_x = -\partial_y" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">共形計量の曲率は、この接続の差テンソルから計算します。接続の差 <InlineMath math="A = \tilde\nabla - \nabla" /> に対し、曲率の差は、次の等式で表されます。</p>

            <ContentBox type="lemma" title="Lemma 5.1-2 (曲率の差)">
                <p><InlineMath math="A(X, Y) = \tilde\nabla_XY - \nabla_XY" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\tilde R(X, Y)Z = R(X, Y)Z &+ (\nabla_XA)(Y, Z) - (\nabla_YA)(X, Z) \\ &+ A\bigl(X, A(Y, Z)\bigr) - A\bigl(Y, A(X, Z)\bigr)\end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tilde\nabla_X\tilde\nabla_YZ = \tilde\nabla_X(\nabla_YZ + A(Y, Z)) = \nabla_X\nabla_YZ + A(X, \nabla_YZ) + \nabla_X(A(Y, Z)) + A(X, A(Y, Z))" /> で、<InlineMath math="\nabla_X(A(Y, Z)) = (\nabla_XA)(Y, Z) + A(\nabla_XY, Z) + A(Y, \nabla_XZ)" /> である。<InlineMath math="X" /> と <InlineMath math="Y" /> を入れ替えて引き、<InlineMath math="\tilde\nabla_{[X, Y]}Z = \nabla_{[X, Y]}Z + A([X, Y], Z)" /> を引くと、<InlineMath math="A(X, \nabla_YZ) + A(Y, \nabla_XZ)" /> の項は打ち消し合い、<InlineMath math="A(\nabla_XY - \nabla_YX - [X, Y], Z) = 0" />（ねじれがない）なので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題を使って、リッチテンソルとスカラー曲率を計算します。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (共形変換でのリッチ曲率とスカラー曲率)">
                <p><InlineMath math="\tilde g = e^{2\varphi}g" /> に対し、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\widetilde{\mathrm{Ric}} = \mathrm{Ric} &- (n-2)\bigl(\nabla^2\varphi - d\varphi \otimes d\varphi\bigr) \\ &- \bigl(\Delta\varphi + (n-2)|\nabla\varphi|^2\bigr)g\end{aligned}" />
                <BlockMath math="\tilde s = e^{-2\varphi}\Bigl(s - 2(n-1)\Delta\varphi - (n-2)(n-1)|\nabla\varphi|^2\Bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 5.1-1 から <InlineMath math="A(X, Y) = \varphi_XY + \varphi_YX - g(X, Y)\nabla\varphi" />（<InlineMath math="\varphi_X = X(\varphi)" />）で、<InlineMath math="(\nabla_XA)(Y, Z) = \nabla^2\varphi(X, Y)Z + \nabla^2\varphi(X, Z)Y - g(Y, Z)\nabla_X\nabla\varphi" /> である。リッチテンソルは、<InlineMath math="X \mapsto R(X, Y)Z" /> のトレースなので、Lemma 5.1-2 のトレースを、4 つの項について計算する。正規直交基底 <InlineMath math="\{e_i\}" /> で、次を得る。</p>
                <p>(1) <InlineMath math="\displaystyle \sum_i\langle(\nabla_{e_i}A)(Y, Z), e_i\rangle = 2\nabla^2\varphi(Y, Z) - g(Y, Z)\Delta\varphi" />。</p>
                <p>(2) <InlineMath math="\displaystyle \sum_i\langle(\nabla_YA)(e_i, Z), e_i\rangle = n\nabla^2\varphi(Y, Z)" />。</p>
                <p>(3) <InlineMath math="\displaystyle \sum_i\langle A(e_i, A(Y, Z)), e_i\rangle = n\,d\varphi(A(Y, Z)) = n\bigl(2\varphi_Y\varphi_Z - g(Y, Z)|\nabla\varphi|^2\bigr)" />。</p>
                <p>(4) <InlineMath math="\displaystyle \sum_i\langle A(Y, A(e_i, Z)), e_i\rangle = (n+2)\varphi_Y\varphi_Z - 2g(Y, Z)|\nabla\varphi|^2" />。</p>
                <p><InlineMath math="\widetilde{\mathrm{Ric}} - \mathrm{Ric} = (1) - (2) + (3) - (4)" /> を整理すると、<InlineMath math="-(n-2)\nabla^2\varphi + (n-2)d\varphi \otimes d\varphi - \Delta\varphi\,g - (n-2)|\nabla\varphi|^2g" /> となり、1 つ目の式を得る。スカラー曲率は <InlineMath math="\tilde s = \tilde g^{ij}\widetilde{\mathrm{Ric}}_{ij} = e^{-2\varphi}g^{ij}\widetilde{\mathrm{Ric}}_{ij}" /> なので、<InlineMath math="g" /> でトレースをとり、<InlineMath math="\mathrm{tr}\,\nabla^2\varphi = \Delta\varphi" />、<InlineMath math="\mathrm{tr}(d\varphi \otimes d\varphi) = |\nabla\varphi|^2" />、<InlineMath math="\mathrm{tr}\,g = n" /> を使うと、<InlineMath math="\tilde s = e^{-2\varphi}\bigl(s - (n-2)\Delta\varphi + (n-2)|\nabla\varphi|^2 - n\Delta\varphi - n(n-2)|\nabla\varphi|^2\bigr)" /> で、2 つ目の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 次元では、<InlineMath math="\widetilde{\mathrm{Ric}}" /> の式の <InlineMath math="(n-2)" /> の項が消えて、ガウス曲率の変換則になります。球面と双曲平面で、公式を確かめましょう。</p>

            <ContentBox type="example" title="Example 5.1-2 (2 次元の共形変換)">
                <p><InlineMath math="n = 2" /> では、<InlineMath math="s = 2K" /> で、Theorem 5.1-1 は <InlineMath math="\tilde K = e^{-2\varphi}(K - \Delta\varphi)" /> となる。平面 <InlineMath math="\mathbb{R}^2" />（<InlineMath math="K = 0" />）で、<InlineMath math="\varphi = \log\dfrac{2}{1 + r^2}" /> をとると、<InlineMath math="\Delta\log(1 + r^2) = \dfrac{4}{(1 + r^2)^2}" /> なので、<InlineMath math="\Delta\varphi = -\dfrac{4}{(1 + r^2)^2}" /> で、<InlineMath math="\tilde K = \dfrac{(1 + r^2)^2}{4}\cdot\dfrac{4}{(1 + r^2)^2} = 1" /> である。これが、ステレオ射影による単位球面の計量である。</p>
                <p>単位円板 <InlineMath math="\{r < 1\}" /> で、<InlineMath math="\varphi = \log\dfrac{2}{1 - r^2}" /> をとると、<InlineMath math="\Delta\log(1 - r^2) = -\dfrac{4}{(1 - r^2)^2}" /> なので、<InlineMath math="\Delta\varphi = \dfrac{4}{(1 - r^2)^2}" />、<InlineMath math="\tilde K = -\dfrac{(1 - r^2)^2}{4}\cdot\dfrac{4}{(1 - r^2)^2} = -1" /> で、ポアンカレ円板の計量である。</p>
            </ContentBox>

            <p className="leading-relaxed">共形因子を、<InlineMath math="u" /> のべき乗にとると、スカラー曲率が、<InlineMath math="u" /> の線形作用素で表せます。</p>

            <ContentBox type="corollary" title="Corollary 5.1-1 (スカラー曲率の変換公式)">
                <p><InlineMath math="n \ge 3" />、<InlineMath math="\tilde g = u^{4/(n-2)}g" />（<InlineMath math="u > 0" />）とすると、次が成り立つ。</p>
                <BlockMath math="\tilde s = u^{-\frac{n+2}{n-2}}\bigl(-a_n\Delta u + s\,u\bigr), \qquad a_n = \frac{4(n-1)}{n-2}" />
                <p>ここで、<InlineMath math="a_n" /> は次元だけで決まる定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi = \dfrac{2}{n-2}\log u" /> とおく。<InlineMath math="\nabla\varphi = \dfrac{2}{n-2}\dfrac{\nabla u}{u}" />、<InlineMath math="\Delta\varphi = \dfrac{2}{n-2}\Bigl(\dfrac{\Delta u}{u} - \dfrac{|\nabla u|^2}{u^2}\Bigr)" />、<InlineMath math="|\nabla\varphi|^2 = \dfrac{4}{(n-2)^2}\dfrac{|\nabla u|^2}{u^2}" /> である。Theorem 5.1-1 に代入すると、<InlineMath math="|\nabla u|^2/u^2" /> の項は、<InlineMath math="\dfrac{4(n-1)}{n-2} - \dfrac{4(n-1)}{n-2} = 0" /> で打ち消し合い、<InlineMath math="\tilde s = u^{-4/(n-2)}\bigl(s - a_n\dfrac{\Delta u}{u}\bigr)" /> となる。<InlineMath math="u^{-4/(n-2)}\cdot u^{-1} = u^{-(n+2)/(n-2)}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面のスカラー曲率を、変換公式から実際に計算してみましょう。</p>

            <ContentBox type="example" title="Example 5.1-3 (球面のスカラー曲率)">
                <p><InlineMath math="\mathbb{R}^n" />（<InlineMath math="s = 0" />）で、<InlineMath math="u(x) = \Bigl(\dfrac{2}{1 + |x|^2}\Bigr)^{(n-2)/2}" /> とすると、<InlineMath math="\tilde g = u^{4/(n-2)}\delta = \dfrac{4}{(1 + |x|^2)^2}\delta" /> は、ステレオ射影で単位球面 <InlineMath math="S^n" /> の計量である。Corollary 5.1-1 から、<InlineMath math="\tilde s = -a_nu^{-(n+2)/(n-2)}\Delta u" /> で、これを <InlineMath math="n = 3, 4, 5" /> で計算すると、<InlineMath math="\tilde s = 6, 12, 20" />、すなわち <InlineMath math="n(n-1)" /> となり、単位球面のスカラー曲率に一致する。</p>
                <p>また、定数 <InlineMath math="u = c > 0" /> のとき、<InlineMath math="\tilde g = c^{4/(n-2)}g" /> で、<InlineMath math="\tilde s = c^{-4/(n-2)}s" /> である。計量を <InlineMath math="\lambda^2" /> 倍すると、スカラー曲率は <InlineMath math="\lambda^{-2}" /> 倍になる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共形ラプラシアン</h2>

            <p className="leading-relaxed">定理 5.1-1 の作用素 <InlineMath math="L = -a_n\Delta + s" /> は、共形変換に関して、きれいに変換します。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (共形ラプラシアン)">
                <p><InlineMath math="n \ge 3" /> 次元のリーマン多様体 <InlineMath math="(M, g)" /> に対し、次の作用素を<b>共形ラプラシアン（conformal Laplacian）</b>という。</p>
                <BlockMath math="L_g = -a_n\Delta_g + s_g, \qquad a_n = \frac{4(n-1)}{n-2}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 (球面の共形ラプラシアン)">
                <p>単位球面 <InlineMath math="S^3" /> では、<InlineMath math="a_3 = 8" />、<InlineMath math="s = 6" /> で、固有値 <InlineMath math="\lambda" />（<InlineMath math="-\Delta\varphi = \lambda\varphi" />）の固有関数に対し、<InlineMath math="L" /> の固有値は <InlineMath math="8\lambda + 6" /> である。<InlineMath math="S^3" /> の固有値は <InlineMath math="\lambda = 0, 3, 8, \ldots" />（Proposition 2.2-2）なので、<InlineMath math="L" /> の固有値は <InlineMath math="6, 30, 70, \ldots" /> で、すべて正である。一般に、<InlineMath math="S^n" /> では、<InlineMath math="L" /> の固有値は <InlineMath math="a_nl(l + n - 1) + n(n-1) > 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">共形ラプラシアンは、共形変換に対して、次のように共変に変換します。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (共形ラプラシアンの共変性)">
                <p><InlineMath math="\tilde g = u^{4/(n-2)}g" /> のとき、すべての <InlineMath math="v \in C^\infty(M)" /> について、次が成り立つ。</p>
                <BlockMath math="L_{\tilde g}(v) = u^{-\frac{n+2}{n-2}}L_g(uv)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="\tilde g = e^{2\varphi}g" /> のラプラシアンを求める。<InlineMath math="\sqrt{\det\tilde g} = e^{n\varphi}\sqrt{\det g}" />、<InlineMath math="\tilde g^{ij} = e^{-2\varphi}g^{ij}" /> なので、<InlineMath math="\Delta_{\tilde g}v = e^{-n\varphi}\dfrac{1}{\sqrt{g}}\partial_i\bigl(e^{(n-2)\varphi}\sqrt{g}g^{ij}\partial_jv\bigr) = e^{-2\varphi}\bigl(\Delta_gv + (n-2)\langle\nabla\varphi, \nabla v\rangle\bigr)" /> である。<InlineMath math="e^{2\varphi} = u^{4/(n-2)}" />、<InlineMath math="(n-2)\nabla\varphi = 2\nabla u/u" /> を代入すると、<InlineMath math="\Delta_{\tilde g}v = u^{-4/(n-2)}\bigl(\Delta_gv + 2\langle\nabla u, \nabla v\rangle/u\bigr)" /> である。</p>
                <p>したがって、<InlineMath math="L_{\tilde g}(v) = -a_nu^{-4/(n-2)}\Bigl(\Delta v + \dfrac{2\langle\nabla u, \nabla v\rangle}{u}\Bigr) + u^{-(n+2)/(n-2)}\bigl(-a_n\Delta u + su\bigr)v" /> である。一方、<InlineMath math="L_g(uv) = -a_n(u\Delta v + 2\langle\nabla u, \nabla v\rangle + v\Delta u) + suv" /> で、<InlineMath math="u^{-4/(n-2)} = u^{-(n+2)/(n-2)}\cdot u" /> に注意すると、両者の <InlineMath math="u^{-(n+2)/(n-2)}" /> の係数が、<InlineMath math="-a_nu\Delta v - 2a_n\langle\nabla u, \nabla v\rangle - a_nv\Delta u + suv" /> で一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">共形変換の公式を、調和関数の場合に確かめてみましょう。</p>

            <ContentBox type="example" title="Example 5.1-5 (調和関数による共形変換)">
                <p><InlineMath math="M = \mathbb{R}^3" />（<InlineMath math="s = 0" />）で、<InlineMath math="u = 1 + x_1" />（<InlineMath math="x_1 > -1" />）とすると、<InlineMath math="\Delta u = 0" /> である。<InlineMath math="v = 1" /> に Proposition 5.1-1 を使うと、<InlineMath math="\tilde s = L_{\tilde g}(1) = u^{-5}L_g(u) = u^{-5}(-8\Delta u) = 0" /> である。Theorem 5.1-1 で直接確かめると、<InlineMath math="\varphi = 2\log u" /> から、<InlineMath math="\Delta\varphi = 2\Bigl(\dfrac{\Delta u}{u} - \dfrac{|\nabla u|^2}{u^2}\Bigr) = -\dfrac{2}{u^2}" />、<InlineMath math="|\nabla\varphi|^2 = \dfrac{4}{u^2}" /> で、<InlineMath math="\tilde s = u^{-4}\Bigl(0 - 2\cdot2\cdot\bigl(-\dfrac{2}{u^2}\bigr) - 1\cdot2\cdot\dfrac{4}{u^2}\Bigr) = u^{-4}\Bigl(\dfrac{8}{u^2} - \dfrac{8}{u^2}\Bigr) = 0" /> で、一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">共形変換の理論は、次の節で、スカラー曲率が定数の計量を探す問題に応用されます。</p>

            <ContentBox type="remark" title="ワイル・テンソルと共形平坦性">
                <p>共形変換で変化しない曲率の量として、ワイル・テンソル <InlineMath math="W" />（リーマン曲率テンソルから、リッチテンソルの寄与を引いたもの）があります。<InlineMath math="n = 3" /> では <InlineMath math="W = 0" /> で、<InlineMath math="n \ge 4" /> では、計量が局所的に平坦な計量に共形的である（共形平坦）ことと、<InlineMath math="W = 0" /> が同値です。球面は、ステレオ射影により、平坦な空間に共形的なので、共形平坦です。</p>
                <p><InlineMath math="n = 2" /> では、すべての計量が局所的に共形平坦（等温座標の存在）で、共形類のモジュライが、タイヒミュラー空間です。<InlineMath math="n \ge 3" /> では、共形類の中のスカラー曲率が定数の代表元を探す問題が、ヤマベ問題です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、共形変換でのレビ＝チビタ接続、リッチテンソル、スカラー曲率の変換則を導き、共形ラプラシアンの共変性を示しました。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>共形計量 <InlineMath math="\tilde g = e^{2\varphi}g" /> のレビ＝チビタ接続は <InlineMath math="\tilde\nabla_XY = \nabla_XY + \varphi_XY + \varphi_YX - g(X, Y)\nabla\varphi" /> である。</li>
                    <li>スカラー曲率は <InlineMath math="\tilde s = e^{-2\varphi}(s - 2(n-1)\Delta\varphi - (n-2)(n-1)|\nabla\varphi|^2)" /> で、<InlineMath math="\tilde g = u^{4/(n-2)}g" /> では <InlineMath math="\tilde s = u^{-(n+2)/(n-2)}(-a_n\Delta u + su)" />、<InlineMath math="a_n = 4(n-1)/(n-2)" /> である。</li>
                    <li>共形ラプラシアン <InlineMath math="L_g = -a_n\Delta + s" /> は、<InlineMath math="L_{\tilde g}v = u^{-(n+2)/(n-2)}L_g(uv)" /> と共変である。</li>
                    <li><InlineMath math="n = 2" /> では <InlineMath math="\tilde K = e^{-2\varphi}(K - \Delta\varphi)" /> で、平面から球面と双曲平面の計量が得られる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
