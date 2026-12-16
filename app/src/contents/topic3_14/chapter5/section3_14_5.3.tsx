import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProofOfTheoremaEgregium() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ガウス曲率 <InlineMath math="K = \kappa_1\kappa_2" /> は、定義では、法ベクトルの微分（形状作用素）を使い、曲面が空間内でどう曲がっているかに依存するように見えます。しかし、前の節のガウス方程式は、<InlineMath math="K" /> を、第一基本形式 <InlineMath math="E, F, G" /> だけで表せることを意味します。ガウスは、この結果に感銘を受け、「驚異の定理（Theorema Egregium）」と名づけました。この節では、その定理を示し、直交座標系での具体的な公式を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウスの驚異の定理</h2>

            <p className="leading-relaxed">
                Theorem 5.2-2 の右辺を、よく見ましょう。<InlineMath math="R^m_{212}" /> は、クリストッフェル記号とその 1 階微分から作られ、クリストッフェル記号は、Theorem 5.1-1 により、<InlineMath math="g_{ij}" /> の 1 階微分から作られます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (ガウスの驚異の定理)">
                <p>ガウス曲率 <InlineMath math="K" /> は、第一基本形式の係数 <InlineMath math="E, F, G" /> と、その 2 階までの偏微分だけで表される。すなわち、<InlineMath math="K" /> は、曲面の内的な量である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.2-2 により、<InlineMath math="K = (ER^1_{212} + FR^2_{212})/(EG - F^2)" /> である。Definition 5.2-1 より、<InlineMath math="R^m_{212}" /> は、<InlineMath math="\Gamma^m_{22}, \Gamma^m_{21}" /> の 1 階偏微分と、<InlineMath math="\Gamma" /> どうしの積の和である。Theorem 5.1-1 により、<InlineMath math="\Gamma^k_{ij}" /> は <InlineMath math="g_{ij}" /> の 1 階偏微分と <InlineMath math="g^{kl}" /> の積であるから、<InlineMath math="R^m_{212}" /> は、<InlineMath math="E, F, G" /> と、その 2 階までの偏微分だけから作られる。したがって、<InlineMath math="K" /> もそうである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-1 (平面と円柱、ヘリコイドとカテノイド)">
                <p>平面は、<InlineMath math="E = G = 1" />、<InlineMath math="F = 0" /> で、<InlineMath math="K = 0" /> である。円柱も、同じ <InlineMath math="E, F, G" /> をもつから、Theorem 5.3-1 により <InlineMath math="K = 0" /> である。これは、Example 4.3-1 の直接計算（<InlineMath math="\kappa_1\kappa_2 = 1 \cdot 0 = 0" />）と一致する。また、ヘリコイドとカテノイドは、同じ <InlineMath math="E, F, G" />（Example 3.3-2）をもち、Example 4.3-5 のように、対応する点で <InlineMath math="K" /> が等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この定理から、等長写像で、ガウス曲率が保たれることが、すぐにわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (等長写像とガウス曲率)">
                <p><InlineMath math="f: S_1 \to S_2" /> が（局所）等長写像ならば、<InlineMath math="p \in S_1" /> において、</p>
                <BlockMath math="K_2(f(p)) = K_1(p)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.3-1 により、<InlineMath math="p" /> の近傍の局所座標 <InlineMath math="\sigma_1" /> と、<InlineMath math="\sigma_2 = f \circ \sigma_1" /> で、<InlineMath math="E, F, G" /> が一致する。Theorem 5.3-1 により、<InlineMath math="K" /> は、<InlineMath math="E, F, G" /> だけで決まるから、対応する点での値が一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                特に、ガウス曲率が異なる曲面は、局所的にも等長ではありません。これが、地図の歪みについての、数学的な説明になります。
            </p>

            <ContentBox type="corollary" title="Corollary 5.3-2 (球面は平面に局所等長でない)">
                <p>球面の開集合から、平面の開集合への等長写像は、存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>半径 <InlineMath math="r" /> の球面では <InlineMath math="K = 1/r^2 > 0" />（Example 4.3-1）で、平面では <InlineMath math="K = 0" /> である。等長写像が存在すれば、Corollary 5.3-1 により、<InlineMath math="1/r^2 = 0" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (地図の歪み)">
                <p>地球（球面）の一部を、平面の地図に写すとき、距離と角度を、すべて保つことはできない。実際、メルカトル図法は角度を保つが、面積は歪む。また、正積図法は、面積を保つが、角度は歪む。いずれの図法も、Corollary 5.3-2 のため、距離を保てない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直交座標系でのガウス曲率の公式</h2>

            <p className="leading-relaxed">
                驚異の定理は、<InlineMath math="K" /> が <InlineMath math="E, F, G" /> で書けることを主張しますが、具体的な式は、複雑です。座標曲線が直交する場合には、簡潔な公式が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (直交座標系でのガウス曲率)">
                <p><InlineMath math="F = 0" /> のとき、ガウス曲率は、次で与えられる。</p>
                <BlockMath math="K = -\frac{1}{2\sqrt{EG}}\left[\Bigl(\frac{G_u}{\sqrt{EG}}\Bigr)_u + \Bigl(\frac{E_v}{\sqrt{EG}}\Bigr)_v\right]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F = 0" /> のとき、Theorem 5.2-2 より <InlineMath math="K = R^1_{212}/G" /> である。Proposition 5.1-2 の値を、</p>
                <BlockMath math="R^1_{212} = \partial_u\Gamma^1_{22} - \partial_v\Gamma^1_{12} + \Gamma^k_{22}\Gamma^1_{k1} - \Gamma^k_{12}\Gamma^1_{k2}" />
                <p>に代入する。右辺の和を展開すると、</p>
                <BlockMath math="\begin{aligned} R^1_{212} &= -\Bigl(\frac{G_u}{2E}\Bigr)_u - \Bigl(\frac{E_v}{2E}\Bigr)_v - \frac{E_uG_u}{4E^2} \\ &\quad + \frac{E_vG_v}{4EG} - \frac{E_v^2}{4E^2} + \frac{G_u^2}{4EG} \end{aligned}" />
                <p>となる。これを <InlineMath math="G" /> で割って、<InlineMath math="u" /> 微分の項と <InlineMath math="v" /> 微分の項に分ける。<InlineMath math="u" /> の項は、</p>
                <BlockMath math="\begin{aligned} &-\frac{G_{uu}}{2EG} + \frac{E_uG_u}{2E^2G} - \frac{E_uG_u}{4E^2G} + \frac{G_u^2}{4EG^2} \\ &= -\frac{G_{uu}}{2EG} + \frac{E_uG_u}{4E^2G} + \frac{G_u^2}{4EG^2} \end{aligned}" />
                <p>で、<InlineMath math="v" /> の項は、</p>
                <BlockMath math="\begin{aligned} &-\frac{E_{vv}}{2EG} + \frac{E_v^2}{2E^2G} - \frac{E_v^2}{4E^2G} + \frac{E_vG_v}{4EG^2} \\ &= -\frac{E_{vv}}{2EG} + \frac{E_v^2}{4E^2G} + \frac{E_vG_v}{4EG^2} \end{aligned}" />
                <p>である。一方、定理の右辺の <InlineMath math="u" /> 微分を計算すると、<InlineMath math="-\dfrac{1}{2\sqrt{EG}}\Bigl(\dfrac{G_u}{\sqrt{EG}}\Bigr)_u = -\dfrac{G_{uu}}{2EG} + \dfrac{G_u(E_uG + EG_u)}{4E^2G^2}" /> で、これは上の <InlineMath math="u" /> の項に一致する。<InlineMath math="v" /> 微分も同様に、<InlineMath math="-\dfrac{E_{vv}}{2EG} + \dfrac{E_v(E_vG + EG_v)}{4E^2G^2}" /> で、一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-3 (球面とトーラスのガウス曲率)">
                <p>球面では、<InlineMath math="E = r^2" />、<InlineMath math="G = r^2\sin^2\theta" /> で、<InlineMath math="\sqrt{EG} = r^2\sin\theta" />、<InlineMath math="G_u/\sqrt{EG} = 2\cos\theta" /> であるから、<InlineMath math="K = -\dfrac{1}{2r^2\sin\theta}\cdot(-2\sin\theta) = \dfrac{1}{r^2}" /> である。トーラスでは、<InlineMath math="E = r^2" />、<InlineMath math="G = (R + r\cos u)^2" /> で、<InlineMath math="\sqrt{EG} = r(R + r\cos u)" />、<InlineMath math="G_u/\sqrt{EG} = -2\sin u" /> であるから、</p>
                <BlockMath math="K = -\frac{-2\cos u}{2r(R + r\cos u)} = \frac{\cos u}{r(R + r\cos u)}" />
                <p>となる。Example 4.3-2 の計算と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                特に <InlineMath math="E = 1" /> の場合（<InlineMath math="u" /> 座標が弧長パラメータになっている場合）には、公式がさらに簡単になります。測地極座標など、重要な座標系で、よく使われます。
            </p>

            <ContentBox type="corollary" title="Corollary 5.3-3 (E = 1 の場合)">
                <p><InlineMath math="E = 1" />、<InlineMath math="F = 0" /> のとき、</p>
                <BlockMath math="K = -\frac{(\sqrt{G})_{uu}}{\sqrt{G}}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E = 1" /> のとき、Theorem 5.3-2 の <InlineMath math="v" /> 微分の項は消え、<InlineMath math="\sqrt{EG} = \sqrt{G}" /> である。<InlineMath math="G_u/\sqrt{G} = 2(\sqrt{G})_u" /> であるから、<InlineMath math="K = -\dfrac{1}{2\sqrt{G}}\cdot 2(\sqrt{G})_{uu} = -\dfrac{(\sqrt{G})_{uu}}{\sqrt{G}}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-4 (定曲率の計量)">
                <p>平面の極座標 <InlineMath math="ds^2 = dr^2 + r^2d\theta^2" /> では、<InlineMath math="\sqrt{G} = r" /> で <InlineMath math="(\sqrt{G})_{rr} = 0" /> であるから、<InlineMath math="K = 0" /> である。<InlineMath math="ds^2 = du^2 + \sin^2 u\,dv^2" /> では、<InlineMath math="\sqrt{G} = \sin u" /> で <InlineMath math="K = -(-\sin u)/\sin u = 1" /> である（単位球面）。<InlineMath math="ds^2 = du^2 + \cosh^2 u\,dv^2" /> では、<InlineMath math="K = -\cosh u/\cosh u = -1" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="驚異の定理の意義と高次元への一般化">
                <p>驚異の定理は、「曲面の内側に住む存在が、外の空間を見ずに、自分の世界の曲がり具合を知ることができる」ことを意味します。たとえば、地上で三角形を測量して、角の和が <InlineMath math="\pi" /> を超えれば、地球が丸いことがわかります（第 7 章のガウス＝ボンネの定理）。この考えは、リーマンによって、任意次元の多様体に一般化されました。そこでは、ガウス曲率の代わりに、曲率テンソル <InlineMath math="R^m_{ijl}" /> が、内的な曲がり具合を表します。一般相対性理論では、時空の曲率が重力を表します。なお、主曲率 <InlineMath math="\kappa_1, \kappa_2" /> や、平均曲率 <InlineMath math="H" /> は、単独では内的な量ではありません。内的なのは、その積 <InlineMath math="K" /> だけです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「驚異の定理の証明」について見てきました。最後に、要点をまとめておきます。次の第6章では「測地線」を学びます。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ガウス曲率は、<InlineMath math="E, F, G" /> とその 2 階までの微分だけで決まる内的な量である（Theorem 5.3-1）。</li>
                    <li>等長写像はガウス曲率を保ち、球面は平面に局所等長でない（Corollary 5.3-1、Corollary 5.3-2）。</li>
                    <li>直交座標系では、<InlineMath math="K" /> は Theorem 5.3-2 の公式で与えられ、<InlineMath math="E = 1" /> のときは <InlineMath math="K = -(\sqrt{G})_{uu}/\sqrt{G}" /> である（Corollary 5.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
