import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FundamentalGroupAndHomology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">基本群は、空間のループの、ホモトピー類のなす群で、一般には非可換です。1次ホモロジー群は、1次元のサイクルを、境界を除いて同一視した、アーベル群です。ループは、1次元のサイクルでもあるので、基本群から1次ホモロジー群への準同型が、自然に定まります。本節では、この準同型が、基本群のアーベル化と、1次ホモロジー群の同型を与えることを証明します。これによって、基本群の情報のうち、可換な部分が、ホモロジー群で計算できます。さらに、高次のホモトピー群から、ホモロジー群への準同型の導入として、フレヴィッツ写像を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1次ホモロジー群と基本群のアーベル化</h2>

            <p className="leading-relaxed">まず、群のアーベル化を思い出します。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (交換子群とアーベル化)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a, b" /> に対し、<InlineMath math="aba^{-1}b^{-1}" /> を<b>交換子（commutator）</b>という。交換子全体で生成される部分群 <InlineMath math="[G, G]" /> を<b>交換子群（commutator subgroup）</b>といい、商群 <InlineMath math="G^{ab} = G/[G, G]" /> を、<b>アーベル化（abelianization）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (アーベル化の例)">
                <p>(1) アーベル群では、<InlineMath math="[G, G] = 1" /> で、<InlineMath math="G^{ab} = G" /> である。</p>
                <p>(2) 3次対称群 <InlineMath math="S_3" /> では、<InlineMath math="[S_3, S_3] = A_3" /> で、<InlineMath math="S_3^{ab} \cong \mathbb{Z}/2" /> である。</p>
                <p>(3) 階数 <InlineMath math="m" /> の自由群 <InlineMath math="F_m" /> のアーベル化は、<InlineMath math="\mathbb{Z}^m" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">アーベル化は、群 <InlineMath math="G" /> から、アーベル群への準同型を、すべて決める、普遍的な構成です。すなわち、アーベル群 <InlineMath math="A" /> への準同型 <InlineMath math="G \to A" /> は、<InlineMath math="[G, G]" /> を消すので、<InlineMath math="G^{ab} \to A" /> を、一意に定めます。次に、ループを、特異1チェインとみなす写像を定義します。</p>

            <ContentBox type="definition" title="Definition 5.5-2 (フレヴィッツ準同型)">
                <p>弧状連結とは限らない空間 <InlineMath math="X" /> と、基点 <InlineMath math="x_0" /> について、ループ <InlineMath math="f : [0, 1] \to X" />（<InlineMath math="f(0) = f(1) = x_0" />）を、特異1単体とみなすと、<InlineMath math="\partial f = f(1) - f(0) = 0" /> なので、サイクルである。この類を対応させる写像 <InlineMath math="h : \pi_1(X, x_0) \to H_1(X)" />、<InlineMath math="[f] \mapsto [f]" /> を、<b>フレヴィッツ準同型（Hurewicz homomorphism）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-2 (フレヴィッツ準同型の例)">
                <p>円周 <InlineMath math="S^1" /> の基本群 <InlineMath math="\pi_1(S^1) \cong \mathbb{Z}" /> の生成元は、ループ <InlineMath math="\gamma(t) = e^{2\pi i t}" /> である。Proposition 4.3-3 の証明から、<InlineMath math="[\gamma]" /> は <InlineMath math="H_1(S^1) \cong \mathbb{Z}" /> の生成元で、<InlineMath math="h" /> は同型である。</p>
            </ContentBox>

            <p className="leading-relaxed">この写像が、実際に、群の準同型で、アーベル化と同型になることを示します。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (1次ホモロジー群と基本群のアーベル化)">
                <p><InlineMath math="X" /> が弧状連結ならば、<InlineMath math="h : \pi_1(X, x_0) \to H_1(X)" /> は、全射準同型で、核は交換子群である。すなわち、次の同型が成り立つ。</p>
                <BlockMath math="H_1(X) \cong \pi_1(X, x_0)^{ab}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h" /> は、ホモトピー類のとり方によらない。道ホモトピックなループ <InlineMath math="f \simeq g" /> では、Proposition 3.1-4 (2) より、<InlineMath math="f - g" /> が境界だからである。結合は、(3) より <InlineMath math="h([f][g]) = h([f]) + h([g])" /> なので、<InlineMath math="h" /> は準同型である。像はアーベル群なので、<InlineMath math="[\pi_1, \pi_1] \subset \ker h" /> で、<InlineMath math="\bar{h} : \pi_1^{ab} \to H_1(X)" /> を得る。</p>
                <p><b>全射性</b>。各点 <InlineMath math="x" /> に、<InlineMath math="x_0" /> から <InlineMath math="x" /> への道 <InlineMath math="\gamma_x" /> を選ぶ（<InlineMath math="\gamma_{x_0}" /> は定値）。特異1単体 <InlineMath math="\sigma" /> に対し、ループ <InlineMath math="\ell(\sigma) = \gamma_{\sigma(0)} \cdot \sigma \cdot \bar{\gamma}_{\sigma(1)}" /> を定める。Proposition 3.1-4 (3)(4) より、チェインとして、<InlineMath math="\ell(\sigma) \equiv \gamma_{\sigma(0)} + \sigma - \gamma_{\sigma(1)}" />（境界を除いて）である。サイクル <InlineMath math="z = \sum n_i \sigma_i" /> に対し、<InlineMath math="z - \sum n_i \ell(\sigma_i) \equiv \sum n_i (\gamma_{\sigma_i(1)} - \gamma_{\sigma_i(0)})" /> である。右辺は、<InlineMath math="\gamma_x" /> の、<InlineMath math="x" /> の点での係数が、<InlineMath math="\partial z" /> の <InlineMath math="x" /> の係数（符号つき）なので、<InlineMath math="\partial z = 0" /> より0である。したがって、<InlineMath math="z" /> は、ループ <InlineMath math="\ell(\sigma_i)" /> の整数係数の和と、ホモロジー同値で、<InlineMath math="h" /> の像に入る。</p>
                <p><b>単射性</b>。<InlineMath math="\psi : C_1(X) \to \pi_1(X, x_0)^{ab}" /> を、<InlineMath math="\psi(\sigma) = [\ell(\sigma)]" /> で、線型に定める。特異2単体 <InlineMath math="\tau" /> について、頂点を <InlineMath math="v_0, v_1, v_2" /> とし、辺を <InlineMath math="\tau_{ij}" /> と書くと、<InlineMath math="\tau_{01} \cdot \tau_{12}" /> と <InlineMath math="\tau_{02}" /> は、道ホモトピックである（<InlineMath math="\tau" /> 自体がホモトピー）。よって、<InlineMath math="\ell(\tau_{01}) \ell(\tau_{12}) \simeq \ell(\tau_{02})" /> で、<InlineMath math="\psi(\partial \tau) = \psi(\tau_{12}) - \psi(\tau_{02}) + \psi(\tau_{01}) = 0" /> である。したがって、<InlineMath math="\psi" /> は、<InlineMath math="H_1(X) \to \pi_1^{ab}" /> を誘導する。ループ <InlineMath math="f" /> に対し、<InlineMath math="\gamma_{x_0}" /> が定値なので、<InlineMath math="\psi(f) = [f]" /> で、<InlineMath math="\psi \circ \bar{h} = \mathrm{id}" /> である。よって、<InlineMath math="\bar{h}" /> は単射で、全射と合わせて同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">基本群の表示から、1次ホモロジー群を求めます。</p>

            <ContentBox type="example" title="Example 5.5-3 (基本群から1次ホモロジー群を求める)">
                <p>(1) 円周の楔和 <InlineMath math="\displaystyle \bigvee_m S^1" />：基本群は自由群 <InlineMath math="F_m" /> で、<InlineMath math="H_1 = \mathbb{Z}^m" />（Example 5.5-1 (3)）。</p>
                <p>(2) トーラス：<InlineMath math="\pi_1 = \mathbb{Z}^2" /> で、<InlineMath math="H_1 = \mathbb{Z}^2" /> である。</p>
                <p>(3) 種数 <InlineMath math="g" /> の向き付け可能な閉曲面：<InlineMath math="\pi_1 = \langle a_i, b_i \mid \prod [a_i, b_i] \rangle" /> で、関係式がアーベル化で自明になるので、<InlineMath math="H_1 = \mathbb{Z}^{2g}" /> である。</p>
                <p>(4) 向き付け不可能な閉曲面 <InlineMath math="N_k" />：<InlineMath math="\pi_1 = \langle a_i \mid a_1^2 \cdots a_k^2 \rangle" /> で、アーベル化は <InlineMath math="\mathbb{Z}^k / \langle (2, \ldots, 2) \rangle \cong \mathbb{Z}^{k-1} \oplus \mathbb{Z}/2" /> で、Proposition 5.4-2 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">特別な場合として、単連結空間を考えます。</p>

            <ContentBox type="corollary" title="Corollary 5.5-1 (単連結空間の1次ホモロジー群)">
                <p><InlineMath math="X" /> が単連結（弧状連結で <InlineMath math="\pi_1 = 1" />）ならば、<InlineMath math="H_1(X) = 0" /> である。逆は成り立たない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.5-1 より、<InlineMath math="H_1(X) \cong 1^{ab} = 0" /> である。逆が成り立たないことは、<InlineMath math="\pi_1" /> が、完全群（<InlineMath math="[G, G] = G" />）で、自明でない空間の例による。例えば、正20面体群の2重拡大（2元20面体群）が基本群となる、ポアンカレのホモロジー球面は、<InlineMath math="H_1 = 0" /> だが、単連結でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フレヴィッツ写像</h2>

            <p className="leading-relaxed">基本群から1次ホモロジー群への準同型は、高次のホモトピー群にも、拡張されます。球面からの写像が、ホモロジー群に誘導する準同型を使います。</p>

            <ContentBox type="definition" title="Definition 5.5-3 (フレヴィッツ写像)">
                <p>基点つきの連続写像 <InlineMath math="f : (S^n, s_0) \to (X, x_0)" /> の、基点を止めたホモトピー類全体を <InlineMath math="\pi_n(X, x_0)" /> と書く（<InlineMath math="n" /> 次ホモトピー集合、<InlineMath math="n \ge 1" /> では、ホモトピー群という）。<InlineMath math="H_n(S^n) \cong \mathbb{Z}" /> の生成元 <InlineMath math="u_n" /> を固定して、次の写像を、<b>フレヴィッツ写像（Hurewicz map）</b>という。</p>
                <BlockMath math="h_n : \pi_n(X, x_0) \to H_n(X),\qquad [f] \mapsto f_*(u_n)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-4 (フレヴィッツ写像の例)">
                <p>(1) <InlineMath math="X = S^n" /> のとき、<InlineMath math="h_n[f] = \deg f \cdot u_n" /> である。したがって、<InlineMath math="h_n : \pi_n(S^n) \to H_n(S^n) \cong \mathbb{Z}" /> は、写像度をとる写像である。</p>
                <p>(2) <InlineMath math="n = 1" /> では、<InlineMath math="h_1" /> は、Definition 5.5-2 のフレヴィッツ準同型と、一致する（<InlineMath math="S^1" /> の生成元として、<InlineMath math="\gamma" /> の類をとる）。</p>
            </ContentBox>

            <p className="leading-relaxed">フレヴィッツ写像が、ホモトピーによらず、かつ写像に関して自然であることは、ホモトピー不変性から従います。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (フレヴィッツ写像の性質)">
                <p>(1) <InlineMath math="h_n" /> は、<InlineMath math="f" /> のホモトピー類のとり方によらず、ひとつに定まる。</p>
                <p>(2) 基点つきの連続写像 <InlineMath math="g : (X, x_0) \to (Y, y_0)" /> に対し、<InlineMath math="h_n^Y \circ g_* = g_* \circ h_n^X" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ホモトピックな写像は、ホモロジー群に同じ準同型を導く（Theorem 3.2-1）。(2) <InlineMath math="(g \circ f)_* = g_* \circ f_*" /> による（Proposition 3.1-2）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">高次の場合についても、触れておきます。</p>

            <ContentBox type="remark" title="ホモトピー群とホモロジー群の関係">
                <p><InlineMath math="n \ge 2" /> では、<InlineMath math="\pi_n(X, x_0)" /> は、球面の貼り合わせによって、アーベル群になり、フレヴィッツ写像 <InlineMath math="h_n" /> は、群の準同型になります。フレヴィッツの定理は、<InlineMath math="n \ge 2" /> で、<InlineMath math="X" /> が <InlineMath math="(n-1)" /> 連結（<InlineMath math="k < n" /> でつねに <InlineMath math="\pi_k(X) = 0" />）ならば、<InlineMath math="h_n : \pi_n(X) \to H_n(X)" /> が同型になる、という主張です。<InlineMath math="n = 1" /> のときの Theorem 5.5-1 が、その最初の場合に当たります。本書では、この定理は証明しません。ホモトピー群が、一般には計算しにくい（球面のホモトピー群は、未解決の部分が多い）のに対し、ホモロジー群が、計算しやすいという対比が、代数的トポロジーで、ホモロジーが中心的に使われる理由の1つです。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フレヴィッツ準同型 <InlineMath math="h : \pi_1 \to H_1" /> は、全射準同型で、核は交換子群である（Theorem 5.5-1）。</li>
                    <li>したがって、<InlineMath math="H_1(X) \cong \pi_1(X)^{ab}" /> で、基本群の表示から、<InlineMath math="H_1" /> が計算できる。</li>
                    <li>単連結空間の <InlineMath math="H_1" /> は 0 だが、逆は成り立たない（Corollary 5.5-1）。</li>
                    <li>フレヴィッツ写像 <InlineMath math="h_n : \pi_n \to H_n" /> は、写像度の一般化で、自然である（Proposition 5.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
