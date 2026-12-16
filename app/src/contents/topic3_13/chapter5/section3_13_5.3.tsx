import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function SectionClassificationOfSurfaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節では、多角形の辺を貼り合わせて作られる閉曲面の基本群を、生成元と関係式で書き下します。球面、トーラス、射影平面、クラインの壺、そして一般の種数の曲面を、基本群で区別できることを見ます。非可換な群を区別する簡単な道具として、まず群のアーベル化を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">群のアーベル化</h2>

            <p className="leading-relaxed">
                群 <InlineMath math="G" /> の元 <InlineMath math="x, y" /> に対し、<InlineMath math="[x, y] = xyx^{-1}y^{-1}" /> を<b>交換子</b>といいます。交換子全体が生成する部分群を、交換子群といい、これは正規部分群です。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (アーベル化)">
                <p>群 <InlineMath math="G" /> の<b>交換子群（commutator subgroup）</b> <InlineMath math="[G, G]" /> を、すべての交換子 <InlineMath math="[x, y]" /> が生成する部分群とする。商群</p>
                <BlockMath math="G^{\mathrm{ab}} = G / [G, G]" />
                <p>を、<InlineMath math="G" /> の<b>アーベル化（abelianization）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (アーベル化の例)">
                <p><InlineMath math="G" /> が可換群ならば、すべての交換子が単位元であるから、<InlineMath math="[G, G] = 1" /> で、<InlineMath math="G^{\mathrm{ab}} = G" /> である。例えば <InlineMath math="(\mathbb{Z}^2)^{\mathrm{ab}} = \mathbb{Z}^2" />、<InlineMath math="(\mathbb{Z}/2\mathbb{Z})^{\mathrm{ab}} = \mathbb{Z}/2\mathbb{Z}" /> である。一方、<InlineMath math="F_2 = \langle a, b \rangle" /> は非可換で、<InlineMath math="F_2^{\mathrm{ab}} \cong \mathbb{Z}^2" /> である（Proposition 5.3-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                同型な群のアーベル化は同型ですから、アーベル化は群の同型を判定する道具になります。群が生成元と関係式で与えられているときは、アーベル化を次のように計算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (表示のアーベル化)">
                <p>群 <InlineMath math="G = \langle s_1, \ldots, s_k \mid r_1, \ldots, r_m \rangle" /> について、関係式 <InlineMath math="r_j" /> に含まれる <InlineMath math="s_i" /> の指数の総和（逆元は <InlineMath math="-1" /> と数える）を <InlineMath math="e_{ji}" /> とし、<InlineMath math="\rho_j = (e_{j1}, \ldots, e_{jk}) \in \mathbb{Z}^k" /> とおく。このとき、次が成り立つ。</p>
                <BlockMath math="G^{\mathrm{ab}} \cong \mathbb{Z}^k / \langle \rho_1, \ldots, \rho_m \rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> を <InlineMath math="s_1, \ldots, s_k" /> の生成する自由群、<InlineMath math="N" /> を <InlineMath math="r_1, \ldots, r_m" /> を含む最小の正規部分群とし、<InlineMath math="G = F/N" /> とする。指数の総和をとる写像 <InlineMath math="\varepsilon : F \to \mathbb{Z}^k" /> は全射準同型で、<InlineMath math="[F, F] \subset \ker \varepsilon" /> である。逆に、<InlineMath math="F/[F, F]" /> は <InlineMath math="s_i" /> の像が生成する可換群であるから、<InlineMath math="\mathbb{Z}^k \to F/[F, F]" />（<InlineMath math="e_i \mapsto s_i" />）は全射で、<InlineMath math="\varepsilon" /> から導かれる写像との合成は恒等写像である。したがって <InlineMath math="F/[F, F] \cong \mathbb{Z}^k" /> で、<InlineMath math="\ker \varepsilon = [F, F]" /> である。</p>
                <p className="mt-4"><InlineMath math="[G, G] = [F, F]N/N" /> であるから、<InlineMath math="G^{\mathrm{ab}} \cong F / [F, F]N \cong \mathbb{Z}^k / \varepsilon(N)" /> である。<InlineMath math="N" /> は <InlineMath math="r_j" /> の共役が生成し、<InlineMath math="\varepsilon" /> の像は可換群の中で共役を区別しないから、<InlineMath math="\varepsilon(N) = \langle \rho_1, \ldots, \rho_m \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (表示から計算するアーベル化)">
                <p><InlineMath math="G = \langle a, b \mid aba^{-1}b^{-1} \rangle" /> では、<InlineMath math="\rho = (1 - 1, 1 - 1) = (0, 0)" /> であるから、<InlineMath math="G^{\mathrm{ab}} \cong \mathbb{Z}^2" /> である。<InlineMath math="H = \langle a, b \mid abab^{-1} \rangle" /> では、<InlineMath math="\rho = (2, 1 - 1) = (2, 0)" /> であるから、<InlineMath math="H^{\mathrm{ab}} \cong \mathbb{Z}^2/\langle (2, 0) \rangle \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}" /> である。<InlineMath math="\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}" /> は、位数 2 の元をもち、<InlineMath math="\mathbb{Z}^2" /> は位数有限の非自明な元をもたないから、<InlineMath math="G^{\mathrm{ab}} \not\cong H^{\mathrm{ab}}" /> で、<InlineMath math="G \not\cong H" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">閉曲面の基本群の表示</h2>

            <p className="leading-relaxed">
                閉曲面を、多角形の辺を貼り合わせて作ります。辺に文字を割り当て、周をたどったときの文字の並び（逆向きは <InlineMath math="^{-1}" />）で貼り合わせ方を表します。
            </p>

            <ContentBox type="definition" title="Definition 5.3-2 (標準的な閉曲面)">
                <p><InlineMath math="g \geqq 1" /> に対し、正 <InlineMath math="4g" /> 角形の辺を、周に沿って次の語に従って貼り合わせて得られる空間を、種数 <InlineMath math="g" /> の<b>向き付け可能な閉曲面</b> <InlineMath math="\Sigma_g" /> という。</p>
                <BlockMath math="a_1 b_1 a_1^{-1} b_1^{-1}\ a_2 b_2 a_2^{-1} b_2^{-1} \cdots a_g b_g a_g^{-1} b_g^{-1}" />
                <p>また、<InlineMath math="h \geqq 1" /> に対し、正 <InlineMath math="2h" /> 角形を、次の語に従って貼り合わせて得られる空間を、<b>向き付け不可能な閉曲面</b> <InlineMath math="N_h" /> という。</p>
                <BlockMath math="a_1 a_1\ a_2 a_2 \cdots a_h a_h" />
                <p>さらに <InlineMath math="\Sigma_0 = S^2" /> とおく。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-3 (標準的な閉曲面の例)">
                <p><InlineMath math="\Sigma_1" /> は、正方形を語 <InlineMath math="aba^{-1}b^{-1}" /> で貼り合わせたもので、トーラス <InlineMath math="T^2" /> である。<InlineMath math="N_1" /> は、2 角形を語 <InlineMath math="aa" /> で貼り合わせたもので、射影平面 <InlineMath math="\mathbb{R}P^2" /> である（円板の境界の対蹠点を同一視する Lemma 5.2-1 と同じ構成）。語 <InlineMath math="abab^{-1}" /> による正方形の貼り合わせは、<b>クラインの壺（Klein bottle）</b> <InlineMath math="K" /> を与える。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>標準的な閉曲面の貼り合わせの語。</>}>
                <Fig5_3_1 />
            </Figure>

            <p className="leading-relaxed">
                これらの空間は、1 個の 0-胞体、いくつかの 1-胞体（辺の文字）、1 個の 2-胞体（多角形）からなる CW 複体です。Corollary 4.3-1 を適用して、基本群の表示を得ます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (閉曲面の基本群)">
                <p>標準的な閉曲面の基本群は、次で与えられる。</p>
                <BlockMath math="\begin{aligned} \pi_1(\Sigma_g) \cong \bigl\langle\, &a_1, b_1, \ldots, a_g, b_g \\ &\bigm|\ [a_1, b_1][a_2, b_2] \cdots [a_g, b_g] \,\bigr\rangle \end{aligned}" />
                <BlockMath math="\pi_1(N_h) \cong \bigl\langle a_1, \ldots, a_h \ \bigm|\ a_1^2 a_2^2 \cdots a_h^2 \bigr\rangle" />
                <p>ここで <InlineMath math="[a, b] = aba^{-1}b^{-1}" /> である。<InlineMath math="g = 0" /> のときは自明群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>貼り合わせの後、多角形のすべての頂点が 1 点に同一視されることを確かめる。多角形の頂点を、周に沿って <InlineMath math="v_0, v_1, \ldots" /> とする。</p>
                <p className="mt-4"><InlineMath math="\Sigma_g" /> では、<InlineMath math="i" /> 番目の 4 つの辺 <InlineMath math="a_i b_i a_i^{-1} b_i^{-1}" /> の頂点を <InlineMath math="v_0, \ldots, v_4" />（<InlineMath math="v_4" /> は次の組の始点）とする。辺 <InlineMath math="a_i" />（<InlineMath math="v_0 \to v_1" />）と <InlineMath math="a_i^{-1}" />（<InlineMath math="v_2 \to v_3" />、すなわち <InlineMath math="a_i" /> は <InlineMath math="v_3 \to v_2" />）の同一視から <InlineMath math="v_0 \sim v_3" />、<InlineMath math="v_1 \sim v_2" /> を得る。同様に <InlineMath math="b_i" />（<InlineMath math="v_1 \to v_2" />）と <InlineMath math="b_i^{-1}" />（<InlineMath math="v_4 \to v_3" /> の向きが <InlineMath math="b_i" />）から <InlineMath math="v_1 \sim v_4" />、<InlineMath math="v_2 \sim v_3" /> を得る。したがって <InlineMath math="v_0 \sim v_3 \sim v_2 \sim v_1 \sim v_4" /> で、各組の始点と終点が同一視される。これを <InlineMath math="g" /> 組について繰り返すと、全頂点が同一視される。</p>
                <p className="mt-4"><InlineMath math="N_h" /> では、<InlineMath math="a_i a_i" /> の 2 つの辺が、ともに <InlineMath math="a_i" /> の向きに <InlineMath math="v_{2i-2} \to v_{2i-1}" /> と <InlineMath math="v_{2i-1} \to v_{2i}" /> である。2 つの辺の始点どうし、終点どうしが同一視されるから、<InlineMath math="v_{2i-2} \sim v_{2i-1} \sim v_{2i}" /> である。したがって全頂点が同一視される。</p>
                <p className="mt-4">よって、1-骨格は 1 点で貼り合わされた円周の束（辺の文字の個数 <InlineMath math="n" /> は、<InlineMath math="\Sigma_g" /> では <InlineMath math="2g" />、<InlineMath math="N_h" /> では <InlineMath math="h" />）で、2-胞体の接着写像は、多角形の周を語の順にたどるループ <InlineMath math="w" /> である。Corollary 4.3-1 により、<InlineMath math="\pi_1 \cong \langle a_1, \ldots \mid w \rangle" /> である。<InlineMath math="\Sigma_g" /> の語は交換子の積 <InlineMath math="\prod [a_i, b_i]" />、<InlineMath math="N_h" /> の語は <InlineMath math="\prod a_i^2" /> である。<InlineMath math="g = 0" /> の <InlineMath math="S^2" /> は Example 4.2-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-4 (具体的な基本群)">
                <p><InlineMath math="g = 1" /> のとき、<InlineMath math="\pi_1(T^2) \cong \langle a, b \mid aba^{-1}b^{-1} \rangle \cong \mathbb{Z}^2" /> で、Example 4.3-4 と一致する。<InlineMath math="N_1 = \mathbb{R}P^2" /> では、<InlineMath math="\langle a \mid a^2 \rangle \cong \mathbb{Z}/2\mathbb{Z}" /> で、Theorem 5.2-2 と一致する。クラインの壺では <InlineMath math="\pi_1(K) \cong \langle a, b \mid abab^{-1} \rangle" /> で、アーベル化は <InlineMath math="\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}" />（Example 5.3-2）であるから、<InlineMath math="\pi_1(T^2) \cong \mathbb{Z}^2" /> と同型でなく、クラインの壺はトーラスとホモトピー同値でない。種数 2 の曲面では、<InlineMath math="\pi_1(\Sigma_2) \cong \langle a_1, b_1, a_2, b_2 \mid [a_1, b_1][a_2, b_2] \rangle" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                アーベル化を用いると、標準的な閉曲面が互いにホモトピー同値でないことを示せます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (閉曲面の区別)">
                <p>標準的な閉曲面のアーベル化について、次が成り立つ。</p>
                <BlockMath math="\pi_1(\Sigma_g)^{\mathrm{ab}} \cong \mathbb{Z}^{2g}, \qquad \pi_1(N_h)^{\mathrm{ab}} \cong \mathbb{Z}^{h-1} \oplus \mathbb{Z}/2\mathbb{Z}" />
                <p>したがって、<InlineMath math="\Sigma_0, \Sigma_1, \Sigma_2, \ldots, N_1, N_2, \ldots" /> のうち、相異なる 2 つは、ホモトピー同値でない。特に、同相でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Sigma_g" /> の関係式は交換子の積であるから、Proposition 5.3-1 の <InlineMath math="\rho" /> は <InlineMath math="0" /> で、<InlineMath math="\pi_1(\Sigma_g)^{\mathrm{ab}} \cong \mathbb{Z}^{2g}" /> である。<InlineMath math="N_h" /> の関係式は <InlineMath math="\rho = (2, \ldots, 2)" /> であるから、<InlineMath math="\pi_1(N_h)^{\mathrm{ab}} \cong \mathbb{Z}^h / \langle (2, \ldots, 2) \rangle" /> である。<InlineMath math="\mathbb{Z}^h" /> の基底を <InlineMath math="e_1, \ldots, e_{h-1}, f" />（<InlineMath math="f = e_1 + \cdots + e_h" />）にとり替えると、商は <InlineMath math="\mathbb{Z}^{h-1} \oplus \mathbb{Z}/2\mathbb{Z}" /> である。</p>
                <p className="mt-4">ホモトピー同値な空間の基本群は同型で（Corollary 2.3-1）、そのアーベル化も同型である。<InlineMath math="\Sigma_g" /> の場合は位数有限の元が単位元だけで、階数が <InlineMath math="2g" /> である。<InlineMath math="N_h" /> の場合は、位数 2 の元をもち、位数有限の元全体のなす部分群 <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> による商の階数が <InlineMath math="h - 1" /> である。位数 2 の元の有無と階数を比べると、<InlineMath math="\Sigma_g" /> 同士は <InlineMath math="g" /> が、<InlineMath math="N_h" /> 同士は <InlineMath math="h" /> が、また <InlineMath math="\Sigma_g" /> と <InlineMath math="N_h" /> は位数 2 の元の有無が異なる。したがって、相異なる 2 つの曲面は、ホモトピー同値でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-5 (曲面の区別)">
                <p><InlineMath math="\pi_1(\Sigma_2)^{\mathrm{ab}} = \mathbb{Z}^4" />、<InlineMath math="\pi_1(N_3)^{\mathrm{ab}} = \mathbb{Z}^2 \oplus \mathbb{Z}/2\mathbb{Z}" /> であるから、種数 2 の曲面と <InlineMath math="N_3" /> は、同相でない。一方、<InlineMath math="N_2" /> のアーベル化は <InlineMath math="\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}" /> で、クラインの壺の基本群のアーベル化（Example 5.3-2 の <InlineMath math="H^{\mathrm{ab}}" />）と一致する（実際に <InlineMath math="N_2 \cong K" /> であるが、ここでは示さない）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="閉曲面の分類定理">
                <p>閉曲面の分類定理は、任意の連結な閉曲面が、<InlineMath math="\Sigma_g" />（<InlineMath math="g \geqq 0" />）または <InlineMath math="N_h" />（<InlineMath math="h \geqq 1" />）のいずれか 1 つと同相であると主張します。証明には、曲面の三角形分割の存在と、多角形の辺の貼り合わせの語を標準形に変形する組合せ的な議論を用います。この証明は本トピックの範囲を超えるため、ここでは扱いません。Theorem 5.3-2 は、標準形に現れる曲面が互いに異なることを保証するもので、分類定理と合わせて、閉曲面が基本群のアーベル化で完全に決まることを意味します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「閉曲面の基本群」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「結び目群（概要）」を扱います。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>群のアーベル化 <InlineMath math="G^{\mathrm{ab}} = G/[G, G]" /> は、表示から計算できる（Proposition 5.3-1）。</li>
                    <li>標準的な閉曲面 <InlineMath math="\Sigma_g, N_h" /> は、多角形の貼り合わせで得られる CW 複体で、基本群は、生成元と 1 つの関係式で表示される（Theorem 5.3-1）。</li>
                    <li>アーベル化は <InlineMath math="\mathbb{Z}^{2g}" />、<InlineMath math="\mathbb{Z}^{h-1} \oplus \mathbb{Z}/2\mathbb{Z}" /> となり、標準的な閉曲面を互いに区別する（Theorem 5.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
