import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GaussAndCodazziEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第一基本形式 <InlineMath math="g_{ij}" /> と第二基本形式 <InlineMath math="h_{ij}" /> は、任意の関数ではありえません。曲面が実際に空間内に存在するためには、両者の間に、ある関係式が成り立つ必要があります。この節では、基底 <InlineMath math="\{\sigma_1, \sigma_2, N\}" /> の微分の公式から出発し、3 階偏微分の可換性 <InlineMath math="\sigma_{ijl} = \sigma_{ilj}" /> を使って、その関係式（ガウス方程式とコダッチ方程式）を導きます。これらは、曲線のフルネ＝セレの公式に対応する、曲面の構造方程式です。添字の規約は、§5.1 と同じです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基底の微分公式</h2>

            <p className="leading-relaxed">
                基底 <InlineMath math="\{\sigma_1, \sigma_2, N\}" /> の偏微分は、すべて、この基底の 1 次結合で表されます。<InlineMath math="\sigma_{ij}" /> については、§5.1 で調べました。<InlineMath math="N" /> の偏微分については、次の公式が成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (ガウスの公式とワインガルテンの公式)">
                <p>次の 2 つの公式が成り立つ。</p>
                <BlockMath math="\begin{aligned} \sigma_{ij} &= \Gamma^k_{ij}\,\sigma_k + h_{ij}\,N \qquad \text{（ガウスの公式）}, \\ N_i &= -a^k_i\,\sigma_k \qquad\ \ \text{（ワインガルテンの公式）}. \end{aligned}" />
                <p>ここで <InlineMath math="a^k_i = g^{kl}h_{li}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1 つ目は、Definition 5.1-1 である。2 つ目を示す。<InlineMath math="\langle N, N \rangle = 1" /> の微分から、<InlineMath math="N_i" /> は接平面に属する。<InlineMath math="N_i = -S\sigma_i" /> で、基底 <InlineMath math="\{\sigma_1, \sigma_2\}" /> での <InlineMath math="S" /> の行列は <InlineMath math="g^{-1}h" />（Proposition 4.2-2）であるから、<InlineMath math="S\sigma_i = (g^{-1}h)^k_i\sigma_k = a^k_i\sigma_k" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-1 (球面でのワインガルテンの公式)">
                <p>半径 <InlineMath math="r" /> の球面では、<InlineMath math="N = \sigma/r" /> であるから、<InlineMath math="N_i = \sigma_i/r" /> である。一方、<InlineMath math="h = -g/r" />（Example 4.1-1）より、<InlineMath math="a^k_i = g^{kl}h_{li} = -\delta^k_i/r" /> で、<InlineMath math="-a^k_i\sigma_k = \sigma_i/r" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス方程式とコダッチ方程式</h2>

            <p className="leading-relaxed">
                ガウスの公式を、もう一度微分して、3 階偏微分が、微分の順序によらないという条件を課します。接成分から、ガウス方程式が、法線成分から、コダッチ方程式が得られます。まず、ガウス方程式で現れる量を、次のように定めます。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (曲率テンソル)">
                <p>クリストッフェル記号から、次で定まる量 <InlineMath math="R^m_{ijl}" /> を、<b>リーマンの曲率テンソル（Riemann curvature tensor）</b>の成分という。</p>
                <BlockMath math="R^m_{ijl} = \partial_j\Gamma^m_{il} - \partial_l\Gamma^m_{ij} + \Gamma^k_{il}\Gamma^m_{kj} - \Gamma^k_{ij}\Gamma^m_{kl}" />
                <p>また、<InlineMath math="R_{pijl} = g_{pm}R^m_{ijl}" /> とおく。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (平面の曲率テンソル)">
                <p>平面の直交座標では、<InlineMath math="g = I" /> で <InlineMath math="\Gamma^k_{ij} = 0" /> であるから、<InlineMath math="R^m_{ijl} = 0" /> である。極座標でも、Example 5.1-1 の <InlineMath math="\Gamma" /> から、たとえば <InlineMath math="R^r_{\theta r\theta} = \partial_r\Gamma^r_{\theta\theta} - \partial_\theta\Gamma^r_{\theta r} + \Gamma^k_{\theta\theta}\Gamma^r_{kr} - \Gamma^k_{\theta r}\Gamma^r_{k\theta} = -1 - 0 + 0 - \Gamma^\theta_{\theta r}\Gamma^r_{\theta\theta} = -1 + 1 = 0" /> で、座標によらず <InlineMath math="0" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                曲率テンソルは、<InlineMath math="g" /> から決まる内的な量です。ガウスの公式の可換性から、これが第二基本形式で書けることが、わかります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (ガウス方程式・コダッチ方程式)">
                <p>正則曲面片では、次の 2 つの方程式が成り立つ。</p>
                <p>(1) （ガウス方程式）</p>
                <BlockMath math="R_{pijl} = h_{il}\,h_{pj} - h_{ij}\,h_{pl}" />
                <p>(2) （コダッチ方程式）</p>
                <BlockMath math="\partial_l h_{ij} - \partial_j h_{il} = \Gamma^k_{il}\,h_{kj} - \Gamma^k_{ij}\,h_{kl}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ガウスの公式を <InlineMath math="u^l" /> で微分する。<InlineMath math="\sigma_{kl} = \Gamma^m_{kl}\sigma_m + h_{kl}N" /> と、ワインガルテンの公式 <InlineMath math="N_l = -a^m_l\sigma_m" /> を用いると、</p>
                <BlockMath math="\begin{aligned} \partial_l\sigma_{ij} &= \bigl(\partial_l\Gamma^m_{ij} + \Gamma^k_{ij}\Gamma^m_{kl} - h_{ij}a^m_l\bigr)\sigma_m \\ &\quad + \bigl(\partial_l h_{ij} + \Gamma^k_{ij}h_{kl}\bigr)N \end{aligned}" />
                <p>を得る。<InlineMath math="\partial_l\sigma_{ij} = \partial_j\sigma_{il}" />（偏微分の可換性）であるから、<InlineMath math="\sigma_m" /> と <InlineMath math="N" /> の係数が、それぞれ等しい。</p>
                <p className="mt-4"><InlineMath math="\sigma_m" /> の係数を等しいとおくと、<InlineMath math="\partial_l\Gamma^m_{ij} + \Gamma^k_{ij}\Gamma^m_{kl} - h_{ij}a^m_l = \partial_j\Gamma^m_{il} + \Gamma^k_{il}\Gamma^m_{kj} - h_{il}a^m_j" /> で、整理すると <InlineMath math="R^m_{ijl} = h_{il}a^m_j - h_{ij}a^m_l" /> を得る。両辺に <InlineMath math="g_{pm}" /> をかけ、<InlineMath math="g_{pm}a^m_j = h_{pj}" /> を用いれば、(1) が従う。</p>
                <p className="mt-4"><InlineMath math="N" /> の係数を等しいとおくと、<InlineMath math="\partial_l h_{ij} + \Gamma^k_{ij}h_{kl} = \partial_j h_{il} + \Gamma^k_{il}h_{kj}" /> で、移項して (2) を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-3 (球面でのコダッチ方程式)">
                <p>球面（<InlineMath math="(u^1, u^2) = (\theta, \varphi)" />）で、<InlineMath math="h_{11} = -r" />、<InlineMath math="h_{12} = 0" />、<InlineMath math="h_{22} = -r\sin^2\theta" /> である。(2) で <InlineMath math="(i, j, l) = (2, 1, 2)" /> とおくと、左辺は <InlineMath math="\partial_\varphi h_{21} - \partial_\theta h_{22} = 2r\sin\theta\cos\theta" /> である。右辺は、<InlineMath math="\Gamma^k_{22}h_{k1} - \Gamma^k_{21}h_{k2} = \Gamma^1_{22}h_{11} - \Gamma^2_{21}h_{22} = r\sin\theta\cos\theta + r\sin\theta\cos\theta" /> で、一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ガウス方程式のうち、独立な成分は、1 つだけです。それは、ガウス曲率で表されます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (ガウス方程式とガウス曲率)">
                <p>ガウス曲率 <InlineMath math="K" /> について、</p>
                <BlockMath math="K = \frac{R_{1212}}{EG - F^2} = \frac{E\,R^1_{212} + F\,R^2_{212}}{EG - F^2}" />
                <p>が成り立つ。ここで <InlineMath math="R^m_{212} = \partial_1\Gamma^m_{22} - \partial_2\Gamma^m_{21} + \Gamma^k_{22}\Gamma^m_{k1} - \Gamma^k_{21}\Gamma^m_{k2}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.2-1 (1) で <InlineMath math="(p, i, j, l) = (1, 2, 1, 2)" /> とおくと、<InlineMath math="R_{1212} = h_{22}h_{11} - h_{21}h_{12} = \ell n - m^2" /> を得る。Proposition 4.3-1 により <InlineMath math="K = (\ell n - m^2)/(EG - F^2)" /> であるから、1 つ目の等式が成り立つ。<InlineMath math="R_{1212} = g_{1m}R^m_{212} = ER^1_{212} + FR^2_{212}" /> から、2 つ目の等式も従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-4 (球面のガウス曲率)">
                <p>球面では <InlineMath math="F = 0" /> で、<InlineMath math="K = R^1_{212}/G" /> である。Example 5.1-1 の <InlineMath math="\Gamma" /> から、<InlineMath math="\Gamma^1_{22} = -\sin\theta\cos\theta" />、<InlineMath math="\Gamma^2_{12} = \cot\theta" />、<InlineMath math="\Gamma^1_{12} = 0" /> に注意して、</p>
                <BlockMath math="\begin{aligned} R^1_{212} &= \partial_\theta\Gamma^1_{22} - \Gamma^2_{12}\Gamma^1_{22} \\ &= (\sin^2\theta - \cos^2\theta) + \cos^2\theta = \sin^2\theta \end{aligned}" />
                <p>である。<InlineMath math="G = r^2\sin^2\theta" /> で割ると、<InlineMath math="K = 1/r^2" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="構造方程式の意味とボネの定理">
                <p>ガウス方程式とコダッチ方程式は、第一基本形式 <InlineMath math="g" /> と第二基本形式 <InlineMath math="h" /> が、空間内の曲面から来るための、必要条件です。逆に、この 2 つの方程式を満たす <InlineMath math="g, h" />（<InlineMath math="g" /> は正定値）が与えられれば、それを第一・第二基本形式にもつ曲面が、剛体運動を除いて、ただ 1 つ存在します（ボネの定理）。これは、曲線の基本定理（Theorem 1.5-1）の、曲面版です。証明は、フロベニウスの定理を用いるため、ここでは述べません。ガウス方程式の左辺 <InlineMath math="R_{1212}" /> は、<InlineMath math="g" /> だけで決まる量ですから、右辺の <InlineMath math="\ell n - m^2" /> も、<InlineMath math="g" /> だけで決まります。これが、次の節の驚異の定理です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「ガウス方程式とコダッチ方程式」を学びました。大切な点を次に整理します。続く §5.3 では「驚異の定理の証明」に進みます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ガウスの公式・ワインガルテンの公式が、基底 <InlineMath math="\{\sigma_1, \sigma_2, N\}" /> の微分を与える（Proposition 5.2-1）。</li>
                    <li>3 階微分の可換性から、ガウス方程式 <InlineMath math="R_{pijl} = h_{il}h_{pj} - h_{ij}h_{pl}" /> とコダッチ方程式が得られる（Theorem 5.2-1）。</li>
                    <li>ガウス曲率は <InlineMath math="K = R_{1212}/(EG - F^2)" /> で、<InlineMath math="g" /> の曲率テンソルで表される（Theorem 5.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
