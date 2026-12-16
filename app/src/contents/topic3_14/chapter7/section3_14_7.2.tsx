import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LocalGaussBonnetTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ジラールの定理は、球面上の測地三角形の、角の余剰が面積に等しいことを述べました。この節では、これを、一般の曲面上の、一般の（区分的に滑らかな）閉曲線で囲まれた領域に拡張します。そこでは、面積の代わりに、ガウス曲率の積分が現れ、辺の曲がり具合が、測地曲率の積分として現れます。これが、局所版ガウス＝ボンネの定理です。証明の鍵は、リウヴィルの公式（Theorem 7.1-1）と、グリーンの定理、およびガウス曲率の公式（Theorem 5.3-2）です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">外角と局所版ガウス＝ボンネの定理</h2>

            <p className="leading-relaxed">
                まず、領域の境界が、角をもつ場合に、角の曲がり具合を測る量として、外角を定義します。
            </p>

            <ContentBox type="definition" title="Definition 7.2-1 (単純領域と外角)">
                <p>1 つの局所座標の像に含まれ、円板と同相な領域 <InlineMath math="R" /> で、境界 <InlineMath math="\partial R" /> が、区分的に滑らかな単純閉曲線であるものを、<b>単純領域</b>という。境界は、<InlineMath math="R" /> が進行方向の左側にあるように（正の向きに）向きづける。頂点 <InlineMath math="p_i" /> では、進行方向の接ベクトルが、<InlineMath math="\gamma'(s_i - 0)" /> から <InlineMath math="\gamma'(s_i + 0)" /> に、不連続に変わる。この 2 つの接ベクトルのなす符号つきの角 <InlineMath math="\theta_i \in (-\pi, \pi)" />（左向きを正とする）を、頂点 <InlineMath math="p_i" /> での<b>外角（exterior angle）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (外角の例)">
                <p>平面の正方形を反時計回りに回ると、各頂点で、進行方向が左に <InlineMath math="\pi/2" /> 曲がるから、外角は <InlineMath math="\theta_i = \pi/2" /> である。一般に、内角 <InlineMath math="\phi_i" /> と外角 <InlineMath math="\theta_i" /> は、<InlineMath math="\theta_i = \pi - \phi_i" /> を満たす。測地三角形の外角は、<InlineMath math="\pi - \alpha" />、<InlineMath math="\pi - \beta" />、<InlineMath math="\pi - \gamma" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                局所版ガウス＝ボンネの定理は、ガウス曲率の面積分、境界の測地曲率の線積分、外角の和の間の関係を、与えます。証明では、平面での「接線の回転数の定理」を用います。これは、平面の単純閉曲線を、正の向きに 1 周すると、接線の向きが、角の飛びも含めて、ちょうど <InlineMath math="2\pi" /> だけ回転するという定理です（ヒュプフの回転数定理）。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (局所版ガウス＝ボンネの定理)">
                <p><InlineMath math="R" /> を、単純領域とし、境界の弧長パラメータ付き滑らかな弧を <InlineMath math="\gamma_i" />、頂点での外角を <InlineMath math="\theta_i" /> とする。このとき、</p>
                <BlockMath math="\iint_R K\,dA + \int_{\partial R}k_g\,ds + \sum_i\theta_i = 2\pi" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R" /> を含む局所座標を、直交座標系（<InlineMath math="F = 0" />）、向きを <InlineMath math="N = \sigma_u \times \sigma_v/|\sigma_u \times \sigma_v|" /> にとる（各点のまわりに直交座標が存在することは、標準的な事実として認める）。境界の各弧で、<InlineMath math="\sigma_u" /> から <InlineMath math="\gamma'" /> までの角を <InlineMath math="\varphi" /> とする。Theorem 7.1-1 により、</p>
                <BlockMath math="\begin{aligned} \int_{\partial R}k_g\,ds &= \int_{\partial R}\frac{d\varphi}{ds}\,ds \\ &\quad + \oint_{\partial R}\frac{G_u\,dv - E_v\,du}{2\sqrt{EG}} \end{aligned}" />
                <p>である。右辺の第 2 項に、<InlineMath math="(u, v)" /> 平面でのグリーンの定理を、<InlineMath math="P = -E_v/(2\sqrt{EG})" />、<InlineMath math="Q = G_u/(2\sqrt{EG})" /> に適用すると、</p>
                <BlockMath math="\begin{aligned} \oint_{\partial R}(P\,du + Q\,dv) &= \iint\Bigl[\Bigl(\frac{G_u}{2\sqrt{EG}}\Bigr)_u \\ &\qquad + \Bigl(\frac{E_v}{2\sqrt{EG}}\Bigr)_v\Bigr]du\,dv \end{aligned}" />
                <p>である。Theorem 5.3-2 より、右辺の被積分関数は <InlineMath math="-K\sqrt{EG}" /> に等しく、<InlineMath math="dA = \sqrt{EG}\,du\,dv" /> であるから、第 2 項は <InlineMath math="-\displaystyle\iint_R K\,dA" /> である。</p>
                <p className="mt-4">一方、<InlineMath math="\displaystyle\int_{\partial R}\frac{d\varphi}{ds}\,ds + \sum_i\theta_i" /> は、境界を 1 周する間の、接ベクトルの、<InlineMath math="\sigma_u" /> に対する回転の総量である。この量は、計量を <InlineMath math="E, F, G" /> から、ユークリッド計量 <InlineMath math="du^2 + dv^2" /> まで、連続的に変形するとき、<InlineMath math="2\pi" /> の整数倍の値を保ちながら連続に変化するから、一定である。ユークリッド計量では、回転数の定理により、この値は <InlineMath math="2\pi" /> である。したがって、<InlineMath math="\displaystyle\int_{\partial R}\varphi'\,ds + \sum_i\theta_i = 2\pi" /> で、</p>
                <BlockMath math="\int_{\partial R}k_g\,ds = 2\pi - \sum_i\theta_i - \iint_R K\,dA" />
                <p>を得る。移項すれば、主張の式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-2 (平面の多角形と球面の極冠)">
                <p>平面の凸 <InlineMath math="n" /> 角形では、<InlineMath math="K = 0" />、辺は直線で <InlineMath math="k_g = 0" /> であるから、<InlineMath math="\sum\theta_i = 2\pi" />（外角の和は <InlineMath math="2\pi" />）で、内角の和は <InlineMath math="n\pi - 2\pi = (n-2)\pi" /> である。球面の極冠 <InlineMath math="\{\theta \le \theta_0\}" />（頂点なし、境界は北極を左に見て東向きの緯線）では、</p>
                <BlockMath math="\iint K\,dA = \frac{1}{r^2}\cdot 2\pi r^2(1 - \cos\theta_0) = 2\pi(1 - \cos\theta_0)" />
                <p>で、<InlineMath math="\displaystyle\int k_g\,ds = \frac{\cot\theta_0}{r}\cdot 2\pi r\sin\theta_0 = 2\pi\cos\theta_0" /> であるから、和は <InlineMath math="2\pi" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所版の帰結</h2>

            <p className="leading-relaxed">
                辺が測地線であれば、測地曲率の項が消えます。これから、一般の測地多角形の内角の和が、ガウス曲率の積分で表されます。
            </p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (測地多角形の角の和)">
                <p>単純領域 <InlineMath math="R" /> の境界が、<InlineMath math="n" /> 本の測地線の弧からなり、内角が <InlineMath math="\phi_1, \dots, \phi_n" /> であるとき、</p>
                <BlockMath math="\iint_R K\,dA = \sum_{i=1}^n\phi_i - (n - 2)\pi" />
                <p>が成り立つ。特に、測地三角形（<InlineMath math="n = 3" />）では、<InlineMath math="\displaystyle\iint_T K\,dA = \alpha + \beta + \gamma - \pi" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>測地線では <InlineMath math="k_g = 0" /> で、外角は <InlineMath math="\theta_i = \pi - \phi_i" /> である。Theorem 7.2-1 から、<InlineMath math="\displaystyle\iint_R K\,dA = 2\pi - \sum_i(\pi - \phi_i) = \sum_i\phi_i - (n - 2)\pi" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-3 (球面と擬球面の三角形)">
                <p>単位球面（<InlineMath math="K = 1" />）では、<InlineMath math="\alpha + \beta + \gamma - \pi = A(T)" /> で、Theorem 7.1-2 に一致する。<InlineMath math="K = -1" /> の曲面（擬球面など）では、<InlineMath math="\alpha + \beta + \gamma - \pi = -A(T) < 0" /> で、内角の和は <InlineMath math="\pi" /> より小さい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ガウス曲率の符号から、測地多角形の存在について、制限が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 7.2-2 (非正曲率の領域での制限)">
                <p>単純領域 <InlineMath math="R" /> 上で <InlineMath math="K \le 0" /> のとき、<InlineMath math="R" /> の境界が、2 つ以下の測地線の弧からなることはない。すなわち、測地線で囲まれた、<InlineMath math="1" /> 角形（測地的ループ）や <InlineMath math="2" /> 角形（測地的二角形）は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>測地的な <InlineMath math="n" /> 角形（<InlineMath math="n = 1, 2" />）の内角 <InlineMath math="\phi_i > 0" /> に Corollary 7.2-1 を適用すると、<InlineMath math="\displaystyle\iint_R K\,dA = \sum\phi_i - (n - 2)\pi" /> である。<InlineMath math="n = 2" /> のとき、右辺は <InlineMath math="\phi_1 + \phi_2 > 0" /> である。<InlineMath math="n = 1" /> のときは、右辺は <InlineMath math="\phi_1 + \pi > 0" /> である（外角 <InlineMath math="\theta_1 = \pi - \phi_1 < \pi" /> による）。<InlineMath math="K \le 0" /> ならば左辺は <InlineMath math="\le 0" /> で、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-4 (円柱と球面)">
                <p>球面（<InlineMath math="K > 0" />）には、2 つの半大円で囲まれた月形（測地的二角形）があり、Corollary 7.2-1 により、面積が <InlineMath math="\phi_1 + \phi_2 = 2\alpha" /> である（Theorem 7.1-2 の証明の月形に一致する）。一方、円柱（<InlineMath math="K = 0" />）には、測地線で囲まれた二角形は存在しない。実際、<InlineMath math="K = 0" /> であるから、そのような二角形があれば、Corollary 7.2-1 により <InlineMath math="\phi_1 + \phi_2 = 0" /> となり、矛盾する（Corollary 7.2-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="局所版ガウス＝ボンネの定理の意味">
                <p>この定理は、ガウス曲率の積分という、内的な量が、境界の曲線だけの情報（測地曲率と外角）で、決まることを意味します。平面では <InlineMath math="K = 0" /> で、閉曲線の回転数の定理に、帰着します。球面や擬球面では、測地三角形の内角の和が、<InlineMath math="\pi" /> からずれる量で、ガウス曲率が測定できます。ガウスは、実際に、3 つの山頂を結ぶ大きな三角形の内角を測量し、空間の曲がりを検出しようとしたと伝えられます。次の節では、閉曲面全体を、三角形に分割して、この定理を足し合わせ、曲面の位相を決める量（オイラー標数）との関係を導きます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「局所版ガウス＝ボンネの定理」の内容を、次にまとめます。続く §7.3 では「大域版ガウス＝ボンネの定理」に進みます。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単純領域の境界の頂点での外角 <InlineMath math="\theta_i = \pi - \phi_i" /> を定義した（Definition 7.2-1）。</li>
                    <li>局所版ガウス＝ボンネの定理 <InlineMath math="\displaystyle \iint_R K\,dA + \int_{\partial R}k_g\,ds + \sum\theta_i = 2\pi" /> が成り立つ（Theorem 7.2-1）。</li>
                    <li>測地多角形では、<InlineMath math="\iint K\,dA = \sum\phi_i - (n - 2)\pi" /> で、非正曲率の領域には、測地的二角形がない（Corollary 7.2-1、Corollary 7.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
