import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TransversalityTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">横断性は、特別な条件に思えるかもしれません。しかし実際には、どんな写像も、少し動かすだけで横断的にできます。本節では、この事実を、サードの定理から導きます。まず、パラメータをもつ写像の族が横断的ならば、ほとんどすべてのパラメータで、各メンバーが横断的になることを示します。次に、与えられた写像に対して、そのような族を、ベクトル場の流れを使って具体的に構成します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメータ付き横断性定理</h2>

            <p className="leading-relaxed">写像 <InlineMath math="F : M \times S \to N" /> を、<InlineMath math="s \in S" /> をパラメータとする写像の族 <InlineMath math="f_s = F(\cdot, s)" /> と見ます。族全体としての <InlineMath math="F" /> が横断的ならば、ほとんどすべての <InlineMath math="s" /> で <InlineMath math="f_s" /> も横断的です。これがサードの定理の応用になります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (パラメータ付き横断性定理)">
                <p><InlineMath math="M, S, N" /> を境界のない滑らかな多様体、<InlineMath math="W \subset N" /> を部分多様体とし、<InlineMath math="F : M \times S \to N" /> を滑らかな写像で、<InlineMath math="F \pitchfork W" /> を満たすものとする。<InlineMath math="f_s(x) = F(x, s)" /> とおくとき、測度ゼロの集合を除くすべての <InlineMath math="s \in S" /> について、<InlineMath math="f_s \pitchfork W" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.3-1 より、<InlineMath math="Z = F^{-1}(W)" /> は <InlineMath math="M \times S" /> の部分多様体（または空）である。射影 <InlineMath math="\pi : M \times S \to S" /> の <InlineMath math="Z" /> への制限を <InlineMath math="\pi|_Z : Z \to S" /> とする。Theorem 1.2-1（サードの定理）より、<InlineMath math="\pi|_Z" /> の臨界値の集合は <InlineMath math="S" /> で測度ゼロである。したがって、<InlineMath math="\pi|_Z" /> の正則値 <InlineMath math="s" /> について <InlineMath math="f_s \pitchfork W" /> を示せば十分である。</p>
                <p><InlineMath math="p \in M" /> を <InlineMath math="f_s(p) = q \in W" /> となる点とする。このとき <InlineMath math="(p, s) \in Z" /> である。任意の <InlineMath math="v \in T_qN" /> について、<InlineMath math="v \in df_s(T_pM) + T_qW" /> を示す。<InlineMath math="F \pitchfork W" /> より、<InlineMath math="a \in T_pM" />、<InlineMath math="b \in T_sS" />、<InlineMath math="w \in T_qW" /> で、次を満たすものがある。</p>
                <BlockMath math="v = dF_{(p,s)}(a, b) + w" />
                <p><InlineMath math="s" /> は <InlineMath math="\pi|_Z" /> の正則値なので、<InlineMath math="d(\pi|_Z)_{(p,s)} : T_{(p,s)}Z \to T_sS" /> は全射である。したがって、<InlineMath math="(a', b) \in T_{(p,s)}Z" /> で、第2成分が上の <InlineMath math="b" /> に一致するものがある。Theorem 1.3-1 より <InlineMath math="T_{(p,s)}Z = dF^{-1}(T_qW)" /> なので、<InlineMath math="w' = dF_{(p,s)}(a', b) \in T_qW" /> である。<InlineMath math="dF" /> の線形性から、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} (df_s)_p(a - a') &= dF_{(p,s)}(a - a', 0) \\ &= dF_{(p,s)}(a, b) - dF_{(p,s)}(a', b) \\ &= v - w - w' \end{aligned}" />
                <p>したがって、<InlineMath math="v = (df_s)_p(a - a') + (w + w') \in df_s(T_pM) + T_qW" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">パラメータが1次元の簡単な場合で、定理の働きを確かめましょう。</p>

            <ContentBox type="example" title="Example 1.4-1 (パラメータ付き横断性の例)">
                <p>(1) <InlineMath math="F : \mathbb{R} \times \mathbb{R} \to \mathbb{R}" />、<InlineMath math="F(x, s) = x^2 - s" /> と、<InlineMath math="W = \{0\}" /> を考える。<InlineMath math="\partial F / \partial s = -1 \ne 0" /> なので、<InlineMath math="F" /> は沈め込みで、<InlineMath math="F \pitchfork W" /> である。<InlineMath math="f_s(x) = x^2 - s" /> が <InlineMath math="\{0\}" /> に横断的であるとは、<InlineMath math="0" /> が <InlineMath math="f_s" /> の正則値であること、すなわち <InlineMath math="f_s^{-1}(0) = \{x : x^2 = s\}" /> の点で <InlineMath math="2x \ne 0" /> であることである。これは <InlineMath math="s \ne 0" /> のときに成り立ち、例外は <InlineMath math="s = 0" /> の1点のみである。</p>
                <p>(2) <InlineMath math="F : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2" />、<InlineMath math="F(t, s) = (t, t^2 + s)" /> と、<InlineMath math="W = \{y = 0\}" /> を考える。<InlineMath math="dF = \begin{pmatrix} 1 & 0 \\ 2t & 1 \end{pmatrix}" /> は正則で、<InlineMath math="F" /> は沈め込みである。<InlineMath math="f_s \pitchfork W" /> は、放物線 <InlineMath math="y = t^2 + s" /> が <InlineMath math="x" /> 軸に接さないことで、<InlineMath math="s = 0" /> を除いて成り立つ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">任意の写像の横断的な近似</h2>

            <p className="leading-relaxed">次に、与えられた写像 <InlineMath math="f : M \to N" /> を含む、沈め込みの族 <InlineMath math="F" /> を構成します。ここで使うのが、<InlineMath math="N" /> 上の、コンパクトな台をもつ有限個のベクトル場の流れです。そのようなベクトル場で、接空間を張るものがとれることを、まず示します。</p>

            <ContentBox type="lemma" title="Lemma 1.4-1 (接空間を張るベクトル場)">
                <p><InlineMath math="N" /> を <InlineMath math="n" /> 次元の滑らかな多様体、<InlineMath math="K \subset N" /> をコンパクト集合とする。<InlineMath math="N" /> 上の、コンパクトな台をもつ滑らかなベクトル場 <InlineMath math="X_1, \ldots, X_k" /> で、すべての <InlineMath math="q \in K" /> について、<InlineMath math="X_1(q), \ldots, X_k(q)" /> が <InlineMath math="T_qN" /> を張るものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="q \in K" /> に対し、<InlineMath math="q" /> のまわりのチャート <InlineMath math="(V_q, \psi_q)" /> と、切断関数（4-6 多様体論 の Corollary 1.5-1）<InlineMath math="b_q : N \to [0, 1]" /> で、台が <InlineMath math="V_q" /> に含まれるコンパクト集合で、<InlineMath math="q" /> の開近傍 <InlineMath math="O_q" /> 上で <InlineMath math="b_q = 1" /> となるものをとる。<InlineMath math="K" /> はコンパクトなので、有限個の <InlineMath math="O_{q_1}, \ldots, O_{q_\ell}" /> で覆われる。<InlineMath math="V_{q_i}" /> 上の座標ベクトル場 <InlineMath math="\partial / \partial x^j" />（<InlineMath math="1 \le j \le n" />）に <InlineMath math="b_{q_i}" /> をかけて、<InlineMath math="N" /> 全体に <InlineMath math="0" /> で拡張したものを <InlineMath math="X_{(i,j)}" /> とする。これらは、コンパクトな台をもつ滑らかなベクトル場である。<InlineMath math="q \in K" /> について、ある <InlineMath math="i" /> で <InlineMath math="q \in O_{q_i}" /> となり、そこで <InlineMath math="X_{(i,j)}(q) = \partial / \partial x^j|_q" />（<InlineMath math="j = 1, \ldots, n" />）は <InlineMath math="T_qN" /> の基底である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を用いて、写像 <InlineMath math="f" /> の摂動（せつどう）の族を構成し、横断性定理を得ます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (横断性定理)">
                <p><InlineMath math="M" /> を境界のないコンパクトな多様体、<InlineMath math="N" /> を境界のない多様体、<InlineMath math="W \subset N" /> を部分多様体とし、<InlineMath math="f : M \to N" /> を滑らかな写像とする。このとき、ある開球 <InlineMath math="B \subset \mathbb{R}^k" /> と、滑らかな写像 <InlineMath math="F : M \times B \to N" /> で、次を満たすものがある。</p>
                <p>(1) <InlineMath math="F(x, 0) = f(x)" /> である。</p>
                <p>(2) <InlineMath math="F" /> は沈め込みである。</p>
                <p>(3) 測度ゼロの集合を除くすべての <InlineMath math="s \in B" /> について、<InlineMath math="f_s = F(\cdot, s)" /> は <InlineMath math="W" /> に横断的である。</p>
                <p>特に、<InlineMath math="s \to 0" /> となる横断的な <InlineMath math="f_s" /> が存在し、<InlineMath math="f_s" /> は <InlineMath math="s \to 0" /> で <InlineMath math="f" /> に（その各階の導関数とともに、一様に）収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K = f(M)" /> は <InlineMath math="N" /> のコンパクト集合である。Lemma 1.4-1 より、コンパクトな台をもつベクトル場 <InlineMath math="X_1, \ldots, X_k" /> で、<InlineMath math="K" /> の各点で接空間を張るものをとる。<InlineMath math="N \times \mathbb{R}^k" /> 上のベクトル場 <InlineMath math="Y" /> を、次で定める。</p>
                <BlockMath math="Y(q, s) = \Bigl(\sum_{i=1}^k s_i X_i(q),\ 0\Bigr)" />
                <p><InlineMath math="s" /> を固定すると、<InlineMath math="X_s = \sum s_i X_i" /> はコンパクトな台をもつので、完備である（4-6 多様体論 の Proposition 4.3-1）。したがって、<InlineMath math="Y" /> の積分曲線は、第2成分 <InlineMath math="s" /> が一定で、第1成分は <InlineMath math="X_s" /> の積分曲線であり、すべての時刻で定義される。ゆえに、<InlineMath math="Y" /> のフロー <InlineMath math="\Theta : \mathbb{R} \times N \times \mathbb{R}^k \to N \times \mathbb{R}^k" /> は大域的に定義され、滑らかである（4-6 多様体論 の Theorem 4.3-2）。<InlineMath math="\Phi(q, s)" /> を、<InlineMath math="\Theta(1, (q, s))" /> の <InlineMath math="N" /> 成分とし、次のように定める。</p>
                <BlockMath math="F_0(x, s) = \Phi(f(x), s) \qquad (x \in M,\ s \in \mathbb{R}^k)" />
                <p><InlineMath math="F_0" /> は滑らかで、<InlineMath math="s = 0" /> では <InlineMath math="X_0 = 0" /> のフローは恒等写像なので、<InlineMath math="F_0(x, 0) = f(x)" /> である。<InlineMath math="s = \varepsilon e_i" /> のとき、<InlineMath math="X_s = \varepsilon X_i" /> のフローは、<InlineMath math="X_i" /> のフローの時刻 <InlineMath math="\varepsilon" /> での写像に一致するので、<InlineMath math="\partial F_0 / \partial s_i (x, 0) = X_i(f(x))" /> である。<InlineMath math="f(x) \in K" /> なので、これらは <InlineMath math="T_{f(x)}N" /> を張る。したがって、<InlineMath math="dF_0" /> は <InlineMath math="M \times \{0\}" /> の各点で全射である。</p>
                <p>微分が全射になる点の集合は開集合であり（Proposition 1.1-1 (1)）、<InlineMath math="M \times \{0\}" /> を含む。<InlineMath math="M" /> はコンパクトなので、ある <InlineMath math="\delta > 0" /> について、<InlineMath math="M \times B_\delta" />（<InlineMath math="B_\delta" /> は原点中心の半径 <InlineMath math="\delta" /> の開球）がこの開集合に含まれる。<InlineMath math="B = B_\delta" /> とし、<InlineMath math="F = F_0|_{M \times B}" /> とおく。これは沈め込みなので、すべての部分多様体 <InlineMath math="W" /> に横断的である。Theorem 1.4-1 より、ほとんどすべての <InlineMath math="s \in B" /> で、<InlineMath math="f_s \pitchfork W" /> である。</p>
                <p>最後の主張は、<InlineMath math="F" /> が <InlineMath math="M \times \overline{B_{\delta/2}}" />（コンパクト）上で、局所座標表示のすべての導関数が一様連続であることによる。測度ゼロの集合は空でない開集合を含まないので（Lemma 1.2-1 (3)）、<InlineMath math="s \to 0" /> となる横断的な <InlineMath math="f_s" /> がとれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">横断性定理の最も重要な帰結は、任意の写像が、横断的な写像と、滑らかにホモトピックであることです。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (横断的な写像へのホモトピー)">
                <p><InlineMath math="M" /> が境界のないコンパクトな多様体のとき、任意の滑らかな写像 <InlineMath math="f : M \to N" /> と部分多様体 <InlineMath math="W \subset N" /> について、<InlineMath math="W" /> に横断的な滑らかな写像 <InlineMath math="g : M \to N" /> で、<InlineMath math="f" /> と滑らかにホモトピックなものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.4-2 の <InlineMath math="F" /> と、<InlineMath math="f_s \pitchfork W" /> となる <InlineMath math="s \in B" /> をとり、<InlineMath math="g = f_s" /> とする。<InlineMath math="B" /> は凸なので、<InlineMath math="H(x, t) = F(x, ts)" />（<InlineMath math="t \in [0, 1]" />、必要なら <InlineMath math="t" /> の定義域を少し広げる）は、<InlineMath math="f = H(\cdot, 0)" /> から <InlineMath math="g = H(\cdot, 1)" /> への滑らかなホモトピーである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な族で、定理の主張を確かめましょう。</p>

            <ContentBox type="example" title="Example 1.4-2 (円周を動かして横断的にする)">
                <p>包含写像 <InlineMath math="f : S^1 \to \mathbb{R}^2" /> と、直線 <InlineMath math="W = \{y = c\}" /> を考える。族 <InlineMath math="F(\theta, s) = (\cos\theta, \sin\theta + s)" /> は、円周を <InlineMath math="y" /> 方向に <InlineMath math="s" /> だけ平行移動したものである。<InlineMath math="\partial F / \partial s = (0, 1)" /> は <InlineMath math="W" /> の接ベクトル <InlineMath math="(1, 0)" /> と一次独立なので、<InlineMath math="F \pitchfork W" /> である（<InlineMath math="F" /> は沈め込みではない）。<InlineMath math="f_s(\theta) \in W" /> となるのは <InlineMath math="\sin\theta = c - s" /> のときで、<InlineMath math="df_s(\partial_\theta) = (-\sin\theta, \cos\theta)" /> が <InlineMath math="(1, 0)" /> に平行になるのは <InlineMath math="\cos\theta = 0" />、すなわち <InlineMath math="\sin\theta = \pm 1" /> のときである。よって <InlineMath math="f_s \pitchfork W" /> が成り立たないのは、<InlineMath math="c - s = \pm 1" /> の2点のみで、これは測度ゼロである。Theorem 1.4-1 の結論と整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">部分多様体どうしの横断性については、写像の摂動を、部分多様体の摂動として解釈する必要があります。そのために、埋め込みが小さな摂動で保たれることを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (埋め込みの安定性)">
                <p><InlineMath math="X" /> を境界のないコンパクトな多様体、<InlineMath math="F : X \times B \to M" />（<InlineMath math="B" /> は <InlineMath math="\mathbb{R}^k" /> の原点を含む開球）を滑らかな写像で、<InlineMath math="f_0 = F(\cdot, 0)" /> が埋め込みであるものとする。このとき、ある <InlineMath math="\delta > 0" /> があって、<InlineMath math="|s| < \delta" /> のとき <InlineMath math="f_s" /> は埋め込みである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_0" /> ははめ込みなので、<InlineMath math="d(f_0)_x" /> は単射である。<InlineMath math="d(f_s)_x" /> が単射であることは、開条件（Proposition 1.1-1 (1) の証明と同様に、ヤコビ行列のある小行列式が <InlineMath math="0" /> でないこと）なので、<InlineMath math="X \times \{0\}" /> の開近傍で成り立つ。<InlineMath math="X" /> がコンパクトなので、ある <InlineMath math="\delta_1" /> について、<InlineMath math="|s| < \delta_1" /> ならば <InlineMath math="f_s" /> ははめ込みである。</p>
                <p>単射性を示す。そうでないとすると、<InlineMath math="s_k \to 0" /> と、<InlineMath math="x_k \ne y_k" /> で <InlineMath math="f_{s_k}(x_k) = f_{s_k}(y_k)" /> となるものがある。<InlineMath math="X" /> のコンパクト性より、部分列で <InlineMath math="x_k \to x" />、<InlineMath math="y_k \to y" /> とする。極限で <InlineMath math="f_0(x) = f_0(y)" /> で、<InlineMath math="f_0" /> は単射なので <InlineMath math="x = y" /> である。写像 <InlineMath math="G : X \times B \to M \times B" />、<InlineMath math="G(z, s) = (F(z, s), s)" /> を考える。<InlineMath math="dG_{(x, 0)}" /> は単射（<InlineMath math="df_0" /> が単射なので）で、<InlineMath math="G" /> は <InlineMath math="(x, 0)" /> ではめ込みである。はめ込みの標準形（4-6 多様体論 の Corollary 3.2-1）より、<InlineMath math="G" /> は <InlineMath math="(x, 0)" /> の近傍で単射である。<InlineMath math="k" /> が大きいとき、<InlineMath math="(x_k, s_k)" /> と <InlineMath math="(y_k, s_k)" /> はともにこの近傍に含まれ、<InlineMath math="G(x_k, s_k) = G(y_k, s_k)" /> となるので <InlineMath math="x_k = y_k" /> である。これは矛盾である。したがって、ある <InlineMath math="\delta_2" /> があって、<InlineMath math="|s| < \delta_2" /> ならば <InlineMath math="f_s" /> は単射である。<InlineMath math="\delta = \min(\delta_1, \delta_2)" /> とする。コンパクトな多様体から、ハウスドルフ空間への単射なはめ込みは埋め込みである（4-6 多様体論 の Proposition 3.3-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題によって、横断性定理を、部分多様体の言葉に言い換えられます。</p>

            <ContentBox type="corollary" title="Corollary 1.4-2 (部分多様体の横断的な摂動)">
                <p><InlineMath math="X" /> を <InlineMath math="M" /> のコンパクトな部分多様体（境界なし）、<InlineMath math="Y \subset M" /> を部分多様体とする。このとき、埋め込み <InlineMath math="g : X \to M" /> で、包含写像に滑らかにホモトピックで、<InlineMath math="g(X) \pitchfork Y" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>包含写像 <InlineMath math="i : X \to M" /> に Theorem 1.4-2 を適用し、族 <InlineMath math="F" /> を得る。Proposition 1.4-1 より、ある <InlineMath math="\delta > 0" /> について、<InlineMath math="|s| < \delta" /> のとき <InlineMath math="i_s" /> は埋め込みである。測度ゼロの集合は開球 <InlineMath math="B_\delta" /> を覆えないので、<InlineMath math="|s| < \delta" /> かつ <InlineMath math="i_s \pitchfork Y" /> となる <InlineMath math="s" /> がとれる。<InlineMath math="g = i_s" /> とおく。<InlineMath math="g" /> が埋め込みであることから、<InlineMath math="T_{g(x)}g(X) = dg_x(T_xX)" /> で、<InlineMath math="g \pitchfork Y" /> は <InlineMath math="g(X) \pitchfork Y" /> と同値である。ホモトピーは、Corollary 1.4-1 の証明と同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">部分多様体の摂動の応用として、曲線の一般の位置を調べます。</p>

            <ContentBox type="example" title="Example 1.4-3 (一般の位置への移動)">
                <p><InlineMath math="\mathbb{R}^3" /> の中の2本の閉曲線 <InlineMath math="X, Y" /> が、一点で接しているとする（たとえば、2つの円周が点で接する）。Corollary 1.4-2 より、<InlineMath math="X" /> を少し動かして、<InlineMath math="Y" /> と横断的にできる。このとき Proposition 1.3-1 より、<InlineMath math="\dim X = 1 < 2 = \mathrm{codim}\, Y" /> なので、横断的な <InlineMath math="X" /> は <InlineMath math="Y" /> と交わらない。すなわち、接していた2本の曲線は、少し動かすと離れる。これは、<InlineMath math="\mathbb{R}^3" /> の2本の曲線が「一般には交わらない」という日常の直観を、確かに裏づけている。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで、本節の結果の適用範囲について注意しておきます。</p>

            <ContentBox type="remark" title="非コンパクトな場合と一般の横断性定理">
                <p>本節の定理は、定義域 <InlineMath math="M" /> がコンパクトな場合を扱いました。非コンパクトな場合も、近似の精度を、各点で異なる正の関数で測る（ホイットニーの強位相）ことで、同様の結果が成り立ちます。その証明では、<InlineMath math="N" /> のユークリッド空間への埋め込み（第2章）と管状近傍（§2.3）を使って、族 <InlineMath math="F" /> を構成します。また、写像のジェットに関する条件（たとえば、写像の特異点の型）に対する横断性を扱う、トムの横断性定理が知られています。モース関数の存在（§3.1）も、その特別な場合として得られます。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で第1章を締めくくります。本節の内容をまとめます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>パラメータ付き横断性定理：族 <InlineMath math="F : M \times S \to N" /> が <InlineMath math="W" /> に横断的ならば、ほとんどすべての <InlineMath math="s" /> で <InlineMath math="f_s" /> も横断的である。サードの定理を <InlineMath math="F^{-1}(W) \to S" /> に適用して示す。</li>
                    <li>コンパクトな多様体からの任意の写像 <InlineMath math="f" /> に対し、コンパクトな台をもつベクトル場の流れから、沈め込みである族 <InlineMath math="F" /> が構成できる。</li>
                    <li>したがって、任意の写像は、横断的な写像に（滑らかなホモトピーで）近似でき、横断的な写像はいくらでも <InlineMath math="f" /> に近くとれる。</li>
                    <li>コンパクトな部分多様体は、少し動かして、与えられた部分多様体と横断的に交わらせることができる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
