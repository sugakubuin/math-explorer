import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1 } from '../figures/Figures';

export default function NilpotentGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                可解群は「アーベル群に近い」群の一つの定式化でした。中心を使うと、さらにアーベル群に近い群のクラスが定義できます。それが冪零群です。この節では、中心を繰り返しとる上中心列と、交換子を繰り返しとる下中心列で冪零群を定義し、有限 <InlineMath math="p" />-群が冪零であることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中心列</h2>

            <p className="leading-relaxed">
                群 <InlineMath math="G" /> の中心 <InlineMath math="Z(G)" /> は正規部分群なので、商群 <InlineMath math="G/Z(G)" /> の中心を考え、その逆像をとることができます。これを繰り返します。
            </p>

            <ContentBox type="definition" title="Definition 6.4-1 (上中心列と冪零群)">
                <p>群 <InlineMath math="G" /> の正規部分群の列 <InlineMath math="Z_0 \subset Z_1 \subset Z_2 \subset \cdots" /> を、<InlineMath math="Z_0 = \{e\}" /> とし、<InlineMath math="Z_{i+1}" /> を商写像 <InlineMath math="G \to G/Z_i" /> による <InlineMath math="Z(G/Z_i)" /> の逆像として定める。すなわち <InlineMath math="Z_{i+1}/Z_i = Z(G/Z_i)" /> である。これを上中心列（upper central series）という。ある <InlineMath math="c" /> で <InlineMath math="Z_c = G" /> となるとき、<InlineMath math="G" /> を冪零群（nilpotent group）といい、そのような最小の <InlineMath math="c" /> を冪零類（nilpotency class）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (冪零類の計算)">
                <p>(1) 自明でないアーベル群では <InlineMath math="Z_1 = Z(G) = G" /> なので、冪零類は 1 である。</p>
                <p>(2) <InlineMath math="D_4" /> の中心は <InlineMath math="Z_1 = \{e, r^2\}" /> である（<InlineMath math="sr^2s^{-1} = r^{-2} = r^2" /> であり、他の元は <InlineMath math="r" /> か <InlineMath math="s" /> と可換でない）。<InlineMath math="r^2 \in Z_1" />、<InlineMath math="s^2 = e" />、<InlineMath math="(r^is)^2 = e" /> より、<InlineMath math="D_4/Z_1" /> の元はすべて位数 2 以下で、<InlineMath math="D_4/Z_1 \cong V_4" /> はアーベル群である。よって <InlineMath math="Z_2 = D_4" /> であり、冪零類は 2 である。</p>
                <p>(3) <InlineMath math="Z(S_3) = \{e\}" /> なので、すべての <InlineMath math="i" /> で <InlineMath math="Z_i = \{e\}" /> となり、<InlineMath math="S_3" /> は冪零でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                上中心列は下から中心を積み上げる列でした。逆に、上から交換子をとって下りていく列も考えられます。部分群 <InlineMath math="A, B" /> について、<InlineMath math="[A, B]" /> は交換子 <InlineMath math="[a, b] = aba^{-1}b^{-1}" />（<InlineMath math="a \in A" />、<InlineMath math="b \in B" />）全体が生成する部分群を表します。
            </p>

            <ContentBox type="definition" title="Definition 6.4-2 (下中心列)">
                <p>群 <InlineMath math="G" /> について、<InlineMath math="\gamma_1 = G" />、<InlineMath math="\gamma_{i+1} = [\gamma_i, G]" /> で定まる部分群の列 <InlineMath math="\gamma_1 \supset \gamma_2 \supset \cdots" /> を下中心列（lower central series）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-2 (下中心列の計算)">
                <p>(1) <InlineMath math="D_4" /> では <InlineMath math="[r, s] = r(sr^{-1}s^{-1}) = r \cdot r = r^2" /> なので <InlineMath math="\gamma_2 \ni r^2" /> であり、<InlineMath math="D_4/\{e, r^2\}" /> はアーベル群なので <InlineMath math="\gamma_2 \subset \{e, r^2\}" />（2-8 群論I の Proposition 4.4-2）である。よって <InlineMath math="\gamma_2 = \{e, r^2\}" /> である。<InlineMath math="r^2" /> は中心の元なので <InlineMath math="\gamma_3 = [\gamma_2, D_4] = \{e\}" /> である。</p>
                <p>(2) <InlineMath math="S_3" /> では <InlineMath math="\gamma_2 = [S_3, S_3] = A_3" /> である。<InlineMath math="[(1\,2\,3), (1\,2)] = (1\,2\,3)\cdot(1\,2)(1\,3\,2)(1\,2)^{-1} = (1\,2\,3)(1\,2\,3) = (1\,3\,2)" /> は <InlineMath math="A_3" /> を生成するので、<InlineMath math="\gamma_3 = A_3" /> となり、以後 <InlineMath math="\gamma_i = A_3" /> のまま <InlineMath math="\{e\}" /> に達しない。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>下中心列。<InlineMath math="D_4" /> は <InlineMath math="\gamma_3=\{e\}" /> に達するが、<InlineMath math="S_3" /> は <InlineMath math="\gamma_2=\gamma_3=A_3" /> のままで <InlineMath math="\{e\}" /> に達しない。</>}>
                <Fig6_4_1 />
            </Figure>

            <p className="leading-relaxed">
                2 つの例で、上中心列が <InlineMath math="G" /> に達するまでの段数と、下中心列が <InlineMath math="\{e\}" /> に達するまでの段数が一致しています。これは一般に成り立ちます。鍵になるのは、<InlineMath math="xZ_i" /> が <InlineMath math="G/Z_i" /> の中心に属することと、すべての <InlineMath math="g \in G" /> について <InlineMath math="[x, g] \in Z_i" /> であることが同値である、という事実です（<InlineMath math="xZ_i" /> と <InlineMath math="gZ_i" /> が可換であることは <InlineMath math="xgx^{-1}g^{-1} \in Z_i" /> と同値なので）。つまり <InlineMath math="Z_{i+1} = \{x \in G \mid [x, g] \in Z_i \ (\forall g \in G)\}" /> です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (上中心列と下中心列)">
                <p>群 <InlineMath math="G" /> と <InlineMath math="c \geq 0" /> について、<InlineMath math="Z_c = G" /> であることと <InlineMath math="\gamma_{c+1} = \{e\}" /> であることは同値である。とくに、<InlineMath math="G" /> が冪零であることと、下中心列がいつか <InlineMath math="\{e\}" /> に達することは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z_c = G" /> とし、<InlineMath math="0 \leq i \leq c" /> について <InlineMath math="\gamma_{i+1} \subset Z_{c-i}" /> を <InlineMath math="i" /> の帰納法で示す。<InlineMath math="i = 0" /> は <InlineMath math="\gamma_1 = G = Z_c" /> である。<InlineMath math="\gamma_{i+1} \subset Z_{c-i}" />（<InlineMath math="i < c" />）とすると、<InlineMath math="x \in \gamma_{i+1}" />、<InlineMath math="g \in G" /> について <InlineMath math="x \in Z_{c-i}" /> なので <InlineMath math="[x, g] \in Z_{c-i-1}" /> である。<InlineMath math="\gamma_{i+2}" /> の生成元がすべて部分群 <InlineMath math="Z_{c-i-1}" /> に属するので、<InlineMath math="\gamma_{i+2} \subset Z_{c-i-1}" /> である。<InlineMath math="i = c" /> とすれば <InlineMath math="\gamma_{c+1} \subset Z_0 = \{e\}" /> である。</p>
                <p className="mt-4">逆に <InlineMath math="\gamma_{c+1} = \{e\}" /> とし、<InlineMath math="0 \leq i \leq c" /> について <InlineMath math="\gamma_{c+1-i} \subset Z_i" /> を帰納法で示す。<InlineMath math="i = 0" /> は仮定である。<InlineMath math="\gamma_{c+1-i} \subset Z_i" />（<InlineMath math="i < c" />）とすると、<InlineMath math="x \in \gamma_{c-i}" />、<InlineMath math="g \in G" /> について <InlineMath math="[x, g] \in \gamma_{c+1-i} \subset Z_i" /> なので、<InlineMath math="x \in Z_{i+1}" /> である。よって <InlineMath math="\gamma_{c-i} \subset Z_{i+1}" /> である。<InlineMath math="i = c" /> とすれば <InlineMath math="G = \gamma_1 \subset Z_c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">冪零群の性質</h2>

            <p className="leading-relaxed">
                第 1 章で示した「<InlineMath math="p" />-群の中心は非自明」という事実から、冪零群の重要な例が得られます。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 6.4-2 (<InlineMath math="p" />-群は冪零)</span>}>
                <p>有限 <InlineMath math="p" />-群は冪零群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|G| = p^k" /> とする。<InlineMath math="Z_i \neq G" /> なら、<InlineMath math="G/Z_i" /> は位数が 1 でない <InlineMath math="p" /> の冪の群なので、Theorem 1.4-3 よりその中心は自明でない。よって <InlineMath math="Z_{i+1}/Z_i \neq \{e\}" />、すなわち <InlineMath math="Z_i \subsetneq Z_{i+1}" /> である。<InlineMath math="G" /> は有限なので、真に増大する列はいつか <InlineMath math="G" /> に達する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                位数 8 と位数 <InlineMath math="p^3" /> の非可換群で、冪零類を計算します。
            </p>

            <ContentBox type="example" title="Example 6.4-3 (四元数群とハイゼンベルク群)">
                <p>(1) <InlineMath math="Q_8" /> の中心は <InlineMath math="\{\pm 1\}" /> である（<InlineMath math="ij = k \neq -k = ji" /> などより <InlineMath math="\pm i, \pm j, \pm k" /> は中心に入らない）。<InlineMath math="Q_8/\{\pm 1\} \cong V_4" />（Example 4.4-1 (3)）はアーベル群なので <InlineMath math="Z_2 = Q_8" /> であり、冪零類は 2 である。</p>
                <p>(2) 素数 <InlineMath math="p" /> について、<InlineMath math="\mathbb{F}_p" /> 成分の上三角単位行列</p>
                <BlockMath math="(a, b, c) = \begin{pmatrix} 1 & a & c \\ 0 & 1 & b \\ 0 & 0 & 1 \end{pmatrix}" />
                <p>全体を <InlineMath math="H" /> とする（ハイゼンベルク群、位数 <InlineMath math="p^3" />）。行列の積を計算すると</p>
                <BlockMath math="(a, b, c)(a', b', c') = (a + a',\ b + b',\ c + c' + ab')" />
                <p>である。<InlineMath math="(a, b, c)" /> がすべての元と可換であることは、すべての <InlineMath math="a', b'" /> について <InlineMath math="ab' = a'b" /> となること、すなわち <InlineMath math="a = b = 0" /> と同値なので、<InlineMath math="Z(H) = \{(0, 0, c)\}" /> である。<InlineMath math="(a, b, c) \mapsto (a, b)" /> は <InlineMath math="H" /> から <InlineMath math="\mathbb{F}_p^2" /> への全射準同型で、核は <InlineMath math="Z(H)" /> なので、<InlineMath math="H/Z(H) \cong \mathbb{F}_p^2" /> はアーベル群である。<InlineMath math="H" /> は非可換なので（<InlineMath math="(1, 0, 0)(0, 1, 0) = (1, 1, 1)" />、逆順では <InlineMath math="(1, 1, 0)" />）、冪零類は 2 である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                冪零群は可解群の特別な場合です。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (冪零群は可解)">
                <p>冪零群は可解群である。逆は成り立たない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="i \geq 0" /> について <InlineMath math="G^{(i)} \subset \gamma_{i+1}" /> を帰納法で示す。<InlineMath math="i = 0" /> では両辺とも <InlineMath math="G" /> である。<InlineMath math="G^{(i)} \subset \gamma_{i+1}" /> なら</p>
                <BlockMath math="G^{(i+1)} = [G^{(i)}, G^{(i)}] \subset [\gamma_{i+1}, G] = \gamma_{i+2}" />
                <p>である。<InlineMath math="G" /> が冪零なら、Theorem 6.4-1 よりある <InlineMath math="c" /> で <InlineMath math="\gamma_{c+1} = \{e\}" /> なので <InlineMath math="G^{(c)} = \{e\}" /> であり、<InlineMath math="G" /> は可解である。逆については、<InlineMath math="S_3" /> は可解（<InlineMath math="S_3 \supset A_3 \supset \{e\}" />）だが、Example 6.4-1 (3) より冪零でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                §3.2 で <InlineMath math="p" />-群について示した正規化群の性質（Proposition 3.2-1）は、冪零群でも成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-2 (冪零群の正規化群)">
                <p>冪零群 <InlineMath math="G" /> の真部分群 <InlineMath math="H" /> について、<InlineMath math="H \subsetneq N_G(H)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z_c = G" /> とする。<InlineMath math="Z_0 = \{e\} \subset H" /> であり、<InlineMath math="Z_c = G \not\subset H" /> なので、<InlineMath math="Z_i \subset H" /> となる最大の <InlineMath math="i" />（<InlineMath math="i < c" />）がとれる。<InlineMath math="Z_{i+1} \not\subset H" /> なので、<InlineMath math="x \in Z_{i+1} \setminus H" /> をとる。<InlineMath math="h \in H" /> について <InlineMath math="[x, h] \in Z_i \subset H" /> なので、</p>
                <BlockMath math="xhx^{-1} = [x, h]\,h \in H" />
                <p>である。<InlineMath math="x^{-1} \in Z_{i+1}" /> にも同じ議論を適用すると <InlineMath math="x^{-1}Hx \subset H" /> なので、<InlineMath math="xHx^{-1} = H" /> である。よって <InlineMath math="x \in N_G(H) \setminus H" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="D_4" /> で、証明の構成を具体的に見ます。
            </p>

            <ContentBox type="example" title={<span>Example 6.4-4 (<InlineMath math="D_4" /> の鏡映が生成する部分群)</span>}>
                <p><InlineMath math="H = \{e, s\} \subset D_4" /> とする。<InlineMath math="Z_0 = \{e\} \subset H" /> だが <InlineMath math="Z_1 = \{e, r^2\} \not\subset H" /> なので、証明の <InlineMath math="i" /> は 0 で、<InlineMath math="x = r^2" /> がとれる。<InlineMath math="r^2" /> は中心の元なので <InlineMath math="H" /> を正規化し、<InlineMath math="N_{D_4}(H) \supset \{e, s, r^2, r^2s\}" /> は <InlineMath math="H" /> より真に大きい。実際 <InlineMath math="N_{D_4}(H)" /> は位数 4 であり、これは Example 3.2-4 で見た現象と同じである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                冪零という名前は、行列の性質に由来します。
            </p>

            <ContentBox type="remark" title="冪零という名前とリー代数">
                <p>Example 6.4-3 (2) の上三角単位行列は <InlineMath math="I + N" />（<InlineMath math="N" /> は対角成分が 0 の上三角行列）の形をしており、<InlineMath math="N" /> は <InlineMath math="N^3 = 0" /> を満たす冪零行列です。一般に <InlineMath math="n" /> 次の上三角単位行列全体は冪零群をなし、その冪零類は <InlineMath math="n - 1" /> です。対応する行列全体 <InlineMath math="\{N\}" /> は交換子 <InlineMath math="[A, B] = AB - BA" /> で冪零リー代数をなし、群の冪零性とリー代数の冪零性は指数写像で結びつきます。これはリー群とリー代数で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「冪零群」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §6.5 では「有限冪零群」を扱います。
            </p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>上中心列 <InlineMath math="Z_{i+1}/Z_i = Z(G/Z_i)" /> が <InlineMath math="G" /> に達する群を冪零群といい、それは下中心列 <InlineMath math="\gamma_{i+1} = [\gamma_i, G]" /> が <InlineMath math="\{e\}" /> に達することと同値である。</li>
                    <li>有限 <InlineMath math="p" />-群は冪零群である。<InlineMath math="D_4" />、<InlineMath math="Q_8" />、ハイゼンベルク群の冪零類は 2 である。</li>
                    <li>冪零群は可解群だが、逆は成り立たない（<InlineMath math="S_3" />）。冪零群の真部分群は、その正規化群に真に含まれる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
