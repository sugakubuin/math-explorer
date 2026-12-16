import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GroupActionOrbitStabilizer() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.2 の軌道と §1.3 の固定部分群は、ちょうど相補的な関係にあります。点を動かさない元が多いほど、その点は少ない場所にしか移れません。この関係を正確に述べたのが軌道・固定部分群定理です。この定理は群論で最もよく使われる数え上げの道具であり、共役作用に適用すると類等式が得られます。類等式から、素数冪位数の群（<InlineMath math="p" />-群）の中心が自明でないという重要な事実が導かれます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">軌道・固定部分群定理</h2>

            <p className="leading-relaxed">
                <InlineMath math="g \cdot x" /> と <InlineMath math="h \cdot x" /> が等しくなるのはどんなときかを考えると、軌道の点と固定部分群の剰余類が対応していることがわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (軌道・固定部分群定理)">
                <p>群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に作用しているとき、各 <InlineMath math="x \in X" /> について、写像</p>
                <BlockMath math="G/G_x \to G \cdot x, \quad gG_x \mapsto g \cdot x" />
                <p>は well-defined な全単射である。とくに <InlineMath math="|G \cdot x| = [G : G_x]" /> であり、<InlineMath math="G" /> が有限群なら</p>
                <BlockMath math="|G| = |G \cdot x| \, |G_x|" />
                <p>が成り立つ。これを<b>軌道・固定部分群定理（orbit-stabilizer theorem）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g, h \in G" /> について、作用の条件を使うと</p>
                <BlockMath math="\begin{aligned} g \cdot x = h \cdot x &\iff (h^{-1}g) \cdot x = x \\ &\iff h^{-1}g \in G_x \iff gG_x = hG_x \end{aligned}" />
                <p>である。左向きの矢印（<InlineMath math="\Leftarrow" />）は、写像が代表元の選び方によらず well-defined であることを示し、右向きの矢印（<InlineMath math="\Rightarrow" />）は単射であることを示す。軌道の定義より <InlineMath math="G \cdot x" /> の元は <InlineMath math="g \cdot x" /> の形なので全射である。左剰余類の個数が指数 <InlineMath math="[G : G_x]" /> であり、有限群ではラグランジュの定理（2-8 群論I の Theorem 3.2-1）より <InlineMath math="[G : G_x] = |G|/|G_x|" /> なので、残りの主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理を使うと、図形の対称性の群の位数を、全部の元を書き出さずに求められます。
            </p>

            <ContentBox type="example" title="Example 1.4-1 (立方体の回転群の位数)">
                <p>立方体をそれ自身に重ねる回転全体のなす群を <InlineMath math="G" /> とする。</p>
                <p>(1) <InlineMath math="G" /> は 6 つの面の集合に作用する。上の面は、前後・左右の水平な軸のまわりの <InlineMath math="90^\circ" /> 回転でどの側面にも移り、さらに回転を重ねると下の面にも移るので、作用は推移的で軌道の大きさは 6 である。上の面を保つ回転は、上下の面の中心を通る軸のまわりの <InlineMath math="0^\circ, 90^\circ, 180^\circ, 270^\circ" /> の回転の 4 つである。よって <InlineMath math="|G| = 6 \times 4 = 24" /> である。</p>
                <p>(2) <InlineMath math="G" /> は 8 つの頂点の集合にも推移的に作用する。1 つの頂点を保つ回転は、その頂点と反対側の頂点を結ぶ対角線のまわりの <InlineMath math="0^\circ, 120^\circ, 240^\circ" /> の回転の 3 つである。よって <InlineMath math="|G| = 8 \times 3 = 24" /> となり、(1) と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                共役作用と、部分群全体への共役作用（§1.3 備考）に適用すると、共役なものの個数が固定部分群の指数で表されます。
            </p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (共役なものの個数)">
                <p><InlineMath math="G" /> を有限群とする。</p>
                <p>(1) <InlineMath math="a \in G" /> の共役類の大きさは <InlineMath math="[G : C_G(a)]" /> であり、<InlineMath math="|G|" /> の約数である。</p>
                <p>(2) 部分群 <InlineMath math="H" /> に共役な部分群の個数は <InlineMath math="[G : N_G(H)]" /> であり、<InlineMath math="|G|" /> の約数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 共役作用における <InlineMath math="a" /> の軌道は共役類、固定部分群は <InlineMath math="C_G(a)" />（Example 1.3-1 (2)）なので、Theorem 1.4-1 より従う。指数はラグランジュの定理より <InlineMath math="|G|" /> の約数である。</p>
                <p>(2) 部分群全体への共役作用における <InlineMath math="H" /> の軌道は <InlineMath math="H" /> に共役な部分群の全体、固定部分群は <InlineMath math="N_G(H)" />（§1.3 備考）なので、同様に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="S_4" /> の互換の個数を、この系から求めてみます。
            </p>

            <ContentBox type="example" title="Example 1.4-2 (互換の共役類の大きさ)">
                <p><InlineMath math="G = S_4" />、<InlineMath math="a = (1\,2)" /> とする。2-8 群論I の Proposition 7.1-4 より <InlineMath math="\sigma(1\,2)\sigma^{-1} = (\sigma(1)\,\sigma(2))" /> なので、<InlineMath math="\sigma \in C_G(a)" /> は <InlineMath math="\sigma" /> が集合 <InlineMath math="\{1, 2\}" /> をそれ自身に移すことと同値である。このとき <InlineMath math="\{3, 4\}" /> もそれ自身に移るので</p>
                <BlockMath math="C_G((1\,2)) = \{e, (1\,2), (3\,4), (1\,2)(3\,4)\}" />
                <p>であり、位数は 4 である。よって共役類の大きさは <InlineMath math="24/4 = 6" /> で、これは互換の個数 <InlineMath math="\binom{4}{2} = 6" /> に一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="p" />-群と類等式</h2>

            <p className="leading-relaxed">
                共役作用の軌道分解に Corollary 1.4-1 を組み合わせると、群の位数を共役類の大きさの和として書けます。大きさ 1 の共役類 <InlineMath math="\{a\}" /> は、<InlineMath math="gag^{-1} = a" /> がすべての <InlineMath math="g" /> で成り立つこと、すなわち <InlineMath math="a" /> が中心 <InlineMath math="Z(G)" /> に属することに対応します。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (類等式)">
                <p><InlineMath math="G" /> を有限群とし、中心に含まれない共役類の代表元を <InlineMath math="a_1, \ldots, a_k" /> とする。このとき</p>
                <BlockMath math="|G| = |Z(G)| + \sum_{i=1}^k [G : C_G(a_i)]" />
                <p>が成り立ち、各 <InlineMath math="[G : C_G(a_i)]" /> は 1 より大きい <InlineMath math="|G|" /> の約数である。これを<b>類等式（class equation）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>共役作用の軌道分解（Proposition 1.2-1）より、<InlineMath math="|G|" /> は共役類の大きさの和である。共役類 <InlineMath math="\{gag^{-1} \mid g \in G\}" /> の大きさが 1 であることは <InlineMath math="a \in Z(G)" /> と同値なので、大きさ 1 の共役類は中心の元と一対一に対応し、それらの寄与の和は <InlineMath math="|Z(G)|" /> である。残りの共役類の大きさは、Corollary 1.4-1 (1) より <InlineMath math="[G : C_G(a_i)]" /> で、<InlineMath math="|G|" /> の約数であり、大きさ 1 でないので 1 より大きい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                2 つの位数の小さい非可換群で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 1.4-3 (<InlineMath math="S_3" /> と <InlineMath math="D_4" /> の類等式)</span>}>
                <p>(1) <InlineMath math="S_3" /> の中心は <InlineMath math="\{e\}" /> であり、共役類は Example 1.2-1 (1) のとおりなので、類等式は <InlineMath math="6 = 1 + 2 + 3" /> である。</p>
                <p>(2) <InlineMath math="D_4" /> で、2-8 群論I の Proposition 7.3-1 の関係 <InlineMath math="srs^{-1} = r^{-1}" /> を使うと、<InlineMath math="r^2" /> はすべての元と可換で、中心は <InlineMath math="\{e, r^2\}" /> である。また <InlineMath math="r" /> の共役は <InlineMath math="r" /> と <InlineMath math="r^3" />、<InlineMath math="rsr^{-1}(x) = -x + 2" /> より <InlineMath math="s" /> の共役は <InlineMath math="s" /> と <InlineMath math="r^2s" />、同様に <InlineMath math="rs" /> の共役は <InlineMath math="rs" /> と <InlineMath math="r^3s" /> である。よって類等式は</p>
                <BlockMath math="8 = 2 + 2 + 2 + 2" />
                <p>である（最初の 2 が <InlineMath math="|Z(D_4)|" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                類等式がとくに威力を発揮するのは、位数が素数の冪の群です。こうした群に名前を付けます。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.4-1 (<InlineMath math="p" />-群)</span>}>
                <p><InlineMath math="p" /> を素数とする。位数が <InlineMath math="p^k" />（<InlineMath math="k \geq 0" />）の形の有限群を <b><InlineMath math="p" />-群（<InlineMath math="p" />-group）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-4 (<InlineMath math="p" />-群の例)</span>}>
                <p>巡回群 <InlineMath math="\mathbb{Z}/p^n\mathbb{Z}" /> は <InlineMath math="p" />-群である。二面体群 <InlineMath math="D_4" /> と四元数群 <InlineMath math="Q_8" /> は位数 <InlineMath math="8 = 2^3" /> の 2-群である。一方、<InlineMath math="S_3" /> は位数 <InlineMath math="6 = 2 \times 3" /> なので、どの素数についても <InlineMath math="p" />-群でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="p" />-群が作用するときは、軌道の大きさが <InlineMath math="p" /> の冪に限られるので、<InlineMath math="p" /> を法とした数え上げが可能になります。<InlineMath math="X^G = \{x \in X \mid g \cdot x = x \text{ がすべての } g \in G \text{ で成り立つ}\}" /> を、作用全体の不動点の集合とします。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.4-1 (<InlineMath math="p" />-群の作用の不動点)</span>}>
                <p><InlineMath math="p" />-群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用するとき</p>
                <BlockMath math="|X| \equiv |X^G| \pmod p" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>軌道分解より <InlineMath math="|X|" /> は軌道の大きさの和である。軌道 <InlineMath math="G \cdot x" /> の大きさが 1 であることは <InlineMath math="x \in X^G" /> と同値なので、大きさ 1 の軌道の寄与の和は <InlineMath math="|X^G|" /> である。それ以外の軌道の大きさは、Theorem 1.4-1 より <InlineMath math="|G| = p^k" /> の 1 より大きい約数であり、<InlineMath math="p" /> の倍数である。よって <InlineMath math="|X| - |X^G|" /> は <InlineMath math="p" /> の倍数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題から、整数論の定理が群の作用で証明できます。
            </p>

            <ContentBox type="example" title="Example 1.4-5 (ネックレスとフェルマーの小定理)">
                <p>5 個のビーズを円形に並べ、それぞれを白か黒で塗る塗り方は <InlineMath math="2^5 = 32" /> 通りある。<InlineMath math="\mathbb{Z}/5\mathbb{Z}" /> が回転でこれらに作用する。すべての回転で変わらない塗り方は、全部同じ色のものだけなので 2 通りである。Proposition 1.4-1 より <InlineMath math="32 \equiv 2 \pmod 5" /> であり、実際 <InlineMath math="32 - 2 = 30" /> は 5 の倍数である。残りの 30 通りは大きさ 5 の軌道 6 つに分かれる。同じ議論を <InlineMath math="p" /> 個のビーズと <InlineMath math="k" /> 色で行うと <InlineMath math="k^p \equiv k \pmod p" /> が得られ、これはフェルマーの小定理（2-8 群論I の Corollary 3.3-2）の別証明になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 1.4-1 を共役作用に適用すると、この節の主定理が得られます。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 1.4-3 (<InlineMath math="p" />-群の中心は非自明)</span>}>
                <p><InlineMath math="|G| = p^k" />（<InlineMath math="k \geq 1" />）なら <InlineMath math="Z(G) \neq \{e\}" /> である。より正確には、<InlineMath math="|Z(G)|" /> は <InlineMath math="p" /> の倍数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> を自分自身に共役で作用させる。すべての <InlineMath math="g" /> で <InlineMath math="gag^{-1} = a" /> となる <InlineMath math="a" /> の集合は中心 <InlineMath math="Z(G)" /> なので、Proposition 1.4-1 より <InlineMath math="|G| \equiv |Z(G)| \pmod p" /> である。<InlineMath math="k \geq 1" /> より <InlineMath math="|G|" /> は <InlineMath math="p" /> の倍数なので、<InlineMath math="|Z(G)|" /> も <InlineMath math="p" /> の倍数である。<InlineMath math="e \in Z(G)" /> より <InlineMath math="|Z(G)| \geq 1" /> なので、<InlineMath math="|Z(G)| \geq p > 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                中心が大きいことは、群が可換に近いことを意味します。位数 <InlineMath math="p^2" /> の群はアーベル群になります。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 1.4-2 (位数 <InlineMath math="p^2" /> の群)</span>}>
                <p>素数 <InlineMath math="p" /> について、位数 <InlineMath math="p^2" /> の群はアーベル群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず一般に、<InlineMath math="G/Z(G)" /> が巡回群なら <InlineMath math="G" /> はアーベル群であることを示す。<InlineMath math="G/Z(G) = \langle gZ(G) \rangle" /> とすると、<InlineMath math="G" /> の任意の元は <InlineMath math="g^iz" />（<InlineMath math="z \in Z(G)" />）と書ける。<InlineMath math="z, z'" /> は中心の元なので</p>
                <BlockMath math="g^iz \cdot g^jz' = g^{i+j}zz' = g^jz' \cdot g^iz" />
                <p>となり、<InlineMath math="G" /> はアーベル群である。</p>
                <p className="mt-4"><InlineMath math="|G| = p^2" /> とすると、Theorem 1.4-3 とラグランジュの定理より <InlineMath math="|Z(G)| \in \{p, p^2\}" /> である。<InlineMath math="|Z(G)| = p" /> なら <InlineMath math="|G/Z(G)| = p" /> で、素数位数の群は巡回群（2-8 群論I の Theorem 3.3-1）なので、前段より <InlineMath math="G" /> はアーベル群となり <InlineMath math="Z(G) = G" /> である。これは <InlineMath math="|Z(G)| = p" /> に反する。よって <InlineMath math="|Z(G)| = p^2" />、すなわち <InlineMath math="Z(G) = G" /> であり、<InlineMath math="G" /> はアーベル群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                アーベル群であることがわかると、構造を完全に決定できます。
            </p>

            <ContentBox type="example" title="Example 1.4-6 (位数 9 の群と位数 8 の非可換群)">
                <p>(1) <InlineMath math="|G| = 9" /> とする。位数 9 の元があれば <InlineMath math="G \cong \mathbb{Z}/9\mathbb{Z}" /> である。そうでなければ、ラグランジュの定理より単位元以外の元の位数はすべて 3 である。<InlineMath math="a \neq e" /> をとり、<InlineMath math="b \notin \langle a \rangle" /> をとると、<InlineMath math="\langle a \rangle \cap \langle b \rangle" /> は位数 3 の <InlineMath math="\langle b \rangle" /> の真部分群なので <InlineMath math="\{e\}" /> である。Corollary 1.4-2 より <InlineMath math="G" /> はアーベル群なので、<InlineMath math="(i, j) \mapsto a^ib^j" /> は準同型 <InlineMath math="\mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z} \to G" /> であり、核が自明なので単射、位数が等しいので同型である。よって <InlineMath math="G \cong \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" /> である。</p>
                <p>(2) <InlineMath math="D_4" /> は位数 <InlineMath math="2^3" /> で非可換である（<InlineMath math="srs^{-1} = r^{-1} \neq r" />）。したがって Corollary 1.4-2 は位数 <InlineMath math="p^3" /> では成り立たない。ただし Example 1.4-3 (2) のとおり、<InlineMath math="D_4" /> の中心は Theorem 1.4-3 のとおり自明でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で得た <InlineMath math="p" />-群の性質は、この先の章でくり返し使われます。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="p" />-群の理論の広がり</span>}>
                <p>Proposition 1.4-1 と Theorem 1.4-3 は、<InlineMath math="p" />-群を調べる基本的な道具です。第 3 章では、これを使って任意の有限群の中に <InlineMath math="p" />-群（シロー部分群）が存在することを示します。また、中心が自明でないことを商群にくり返し適用すると、<InlineMath math="p" />-群が「冪零群」と呼ばれる可換群に近いクラスに属することがわかります（第 6 章）。軌道・固定部分群定理と <InlineMath math="p" /> を法とした数え上げを組み合わせる方法は、ガロア理論や整数論でも広く使われています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「軌道・固定部分群定理」の内容を、次にまとめます。続く §1.5 では「原始的な作用」に進みます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>軌道・固定部分群定理：<InlineMath math="|G \cdot x| = [G : G_x]" />、有限群では <InlineMath math="|G| = |G \cdot x|\,|G_x|" /> である。</li>
                    <li>共役類の大きさは <InlineMath math="[G : C_G(a)]" />、共役な部分群の個数は <InlineMath math="[G : N_G(H)]" /> である。</li>
                    <li>類等式：<InlineMath math="|G| = |Z(G)| + \sum [G : C_G(a_i)]" />。</li>
                    <li><InlineMath math="p" />-群の作用では <InlineMath math="|X| \equiv |X^G| \pmod p" /> であり、これから <InlineMath math="p" />-群の中心は自明でないこと、位数 <InlineMath math="p^2" /> の群はアーベル群であることが従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
