import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function ShapeOperatorAndPrincipalCurvatures() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第二基本形式は、座標を変えると成分が変わる 2 次形式でした。この節では、第一基本形式（内積）の助けを借りて、第二基本形式を、接平面から接平面への線形写像（形状作用素）に変えます。線形写像の固有値は、座標によらない量ですから、曲面の曲がり具合を表す基本的な不変量（主曲率）が得られます。以下、<InlineMath math="N" /> は単位法ベクトルの 1 つの選択とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">形状作用素</h2>

            <p className="leading-relaxed">
                単位法ベクトル <InlineMath math="N" /> を、曲面上の点の関数と見て、その変化を見ます。<InlineMath math="N" /> の微分は、次の意味で、接平面から接平面への写像になります。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (形状作用素)">
                <p>点 <InlineMath math="p \in S" /> と、<InlineMath math="w \in T_pS" /> に対し、<InlineMath math="p" /> を通る曲線 <InlineMath math="\gamma" />（<InlineMath math="\gamma'(0) = w" />）に沿った <InlineMath math="N" /> の変化率 <InlineMath math="\dfrac{d}{dt}N(\gamma(t))\Big|_{t=0}" /> を <InlineMath math="dN_p(w)" /> と書く。</p>
                <BlockMath math="S_p(w) = -dN_p(w)" />
                <p>で定まる線形写像 <InlineMath math="S_p: T_pS \to T_pS" /> を、<b>形状作用素（shape operator）</b>、または<b>ワインガルテン写像（Weingarten map）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (球面の形状作用素)">
                <p>半径 <InlineMath math="r" /> の球面で、外向きの <InlineMath math="N(x) = x/r" /> とすると、<InlineMath math="dN_p(w) = w/r" /> であるから、<InlineMath math="S_p = -\dfrac{1}{r}\,\mathrm{id}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                形状作用素が、接平面から接平面への写像であることと、対称であること（自己共役であること）を確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (形状作用素の性質)">
                <p>形状作用素 <InlineMath math="S_p" /> は、<InlineMath math="T_pS" /> から <InlineMath math="T_pS" /> への線形写像で、次を満たす。</p>
                <BlockMath math="\langle S_p w_1, w_2 \rangle = \langle w_1, S_p w_2 \rangle, \qquad \mathrm{II}_p(w) = \langle S_p w, w \rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\langle N, N \rangle = 1" /> を微分すると、<InlineMath math="\langle dN(w), N \rangle = 0" /> であるから、<InlineMath math="dN(w)" /> は <InlineMath math="N" /> に直交し、<InlineMath math="T_pS" /> に属する。線形性は、連鎖律による。座標では、<InlineMath math="S\sigma_u = -N_u" />、<InlineMath math="S\sigma_v = -N_v" /> で、Proposition 4.1-1 により <InlineMath math="\langle S\sigma_u, \sigma_u \rangle = \ell" />、<InlineMath math="\langle S\sigma_u, \sigma_v \rangle = m = \langle \sigma_u, S\sigma_v \rangle" />、<InlineMath math="\langle S\sigma_v, \sigma_v \rangle = n" /> である。基底 <InlineMath math="\sigma_u, \sigma_v" /> に対して対称性が成り立つから、双線形性により、一般の <InlineMath math="w_1, w_2" /> でも対称である。<InlineMath math="w = a\sigma_u + b\sigma_v" /> に対して <InlineMath math="\langle Sw, w \rangle = \ell a^2 + 2mab + nb^2 = \mathrm{II}(w)" /> が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                基底 <InlineMath math="\{\sigma_u, \sigma_v\}" /> での、形状作用素の行列は、<InlineMath math="E, F, G" /> と <InlineMath math="\ell, m, n" /> から計算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (ワインガルテンの公式)">
                <p>基底 <InlineMath math="\{\sigma_u, \sigma_v\}" /> に関する <InlineMath math="S_p" /> の行列を <InlineMath math="A" /> とすると、</p>
                <BlockMath math="A = g^{-1}h = \frac{1}{EG - F^2}\begin{pmatrix} G\ell - Fm & Gm - Fn \\ -F\ell + Em & -Fm + En \end{pmatrix}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S\sigma_i = \displaystyle\sum_k a_{ki}\sigma_k" /> とおく。<InlineMath math="\sigma_j" /> との内積をとると、Proposition 4.2-1 の証明より、<InlineMath math="\displaystyle\sum_k a_{ki}g_{kj} = \langle S\sigma_i, \sigma_j \rangle = h_{ij}" /> である。これは <InlineMath math="A^{\top}g = h" /> で、<InlineMath math="g, h" /> が対称であるから、転置をとって <InlineMath math="gA = h" />、すなわち <InlineMath math="A = g^{-1}h" /> を得る。<InlineMath math="g^{-1} = \dfrac{1}{EG - F^2}\begin{pmatrix} G & -F \\ -F & E \end{pmatrix}" /> を用いて、成分を計算する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (円柱の形状作用素)">
                <p>円柱（Example 4.1-1）では、<InlineMath math="g = I" />、<InlineMath math="h = \mathrm{diag}(0, 1)" /> であるから、<InlineMath math="A = \mathrm{diag}(0, 1)" /> である。すなわち、<InlineMath math="S\sigma_u = 0" />（母線方向は変化しない）、<InlineMath math="S\sigma_v = \sigma_v" />（円周方向は <InlineMath math="1" /> 倍）である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">主曲率と主方向</h2>

            <p className="leading-relaxed">
                対称な線形写像の固有値は、すべて実数です。形状作用素の固有値を、主曲率と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 4.2-2 (主曲率と主方向)">
                <p>形状作用素 <InlineMath math="S_p" /> の 2 つの固有値 <InlineMath math="\kappa_1 \ge \kappa_2" /> を、<InlineMath math="p" /> における<b>主曲率（principal curvatures）</b>という。固有値に対応する固有ベクトルの方向を、<b>主方向（principal directions）</b>という。<InlineMath math="\kappa_1 = \kappa_2" /> である点を、<b>臍点（さいてん、umbilic point）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (球面・円柱・鞍点の主曲率)">
                <p>球面（外向きの <InlineMath math="N" />）は、すべての点で <InlineMath math="\kappa_1 = \kappa_2 = -1/r" /> で、すべての点が臍点である。円柱では <InlineMath math="\kappa_1 = 1, \kappa_2 = 0" /> で、主方向は <InlineMath math="\sigma_v" /> と <InlineMath math="\sigma_u" /> である。曲面 <InlineMath math="z = uv" /> の原点では、<InlineMath math="g = I" />、<InlineMath math="h = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" /> で、固有値は <InlineMath math="\pm 1" />（主方向は <InlineMath math="(1, 1)/\sqrt{2}" /> と <InlineMath math="(1, -1)/\sqrt{2}" />）である。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>曲面 <InlineMath math="z=uv" /> の原点での主方向。</>}>
                <Fig4_2_1 />
            </Figure>

            <p className="leading-relaxed">
                対称行列のスペクトル定理により、主方向は直交する方向にとれます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (主方向の直交性)">
                <p>各点 <InlineMath math="p" /> で、<InlineMath math="T_pS" /> の正規直交基底 <InlineMath math="\{e_1, e_2\}" /> で、</p>
                <BlockMath math="S_p e_1 = \kappa_1 e_1, \qquad S_p e_2 = \kappa_2 e_2" />
                <p>を満たすものが存在する。<InlineMath math="\kappa_1 \ne \kappa_2" /> のとき、主方向は（符号を除いて）一意で、互いに直交する。<InlineMath math="\kappa_1 = \kappa_2" /> のとき、<InlineMath math="S_p = \kappa_1\,\mathrm{id}" /> で、すべての方向が主方向である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T_pS" /> の正規直交基底に関する <InlineMath math="S_p" /> の行列は、Proposition 4.2-1 により、実対称行列である。実対称行列のスペクトル定理により、固有値は実数で、正規直交固有ベクトルがとれる。異なる固有値の固有ベクトルは、<InlineMath math="\kappa_1\langle e_1, e_2 \rangle = \langle Se_1, e_2 \rangle = \langle e_1, Se_2 \rangle = \kappa_2\langle e_1, e_2 \rangle" /> から、直交する。固有値が等しいときは、固有空間が 2 次元となり、<InlineMath math="S_p = \kappa_1\,\mathrm{id}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                すべての点が臍点であるような曲面は、球面か平面に限られます。これは、主曲率の理論の美しい応用です。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (全臍的な曲面)">
                <p>連結な正則曲面 <InlineMath math="S" /> のすべての点が臍点であるとき、<InlineMath math="S" /> は、平面の一部か、球面の一部である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>局所座標 <InlineMath math="\sigma(u, v)" /> で考える。<InlineMath math="S = \lambda\,\mathrm{id}" />（<InlineMath math="\lambda" /> は関数）とすると、<InlineMath math="N_u = -\lambda\sigma_u" />、<InlineMath math="N_v = -\lambda\sigma_v" /> である。<InlineMath math="N_{uv} = N_{vu}" /> から、</p>
                <BlockMath math="-\lambda_v\sigma_u - \lambda\sigma_{uv} = -\lambda_u\sigma_v - \lambda\sigma_{uv}" />
                <p>すなわち <InlineMath math="\lambda_v\sigma_u = \lambda_u\sigma_v" /> である。<InlineMath math="\sigma_u, \sigma_v" /> は 1 次独立であるから、<InlineMath math="\lambda_u = \lambda_v = 0" /> で、<InlineMath math="\lambda" /> は局所的に定数である。<InlineMath math="S" /> は連結であるから、<InlineMath math="\lambda" /> は定数である。</p>
                <p className="mt-4"><InlineMath math="\lambda = 0" /> のとき、<InlineMath math="N_u = N_v = 0" /> で <InlineMath math="N" /> は定ベクトルで、<InlineMath math="\langle \sigma, N \rangle" /> の微分は <InlineMath math="\langle \sigma_u, N \rangle = \langle \sigma_v, N \rangle = 0" /> であるから、定数となり、<InlineMath math="S" /> は平面に含まれる。<InlineMath math="\lambda \ne 0" /> のとき、<InlineMath math="\bigl(\sigma + N/\lambda\bigr)_u = \sigma_u + N_u/\lambda = 0" />、同様に <InlineMath math="v" /> 微分も <InlineMath math="0" /> で、<InlineMath math="c = \sigma + N/\lambda" /> は定ベクトルである。したがって <InlineMath math="|\sigma - c| = 1/|\lambda|" /> で、<InlineMath math="S" /> は、中心 <InlineMath math="c" />、半径 <InlineMath math="1/|\lambda|" /> の球面に含まれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.2-4 (臍点をもつ曲面)">
                <p>楕円面 <InlineMath math="x^2/a^2 + y^2/b^2 + z^2/c^2 = 1" />（<InlineMath math="a > b > c > 0" />）は、球面でも平面でもないから、Theorem 4.2-2 により、臍点でない点が存在する。一方、臍点も存在し、一般の楕円面では、臍点は孤立した 4 点であることが知られている（ここでは証明しない）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="主曲率の符号と法ベクトルの向き">
                <p>形状作用素 <InlineMath math="S_p = -dN_p" /> は、<InlineMath math="N" /> の向きを逆にすると、符号が変わります。したがって、主曲率も、符号を除いて決まる量です。たとえば、外向きの法ベクトルを選んだ球面では、主曲率は <InlineMath math="-1/r" /> です。内向きを選べば <InlineMath math="+1/r" /> です。この符号の約束は、本によって異なるため、注意が必要です。次の節で定義するガウス曲率は、2 つの主曲率の積ですから、符号の選び方によらない量になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「形状作用素と主曲率」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「ガウス曲率と平均曲率」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>形状作用素 <InlineMath math="S_p = -dN_p" /> は <InlineMath math="T_pS" /> 上の自己共役な線形写像で、その行列は <InlineMath math="g^{-1}h" /> である（Proposition 4.2-1、Proposition 4.2-2）。</li>
                    <li>固有値 <InlineMath math="\kappa_1 \ge \kappa_2" /> が主曲率で、主方向は直交する（Definition 4.2-2、Theorem 4.2-1）。</li>
                    <li>すべての点が臍点であるような連結曲面は、平面か球面の一部である（Theorem 4.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
