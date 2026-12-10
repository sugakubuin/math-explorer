import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SpaceFormClassification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">断面曲率が定数 <InlineMath math="\kappa" /> の完備で単連結な空間を、空間形といいます（Definition 4.2-2）。球面、ユークリッド空間、双曲空間は、いずれも空間形です。本節では、逆に、空間形は、これら3つのモデルに限ることを示します（キリング＝ホップの定理）。証明の鍵は、定曲率空間では、指数写像の微分が、ヤコビ場の具体的な形によって、完全に決まることです。以下、<InlineMath math="n \ge 2" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定曲率空間のモデル</h2>
            <p className="leading-relaxed">定曲率 <InlineMath math="\kappa" /> のモデルを、<InlineMath math="\kappa" /> の符号ごとに用意します。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (モデル空間)">
                <p>実数 <InlineMath math="\kappa" /> に対し、関数 <InlineMath math="\mathrm{sn}_\kappa" /> を次で定める。</p>
                <BlockMath math="\mathrm{sn}_\kappa(s) = \begin{cases} \sin(\sqrt\kappa\,s)/\sqrt\kappa & (\kappa > 0) \\ s & (\kappa = 0) \\ \sinh(\sqrt{-\kappa}\,s)/\sqrt{-\kappa} & (\kappa < 0) \end{cases}" />
                <p>また、<InlineMath math="n" /> 次元の<b>モデル空間</b> <InlineMath math="M^n_\kappa" /> を、<InlineMath math="\kappa > 0" /> では半径 <InlineMath math="1/\sqrt\kappa" /> の球面、<InlineMath math="\kappa = 0" /> では <InlineMath math="\mathbb{R}^n" />、<InlineMath math="\kappa < 0" /> では上半空間 <InlineMath math="\{y > 0\}" /> に計量 <InlineMath math="(dx^2 + dy^2)/(-\kappa\,y^2)" /> を入れたものとする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (モデル空間の性質)">
                <p><InlineMath math="M^n_\kappa" /> は、完備で、単連結で、断面曲率が <InlineMath math="\kappa" /> である。実際、<InlineMath math="\kappa = 1" /> の球面と、<InlineMath math="\kappa = -1" /> の上半空間の曲率は、Example 4.2-3 と Example 4.2-4 で計算した。計量を <InlineMath math="c^2" /> 倍すると、曲率は <InlineMath math="1/c^2" /> 倍になる（Example 4.2-3）ので、一般の <InlineMath math="\kappa" /> が得られる。完備性は、Corollary 3.4-1（球面）と、Example 5.3-1（双曲空間）による。単連結性は、<InlineMath math="n \ge 2" /> の球面と、可縮な空間 <InlineMath math="\mathbb{R}^n" />、上半空間から従う。</p>
            </ContentBox>
            <p className="leading-relaxed">定曲率空間では、指数写像の微分が、<InlineMath math="\mathrm{sn}_\kappa" /> で書けます。これは、ヤコビ方程式を具体的に解くことで得られます。</p>

            <ContentBox type="lemma" title="Lemma 5.4-1 (定曲率空間の指数写像の微分)">
                <p>断面曲率が <InlineMath math="\kappa" /> の空間で、<InlineMath math="v \ne 0" /> が <InlineMath math="\exp_p" /> の定義域に属するとする。<InlineMath math="w \in T_pM" /> を、<InlineMath math="w = a\,v + w_\perp" />（<InlineMath math="w_\perp \perp v" />）と分け、<InlineMath math="P" /> を <InlineMath math="\gamma_v" /> に沿う <InlineMath math="p" /> から <InlineMath math="\gamma_v(1)" /> への平行移動とする。このとき、次が成り立つ。</p>
                <BlockMath math="d(\exp_p)_v(w) = a\,\gamma_v'(1) + \frac{\mathrm{sn}_\kappa(|v|)}{|v|}\,P(w_\perp)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d(\exp_p)_v(v) = \gamma_v'(1)" /> は、<InlineMath math="t \mapsto \exp_p(tv)" /> の微分である。<InlineMath math="w_\perp" /> について、Proposition 4.4-2 より <InlineMath math="J(t) = d(\exp_p)_{tv}(tw_\perp)" /> は、<InlineMath math="J(0) = 0" />、<InlineMath math="J'(0) = w_\perp" /> のヤコビ場である。<InlineMath math="W" /> を、<InlineMath math="W(0) = w_\perp" /> の、<InlineMath math="\gamma_v" /> に沿う平行なベクトル場とすると、<InlineMath math="W \perp \gamma_v'" /> で、Proposition 4.2-2 より <InlineMath math="R(\varphi W,\gamma_v')\gamma_v' = \kappa|v|^2\varphi W" /> である。<InlineMath math="J = \varphi(t)W" /> とおくと、ヤコビ方程式は次になる。</p>
                <BlockMath math="\varphi'' + \kappa|v|^2\varphi = 0, \qquad \varphi(0) = 0,\ \varphi'(0) = 1" />
                <p>この解は <InlineMath math="\varphi(t) = \mathrm{sn}_\kappa(|v|t)/|v|" /> である。<InlineMath math="d(\exp_p)_v(w_\perp) = J(1) = \varphi(1)W(1)" /> で、<InlineMath math="W(1) = P(w_\perp)" /> なので、公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この公式は、<InlineMath math="d(\exp_p)_v" /> が、<InlineMath math="v" /> と <InlineMath math="w" /> の長さと角度だけで決まることを意味します。したがって、2つの定曲率空間の指数写像は、接空間の線形等長写像で、引き戻し計量が一致します。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (引き戻し計量の一致)">
                <p><InlineMath math="(M,g)" /> と <InlineMath math="(M',g')" /> が、同じ次元で、ともに断面曲率が <InlineMath math="\kappa" /> であるとし、<InlineMath math="p \in M" />、<InlineMath math="p' \in M'" /> と、線形等長写像 <InlineMath math="I : T_pM \to T_{p'}M'" /> をとる。<InlineMath math="v" /> が <InlineMath math="\exp_p" /> と <InlineMath math="\exp_{p'}\circ I" /> の両方の定義域に入っているとき、次が成り立つ。</p>
                <BlockMath math="\exp_p^*g = \bigl(\exp_{p'}\circ I\bigr)^*g'" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v = 0" /> では、両辺とも <InlineMath math="g_p" /> である。<InlineMath math="v \ne 0" /> で、<InlineMath math="w,\tilde w \in T_pM" /> を、<InlineMath math="w = av + w_\perp" />、<InlineMath math="\tilde w = \tilde av + \tilde w_\perp" /> と分ける。Lemma 5.4-1 と、平行移動が内積を保ち、<InlineMath math="P(w_\perp) \perp \gamma_v'(1)" /> であることから</p>
                <BlockMath math="\begin{aligned} g\bigl(d(\exp_p)_vw,\,d(\exp_p)_v\tilde w\bigr) &= a\tilde a|v|^2 \\ &\quad + \frac{\mathrm{sn}_\kappa(|v|)^2}{|v|^2}\,g(w_\perp,\tilde w_\perp) \end{aligned}" />
                <p>である。右辺は、<InlineMath math="g_p" /> の内積と <InlineMath math="v" /> だけで決まり、<InlineMath math="I" /> で移した <InlineMath math="M'" /> でも同じ式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面の指数写像の引き戻し計量を見ます。</p>

            <ContentBox type="example" title="Example 5.4-2 (球面の指数写像の引き戻し計量)">
                <p><InlineMath math="S^2" /> の <InlineMath math="p" /> と <InlineMath math="v \ne 0" /> で、<InlineMath math="T_pM" /> を極座標 <InlineMath math="(r,\alpha)" /> で表すと、Proposition 5.4-1（<InlineMath math="\kappa = 1" />）は <InlineMath math="\exp_p^*g = dr^2 + \sin^2r\,d\alpha^2" /> を与える（Example 3.3-4）。<InlineMath math="r = \pi" /> で <InlineMath math="d\alpha" /> の係数が <InlineMath math="0" /> になるのは、半径 <InlineMath math="\pi" /> の円周が1点につぶれることに対応する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">空間形の分類</h2>
            <p className="leading-relaxed">空間形は、モデル空間と等長であることを示します。<InlineMath math="\kappa \le 0" /> の場合は、カルタン＝アダマールの定理（Theorem 5.3-1）から、直ちに従います。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (キリング＝ホップの定理)">
                <p><InlineMath math="n \ge 2" /> とする。完備で単連結で、断面曲率が定数 <InlineMath math="\kappa" /> である <InlineMath math="n" /> 次元リーマン多様体は、モデル空間 <InlineMath math="M^n_\kappa" /> と等長である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> を、そのような多様体とする。<InlineMath math="p \in M" />、<InlineMath math="p_0 \in M^n_\kappa" /> と、線形等長写像 <InlineMath math="I : T_pM \to T_{p_0}M^n_\kappa" /> をとる。</p>
                <p><InlineMath math="\kappa \le 0" /> の場合：<InlineMath math="M" /> と <InlineMath math="M^n_\kappa" /> は、ともに完備で、単連結で、<InlineMath math="K \le 0" /> なので、Theorem 5.3-1 より、<InlineMath math="\exp_p : T_pM \to M" /> と <InlineMath math="\exp_{p_0} : T_{p_0}M^n_\kappa \to M^n_\kappa" /> は微分同相である。<InlineMath math="F = \exp_{p_0}\circ I\circ\exp_p^{-1} : M \to M^n_\kappa" /> は微分同相で、Proposition 5.4-1 より <InlineMath math="F^*g_\kappa = g" /> なので、等長写像である。</p>
                <p><InlineMath math="\kappa > 0" /> の場合：（概略）Proposition 5.4-1 より、<InlineMath math="F = \exp_{p_0}\circ I\circ\exp_p^{-1}" /> は、<InlineMath math="p" /> の測地球から <InlineMath math="p_0" /> の測地球への等長写像である。<InlineMath math="p" /> のまわりの局所等長写像を、<InlineMath math="M" /> の曲線に沿って、次のように延長する。曲線上の各点 <InlineMath math="q" /> で、<InlineMath math="F" /> の定める線形等長写像 <InlineMath math="dF_q : T_qM \to T_{F(q)}M^n_\kappa" /> を用いて、<InlineMath math="q" /> を中心に Proposition 5.4-1 を適用すると、<InlineMath math="q" /> の測地球上の局所等長写像が得られ、元の <InlineMath math="F" /> と重なりで一致する（測地線の一意性による）。コンパクトな曲線に沿って、有限回で延長できる。<InlineMath math="M" /> は単連結なので、延長は曲線によらず（モノドロミー）、<InlineMath math="M" /> 全体で定義された局所等長写像 <InlineMath math="F : M \to M^n_\kappa" /> が得られる。<InlineMath math="M" /> は完備なので、Lemma 5.3-2 より <InlineMath math="F" /> は被覆写像で、<InlineMath math="M^n_\kappa" /> が単連結なので、1枚の被覆、すなわち等長写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">単連結とは限らない場合は、普遍被覆に定理を適用します。</p>

            <ContentBox type="corollary" title="Corollary 5.4-1 (完備な定曲率空間の商による記述)">
                <p>完備で連結な定曲率 <InlineMath math="\kappa" /> の多様体 <InlineMath math="M" /> は、<InlineMath math="M^n_\kappa" /> の等長変換の、自由かつ固有不連続に作用する部分群 <InlineMath math="\Gamma" /> による商 <InlineMath math="M^n_\kappa/\Gamma" /> と等長である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>普遍被覆 <InlineMath math="\widetilde M" /> に引き戻し計量を入れる。Lemma 5.2-1 より完備で、曲率は保たれるので（Proposition 4.2-1）、Theorem 5.4-1 より <InlineMath math="\widetilde M \cong M^n_\kappa" /> である。被覆変換群 <InlineMath math="\Gamma" /> は、局所等長写像 <InlineMath math="\widetilde M \to M" /> と可換な微分同相なので、等長変換で、自由かつ固有不連続に作用し、<InlineMath math="M = \widetilde M/\Gamma" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、定曲率空間の商を見ます。</p>

            <ContentBox type="example" title="Example 5.4-3 (定曲率空間の商)">
                <p>平坦トーラス <InlineMath math="T^n = \mathbb{R}^n/\mathbb{Z}^n" />（<InlineMath math="\kappa = 0" />）、実射影空間 <InlineMath math="\mathbb{R}P^n = S^n/\{\pm1\}" />（<InlineMath math="\kappa = 1" />）が、その例である。<InlineMath math="n = 2" /> では、<InlineMath math="\kappa = -1" /> で、種数が <InlineMath math="2" /> 以上の向き付け可能な閉曲面が <InlineMath math="\mathbb{H}^2/\Gamma" /> と書ける。このとき、面積はガウス＝ボンネの定理（3-14 微分幾何I の Theorem 7.3-1）から <InlineMath math="2\pi(2g-2)" /> と決まる。</p>
            </ContentBox>
            <p className="leading-relaxed">この結果から、定曲率空間の局所的な構造について、補足します。</p>

            <ContentBox type="remark" title="局所的な一意性">
                <p>Proposition 5.4-1 は、定曲率の空間が、局所的には、曲率の値と次元だけで決まることも意味しています。したがって、「断面曲率が定数」という条件は、局所的には、等長の差を一切許さない強い条件です。一方、一般の曲率の条件（たとえば、リッチ曲率が定数）では、局所的な自由度が大きく、分類は簡単ではありません。また、<InlineMath math="\kappa > 0" /> の場合に、本節では、モノドロミーによる延長の議論を概略にとどめました。完全な議論は、カルタン＝アンブローズ＝ヒックスの定理として知られています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>定曲率空間では、指数写像の微分が <InlineMath math="\mathrm{sn}_\kappa" /> で書ける（Lemma 5.4-1）。</li>
                    <li>同じ <InlineMath math="\kappa" /> の空間の指数写像は、同じ引き戻し計量をもつ（Proposition 5.4-1）。</li>
                    <li>完備で単連結な定曲率空間は、球面、<InlineMath math="\mathbb{R}^n" />、双曲空間に限る（Theorem 5.4-1）。</li>
                    <li>完備な定曲率空間は、モデル空間の商である（Corollary 5.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
