import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalSubgroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.4 では、指数 <InlineMath math="2" /> の部分群について左剰余類と右剰余類が一致することを見ました。本節では、この性質をもつ部分群を正規部分群と呼び、いくつかの同値な言い換えを与えます。正規部分群は、§4.2 で商群を作るための条件であり、Chapter 5 で学ぶ準同型写像の核として現れる、群論の中心的な概念です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規部分群と共役</h2>

            <p>
                左右の剰余類がすべて一致する部分群に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (正規部分群)">
                <p>群 <InlineMath math="G" /> の部分群 <InlineMath math="N" /> が、すべての <InlineMath math="g \in G" /> について</p>
                <BlockMath math="gN = Ng" />
                <p className="mt-2">をみたすとき、<InlineMath math="N" /> を <InlineMath math="G" /> の<b>正規部分群（normal subgroup）</b>といい、</p>
                <BlockMath math="N \trianglelefteq G" />
                <p className="mt-2">と書く。記号 <InlineMath math="N \lhd G" /> も使われる。正規部分群は<b>不変部分群</b>とも呼ばれる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (正規部分群の例と非例)">
                <p>(1) <InlineMath math="\{e\}" /> と <InlineMath math="G" /> はつねに <InlineMath math="G" /> の正規部分群である。<InlineMath math="g\{e\} = \{g\} = \{e\}g" />、<InlineMath math="gG = G = Gg" /> だからである。</p>
                <p className="mt-2">(2) 指数 <InlineMath math="2" /> の部分群は正規部分群である（Proposition 3.4-2）。とくに <InlineMath math="\langle (1\,2\,3) \rangle \trianglelefteq S_3" /> である（Example 3.4-2）。</p>
                <p className="mt-2">(3) <InlineMath math="\langle (1\,2) \rangle" /> は <InlineMath math="S_3" /> の正規部分群ではない。Example 3.1-2 より <InlineMath math="(1\,3)\langle (1\,2) \rangle \neq \langle (1\,2) \rangle (1\,3)" /> である。</p>

            </ContentBox>

            <p>
                定義の条件 <InlineMath math="gN = Ng" /> は、<InlineMath math="g" /> を右から左へ「通り抜け」させても <InlineMath math="N" /> が変わらないことを意味します。これを <InlineMath math="g" /> と <InlineMath math="g^{-1}" /> で挟む形に言い換えるために、共役という操作を導入します。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (共役)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a, g" /> について、<InlineMath math="gag^{-1}" /> を <InlineMath math="a" /> の <InlineMath math="g" /> による<b>共役（conjugate）</b>または共役元という。<InlineMath math="a" /> と <InlineMath math="b = gag^{-1}" /> となる <InlineMath math="g" /> があるとき、<InlineMath math="a" /> と <InlineMath math="b" /> は共役であるという。部分群 <InlineMath math="H" /> について、</p>
                <BlockMath math="gHg^{-1} = \{ghg^{-1} \mid h \in H\}" />
                <p className="mt-2">を <InlineMath math="H" /> の共役部分群という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (共役の計算)">
                <p>(1) <InlineMath math="S_3" /> で <InlineMath math="(1\,3)(1\,2)(1\,3)^{-1}" /> を計算する。<InlineMath math="(1\,3)^{-1} = (1\,3)" /> であり、Example 1.2-8 (2) より <InlineMath math="(1\,3)(1\,2) = (1\,2\,3)" /> である。<InlineMath math="(1\,2\,3)(1\,3)" /> は <InlineMath math="1 \mapsto 3 \mapsto 1" />、<InlineMath math="3 \mapsto 1 \mapsto 2" />、<InlineMath math="2 \mapsto 2 \mapsto 3" /> より <InlineMath math="(2\,3)" /> なので</p>
                <BlockMath math="(1\,3)(1\,2)(1\,3)^{-1} = (2\,3)" />
                <p className="mt-2">である。互換 <InlineMath math="(1\,2)" /> の共役は、文字 <InlineMath math="1" /> と <InlineMath math="3" /> を入れ替えた互換 <InlineMath math="(3\,2) = (2\,3)" /> になっている。</p>
                <p className="mt-2">(2) <InlineMath math="GL_n(\mathbb{R})" /> で <InlineMath math="A" /> と <InlineMath math="PAP^{-1}" /> が共役であることは、線形代数学でいう行列 <InlineMath math="A" /> と <InlineMath math="PAP^{-1}" /> が相似であることにほかならない。相似な行列は同じ線形写像を別の基底で表したものである。</p>

            </ContentBox>

            <p>
                部分集合どうしの積を <InlineMath math="gN = \{gn \mid n \in N\}" />、<InlineMath math="(gN)g^{-1} = \{xg^{-1} \mid x \in gN\}" /> のように定めておくと、正規部分群の条件は次のように何通りにも言い換えられます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (正規部分群の同値条件)">
                <p>群 <InlineMath math="G" /> の部分群 <InlineMath math="N" /> について、次の 4 条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="N \trianglelefteq G" />、すなわちすべての <InlineMath math="g \in G" /> で <InlineMath math="gN = Ng" /> である。</p>
                <p className="mt-2">(2) すべての <InlineMath math="g \in G" /> で <InlineMath math="gNg^{-1} = N" /> である。</p>
                <p className="mt-2">(3) すべての <InlineMath math="g \in G" /> で <InlineMath math="gNg^{-1} \subset N" /> である。</p>
                <p className="mt-2">(4) すべての <InlineMath math="g \in G" /> と <InlineMath math="n \in N" /> で <InlineMath math="gng^{-1} \in N" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="gN = Ng" /> の両辺に右から <InlineMath math="g^{-1}" /> を掛けると、<InlineMath math="gNg^{-1} = Ngg^{-1} = N" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (3)：等号が成り立てば包含も成り立つ。</p>
                <p className="mt-2">(3) <InlineMath math="\Leftrightarrow" /> (4)：<InlineMath math="gNg^{-1}" /> の定義から、両者は同じことを述べている。</p>
                <p className="mt-2">(3) <InlineMath math="\Rightarrow" /> (1)：<InlineMath math="g \in G" /> とする。<InlineMath math="gNg^{-1} \subset N" /> の両辺に右から <InlineMath math="g" /> を掛けると <InlineMath math="gN \subset Ng" /> である。(3) を <InlineMath math="g^{-1}" /> に適用すると <InlineMath math="g^{-1}Ng \subset N" /> であり、両辺に左から <InlineMath math="g" /> を掛けると <InlineMath math="Ng \subset gN" /> である。よって <InlineMath math="gN = Ng" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                実際に正規性を確かめるときには、条件 (4) がもっとも使いやすい形です。
            </p>

            <ContentBox type="example" title={<span>Example 4.1-3 (<InlineMath math="SL_n(\mathbb{R})" /> の正規性)</span>}>
                <p><InlineMath math="SL_n(\mathbb{R}) \trianglelefteq GL_n(\mathbb{R})" /> を条件 (4) で確かめる。<InlineMath math="g \in GL_n(\mathbb{R})" />、<InlineMath math="A \in SL_n(\mathbb{R})" /> とすると、行列式の乗法性より</p>
                <BlockMath math="\det(gAg^{-1}) = \det g \cdot \det A \cdot (\det g)^{-1} = \det A = 1" />
                <p className="mt-2">なので <InlineMath math="gAg^{-1} \in SL_n(\mathbb{R})" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規部分群の例と非例</h2>

            <p>
                可換な元は共役で動かないので、可換性があるところには正規部分群が現れます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (可換性と正規性)">
                <p>(1) アーベル群の部分群はすべて正規部分群である。</p>
                <p className="mt-2">(2) 任意の群 <InlineMath math="G" /> について、中心 <InlineMath math="Z(G)" /> は <InlineMath math="G" /> の正規部分群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="G" /> をアーベル群、<InlineMath math="N \leq G" /> とする。<InlineMath math="g \in G" />、<InlineMath math="n \in N" /> について <InlineMath math="gng^{-1} = ngg^{-1} = n \in N" /> なので、Proposition 4.1-1 (4) より <InlineMath math="N \trianglelefteq G" /> である。</p>
                <p className="mt-2">(2) Proposition 2.1-5 より <InlineMath math="Z(G) \leq G" /> である。<InlineMath math="g \in G" />、<InlineMath math="z \in Z(G)" /> について、<InlineMath math="z" /> は <InlineMath math="g" /> と可換なので <InlineMath math="gzg^{-1} = zgg^{-1} = z \in Z(G)" /> である。よって <InlineMath math="Z(G) \trianglelefteq G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                非可換群では、正規でない部分群が簡単に見つかります。行列の群で例を作ってみます。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (上三角行列の群は正規でない)">
                <p>可逆な上三角行列全体</p>
                <BlockMath math="B = \left\{ \begin{pmatrix} a & b \\ 0 & d \end{pmatrix} \,\middle|\, ad \neq 0 \right\}" />
                <p className="mt-2">は <InlineMath math="GL_2(\mathbb{R})" /> の部分群である（上三角行列の積と逆行列は上三角）。<InlineMath math="P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" /> とすると <InlineMath math="P^{-1} = P" /> であり、</p>
                <BlockMath math="P \begin{pmatrix} a & b \\ 0 & d \end{pmatrix} P^{-1} = \begin{pmatrix} 0 & d \\ a & b \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} d & 0 \\ b & a \end{pmatrix}" />
                <p className="mt-2">となる。<InlineMath math="b \neq 0" /> ならこれは上三角でないので <InlineMath math="B" /> に属さない。よって <InlineMath math="B" /> は <InlineMath math="GL_2(\mathbb{R})" /> の正規部分群ではない。</p>

            </ContentBox>

            <p>
                正規性には、部分群の包含関係について注意すべき点があります。
            </p>

            <ContentBox type="remark" title="正規性の推移性">
                <p><InlineMath math="K \trianglelefteq H" /> かつ <InlineMath math="H \trianglelefteq G" /> であっても、<InlineMath math="K \trianglelefteq G" /> とは限りません。正規性は「<InlineMath math="G" /> のすべての元による共役で閉じる」という条件ですが、<InlineMath math="K \trianglelefteq H" /> は <InlineMath math="H" /> の元による共役しか保証しないからです。具体的な反例は §7.3 で二面体群 <InlineMath math="D_4" /> を使って与えます。一方、<InlineMath math="K \leq H \leq G" /> で <InlineMath math="K \trianglelefteq G" /> なら、<InlineMath math="K \trianglelefteq H" /> は定義からただちに従います。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規化群</h2>

            <p>
                部分群 <InlineMath math="H" /> が正規でないとき、<InlineMath math="H" /> を共役で保つ元がどれだけあるかを測る部分群を考えます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-3 (正規化群)">
                <p>群 <InlineMath math="G" /> の部分群 <InlineMath math="H" /> について、</p>
                <BlockMath math="N_G(H) = \{g \in G \mid gHg^{-1} = H\}" />
                <p className="mt-2">を <InlineMath math="H" /> の<b>正規化群（normalizer）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.1-5 (<InlineMath math="S_3" /> の正規化群)</span>}>
                <p>(1) <InlineMath math="H = \langle (1\,2) \rangle" /> とする。<InlineMath math="gHg^{-1} = \{e, g(1\,2)g^{-1}\}" /> なので、<InlineMath math="g \in N_{S_3}(H)" /> は <InlineMath math="g(1\,2)g^{-1} = (1\,2)" /> と同値である。各元で計算すると</p>
                <BlockMath math="\begin{aligned} (1\,3)(1\,2)(1\,3)^{-1} &= (2\,3), \\ (2\,3)(1\,2)(2\,3)^{-1} &= (1\,3), \end{aligned}" />
                <BlockMath math="\begin{aligned} (1\,2\,3)(1\,2)(1\,2\,3)^{-1} &= (2\,3), \\ (1\,3\,2)(1\,2)(1\,3\,2)^{-1} &= (1\,3) \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="(1\,2)" /> を変えないのは <InlineMath math="e" /> と <InlineMath math="(1\,2)" /> だけである。よって <InlineMath math="N_{S_3}(H) = H" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\langle (1\,2\,3) \rangle" /> は <InlineMath math="S_3" /> の正規部分群なので、Proposition 4.1-1 (2) より <InlineMath math="N_{S_3}(\langle (1\,2\,3) \rangle) = S_3" /> である。</p>

            </ContentBox>

            <p>
                正規化群は、<InlineMath math="H" /> を正規部分群として含む最大の部分群です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-3 (正規化群の性質)">
                <p>群 <InlineMath math="G" /> の部分群 <InlineMath math="H" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="N_G(H)" /> は <InlineMath math="H" /> を含む <InlineMath math="G" /> の部分群であり、<InlineMath math="H \trianglelefteq N_G(H)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="H \trianglelefteq G" /> であることと <InlineMath math="N_G(H) = G" /> であることは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="eHe^{-1} = H" /> より <InlineMath math="e \in N_G(H)" /> である。<InlineMath math="g, k \in N_G(H)" /> とする。<InlineMath math="kHk^{-1} = H" /> の両辺に左から <InlineMath math="k^{-1}" />、右から <InlineMath math="k" /> を掛けると <InlineMath math="H = k^{-1}Hk" /> である。よって</p>
                <BlockMath math="(gk^{-1})H(gk^{-1})^{-1} = g(k^{-1}Hk)g^{-1} = gHg^{-1} = H" />
                <p className="mt-2">であり、<InlineMath math="gk^{-1} \in N_G(H)" /> である。Proposition 2.1-3 より <InlineMath math="N_G(H) \leq G" /> である。</p>
                <p className="mt-2"><InlineMath math="h \in H" /> なら、<InlineMath math="H" /> は積と逆元で閉じるので <InlineMath math="hHh^{-1} \subset H" /> であり、同様に <InlineMath math="h^{-1}Hh \subset H" /> から <InlineMath math="H \subset hHh^{-1}" /> を得る。よって <InlineMath math="hHh^{-1} = H" />、すなわち <InlineMath math="H \subset N_G(H)" /> である。<InlineMath math="N_G(H)" /> のすべての元 <InlineMath math="g" /> が <InlineMath math="gHg^{-1} = H" /> をみたすので、Proposition 4.1-1 (2) を群 <InlineMath math="N_G(H)" /> に適用して <InlineMath math="H \trianglelefteq N_G(H)" /> である。</p>
                <p className="mt-2">(2) Proposition 4.1-1 の (1) と (2) の同値性より、<InlineMath math="H \trianglelefteq G" /> はすべての <InlineMath math="g \in G" /> が <InlineMath math="N_G(H)" /> に属することと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「正規部分群」の内容を、次にまとめます。続く §4.2 では「商群（因子群）」に進みます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての <InlineMath math="g" /> で <InlineMath math="gN = Ng" /> となる部分群を正規部分群といい <InlineMath math="N \trianglelefteq G" /> と書く。<InlineMath math="N \trianglelefteq G" /> は、すべての <InlineMath math="g \in G" />、<InlineMath math="n \in N" /> で <InlineMath math="gng^{-1} \in N" /> となることと同値である。</li>
                    <li>アーベル群の部分群、中心 <InlineMath math="Z(G)" />、指数 <InlineMath math="2" /> の部分群、<InlineMath math="SL_n(\mathbb{R}) \leq GL_n(\mathbb{R})" /> は正規部分群である。<InlineMath math="\langle (1\,2) \rangle \leq S_3" /> や上三角行列の群は正規でない。</li>
                    <li>正規化群 <InlineMath math="N_G(H)" /> は <InlineMath math="H" /> を正規部分群として含む部分群であり、<InlineMath math="H \trianglelefteq G \Leftrightarrow N_G(H) = G" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
