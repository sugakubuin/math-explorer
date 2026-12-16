import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function GaussianAndMeanCurvature() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                主曲率 <InlineMath math="\kappa_1, \kappa_2" /> は、曲面の曲がり具合を完全に記述しますが、点ごとに、固有値問題を解く必要があります。そこで、2 つの主曲率の対称式である、積と平均を考えます。これらは、固有値を求めずに、<InlineMath math="E, F, G" /> と <InlineMath math="\ell, m, n" /> から直接計算できます。この節では、ガウス曲率と平均曲率を定義し、その計算公式、点の分類、極小曲面を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス曲率と平均曲率</h2>

            <p className="leading-relaxed">
                主曲率の積を、ガウス曲率といいます。主曲率の平均を、平均曲率といいます。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (ガウス曲率と平均曲率)">
                <p>形状作用素 <InlineMath math="S_p" /> の主曲率を <InlineMath math="\kappa_1, \kappa_2" /> とする。</p>
                <BlockMath math="K = \kappa_1\kappa_2 = \det S_p, \qquad H = \frac{\kappa_1 + \kappa_2}{2} = \frac{1}{2}\,\mathrm{tr}\,S_p" />
                <p>を、それぞれ<b>ガウス曲率（Gaussian curvature）</b>、<b>平均曲率（mean curvature）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (球面と円柱)">
                <p>半径 <InlineMath math="r" /> の球面は、<InlineMath math="\kappa_1 = \kappa_2 = -1/r" />（外向きの <InlineMath math="N" />）で、<InlineMath math="K = 1/r^2" />、<InlineMath math="H = -1/r" /> である。円柱は <InlineMath math="\kappa_1 = 1, \kappa_2 = 0" /> で、<InlineMath math="K = 0" />、<InlineMath math="H = 1/2" /> である。平面は、<InlineMath math="K = H = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="K" /> と <InlineMath math="H" /> は、座標を使って、次のように計算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (K と H の計算公式)">
                <p>局所座標 <InlineMath math="\sigma(u, v)" /> に対し、</p>
                <BlockMath math="K = \frac{\ell n - m^2}{EG - F^2}, \qquad H = \frac{G\ell - 2Fm + En}{2(EG - F^2)}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.2-2 により、形状作用素の行列は <InlineMath math="A = g^{-1}h" /> である。したがって、<InlineMath math="K = \det A = \det h/\det g" /> で、<InlineMath math="\det h = \ell n - m^2" />、<InlineMath math="\det g = EG - F^2" /> である。また、<InlineMath math="\mathrm{tr}\,A" /> は、Proposition 4.2-2 の行列の対角成分の和 <InlineMath math="\dfrac{(G\ell - Fm) + (-Fm + En)}{EG - F^2}" /> であり、<InlineMath math="H = \tfrac{1}{2}\,\mathrm{tr}\,A" /> から主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.3-2 (トーラスの曲率)">
                <p>トーラス（Example 2.1-3）で、内向きの法ベクトル <InlineMath math="N = -(\cos u\cos v, \cos u\sin v, \sin u)" /> を選ぶと、<InlineMath math="(\ell, m, n) = (r, 0, (R + r\cos u)\cos u)" /> であり、<InlineMath math="E = r^2" />、<InlineMath math="G = (R + r\cos u)^2" /> から、</p>
                <BlockMath math="K = \frac{\cos u}{r(R + r\cos u)}, \qquad H = \frac{R + 2r\cos u}{2r(R + r\cos u)}" />
                <p>を得る。外側（<InlineMath math="\cos u > 0" />）で <InlineMath math="K > 0" />、内側（<InlineMath math="\cos u < 0" />）で <InlineMath math="K < 0" />、上下の円（<InlineMath math="\cos u = 0" />）で <InlineMath math="K = 0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>トーラス（<InlineMath math="R=2,\,r=1" /> の場合）の断面と <InlineMath math="K" /> の符号。</>}>
                <Fig4_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">点の分類と極小曲面</h2>

            <p className="leading-relaxed">
                ガウス曲率の符号は、その点の近くで、曲面が接平面に対してどう位置するかを決めます。
            </p>

            <ContentBox type="definition" title="Definition 4.3-2 (楕円点・双曲点・放物点)">
                <p>点 <InlineMath math="p \in S" /> は、<InlineMath math="K(p) > 0" /> のとき<b>楕円点</b>、<InlineMath math="K(p) < 0" /> のとき<b>双曲点</b>、<InlineMath math="K(p) = 0" /> のとき<b>放物点</b>（<InlineMath math="\mathrm{II}_p = 0" /> のときは<b>平坦点</b>）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-3 (点の分類の例)">
                <p>球面のすべての点は楕円点である。円柱のすべての点は放物点である。トーラスは、外側の点が楕円点、内側の点が双曲点、上下の円周上の点が放物点である（Example 4.3-2）。鞍面 <InlineMath math="z = uv" /> の原点は、<InlineMath math="K = -1" /> の双曲点である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                楕円点と双曲点では、接平面に対する曲面の位置が異なります。この違いを、次の命題で述べます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (楕円点・双曲点の局所形状)">
                <p>(1) 点 <InlineMath math="p" /> が楕円点であれば、<InlineMath math="p" /> の十分小さい近傍で、曲面は <InlineMath math="p" /> を除いて接平面の片側にある。</p>
                <p>(2) 点 <InlineMath math="p" /> が双曲点であれば、<InlineMath math="p" /> のどの近傍にも、接平面の両側に曲面の点がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Q(h, k) = \ell h^2 + 2mhk + nk^2" /> とおく。Proposition 4.1-2 により、接平面からの高さは <InlineMath math="\tfrac{1}{2}Q(h, k) + o(h^2 + k^2)" /> である。<InlineMath math="K > 0" /> は、<InlineMath math="\det h > 0" /> と同値（<InlineMath math="\det g > 0" /> による）で、<InlineMath math="Q" /> は正定値か負定値である。たとえば正定値のとき、単位円周上での最小値 <InlineMath math="c > 0" /> について、<InlineMath math="Q \ge c(h^2 + k^2)" /> であるから、高さは <InlineMath math="(h, k) \ne 0" /> が十分小さいとき正である。負定値のときも同様である。</p>
                <p className="mt-4"><InlineMath math="K < 0" /> のとき、<InlineMath math="\det h < 0" /> で、<InlineMath math="Q" /> は不定符号である。<InlineMath math="Q(h_0, k_0) > 0" /> と <InlineMath math="Q(h_1, k_1) < 0" /> を満たす方向が存在し、<InlineMath math="t \to 0" /> で、直線 <InlineMath math="(th_0, tk_0)" /> に沿った高さは <InlineMath math="t^2(\tfrac{1}{2}Q(h_0, k_0) + o(1)) > 0" />、<InlineMath math="(th_1, tk_1)" /> に沿った高さは負になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                平均曲率が、いたるところ <InlineMath math="0" /> の曲面は、特別な性質をもち、極小曲面と呼ばれます。
            </p>

            <ContentBox type="definition" title="Definition 4.3-3 (極小曲面)">
                <p>すべての点で <InlineMath math="H = 0" /> となる正則曲面を、<b>極小曲面（minimal surface）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-4 (ヘリコイドとカテノイド)">
                <p>ヘリコイド <InlineMath math="\sigma(u, v) = (u\cos v, u\sin v, v)" /> では、<InlineMath math="E = 1" />、<InlineMath math="F = 0" />、<InlineMath math="G = 1 + u^2" /> で、<InlineMath math="\sigma_u \times \sigma_v = (\sin v, -\cos v, u)" /> より <InlineMath math="N = (\sin v, -\cos v, u)/\sqrt{1 + u^2}" /> である。<InlineMath math="\sigma_{uu} = 0" />、<InlineMath math="\sigma_{uv} = (-\sin v, \cos v, 0)" />、<InlineMath math="\sigma_{vv} = (-u\cos v, -u\sin v, 0)" /> から、</p>
                <BlockMath math="\ell = 0, \quad m = -\frac{1}{\sqrt{1 + u^2}}, \quad n = 0" />
                <p>を得る。したがって <InlineMath math="H = \dfrac{G\ell - 2Fm + En}{2(EG - F^2)} = 0" /> で、ヘリコイドは極小曲面である。同様に、カテノイド（Example 3.3-2）も、<InlineMath math="\ell = -1, m = 0, n = 1" /> で <InlineMath math="E = G" /> であるから、<InlineMath math="H = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                極小曲面では、2 つの主曲率が符号だけ異なります。そのため、ガウス曲率は、至る所で、非正になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-3 (極小曲面のガウス曲率)">
                <p>極小曲面では、すべての点で <InlineMath math="K = -\kappa_1^2 \le 0" /> である。特に、<InlineMath math="K = 0" /> となる点は、平坦点に限られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H = 0" /> より <InlineMath math="\kappa_2 = -\kappa_1" /> で、<InlineMath math="K = \kappa_1\kappa_2 = -\kappa_1^2 \le 0" /> である。<InlineMath math="K = 0" /> ならば <InlineMath math="\kappa_1 = \kappa_2 = 0" /> で、<InlineMath math="S_p = 0" />、すなわち <InlineMath math="\mathrm{II}_p = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.3-5 (ヘリコイドのガウス曲率)">
                <p>Example 4.3-4 のヘリコイドでは、<InlineMath math="K = \dfrac{\ell n - m^2}{EG - F^2} = \dfrac{-1/(1 + u^2)}{1 + u^2} = -\dfrac{1}{(1 + u^2)^2}" /> で、確かに <InlineMath math="K \le 0" /> である。カテノイドの <InlineMath math="K = -1/\cosh^4 u" /> とは、<InlineMath math="u \leftrightarrow \sinh u" /> の置き換えで一致する（等長写像と整合する）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="極小曲面と面積の最小化">
                <p>「極小曲面」の名は、これが面積の臨界点（変分の停留点）であることに由来します。実際、曲面を法線方向に微小に動かしたときの面積の変化率が、<InlineMath math="-2\displaystyle\iint H\varphi\,dA" /> で与えられるため、すべての変分で、面積が停留することは、<InlineMath math="H = 0" /> と同値です（ここでは証明しません）。針金の枠に張った石鹸膜は、表面張力で面積を最小にするため、極小曲面になります。また、ヘリコイドとカテノイドは、極小曲面の例であり、互いに局所等長ですが、空間内の形は異なります。この 2 つの曲面でガウス曲率が一致する（Example 4.3-5）ことは、第 5 章で示すように、ガウス曲率が内的な量であることの現れです。一方、平均曲率は外的な量で、等長写像で保たれるとは限りません。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「ガウス曲率と平均曲率」を学びました。大切な点を次に整理します。続く §4.4 では「法曲率とオイラーの公式」に進みます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="K = \kappa_1\kappa_2 = (\ell n - m^2)/(EG - F^2)" />、<InlineMath math="H = (\kappa_1 + \kappa_2)/2" /> で、座標から直接計算できる（Definition 4.3-1、Proposition 4.3-1）。</li>
                    <li><InlineMath math="K" /> の符号で、点は楕円点・双曲点・放物点に分かれ、接平面との位置関係を決める（Definition 4.3-2、Proposition 4.3-2）。</li>
                    <li><InlineMath math="H = 0" /> の曲面が極小曲面で、そのガウス曲率は <InlineMath math="K \le 0" /> である（Definition 4.3-3、Proposition 4.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
