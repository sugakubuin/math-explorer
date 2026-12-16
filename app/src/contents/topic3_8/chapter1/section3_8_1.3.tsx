import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1 } from '../figures/Figures';

export default function GroupActionStabilizer() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                軌道が「点がどこへ移れるか」を表すのに対し、固定部分群は「点を動かさない元はどれか」を表します。固定部分群は群の部分群なので、作用を通じて群の内部に部分群が見つかります。中心化群や正規化群など、個別に定義される部分群も、固定部分群として統一的に理解できます。この節では固定部分群を定義し、同じ軌道の点の固定部分群どうしが共役であることを示します。次の §1.4 では、軌道と固定部分群の大きさの関係を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固定部分群の定義</h2>

            <p className="leading-relaxed">
                点 <InlineMath math="x" /> を動かさない元の全体を考えます。対称性の言葉でいえば、<InlineMath math="x" /> を保つ対称性の全体です。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (固定部分群)">
                <p>群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に作用しているとする。<InlineMath math="x \in X" /> について</p>
                <BlockMath math="G_x = \{g \in G \mid g \cdot x = x\}" />
                <p>を <InlineMath math="x" /> の<b>固定部分群（stabilizer）</b>または<b>等方部分群（isotropy subgroup）</b>という。<InlineMath math="\mathrm{Stab}_G(x)" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (自然な作用と共役作用の固定部分群)">
                <p>(1) <InlineMath math="S_n" /> の自然な作用で、<InlineMath math="n" /> の固定部分群は <InlineMath math="n" /> を動かさない置換の全体である。そのような置換は <InlineMath math="\{1, \ldots, n-1\}" /> の置換を定め、この対応は積を保つ全単射なので、<InlineMath math="(S_n)_n \cong S_{n-1}" /> である。</p>
                <p>(2) <InlineMath math="G" /> の共役作用で、<InlineMath math="a \in G" /> の固定部分群は</p>
                <BlockMath math="G_a = \{g \in G \mid gag^{-1} = a\} = C_G(a)" />
                <p>であり、2-8 群論I の Definition 2.1-2 の中心化群に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                名前のとおり、固定部分群は部分群です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (固定部分群は部分群)">
                <p>すべての <InlineMath math="x \in X" /> について、<InlineMath math="G_x" /> は <InlineMath math="G" /> の部分群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>作用の条件 (1) より <InlineMath math="e \cdot x = x" /> なので <InlineMath math="e \in G_x" /> である。<InlineMath math="g, h \in G_x" /> とすると、条件 (2) より</p>
                <BlockMath math="(gh) \cdot x = g \cdot (h \cdot x) = g \cdot x = x" />
                <p>なので <InlineMath math="gh \in G_x" /> である。また <InlineMath math="g \cdot x = x" /> の両辺に <InlineMath math="g^{-1}" /> を作用させると、<InlineMath math="x = g^{-1} \cdot (g \cdot x) = g^{-1} \cdot x" /> なので <InlineMath math="g^{-1} \in G_x" /> である。よって <InlineMath math="G_x" /> は部分群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な固定部分群を計算してみます。
            </p>

            <ContentBox type="example" title="Example 1.3-2 (中心化群と頂点の固定部分群)">
                <p>(1) <InlineMath math="S_3" /> で <InlineMath math="(1\,2)" /> と可換な元を調べる。<InlineMath math="e" /> と <InlineMath math="(1\,2)" /> は可換である。<InlineMath math="(1\,3)(1\,2) = (1\,2\,3)" />、<InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" /> なので <InlineMath math="(1\,3)" /> は可換でなく、同様に <InlineMath math="(2\,3)" />、<InlineMath math="(1\,2\,3)" />、<InlineMath math="(1\,3\,2)" /> も可換でない。よって <InlineMath math="C_{S_3}((1\,2)) = \{e, (1\,2)\}" /> である。</p>
                <p>(2) <InlineMath math="D_4" /> の正方形の頂点 <InlineMath math="\{0, 1, 2, 3\}" /> への作用で、頂点 <InlineMath math="0" /> を固定する元を調べる。<InlineMath math="r^k(0) = k" /> なので回転のうちでは <InlineMath math="e" /> だけであり、鏡映 <InlineMath math="r^ks(x) = -x + k" /> は <InlineMath math="0 \mapsto k" /> なので <InlineMath math="s" /> だけである。よって固定部分群は <InlineMath math="\{e, s\}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<><InlineMath math="D_4" /> の頂点 <InlineMath math="0" /> の固定部分群。回転以外で <InlineMath math="0" /> を固定するのは、頂点 <InlineMath math="0" />、<InlineMath math="2" /> を通る鏡映 <InlineMath math="s" /> だけで、固定部分群は <InlineMath math="\{e,s\}" /> である。</>}>
                <Fig1_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固定部分群の共役と作用の核</h2>

            <p className="leading-relaxed">
                Example 1.3-2 (2) で、頂点 <InlineMath math="1" /> の固定部分群はどうなるでしょうか。正方形を回して頂点 <InlineMath math="0" /> を頂点 <InlineMath math="1" /> に重ねれば、固定する鏡映も回転で移されるはずです。これを一般に述べたのが次の命題です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (固定部分群の共役)">
                <p>すべての <InlineMath math="g \in G" />、<InlineMath math="x \in X" /> について</p>
                <BlockMath math="G_{g \cdot x} = gG_xg^{-1}" />
                <p>が成り立つ。とくに、同じ軌道に属する点の固定部分群は互いに共役であり、位数が等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h \in G_x" /> とすると</p>
                <BlockMath math="(ghg^{-1}) \cdot (g \cdot x) = (gh) \cdot x = g \cdot (h \cdot x) = g \cdot x" />
                <p>なので <InlineMath math="ghg^{-1} \in G_{g \cdot x}" /> であり、<InlineMath math="gG_xg^{-1} \subset G_{g \cdot x}" /> である。この包含を点 <InlineMath math="g \cdot x" /> と元 <InlineMath math="g^{-1}" /> に適用すると、<InlineMath math="g^{-1}G_{g \cdot x}g \subset G_{g^{-1} \cdot (g \cdot x)} = G_x" />、すなわち <InlineMath math="G_{g \cdot x} \subset gG_xg^{-1}" /> を得る。共役写像 <InlineMath math="h \mapsto ghg^{-1}" /> は全単射なので、位数も等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="S_3" /> の自然な作用で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.3-3 (3 点の固定部分群)">
                <p><InlineMath math="S_3" /> を <InlineMath math="\{1, 2, 3\}" /> に自然に作用させると、各点の固定部分群は</p>
                <BlockMath math="\begin{aligned} G_1 &= \{e, (2\,3)\}, \\ G_2 &= \{e, (1\,3)\}, \\ G_3 &= \{e, (1\,2)\} \end{aligned}" />
                <p>である。<InlineMath math="(1\,2) \cdot 1 = 2" /> なので、Proposition 1.3-2 より <InlineMath math="G_2 = (1\,2)G_1(1\,2)^{-1}" /> のはずである。実際、<InlineMath math="(1\,2)(2\,3)(1\,2)" /> は <InlineMath math="(2\,3)" /> の中の数字を <InlineMath math="(1\,2)" /> で置き換えた <InlineMath math="(1\,3)" /> に等しい（2-8 群論I の Proposition 7.1-4）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                すべての点を固定する元、すなわち作用の核（Definition 1.1-3）は、すべての固定部分群の共通部分です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-3 (作用の核)">
                <p>作用の核は</p>
                <BlockMath math="\ker\rho = \bigcap_{x \in X} G_x" />
                <p>であり、<InlineMath math="G" /> の正規部分群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g \in \ker\rho" /> は、<InlineMath math="g \cdot x = x" /> がすべての <InlineMath math="x" /> で成り立つこと、すなわち <InlineMath math="g" /> がすべての <InlineMath math="G_x" /> に属することと同値なので、等式が成り立つ。<InlineMath math="\ker\rho" /> は準同型 <InlineMath math="\rho : G \to S_X" />（Proposition 1.1-2）の核なので、2-8 群論I の Theorem 5.2-1 より正規部分群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                剰余類への作用（Example 1.1-5）の核は、第 3 章で群が単純でないことを示すときにも使われます。
            </p>

            <ContentBox type="example" title="Example 1.3-4 (剰余類への作用の核)">
                <p><InlineMath math="H" /> を <InlineMath math="G" /> の部分群とし、<InlineMath math="G" /> を <InlineMath math="G/H" /> に左乗法で作用させる。<InlineMath math="g \cdot aH = aH" /> は <InlineMath math="a^{-1}ga \in H" />、すなわち <InlineMath math="g \in aHa^{-1}" /> と同値なので、<InlineMath math="aH" /> の固定部分群は <InlineMath math="aHa^{-1}" /> である。よって作用の核は</p>
                <BlockMath math="\bigcap_{a \in G} aHa^{-1}" />
                <p>であり、これを <InlineMath math="H" /> の<b>核心（core）</b>という。<InlineMath math="G = S_3" />、<InlineMath math="H = \{e, (1\,2)\}" /> なら、Example 1.3-3 より <InlineMath math="H" /> の共役は <InlineMath math="\{e, (1\,2)\}" />、<InlineMath math="\{e, (1\,3)\}" />、<InlineMath math="\{e, (2\,3)\}" /> で、共通部分は <InlineMath math="\{e\}" /> である。したがってこの作用は忠実であり、置換表現は <InlineMath math="S_3" /> から 3 つの剰余類の対称群への同型を与える。</p>
            </ContentBox>

            <p className="leading-relaxed">
                作用させる集合を「部分群全体」にとると、もう 1 つのなじみ深い部分群が固定部分群として現れます。
            </p>

            <ContentBox type="remark" title="正規化群も固定部分群である">
                <p><InlineMath math="G" /> は、部分群全体の集合に共役 <InlineMath math="g \cdot H = gHg^{-1}" /> で作用します。このとき <InlineMath math="H" /> の固定部分群は <InlineMath math="\{g \in G \mid gHg^{-1} = H\}" /> であり、2-8 群論I の Definition 4.1-3 の正規化群 <InlineMath math="N_G(H)" /> に一致します。<InlineMath math="H" /> が正規部分群であることは、この作用で <InlineMath math="H" /> が固定点になること、すなわち軌道の大きさが 1 であることと言い換えられます。中心化群 <InlineMath math="C_G(a)" /> と正規化群 <InlineMath math="N_G(H)" /> は、どちらも共役作用の固定部分群なのです。この見方は、§1.4 で共役類や共役な部分群の個数を数えるときに役立ちます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「固定部分群（Stabilizer）」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「軌道・固定部分群定理」を扱います。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>点 <InlineMath math="x" /> を固定する元全体 <InlineMath math="G_x" /> は部分群であり、固定部分群という。</li>
                    <li>共役作用での固定部分群は中心化群、部分群への共役作用での固定部分群は正規化群である。</li>
                    <li>同じ軌道の点の固定部分群は共役である：<InlineMath math="G_{g \cdot x} = gG_xg^{-1}" />。</li>
                    <li>作用の核はすべての固定部分群の共通部分で、正規部分群である。剰余類への作用の核は <InlineMath math="H" /> の核心である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
