import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function VanKampenTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                空間 <InlineMath math="X" /> が 2 つの開集合 <InlineMath math="U, V" /> の和であるとき、<InlineMath math="X" /> のループは、<InlineMath math="U" /> の中を動く部分と <InlineMath math="V" /> の中を動く部分に分けられます。この観察から、<InlineMath math="X" /> の基本群は、<InlineMath math="U" />、<InlineMath math="V" />、<InlineMath math="U \cap V" /> の基本群から、融合積として再構成できます。これがファン・カンペンの定理で、基本群の計算の最も強力な道具です。この節では、定理を完全に証明し、いくつかの応用を与えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ファン・カンペンの定理の主張と証明</h2>

            <p className="leading-relaxed">
                定理に現れる準同型を整理します。<InlineMath math="x_0 \in U \cap V" /> を基点とし、包含写像が誘導する準同型を、次のように書きます。以下、基点を省略して <InlineMath math="\pi_1(U) = \pi_1(U, x_0)" /> などと書きます。
            </p>
            <BlockMath math="\begin{aligned} i_U &: \pi_1(U \cap V) \to \pi_1(U), \quad i_V : \pi_1(U \cap V) \to \pi_1(V), \\ j_U &: \pi_1(U) \to \pi_1(X), \quad j_V : \pi_1(V) \to \pi_1(X) \end{aligned}" />
            <p className="leading-relaxed">
                包含写像の可換性 <InlineMath math="j_U \circ i_U = j_V \circ i_V" /> と Proposition 4.1-2 により、<InlineMath math="j_U, j_V" /> は、融合積 <InlineMath math="\pi_1(U) *_{\pi_1(U \cap V)} \pi_1(V)" />（<InlineMath math="\varphi = i_U" />、<InlineMath math="\psi = i_V" />）から <InlineMath math="\pi_1(X)" /> への準同型 <InlineMath math="\Phi" /> を定めます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (ファン・カンペンの定理)">
                <p>位相空間 <InlineMath math="X" /> が、2 つの開集合 <InlineMath math="U, V" /> の和で、<InlineMath math="U, V, U \cap V" /> がすべて弧状連結であり、<InlineMath math="x_0 \in U \cap V" /> であるとする。このとき、<InlineMath math="j_U, j_V" /> が定める準同型</p>
                <BlockMath math="\Phi : \pi_1(U) *_{\pi_1(U \cap V)} \pi_1(V) \to \pi_1(X)" />
                <p>は、群の同型写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G = \pi_1(U)" />、<InlineMath math="H = \pi_1(V)" />、<InlineMath math="\Gamma = G *_{\pi_1(U \cap V)} H" /> とおく。</p>
                <p className="mt-4"><b>全射性。</b> <InlineMath math="f" /> を <InlineMath math="x_0" /> を基点とする <InlineMath math="X" /> のループとする。<InlineMath math="\{f^{-1}(U), f^{-1}(V)\}" /> は <InlineMath math="I" /> の開被覆であるから、ルベーグ数を用いて、分割 <InlineMath math="0 = s_0 < \cdots < s_m = 1" /> を、各小区間 <InlineMath math="[s_{i-1}, s_i]" /> の像が <InlineMath math="U" /> か <InlineMath math="V" /> に含まれるようにとれる。隣り合う小区間の像が同じ集合に含まれるときは、それらを 1 つにまとめてよい。そこで、隣り合う小区間の像が、交互に <InlineMath math="U" /> と <InlineMath math="V" /> に含まれるとしてよい。このとき、中間の分点 <InlineMath math="f(s_i)" />（<InlineMath math="0 < i < m" />）は <InlineMath math="U \cap V" /> に属する。<InlineMath math="f_i" /> を <InlineMath math="f|_{[s_{i-1}, s_i]}" /> を <InlineMath math="I" /> に再パラメータ化した道とする。<InlineMath math="U \cap V" /> は弧状連結であるから、<InlineMath math="x_0" /> から <InlineMath math="f(s_i)" /> への <InlineMath math="U \cap V" /> の中の道 <InlineMath math="g_i" /> がとれる（<InlineMath math="g_0 = g_m = c_{x_0}" />）。Proposition 2.2-2 により</p>
                <BlockMath math="[f] = [g_0 * f_1 * \bar{g}_1]\,[g_1 * f_2 * \bar{g}_2] \cdots [g_{m-1} * f_m * \bar{g}_m]" />
                <p>で、各因子は <InlineMath math="U" /> または <InlineMath math="V" /> の中のループの類であるから、<InlineMath math="j_U(G) \cup j_V(H)" /> の元である。したがって <InlineMath math="\Phi" /> は全射である。</p>
                <p className="mt-4"><b>単射性。</b> <InlineMath math="w \in \Gamma" /> が <InlineMath math="\Phi(w) = 1" /> を満たすとする。<InlineMath math="w" /> は、<InlineMath math="U" /> または <InlineMath math="V" /> の中のループの類 <InlineMath math="x_1, \ldots, x_k" /> の積 <InlineMath math="x_1 \cdots x_k" /> と書ける。<InlineMath math="x_i = [f_i]" />（<InlineMath math="f_i" /> は <InlineMath math="x_0" /> を基点とし、<InlineMath math="U" /> または <InlineMath math="V" /> の中にある）とし、<InlineMath math="f" /> を、<InlineMath math="[(i-1)/k, i/k]" /> 上で <InlineMath math="f_i" /> を再パラメータ化した道とする。<InlineMath math="\Phi(w) = 1" /> より、<InlineMath math="f \simeq_p c_{x_0}" /> であり、道ホモトピー <InlineMath math="F : I \times I \to X" />（<InlineMath math="F(t, 0) = f(t)" />、<InlineMath math="F(t, 1) = F(0, s) = F(1, s) = x_0" />）が存在する。</p>
                <p className="mt-4"><InlineMath math="\{F^{-1}(U), F^{-1}(V)\}" /> は <InlineMath math="I \times I" /> の開被覆であるから、ルベーグ数により、<InlineMath math="I \times I" /> を、<InlineMath math="N \times N" /> 個（<InlineMath math="N" /> は <InlineMath math="k" /> の倍数）の合同な小正方形に分割して、各小正方形 <InlineMath math="R" /> について <InlineMath math="F(R) \subset U" /> または <InlineMath math="F(R) \subset V" /> となるようにできる。各格子点 <InlineMath math="v" /> に、<InlineMath math="x_0" /> から <InlineMath math="F(v)" /> への道 <InlineMath math="\gamma_v" /> を、次のように選ぶ。<InlineMath math="F(v) \in U \cap V" /> ならば <InlineMath math="U \cap V" /> の中に、<InlineMath math="F(v) \in U \setminus V" /> ならば <InlineMath math="U" /> の中に、<InlineMath math="F(v) \in V \setminus U" /> ならば <InlineMath math="V" /> の中にとる。<InlineMath math="F(v) = x_0" /> となる点（左辺、右辺、上辺の格子点と、下辺の <InlineMath math="f_i" /> のつなぎ目 <InlineMath math="v = (i/k, 0)" />）では、<InlineMath math="\gamma_v = c_{x_0}" /> とする。</p>
                <p className="mt-4">格子の辺 <InlineMath math="e" />（始点 <InlineMath math="v" />、終点 <InlineMath math="w" />）に対し、<InlineMath math="x_0" /> を基点とするループ <InlineMath math="\ell_e = \gamma_v * (F|_e) * \bar{\gamma}_w" /> を考える。<InlineMath math="e" /> を辺にもつ小正方形 <InlineMath math="R" /> で <InlineMath math="F(R) \subset S" />（<InlineMath math="S = U" /> または <InlineMath math="V" />）とすると、<InlineMath math="F(v), F(w) \in S" /> で、<InlineMath math="\gamma_v, \gamma_w" /> の選び方から <InlineMath math="\gamma_v, \gamma_w \subset S" /> である。したがって <InlineMath math="\ell_e" /> は <InlineMath math="S" /> の中にあり、その類は <InlineMath math="G" /> または <InlineMath math="H" /> の元を定める。<InlineMath math="\ell_e" /> が <InlineMath math="U" /> と <InlineMath math="V" /> の両方に含まれる場合は、<InlineMath math="U \cap V" /> のループの類 <InlineMath math="\kappa" /> について <InlineMath math="i_U(\kappa) = i_V(\kappa)" /> が <InlineMath math="\Gamma" /> の中で成り立つので、<InlineMath math="G" /> と <InlineMath math="H" /> のどちらで考えても、<InlineMath math="\Gamma" /> の同じ元 <InlineMath math="a(e)" /> が得られる。<InlineMath math="e" /> の逆向きの辺には <InlineMath math="a(e)^{-1}" /> を割り当てる。辺をつないだ道 <InlineMath math="P = e_1 \cdots e_r" /> に対し、<InlineMath math="a(P) = a(e_1) \cdots a(e_r)" /> とおく。</p>
                <p className="mt-4"><b>小正方形の関係式。</b> 小正方形 <InlineMath math="R" />（<InlineMath math="F(R) \subset S" />）の下辺 <InlineMath math="b" />、右辺 <InlineMath math="r" />、左辺 <InlineMath math="l" />、上辺 <InlineMath math="u" /> について、4 つのループ <InlineMath math="\ell_b, \ell_r, \ell_l, \ell_u" /> は、すべて <InlineMath math="S" /> の中にある。Proposition 2.3-1 の証明と同様に、<InlineMath math="R" /> が凸であることから、<InlineMath math="F|_R" /> は <InlineMath math="b * r \simeq_p l * u" /> を <InlineMath math="S" /> の中の道ホモトピーに移し、<InlineMath math="\gamma_v * \bar{\gamma}_v \simeq_p c_{x_0}" /> による消去とあわせて、<InlineMath math="S" /> の基本群の中で <InlineMath math="[\ell_b][\ell_r] = [\ell_l][\ell_u]" /> である。したがって <InlineMath math="\Gamma" /> の中で <InlineMath math="a(b)\,a(r) = a(l)\,a(u)" /> が成り立つ。これは、道の中の 2 辺 <InlineMath math="b, r" /> を、残りの 2 辺 <InlineMath math="l, u" /> で置き換えても、<InlineMath math="a(P)" /> が変わらないことを意味する（逆向きや他の角についても、同様である）。</p>
                <p className="mt-4"><b>下辺の評価。</b> 下辺から出発して、第 1 行、第 2 行、…、第 <InlineMath math="N" /> 行の順に、各行の <InlineMath math="N" /> 個の小正方形に上の置き換えを繰り返し適用すると、下辺の道 <InlineMath math="P_0" /> から、左辺を上に進み、上辺を右に進み、右辺を下に進む道 <InlineMath math="P_\infty" /> に変形できる。したがって <InlineMath math="a(P_0) = a(P_\infty)" /> である。左辺、上辺、右辺の格子点では <InlineMath math="F = x_0" />、<InlineMath math="\gamma = c_{x_0}" /> であるから、これらの辺の <InlineMath math="\ell_e" /> は定値ループで、<InlineMath math="a(e) = 1" /> である。よって <InlineMath math="a(P_\infty) = 1" />、すなわち <InlineMath math="a(P_0) = 1" /> である。</p>
                <p className="mt-4">一方、下辺の道を <InlineMath math="f_i" /> の担当する区間ごとにまとめると、<InlineMath math="f_i" /> が <InlineMath math="U" /> の中にあるとき、その区間の辺 <InlineMath math="e" /> は <InlineMath math="F(e) \subset U" /> で、その格子点の <InlineMath math="\gamma" /> も <InlineMath math="U" /> の中にとれているので、<InlineMath math="\ell_e" /> は <InlineMath math="U" /> の中にあり、この区間の <InlineMath math="a(e)" /> の積は <InlineMath math="G" /> の中の積 <InlineMath math="[\gamma * f_i * \bar{\gamma}] = [f_i] = x_i" /> の像である（<InlineMath math="V" /> の場合も同様）。したがって <InlineMath math="a(P_0) = x_1 \cdots x_k = w" /> となり、<InlineMath math="w = 1" /> を得る。よって <InlineMath math="\Phi" /> は単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 4.2-1 (<InlineMath math="S^2" /> は単連結)</span>}>
                <p><InlineMath math="N = (0, 0, 1)" />、<InlineMath math="S = (0, 0, -1)" /> とし、<InlineMath math="U = S^2 \setminus \{N\}" />、<InlineMath math="V = S^2 \setminus \{S\}" /> とおく。ともに開集合で、立体射影によって <InlineMath math="\mathbb{R}^2" /> と同相であるから、可縮で、単連結である（Proposition 2.3-2）。<InlineMath math="U \cap V = S^2 \setminus \{N, S\}" /> は、立体射影で <InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> と同相であるから、弧状連結である（<InlineMath math="\simeq S^1" />）。<InlineMath math="S^2 = U \cup V" /> も弧状連結であるから、Theorem 4.2-1 により、<InlineMath math="\pi_1(S^2)" /> は、自明群どうしの融合積である。Example 4.1-4 により、これは自明群である。したがって <InlineMath math="S^2" /> は単連結である（一般の <InlineMath math="S^n" /> は §5.1 で扱う）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ファン・カンペンの定理の応用</h2>

            <p className="leading-relaxed">
                共通部分 <InlineMath math="U \cap V" /> が単連結のとき、融合積は自由積に簡単化されます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (共通部分が単連結な場合)">
                <p>Theorem 4.2-1 の仮定のもとで、<InlineMath math="U \cap V" /> が単連結ならば、次が成り立つ。</p>
                <BlockMath math="\pi_1(X) \cong \pi_1(U) * \pi_1(V)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pi_1(U \cap V)" /> が自明群であるから、Definition 4.1-2 において <InlineMath math="N" /> は自明群で、融合積は自由積 <InlineMath math="\pi_1(U) * \pi_1(V)" /> に等しい。Theorem 4.2-1 により、これは <InlineMath math="\pi_1(X)" /> と同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (8 の字と円周の束の基本群)">
                <p>8 の字 <InlineMath math="X = A \cup B" />（<InlineMath math="A, B" /> は円周と同相で、<InlineMath math="A \cap B = \{x_0\}" />）を考える。<InlineMath math="A_\varepsilon, B_\varepsilon" /> を <InlineMath math="x_0" /> を中心とする小さな開弧として、<InlineMath math="U = A \cup B_\varepsilon" />、<InlineMath math="V = B \cup A_\varepsilon" /> とおく。<InlineMath math="X \setminus U = B \setminus B_\varepsilon" /> は閉集合であるから <InlineMath math="U" /> は開集合で、<InlineMath math="V" /> も同様である。<InlineMath math="B_\varepsilon" /> を <InlineMath math="x_0" /> へ縮めることで、<InlineMath math="U" /> は <InlineMath math="A" /> を変形レトラクトとして <InlineMath math="A \simeq S^1" /> で、Corollary 2.3-1 と Theorem 3.1-1 により、<InlineMath math="\pi_1(U) \cong \mathbb{Z}" /> である。同様に <InlineMath math="\pi_1(V) \cong \mathbb{Z}" /> である。</p>
                <p><InlineMath math="U \cap V = A_\varepsilon \cup B_\varepsilon" /> は、<InlineMath math="x_0" /> から 4 方向に伸びる十字形で、<InlineMath math="x_0" /> に関して星形であるから可縮、単連結である。したがって、Corollary 4.2-1 により、<InlineMath math="\pi_1(X) \cong \mathbb{Z} * \mathbb{Z} = F_2" /> である（Example 4.1-1）。これは非可換群である。帰納的に、<InlineMath math="n" /> 個の円周を 1 点で貼り合わせた空間の基本群は、階数 <InlineMath math="n" /> の自由群 <InlineMath math="F_n" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="定理の適用範囲に関する注意">
                <p>定理の仮定のうち、<InlineMath math="U \cap V" /> が弧状連結であることは、本質的です。たとえば円周 <InlineMath math="S^1" /> を 2 つの開弧 <InlineMath math="U, V" /> の和として表すと、<InlineMath math="U \cap V" /> は 2 つの成分をもち、この定理は使えません（実際、<InlineMath math="U, V" /> はともに単連結ですが、<InlineMath math="\pi_1(S^1) = \mathbb{Z}" /> は自明ではありません）。共通部分が非連結な場合は、複数の基点を用いる基本亜群（きほんあぐん、fundamental groupoid）の言葉を使う、一般化されたファン・カンペンの定理が必要になります。また、共通部分が単連結ならば、基本群は自由積になるので、計算が特に簡単になります（Corollary 4.2-1）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ファン・カンペンの定理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「胞体の接着」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弧状連結な開集合 <InlineMath math="U, V" /> で <InlineMath math="U \cap V" /> も弧状連結ならば、<InlineMath math="\pi_1(U \cup V)" /> は <InlineMath math="\pi_1(U)" /> と <InlineMath math="\pi_1(V)" /> の、<InlineMath math="\pi_1(U \cap V)" /> に関する融合積である（Theorem 4.2-1）。</li>
                    <li>証明は、全射性（ルベーグ数による分割）と、単射性（道ホモトピーを格子に分割して、小正方形ごとに関係式を適用する）の 2 段階である。</li>
                    <li><InlineMath math="U \cap V" /> が単連結ならば、基本群は自由積である（Corollary 4.2-1）。</li>
                    <li><InlineMath math="S^2" /> は単連結で、8 の字の基本群は階数 2 の自由群である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
