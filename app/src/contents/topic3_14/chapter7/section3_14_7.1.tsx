import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function GeodesicCurvatureAndAngleExcess() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                測地線は、曲面の中で曲がっていない曲線でした。一般の曲線が、曲面の中でどれだけ曲がっているかを測る量が、測地曲率です。この節では、測地曲率を定義して、測地線の特徴づけと、座標を用いた計算公式（リウヴィルの公式）を与えます。さらに、測地線で囲まれた三角形の内角の和が、<InlineMath math="\pi" /> からずれる量（角の余剰）を考え、球面でのジラールの定理を示します。以下、曲面 <InlineMath math="S" /> には、単位法ベクトル <InlineMath math="N" />（向き）が 1 つ選ばれているとします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測地曲率</h2>

            <p className="leading-relaxed">
                弧長パラメータ付きの曲線 <InlineMath math="\gamma(s)" /> の加速度 <InlineMath math="\gamma''" /> は、<InlineMath math="\gamma'" /> に直交します。したがって、<InlineMath math="N" /> と、曲面の中で <InlineMath math="\gamma'" /> に直交する接ベクトル <InlineMath math="N \times \gamma'" /> の 2 つの成分に、分解できます。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (測地曲率)">
                <p>曲面 <InlineMath math="S" /> 上の弧長パラメータ付き曲線 <InlineMath math="\gamma(s)" /> に対し、</p>
                <BlockMath math="\gamma'' = k_g\,(N \times \gamma') + k_n\,N" />
                <p>で定まる <InlineMath math="k_g = \langle \gamma'', N \times \gamma' \rangle" /> を、<b>測地曲率（geodesic curvature）</b>という。<InlineMath math="k_n = \langle \gamma'', N \rangle" /> は、法曲率（Theorem 4.4-1）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (平面の円と球面の緯線)">
                <p>平面（<InlineMath math="N = e_z" />）の、半径 <InlineMath math="a" /> の反時計回りの円では、<InlineMath math="\gamma'' " /> は中心を向き、<InlineMath math="N \times \gamma'" /> も中心を向くから、<InlineMath math="k_g = 1/a" /> である。球面（半径 <InlineMath math="r" />、外向きの <InlineMath math="N" />）の、緯線 <InlineMath math="\theta = \theta_0" />（東向き）では、<InlineMath math="\gamma'' = -\dfrac{1}{r\sin\theta_0}e_\rho" />、<InlineMath math="N \times \gamma' = \sin\theta_0\,e_z - \cos\theta_0\,e_\rho" />（<InlineMath math="e_\rho = (\cos\varphi, \sin\varphi, 0)" />）であるから、</p>
                <BlockMath math="k_g = \frac{\cot\theta_0}{r}, \qquad k_n = -\frac{1}{r}" />
                <p>である。赤道（<InlineMath math="\theta_0 = \pi/2" />）では <InlineMath math="k_g = 0" /> で、大円であることと整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                測地線は、測地曲率が <InlineMath math="0" /> の曲線として、特徴づけられます。また、<InlineMath math="k_g" /> と <InlineMath math="k_n" /> は、空間曲線としての曲率 <InlineMath math="\kappa" /> を、直交する 2 成分に分けたものです。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (測地線の特徴づけ)">
                <p>弧長パラメータ付き曲線 <InlineMath math="\gamma" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\gamma" /> が測地線であることと、<InlineMath math="k_g \equiv 0" /> は同値である。</p>
                <p>(2) <InlineMath math="\gamma" /> の空間曲線としての曲率を <InlineMath math="\kappa" /> とすると、<InlineMath math="\kappa^2 = k_g^2 + k_n^2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{\gamma', N \times \gamma', N\}" /> は、正規直交基底で、<InlineMath math="\langle \gamma'', \gamma' \rangle = 0" /> である。(1) <InlineMath math="\gamma''" /> の接成分は <InlineMath math="k_g(N \times \gamma')" /> で、これが <InlineMath math="0" /> であることは、<InlineMath math="D\gamma'/ds = 0" /> と同値である。(2) <InlineMath math="\kappa^2 = |\gamma''|^2 = k_g^2 + k_n^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.1-2 (緯線の曲率の分解)">
                <p>球面の緯線（Example 7.1-1）では、<InlineMath math="\kappa = 1/(r\sin\theta_0)" /> で、<InlineMath math="k_g^2 + k_n^2 = \dfrac{\cos^2\theta_0}{r^2\sin^2\theta_0} + \dfrac{1}{r^2} = \dfrac{1}{r^2\sin^2\theta_0}" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                座標が直交しているとき、測地曲率は、曲線が座標曲線となす角の変化率と、<InlineMath math="E, G" /> の微分で、表されます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (リウヴィルの公式)">
                <p><InlineMath math="F = 0" /> の局所座標 <InlineMath math="\sigma(u, v)" />（<InlineMath math="N = \sigma_u \times \sigma_v/|\sigma_u \times \sigma_v|" />）で、弧長パラメータ付き曲線 <InlineMath math="\gamma(s) = \sigma(u(s), v(s))" /> を考える。<InlineMath math="\varphi(s)" /> を、<InlineMath math="\sigma_u" /> の方向から <InlineMath math="\gamma'" /> までの角とすると、</p>
                <BlockMath math="k_g = \frac{d\varphi}{ds} + \frac{G_u\,v' - E_v\,u'}{2\sqrt{EG}}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e_1 = \sigma_u/\sqrt{E}" />、<InlineMath math="e_2 = \sigma_v/\sqrt{G}" /> は、<InlineMath math="T_pS" /> の正規直交基底で、<InlineMath math="N \times e_1 = e_2" />、<InlineMath math="N \times e_2 = -e_1" /> である。<InlineMath math="\gamma' = \cos\varphi\,e_1 + \sin\varphi\,e_2" /> であるから、<InlineMath math="N \times \gamma' = -\sin\varphi\,e_1 + \cos\varphi\,e_2" /> である。</p>
                <p className="mt-4"><InlineMath math="\omega = \langle De_1/ds, e_2 \rangle" /> とおくと、<InlineMath math="|e_1| = 1" /> から <InlineMath math="De_1/ds = \omega e_2" /> で、<InlineMath math="\langle e_1, e_2 \rangle = 0" /> の微分から <InlineMath math="De_2/ds = -\omega e_1" /> である。<InlineMath math="\gamma'" /> を共変微分すると、</p>
                <BlockMath math="\frac{D\gamma'}{ds} = (\varphi' + \omega)\,(-\sin\varphi\,e_1 + \cos\varphi\,e_2) = (\varphi' + \omega)(N \times \gamma')" />
                <p>で、<InlineMath math="k_g = \langle D\gamma'/ds, N \times \gamma' \rangle = \varphi' + \omega" /> である。次に、<InlineMath math="\omega" /> を計算する。<InlineMath math="\sigma_u \perp \sigma_v" /> に注意すると、<InlineMath math="\langle \partial_u e_1, e_2 \rangle = \dfrac{\langle \sigma_{uu}, \sigma_v \rangle}{\sqrt{EG}}" />、<InlineMath math="\langle \partial_v e_1, e_2 \rangle = \dfrac{\langle \sigma_{uv}, \sigma_v \rangle}{\sqrt{EG}}" /> である。<InlineMath math="F = 0" /> のとき、Theorem 5.1-1 の証明の <InlineMath math="[ij, l]" /> により、<InlineMath math="\langle \sigma_{uu}, \sigma_v \rangle = -E_v/2" />、<InlineMath math="\langle \sigma_{uv}, \sigma_v \rangle = G_u/2" /> である。したがって、</p>
                <BlockMath math="\omega = u'\langle \partial_u e_1, e_2 \rangle + v'\langle \partial_v e_1, e_2 \rangle = \frac{G_uv' - E_vu'}{2\sqrt{EG}}" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.1-3 (リウヴィルの公式による緯線の計算)">
                <p>球面の緯線 <InlineMath math="\theta = \theta_0" />、<InlineMath math="\varphi = s/(r\sin\theta_0)" /> では、<InlineMath math="\gamma'" /> は <InlineMath math="\sigma_\varphi" /> の方向を向くから、角は <InlineMath math="\pi/2" />（一定）で、<InlineMath math="d\varphi/ds = 0" /> である。<InlineMath math="G_\theta = 2r^2\sin\theta_0\cos\theta_0" />、<InlineMath math="v' = 1/(r\sin\theta_0)" />、<InlineMath math="\sqrt{EG} = r^2\sin\theta_0" /> から、</p>
                <BlockMath math="k_g = \frac{2r^2\sin\theta_0\cos\theta_0}{2r^2\sin\theta_0}\cdot\frac{1}{r\sin\theta_0} = \frac{\cot\theta_0}{r}" />
                <p>で、Example 7.1-1 と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測地三角形と角の余剰</h2>

            <p className="leading-relaxed">
                平面では、三角形の内角の和は <InlineMath math="\pi" /> です。曲面上では、測地線を辺とする三角形を考えると、内角の和は <InlineMath math="\pi" /> からずれます。そのずれが、角の余剰です。
            </p>

            <ContentBox type="definition" title="Definition 7.1-2 (測地三角形と角の余剰)">
                <p>曲面上の、3 つの測地線の弧で囲まれた、単純な領域 <InlineMath math="T" /> を、<b>測地三角形（geodesic triangle）</b>という。3 つの頂点での内角を <InlineMath math="\alpha, \beta, \gamma" /> とするとき、</p>
                <BlockMath math="e(T) = \alpha + \beta + \gamma - \pi" />
                <p>を、<InlineMath math="T" /> の<b>角の余剰（angle excess）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-4 (平面と球面の八分円)">
                <p>平面の三角形（辺は直線で、測地線である）では、<InlineMath math="e(T) = 0" /> である。単位球面の第 1 八分円 <InlineMath math="\{x, y, z \ge 0\}" /> は、3 つの大円の弧で囲まれ、3 つの内角はすべて <InlineMath math="\pi/2" /> であるから、<InlineMath math="e(T) = 3\pi/2 - \pi = \pi/2" /> である。この面積は <InlineMath math="4\pi/8 = \pi/2" /> で、角の余剰に等しい。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>単位球面の第 1 八分円。</>}>
                <Fig7_1_1 />
            </Figure>

            <p className="leading-relaxed">
                この一致は、偶然ではありません。球面では、角の余剰が、面積に等しいことが、示されます。これを、ジラールの定理といいます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-2 (ジラールの定理)">
                <p>半径 <InlineMath math="r" /> の球面上の測地三角形 <InlineMath math="T" /> の面積は、</p>
                <BlockMath math="A(T) = r^2\,(\alpha + \beta + \gamma - \pi)" />
                <p>で与えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単位球面の場合に示す（一般の <InlineMath math="r" /> は、面積が <InlineMath math="r^2" /> 倍になることによる）。頂点を <InlineMath math="A, B, C" />、その対蹠点を <InlineMath math="A', B', C'" /> とし、<InlineMath math="a = A(T)" /> とおく。3 つの大円は、球面を、8 つの三角形に分け、対蹠点を結ぶ写像（<InlineMath math="x \mapsto -x" />、面積を保つ）で、互いに移り合う 4 組になる。</p>
                <p className="mt-4">頂点 <InlineMath math="A" /> と <InlineMath math="A'" /> を結ぶ、2 つの半大円ではさまれた領域（月形、角 <InlineMath math="\alpha" />）の面積は、<InlineMath math="2\alpha" /> である（全球面が角 <InlineMath math="2\pi" /> で面積 <InlineMath math="4\pi" /> であり、面積は角に比例する）。この月形は、<InlineMath math="T" /> と三角形 <InlineMath math="A'BC" /> の和であるから、<InlineMath math="A(A'BC) = 2\alpha - a" /> である。同様に、<InlineMath math="A(AB'C) = 2\beta - a" />、<InlineMath math="A(ABC') = 2\gamma - a" /> である。</p>
                <p className="mt-4">残りの 4 つの三角形は、これらの対蹠像であるから、球面の面積について、</p>
                <BlockMath math="4\pi = 2\bigl(a + (2\alpha - a) + (2\beta - a) + (2\gamma - a)\bigr) = 4(\alpha + \beta + \gamma) - 4a" />
                <p>が成り立ち、<InlineMath math="a = \alpha + \beta + \gamma - \pi" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.1-5 (地球上の三角形)">
                <p>北極と、赤道上の経度差 <InlineMath math="90^\circ" /> の 2 点を結ぶ測地三角形は、第 1 八分円で、内角の和は <InlineMath math="3\pi/2" /> である。地球の半径を <InlineMath math="r" /> とすると、面積は <InlineMath math="\pi r^2/2" /> で、地表の 1/8 である。小さな三角形では、内角の和は、<InlineMath math="\pi" /> にほとんど等しい。たとえば、面積 <InlineMath math="1\,\mathrm{km}^2" /> の三角形の角の余剰は、<InlineMath math="1/r^2 \approx 2.5 \times 10^{-8}" /> ラジアン程度にすぎない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="測地曲率と角の余剰の意味">
                <p>測地曲率は、曲面の住人が、曲線の曲がり具合を測る方法です。測地曲率が <InlineMath math="0" /> の曲線が測地線であるという事実は、「曲がっていない」曲線が、曲面の中では、最短（に近い）曲線であることに対応します。ジラールの定理は、球面の内的な幾何（ガウス曲率 <InlineMath math="K = 1/r^2" />）が、三角形の内角の和に現れることを示します。次の節では、これを、一般の曲面とガウス曲率に拡張します。そこでは、<InlineMath math="A(T) = \displaystyle\iint_T dA" /> の代わりに、<InlineMath math="\displaystyle\iint_T K\,dA" /> が現れます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「測地曲率と角の余剰」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「局所版ガウス＝ボンネの定理」を扱います。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>測地曲率 <InlineMath math="k_g = \langle \gamma'', N \times \gamma' \rangle" /> で、測地線であることは <InlineMath math="k_g \equiv 0" /> と同値である（Definition 7.1-1、Proposition 7.1-1）。</li>
                    <li>直交座標系では、リウヴィルの公式 <InlineMath math="k_g = \varphi' + (G_uv' - E_vu')/(2\sqrt{EG})" /> が成り立つ（Theorem 7.1-1）。</li>
                    <li>測地三角形の角の余剰 <InlineMath math="\alpha + \beta + \gamma - \pi" /> は、球面では面積 <InlineMath math="/r^2" /> に等しい（Definition 7.1-2、Theorem 7.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
