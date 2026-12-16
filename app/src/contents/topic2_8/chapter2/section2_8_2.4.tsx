import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IntersectionsAndGeneratedSubgroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §2.2 では一つの元が生成する部分群を考えました。本節では、複数の元、さらに一般の部分集合が生成する部分群を定義します。その準備として、部分群の共通部分が部分群になることを示し、和集合ではそうならないことも確かめます。最後に、<InlineMath math="S_3" /> と <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群をすべて求め、その包含関係を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分群の共通部分と和集合</h2>

            <p>
                二つの部分群に共通する元を集めると、また部分群になります。これは部分群がいくつあっても（無限個でも）成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (部分群の共通部分)">
                <p>群 <InlineMath math="G" /> の部分群の族 <InlineMath math="\{H_\lambda\}_{\lambda \in \Lambda}" />（<InlineMath math="\Lambda \neq \emptyset" />）について、共通部分 <InlineMath math="\displaystyle \bigcap_{\lambda \in \Lambda} H_\lambda" /> は <InlineMath math="G" /> の部分群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle H = \bigcap_\lambda H_\lambda" /> とおく。各 <InlineMath math="H_\lambda" /> は <InlineMath math="e" /> を含むので <InlineMath math="e \in H" /> であり、<InlineMath math="H" /> は空でない。<InlineMath math="a, b \in H" /> とすると、各 <InlineMath math="\lambda" /> について <InlineMath math="a, b \in H_\lambda" /> であり、<InlineMath math="H_\lambda" /> は部分群なので <InlineMath math="ab^{-1} \in H_\lambda" /> である。よって <InlineMath math="ab^{-1} \in H" /> であり、Proposition 2.1-3 より <InlineMath math="H \leq G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                共通部分の計算例を見ておきます。
            </p>

            <ContentBox type="example" title="Example 2.4-1 (共通部分の例)">
                <p>(1) Example 2.2-5 より <InlineMath math="4\mathbb{Z} \cap 6\mathbb{Z} = 12\mathbb{Z}" /> であり、たしかに <InlineMath math="\mathbb{Z}" /> の部分群である。</p>
                <p className="mt-2">(2) <InlineMath math="S_3" /> で <InlineMath math="\langle (1\,2) \rangle = \{e, (1\,2)\}" />、<InlineMath math="\langle (1\,3) \rangle = \{e, (1\,3)\}" /> なので、<InlineMath math="\langle (1\,2) \rangle \cap \langle (1\,3) \rangle = \{e\}" /> である。</p>

            </ContentBox>

            <p>
                共通部分とは対照的に、和集合は一般に部分群になりません。どのような場合に部分群になるかは、次のように完全に決まります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (部分群の和集合)">
                <p>群 <InlineMath math="G" /> の部分群 <InlineMath math="H, K" /> について、<InlineMath math="H \cup K" /> が部分群であるための必要十分条件は、<InlineMath math="H \subset K" /> または <InlineMath math="K \subset H" /> が成り立つことである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H \subset K" /> なら <InlineMath math="H \cup K = K" />、<InlineMath math="K \subset H" /> なら <InlineMath math="H \cup K = H" /> であり、どちらも部分群である。</p>
                <p className="mt-2">逆に <InlineMath math="H \cup K" /> が部分群であるとし、<InlineMath math="H \not\subset K" /> かつ <InlineMath math="K \not\subset H" /> と仮定する。<InlineMath math="h \in H \setminus K" />、<InlineMath math="k \in K \setminus H" /> をとる。<InlineMath math="hk \in H \cup K" /> である。<InlineMath math="hk \in H" /> なら <InlineMath math="k = h^{-1}(hk) \in H" /> となり矛盾する。<InlineMath math="hk \in K" /> なら <InlineMath math="h = (hk)k^{-1} \in K" /> となり矛盾する。よって仮定は誤りであり、<InlineMath math="H \subset K" /> または <InlineMath math="K \subset H" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                和集合が部分群にならない典型例です。
            </p>

            <ContentBox type="example" title="Example 2.4-2 (和集合が部分群でない例)">
                <p><InlineMath math="2\mathbb{Z} \cup 3\mathbb{Z}" /> は <InlineMath math="(\mathbb{Z}, +)" /> の部分群ではない。<InlineMath math="2, 3 \in 2\mathbb{Z} \cup 3\mathbb{Z}" /> だが、<InlineMath math="2 + 3 = 5" /> は <InlineMath math="2" /> でも <InlineMath math="3" /> でも割り切れない。<InlineMath math="2\mathbb{Z}" /> と <InlineMath math="3\mathbb{Z}" /> はどちらも他方を含まないので、Proposition 2.4-2 と整合する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分集合で生成される部分群</h2>

            <p>
                和集合が部分群にならないのなら、それを含む最小の部分群を考えればよいでしょう。Proposition 2.4-1 を使うと、「最小の部分群」を共通部分として定義できます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-1 (部分集合で生成される部分群)">
                <p>群 <InlineMath math="G" /> の部分集合 <InlineMath math="S" /> について、<InlineMath math="S" /> を含む <InlineMath math="G" /> の部分群すべての共通部分</p>
                <BlockMath math="\langle S \rangle = \bigcap_{S \subset H \leq G} H" />
                <p className="mt-2">を、<InlineMath math="S" /> で<b>生成される部分群（subgroup generated by S）</b>という。Proposition 2.4-1 よりこれは <InlineMath math="S" /> を含む最小の部分群である。<InlineMath math="S = \{a_1, \ldots, a_k\}" /> のときは <InlineMath math="\langle a_1, \ldots, a_k \rangle" /> と書く。<InlineMath math="\langle S \rangle = G" /> のとき、<InlineMath math="S" /> を <InlineMath math="G" /> の<b>生成系（generating set）</b>という。有限な生成系をもつ群を<b>有限生成（finitely generated）</b>であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (生成される部分群の例)">
                <p>(1) <InlineMath math="\mathbb{Z}" /> で <InlineMath math="\langle 4, 6 \rangle = 2\mathbb{Z}" /> である。<InlineMath math="\langle 4, 6 \rangle" /> は <InlineMath math="4" /> と <InlineMath math="6" /> を含む部分群なので <InlineMath math="6 - 4 = 2" /> を含み、したがって <InlineMath math="2\mathbb{Z} \subset \langle 4, 6 \rangle" /> である。逆に <InlineMath math="2\mathbb{Z}" /> は <InlineMath math="4, 6" /> を含む部分群なので、最小性より <InlineMath math="\langle 4, 6 \rangle \subset 2\mathbb{Z}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="S_3 = \langle (1\,2), (1\,2\,3) \rangle" /> である。右辺は <InlineMath math="(1\,2\,3)^2 = (1\,3\,2)" />、<InlineMath math="(1\,2)(1\,2\,3) = (2\,3)" />、<InlineMath math="(1\,2\,3)(1\,2) = (1\,3)" />（Example 1.4-2、Example 1.4-3）と <InlineMath math="e" /> を含むので、<InlineMath math="S_3" /> の 6 個の元をすべて含む。</p>
                <p className="mt-2">(3) <InlineMath math="S = \{a\}" /> のとき、Proposition 2.2-1 より <InlineMath math="\langle S \rangle" /> は Definition 2.2-1 の <InlineMath math="\langle a \rangle" /> と一致する。</p>

            </ContentBox>

            <p>
                定義は抽象的なので、<InlineMath math="\langle S \rangle" /> の元を具体的に書き表す方法を与えます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 2.4-3 (<InlineMath math="\langle S \rangle" /> の元の表示)</span>}>
                <p>群 <InlineMath math="G" /> の部分集合 <InlineMath math="S" /> について、<InlineMath math="\langle S \rangle" /> は</p>
                <BlockMath math="s_1^{\varepsilon_1} s_2^{\varepsilon_2} \cdots s_k^{\varepsilon_k} \quad (k \geq 0, \ s_i \in S, \ \varepsilon_i = \pm 1)" />
                <p className="mt-2">の形の元全体 <InlineMath math="W" /> に一致する。ただし <InlineMath math="k = 0" /> のときの積（空の積）は <InlineMath math="e" /> と定める。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W" /> が部分群であることを示す。<InlineMath math="e \in W" /> である。<InlineMath math="x = s_1^{\varepsilon_1} \cdots s_k^{\varepsilon_k}" />、<InlineMath math="y = t_1^{\delta_1} \cdots t_l^{\delta_l}" /> を <InlineMath math="W" /> の元とすると、Proposition 1.4-3 (2) をくり返し使って</p>
                <BlockMath math="xy^{-1} = s_1^{\varepsilon_1} \cdots s_k^{\varepsilon_k} t_l^{-\delta_l} \cdots t_1^{-\delta_1}" />
                <p className="mt-2">であり、これも <InlineMath math="W" /> の形をしている。よって Proposition 2.1-3 より <InlineMath math="W \leq G" /> である。<InlineMath math="W" /> は <InlineMath math="S" /> を含むので（<InlineMath math="k = 1" />、<InlineMath math="\varepsilon_1 = 1" />）、<InlineMath math="\langle S \rangle \subset W" /> である。</p>
                <p className="mt-2">逆に、<InlineMath math="S" /> を含む部分群 <InlineMath math="H" /> は <InlineMath math="S" /> の元とその逆元を含み、積で閉じているので <InlineMath math="W \subset H" /> である。<InlineMath math="H" /> として <InlineMath math="\langle S \rangle" /> をとれば <InlineMath math="W \subset \langle S \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この表示を使って、二つの互換が <InlineMath math="S_3" /> 全体を生成することを確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 2.4-4 (<InlineMath math="\langle (1\,2), (2\,3) \rangle" /> の計算)</span>}>
                <p><InlineMath math="H = \langle (1\,2), (2\,3) \rangle" /> とする。Proposition 2.4-3 より、<InlineMath math="(1\,2)" /> と <InlineMath math="(2\,3)" /> の積を順に作れば <InlineMath math="H" /> の元が得られる。<InlineMath math="(1\,2)(2\,3)" /> は <InlineMath math="1 \mapsto 1 \mapsto 2" />、<InlineMath math="2 \mapsto 3 \mapsto 3" />、<InlineMath math="3 \mapsto 2 \mapsto 1" /> より <InlineMath math="(1\,2\,3)" /> であり、<InlineMath math="(2\,3)(1\,2) = (1\,3\,2)" /> である。さらに</p>
                <BlockMath math="(1\,2)(2\,3)(1\,2) = (1\,2\,3)(1\,2) = (1\,3)" />
                <p className="mt-2">である（Example 1.4-3 (2)）。<InlineMath math="e" /> と合わせて 6 個の元がすべて得られたので、<InlineMath math="H = S_3" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分群の包含関係</h2>

            <p>
                ここまでの道具を使って、小さな群の部分群をすべて求めてみます。まず <InlineMath math="S_3" /> を調べます。計算には、互換 <InlineMath math="\tau" /> と 3-巡回置換 <InlineMath math="c" /> について、<InlineMath math="\tau c" /> と <InlineMath math="\tau c^2" /> が <InlineMath math="\tau" /> 以外の二つの互換になるという事実を使います。たとえば <InlineMath math="(1\,2)(1\,2\,3) = (2\,3)" />、<InlineMath math="(1\,2)(1\,3\,2) = (1\,3)" /> であり、他の互換でも同様の計算で確かめられます。
            </p>

            <ContentBox type="example" title={<span>Example 2.4-5 (<InlineMath math="S_3" /> の部分群の決定)</span>}>
                <p><InlineMath math="S_3" /> の部分群 <InlineMath math="H" /> は、次の 6 個に限る。</p>
                <BlockMath math="\begin{aligned} &\{e\}, \quad \langle (1\,2) \rangle, \quad \langle (1\,3) \rangle, \\ &\langle (2\,3) \rangle, \quad \langle (1\,2\,3) \rangle, \quad S_3 \end{aligned}" />
                <p className="mt-2"><InlineMath math="H" /> が含む元で場合分けする。</p>
                <p className="mt-2">(1) <InlineMath math="H" /> が互換と 3-巡回置換 <InlineMath math="c" /> を両方含むとき、上の事実より <InlineMath math="H" /> は 3 個の互換すべてを含み、<InlineMath math="c^2" /> も含むので <InlineMath math="H = S_3" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="H" /> が異なる二つの互換を含むとき、その積は 3-巡回置換である（Example 1.2-8 (2)、Example 2.4-4 のほか、たとえば <InlineMath math="(1\,3)(2\,3) = (1\,3\,2)" /> と直接計算できる）。よって (1) より <InlineMath math="H = S_3" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="H" /> が 3-巡回置換を含み、互換を含まないとき、<InlineMath math="(1\,2\,3)" /> と <InlineMath math="(1\,3\,2)" /> は互いに逆元なので両方を含み、<InlineMath math="H = \langle (1\,2\,3) \rangle" /> である。</p>
                <p className="mt-2">(4) <InlineMath math="H" /> が 3-巡回置換を含まず、互換を高々一つしか含まないとき、<InlineMath math="H = \{e\}" /> または <InlineMath math="H = \langle \tau \rangle" />（<InlineMath math="\tau" /> は互換）である。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.4-6 (<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群の包含関係)</span>}>
                <p>Example 2.3-7 で求めた位数 <InlineMath math="d" /> の部分群を <InlineMath math="H_d = \langle \overline{12/d} \rangle" /> と書く。<InlineMath math="H_d" /> は <InlineMath math="12/d" /> の倍数の剰余類全体なので、<InlineMath math="H_d \subset H_{d'}" /> は「<InlineMath math="12/d" /> が <InlineMath math="12/d'" /> の倍数であること」、すなわち <InlineMath math="d \mid d'" /> と同値である。たとえば</p>
                <BlockMath math="\begin{aligned} H_2 &= \{\overline{0}, \overline{6}\} \subset H_4 = \{\overline{0}, \overline{3}, \overline{6}, \overline{9}\}, \\ H_2 &\subset H_6, \quad H_3 \subset H_6 \end{aligned}" />
                <p className="mt-2">であるが、<InlineMath math="4 \nmid 6" /> なので <InlineMath math="H_4 \not\subset H_6" /> である。部分群の包含関係は、<InlineMath math="12" /> の約数の整除関係とまったく同じ形をしている。</p>

            </ContentBox>

            <p>
                部分群とその包含関係を一望するには、図を描くのが便利です。
            </p>

            <ContentBox type="remark" title="部分群の包含関係を図で表す">
                <p>部分群を点で表し、包含関係にある部分群のうち間に他の部分群がないものを線で結んだ図をハッセ図といいます。<InlineMath math="S_3" /> では、一番下に <InlineMath math="\{e\}" />、一番上に <InlineMath math="S_3" /> があり、その間に位数 <InlineMath math="2" /> の部分群 3 個と位数 <InlineMath math="3" /> の部分群 1 個が並びます。<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> のハッセ図は <InlineMath math="12" /> の約数の整除関係の図と同じ形になります。部分群の位数がいつも群の位数の約数になっていることに気づいたでしょうか。この観察は §3.2 のラグランジュの定理で一般に証明されます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「部分群の共通部分と生成」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第3章では「剰余類とラグランジュの定理」を学びます。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>部分群の任意の族の共通部分は部分群である。二つの部分群の和集合は、一方が他方を含むときに限り部分群になる。</li>
                    <li>部分集合 <InlineMath math="S" /> を含む最小の部分群 <InlineMath math="\langle S \rangle" /> は、<InlineMath math="S" /> を含む部分群すべての共通部分であり、<InlineMath math="S" /> の元とその逆元の有限個の積全体に一致する。</li>
                    <li><InlineMath math="S_3 = \langle (1\,2), (2\,3) \rangle" /> であり、<InlineMath math="S_3" /> の部分群は 6 個ある。</li>
                    <li><InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群の包含関係は <InlineMath math="12" /> の約数の整除関係と一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
