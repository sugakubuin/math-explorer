import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_3_2 } from '../figures/Figures';

export default function MinimalSubmanifolds() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">石けん膜は、針金の枠に張られると、面積を最小にする形をとります。数学的には、面積（一般には体積）の臨界点となる部分多様体が極小部分多様体で、その条件は、平均曲率ベクトルが <InlineMath math="0" /> であることです。本節では、体積の第一変分公式を示し、これから、極小部分多様体の基本的な性質と例を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平均曲率ベクトルと体積の第一変分</h2>
            <p className="leading-relaxed"><InlineMath math="M^k \subset \bar M" /> を、はめ込まれた部分多様体とします。<InlineMath math="M" /> の内部にコンパクトな台をもつ、<InlineMath math="M" /> の変分 <InlineMath math="F : (-\varepsilon,\varepsilon)\times M \to \bar M" />（<InlineMath math="F(0,\cdot)" /> は包含写像）を考え、変分ベクトル場を <InlineMath math="V = \partial_sF(0,\cdot)" /> と書きます。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (体積の第一変分公式)">
                <p>変分 <InlineMath math="F_s = F(s,\cdot)" /> による体積 <InlineMath math="\mathrm{vol}(F_s)" /> について、次が成り立つ。</p>
                <BlockMath math="\frac{d}{ds}\Big|_{s=0}\mathrm{vol}(F_s) = -k\int_M\bar g\bigl(\vec H,V\bigr)\,d\mathrm{vol}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g_s = F_s^*\bar g" /> とおく。Lemma 3.2-1 より <InlineMath math="D_s\partial_iF = D_i\partial_sF" /> なので、<InlineMath math="s = 0" /> で <InlineMath math="\partial_sg_s(X,Y) = \bar g(\bar\nabla_XV,Y) + \bar g(X,\bar\nabla_YV)" /> である。体積要素 <InlineMath math="\sqrt{\det g_s}\,dx" /> の微分は、行列式の微分の公式から <InlineMath math="\tfrac12\mathrm{tr}_g(\partial_sg_s)\,d\mathrm{vol}" /> となるので、正規直交基底 <InlineMath math="e_i" /> に対し</p>
                <BlockMath math="\frac{d}{ds}\Big|_{s=0}d\mathrm{vol}_s = \sum_{i=1}^k\bar g(\bar\nabla_{e_i}V,e_i)\,d\mathrm{vol}" />
                <p>である。<InlineMath math="V = V^T + V^\perp" /> と分ける。接成分では <InlineMath math="\sum\bar g(\bar\nabla_{e_i}V^T,e_i) = \sum g(\nabla_{e_i}V^T,e_i) = \mathrm{div}\,V^T" /> （<InlineMath math="M" /> の発散）で、<InlineMath math="V^T" /> のコンパクト台より、発散定理（§2.4）で、積分は <InlineMath math="0" /> である。法成分では、<InlineMath math="\bar g(V^\perp,e_i) = 0" /> を微分して <InlineMath math="\bar g(\bar\nabla_{e_i}V^\perp,e_i) = -\bar g(V^\perp,\bar\nabla_{e_i}e_i) = -\bar g(V,\mathrm{II}(e_i,e_i))" /> なので、和は <InlineMath math="-k\,\bar g(V,\vec H)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">公式から、体積の臨界点は、平均曲率ベクトルが <InlineMath math="0" /> の部分多様体です。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (極小部分多様体)">
                <p>平均曲率ベクトルが <InlineMath math="\vec H = 0" /> の部分多様体を<b>極小部分多様体（minimal submanifold）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (全測地的部分多様体)">
                <p>全測地的部分多様体は <InlineMath math="\mathrm{II} = 0" /> なので、極小である（Definition 6.1-3）。たとえば、<InlineMath math="\mathbb{R}^N" /> の線型部分空間や、<InlineMath math="S^N" /> の大球面である。球面 <InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> は <InlineMath math="\vec H = -p \ne 0" /> なので、極小でない。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、極小性と臨界点を述べます。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (極小性と臨界点)">
                <p>部分多様体が、内部にコンパクトな台をもつすべての変分に対し、体積の臨界点であることは、極小であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>極小ならば、Proposition 6.3-1 の右辺が <InlineMath math="0" /> である。逆に、臨界点とする。<InlineMath math="V = \varphi\vec H" />（<InlineMath math="\varphi \ge 0" /> はコンパクトな台をもつ滑らかな関数）を変分ベクトル場とする変分（たとえば <InlineMath math="F(s,x) = \exp_x(sV(x))" />）をとると、<InlineMath math="0 = -k\int\varphi|\vec H|^2d\mathrm{vol}" /> で、<InlineMath math="\varphi" /> は任意なので <InlineMath math="\vec H = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極小部分多様体の性質</h2>
            <p className="leading-relaxed">ユークリッド空間の部分多様体では、座標関数のラプラシアンが、平均曲率ベクトルを与えます。</p>

            <ContentBox type="proposition" title="Proposition 6.3-2 (座標関数のラプラシアン)">
                <p><InlineMath math="M^k \subset \mathbb{R}^N" /> の座標関数 <InlineMath math="x = (x^1,\ldots,x^N)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\Delta_Mx = k\,\vec H" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>関数 <InlineMath math="x^a" /> のヘッセ行列は、<InlineMath math="\mathrm{Hess}\,x^a(X,Y) = X(Yx^a) - (\nabla_XY)x^a = \bigl(D_XY - \nabla_XY\bigr)^a = \mathrm{II}(X,Y)^a" /> である。トレースをとって <InlineMath math="\Delta_Mx^a = \sum\mathrm{II}(e_i,e_i)^a = k\vec H^a" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、閉極小部分多様体は存在しないを述べます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (閉極小部分多様体は存在しない)">
                <p><InlineMath math="\mathbb{R}^N" /> には、<InlineMath math="k \ge 1" /> 次元のコンパクトで境界のない極小部分多様体は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> が、そのようなものとして、連結としてよい。Proposition 6.3-2 より <InlineMath math="\Delta_Mx^a = 0" /> である。発散定理（§2.4）より <InlineMath math="\displaystyle \int_M|\nabla x^a|^2d\mathrm{vol} = -\int_Mx^a\Delta_Mx^a\,d\mathrm{vol} = 0" /> なので、<InlineMath math="x^a" /> は定数で、すべての座標が定数となる。これは、<InlineMath math="M" /> が1点になることを意味し、<InlineMath math="k \ge 1" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、2次元の場合を調べます。主曲率の和が <InlineMath math="0" /> になるので、曲率の符号が決まります。</p>

            <ContentBox type="proposition" title="Proposition 6.3-3 (極小曲面のガウス曲率)">
                <p><InlineMath math="\mathbb{R}^3" /> の極小曲面のガウス曲率は、すべての点で <InlineMath math="0" /> 以下で、<InlineMath math="K = 0" /> となる点では、その点で <InlineMath math="\mathrm{II} = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正規直交基底 <InlineMath math="e_1,e_2" /> で <InlineMath math="h = h(\cdot,\cdot)" /> とおく。<InlineMath math="\vec H = 0" /> より <InlineMath math="h_{11} + h_{22} = 0" /> である。Corollary 6.2-1 より <InlineMath math="K = h_{11}h_{22} - h_{12}^2 = -h_{11}^2 - h_{12}^2 \le 0" /> で、等号は <InlineMath math="h_{11} = h_{12} = 0" />（したがって <InlineMath math="h_{22} = 0" />）のときである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極小部分多様体の例</h2>
            <p className="leading-relaxed">具体的な例として、懸垂面（カテノイド）とクリフォードトーラスを調べます。</p>

            <ContentBox type="example" title="Example 6.3-2 (カテノイド)">
                <p><InlineMath math="\mathbb{R}^3" /> の回転面 <InlineMath math="X(z,\phi) = (r(z)\cos\phi,\ r(z)\sin\phi,\ z)" /> を考える。単位法ベクトルは <InlineMath math="\nu = (\cos\phi,\sin\phi,-r')/w" />（<InlineMath math="w = \sqrt{1+r'^2}" />）である。計量は <InlineMath math="g_{zz} = w^2" />、<InlineMath math="g_{\phi\phi} = r^2" />、<InlineMath math="g_{z\phi} = 0" /> で、<InlineMath math="h_{ij} = \langle\partial_i\partial_jX,\nu\rangle" /> は、<InlineMath math="h_{zz} = r''/w" />、<InlineMath math="h_{\phi\phi} = -r/w" />、<InlineMath math="h_{z\phi} = 0" /> である。</p>
                <BlockMath math="2\vec H = \Bigl(\frac{h_{zz}}{g_{zz}} + \frac{h_{\phi\phi}}{g_{\phi\phi}}\Bigr)\nu = \Bigl(\frac{r''}{w^3} - \frac{1}{rw}\Bigr)\nu" />
                <p>よって、極小であることは <InlineMath math="rr'' = 1 + r'^2" /> と同値で、<InlineMath math="r(z) = a\cosh(z/a)" /> がその解である（<InlineMath math="rr'' = \cosh^2(z/a) = 1 + \sinh^2(z/a)" />）。この曲面を<b>カテノイド（catenoid）</b>という。主曲率は <InlineMath math="\pm1/(a\cosh^2(z/a))" /> で、<InlineMath math="K = -1/(a^2\cosh^4(z/a)) < 0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>カテノイド。</>}>
                <Fig6_3_2 />
            </Figure>

            <p className="leading-relaxed">つぎに、別の極小曲面の例を見ます。</p>

            <ContentBox type="example" title="Example 6.3-3 (クリフォードトーラス)">
                <p><InlineMath math="S^3 \subset \mathbb{R}^4" /> の曲面 <InlineMath math="T = \{(\cos\alpha,\sin\alpha,\cos\beta,\sin\beta)/\sqrt2\}" /> を考える。<InlineMath math="X_\alpha = (-\sin\alpha,\cos\alpha,0,0)/\sqrt2" />、<InlineMath math="X_\beta = (0,0,-\sin\beta,\cos\beta)/\sqrt2" /> は直交し、長さは <InlineMath math="1/\sqrt2" /> である。<InlineMath math="\nu = (\cos\alpha,\sin\alpha,-\cos\beta,-\sin\beta)/\sqrt2" /> は、<InlineMath math="S^3" /> の接ベクトルで <InlineMath math="T" /> に直交する単位ベクトルである。<InlineMath math="S^3" /> の中での第二基本形式は、<InlineMath math="\nu \perp X" /> なので <InlineMath math="h_{ij} = \langle\partial_i\partial_jX,\nu\rangle" /> と書け（<InlineMath math="S^3" /> の接続は <InlineMath math="D_XY + \langle X,Y\rangle X" /> で、<InlineMath math="\nu" /> との内積は変わらない）、<InlineMath math="h_{\alpha\alpha} = -1/2" />、<InlineMath math="h_{\beta\beta} = 1/2" />、<InlineMath math="h_{\alpha\beta} = 0" /> である。</p>
                <BlockMath math="\sum_i\frac{h_{ii}}{g_{ii}} = \frac{-1/2}{1/2} + \frac{1/2}{1/2} = 0" />
                <p>よって <InlineMath math="T" /> は、<InlineMath math="S^3" /> の極小曲面である。<InlineMath math="e_\alpha = \sqrt2X_\alpha" />、<InlineMath math="e_\beta = \sqrt2X_\beta" /> に対し <InlineMath math="h(e_\alpha,e_\alpha) = -1" />、<InlineMath math="h(e_\beta,e_\beta) = 1" /> なので、Corollary 6.2-1 により、<InlineMath math="K = 1 + (-1)(1) - 0 = 0" /> で、平坦である。これは、Theorem 6.3-1 の <InlineMath math="\mathbb{R}^N" /> を <InlineMath math="S^N" /> に変えると、閉極小部分多様体が存在することの例である。</p>
            </ContentBox>
            <p className="leading-relaxed">極小性と最小性の違いについて、補足します。</p>

            <ContentBox type="remark" title="極小と面積最小">
                <p>面積を最小にする曲面は、極小曲面ですが、逆は成り立ちません。たとえば、カテノイドの十分長い部分は、同じ境界をもつ、2枚の円板の和より面積が大きくなり、面積を最小にしません。極小曲面が局所的に面積を最小にするかどうかは、体積の第二変分（指数形式に対応する、ヤコビ作用素）で決まります。また、与えられた閉曲線を境界にもつ面積最小の曲面が存在するか（プラトー問題）という問題は、極小曲面論の出発点で、ダグラスとラドーによって解かれました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>体積の第一変分は <InlineMath math="-k\int\bar g(\vec H,V)" /> で、臨界点は <InlineMath math="\vec H = 0" /> の極小部分多様体である（Proposition 6.3-1、Corollary 6.3-1）。</li>
                    <li><InlineMath math="\Delta_Mx = k\vec H" /> より、<InlineMath math="\mathbb{R}^N" /> に閉極小部分多様体はない（Proposition 6.3-2、Theorem 6.3-1）。</li>
                    <li><InlineMath math="\mathbb{R}^3" /> の極小曲面では <InlineMath math="K \le 0" /> である（Proposition 6.3-3）。</li>
                    <li>カテノイドと、<InlineMath math="S^3" /> のクリフォードトーラスは、極小曲面の例である（Example 6.3-2、Example 6.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
