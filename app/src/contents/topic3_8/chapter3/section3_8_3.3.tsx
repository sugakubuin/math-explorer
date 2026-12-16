import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SylowTheorems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                シローの定理は、有限群論で最も重要な定理の 1 つです。3 つの部分からなり、シロー <InlineMath math="p" />-部分群が必ず存在すること（第一定理）、それらがすべて互いに共役であること（第二定理）、その個数 <InlineMath math="n_p" /> に強い数論的な制約があること（第三定理）を述べます。証明はどれも、うまく選んだ集合への作用と、第 1 章の数え上げの道具（軌道・固定部分群定理と Proposition 1.4-1）によります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">存在と共役性</h2>

            <p className="leading-relaxed">
                存在の証明では、<InlineMath math="G" /> の <InlineMath math="p^k" /> 個の元からなる部分集合全体に <InlineMath math="G" /> を作用させます。その集合の大きさが <InlineMath math="p" /> で割り切れないことが鍵になるので、先に二項係数についての補題を示します。
            </p>

            <ContentBox type="lemma" title="Lemma 3.3-1 (二項係数の合同式)">
                <p>素数 <InlineMath math="p" />、<InlineMath math="k \geq 0" />、<InlineMath math="p" /> で割り切れない正の整数 <InlineMath math="m" /> について</p>
                <BlockMath math="\binom{p^km}{p^k} \equiv m \pmod p" />
                <p>が成り立つ。とくにこの二項係数は <InlineMath math="p" /> で割り切れない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整数係数の多項式について、係数を <InlineMath math="p" /> を法として比べる。<InlineMath math="0 < i < p" /> なら <InlineMath math="\binom{p}{i} = \frac{p!}{i!(p-i)!}" /> の分子は <InlineMath math="p" /> で割り切れ、分母は <InlineMath math="p" /> より小さい数の積なので <InlineMath math="p" /> で割り切れない。よって <InlineMath math="\binom{p}{i}" /> は <InlineMath math="p" /> の倍数で、係数ごとに</p>
                <BlockMath math="(1 + x)^p \equiv 1 + x^p \pmod p" />
                <p>である。これを <InlineMath math="x" /> を <InlineMath math="x^p" /> に置き換えながら繰り返すと <InlineMath math="(1 + x)^{p^k} \equiv 1 + x^{p^k}" /> となり、<InlineMath math="m" /> 乗して</p>
                <BlockMath math="(1 + x)^{p^km} \equiv (1 + x^{p^k})^m \pmod p" />
                <p>を得る。両辺の <InlineMath math="x^{p^k}" /> の係数を比べると、左辺は <InlineMath math="\binom{p^km}{p^k}" />、右辺は <InlineMath math="\binom{m}{1} = m" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この補題を使って、シロー部分群の存在を示します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (シローの第一定理)">
                <p>有限群 <InlineMath math="G" /> と素数 <InlineMath math="p" /> について、<InlineMath math="G" /> はシロー <InlineMath math="p" />-部分群をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|G| = p^km" />（<InlineMath math="p \nmid m" />）とする。<InlineMath math="G" /> の部分集合で元の個数が <InlineMath math="p^k" /> のもの全体を <InlineMath math="\Omega" /> とすると、<InlineMath math="|\Omega| = \binom{p^km}{p^k}" /> であり、Lemma 3.3-1 より <InlineMath math="p" /> で割り切れない。<InlineMath math="G" /> は <InlineMath math="\Omega" /> に左乗法 <InlineMath math="g \cdot A = gA = \{ga \mid a \in A\}" /> で作用する（<InlineMath math="|gA| = |A|" /> である）。</p>
                <p className="mt-4">軌道分解より <InlineMath math="|\Omega|" /> は軌道の大きさの和なので、<InlineMath math="p" /> で割り切れない大きさの軌道 <InlineMath math="\mathcal{O}" /> がある。<InlineMath math="A \in \mathcal{O}" /> をとり、<InlineMath math="H = G_A = \{g \mid gA = A\}" /> とおく。Theorem 1.4-1 より <InlineMath math="|\mathcal{O}| = |G|/|H| = p^km/|H|" /> は <InlineMath math="p" /> で割り切れないので、<InlineMath math="p^k" /> は <InlineMath math="|H|" /> を割り切り、<InlineMath math="|H| \geq p^k" /> である。</p>
                <p className="mt-4">一方、<InlineMath math="a \in A" /> を 1 つ固定すると、<InlineMath math="h \in H" /> について <InlineMath math="ha \in hA = A" /> である。<InlineMath math="h \mapsto ha" /> は単射なので、<InlineMath math="|H| \leq |A| = p^k" /> である。よって <InlineMath math="|H| = p^k" /> であり、<InlineMath math="H" /> はシロー <InlineMath math="p" />-部分群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な群で、シロー部分群を見つけてみます。
            </p>

            <ContentBox type="example" title="Example 3.3-1 (位数 12 の群のシロー部分群)">
                <p><InlineMath math="12 = 2^2 \times 3" /> なので、位数 12 の群はシロー 2-部分群（位数 4）とシロー 3-部分群（位数 3）をもつ。たとえば <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> では <InlineMath math="\langle \overline{3} \rangle = \{0, 3, 6, 9\}" /> と <InlineMath math="\langle \overline{4} \rangle = \{0, 4, 8\}" />、<InlineMath math="A_4" /> では <InlineMath math="V_4" /> と <InlineMath math="\langle (1\,2\,3) \rangle" /> がそれである（Example 3.2-1 (2)）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、シロー部分群どうしの関係を調べます。今度は <InlineMath math="p" />-部分群を剰余類の集合 <InlineMath math="G/P" /> に作用させます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (シローの第二定理)">
                <p><InlineMath math="P" /> を <InlineMath math="G" /> のシロー <InlineMath math="p" />-部分群とする。</p>
                <p>(1) 任意の <InlineMath math="p" />-部分群 <InlineMath math="H" /> について、<InlineMath math="H \subset gPg^{-1}" /> となる <InlineMath math="g \in G" /> が存在する。</p>
                <p>(2) シロー <InlineMath math="p" />-部分群はすべて互いに共役である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="H" /> を <InlineMath math="G/P" /> に左乗法で作用させる。<InlineMath math="|G/P| = m" /> は <InlineMath math="p" /> で割り切れず、<InlineMath math="H" /> は <InlineMath math="p" />-群なので、Proposition 1.4-1 より <InlineMath math="H" /> のすべての元で固定される剰余類の個数は <InlineMath math="m \not\equiv 0 \pmod p" /> と合同であり、とくに 1 以上である。そのような剰余類 <InlineMath math="gP" /> をとると、すべての <InlineMath math="h \in H" /> で <InlineMath math="hgP = gP" />、すなわち <InlineMath math="g^{-1}hg \in P" /> なので、<InlineMath math="h \in gPg^{-1}" /> である。よって <InlineMath math="H \subset gPg^{-1}" /> である。</p>
                <p className="mt-4">(2) <InlineMath math="Q" /> を別のシロー <InlineMath math="p" />-部分群とすると、(1) より <InlineMath math="Q \subset gPg^{-1}" /> となる <InlineMath math="g" /> がある。<InlineMath math="|Q| = p^k = |gPg^{-1}|" /> なので <InlineMath math="Q = gPg^{-1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                第二定理から、シロー部分群が正規であるかどうかが、その個数だけで判定できます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (正規なシロー部分群)">
                <p>シロー <InlineMath math="p" />-部分群 <InlineMath math="P" /> について、<InlineMath math="P" /> が <InlineMath math="G" /> の正規部分群であることと、<InlineMath math="n_p = 1" /> であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P" /> が正規なら、すべての <InlineMath math="g" /> で <InlineMath math="gPg^{-1} = P" /> であり、Theorem 3.3-2 (2) よりすべてのシロー <InlineMath math="p" />-部分群は <InlineMath math="P" /> に共役なので、<InlineMath math="n_p = 1" /> である。逆に <InlineMath math="n_p = 1" /> なら、<InlineMath math="gPg^{-1}" /> は位数 <InlineMath math="p^k" /> の部分群すなわちシロー <InlineMath math="p" />-部分群なので <InlineMath math="P" /> に等しく、<InlineMath math="P" /> は正規である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="S_3" /> で共役性を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 3.3-2 (<InlineMath math="S_3" /> のシロー部分群の共役性)</span>}>
                <p><InlineMath math="S_3" /> のシロー 2-部分群は <InlineMath math="P_1 = \{e, (1\,2)\}" />、<InlineMath math="P_2 = \{e, (1\,3)\}" />、<InlineMath math="P_3 = \{e, (2\,3)\}" /> である（Example 3.2-1 (1)）。2-8 群論I の Proposition 7.1-4 より <InlineMath math="(2\,3)(1\,2)(2\,3)^{-1} = (1\,3)" />、<InlineMath math="(1\,3)(1\,2)(1\,3)^{-1} = (3\,2)" /> なので、<InlineMath math="P_2" /> と <InlineMath math="P_3" /> はどちらも <InlineMath math="P_1" /> に共役である。<InlineMath math="n_2 = 3 \neq 1" /> なので、Corollary 3.3-1 よりこれらは正規でない。一方 <InlineMath math="n_3 = 1" /> なので、<InlineMath math="A_3" /> は正規部分群である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">個数の制約</h2>

            <p className="leading-relaxed">
                シロー部分群の個数 <InlineMath math="n_p" /> は、群の位数だけから強く制限されます。この制約が、§3.4 で群の構造を決定するときの主な道具になります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-3 (シローの第三定理)">
                <p><InlineMath math="|G| = p^km" />（<InlineMath math="p \nmid m" />）とし、<InlineMath math="P" /> をシロー <InlineMath math="p" />-部分群とする。このとき次が成り立つ。</p>
                <p>(1) <InlineMath math="n_p = [G : N_G(P)]" /> であり、<InlineMath math="n_p" /> は <InlineMath math="m" /> の約数である。</p>
                <p>(2) <InlineMath math="n_p \equiv 1 \pmod p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 3.3-2 (2) より、シロー <InlineMath math="p" />-部分群全体は <InlineMath math="P" /> に共役な部分群全体である。Corollary 1.4-1 (2) より、その個数は <InlineMath math="[G : N_G(P)]" /> である。<InlineMath math="P \subset N_G(P)" /> なので、<InlineMath math="m = [G : P] = [G : N_G(P)][N_G(P) : P]" />（2-8 群論I の Proposition 3.4-1）であり、<InlineMath math="n_p" /> は <InlineMath math="m" /> の約数である。</p>
                <p className="mt-4">(2) <InlineMath math="P" /> を <InlineMath math="\mathrm{Syl}_p(G)" /> に共役 <InlineMath math="x \cdot Q = xQx^{-1}" /> で作用させる。<InlineMath math="P" /> 自身はこの作用で固定される。逆に <InlineMath math="Q \in \mathrm{Syl}_p(G)" /> が固定されるとする。すべての <InlineMath math="x \in P" /> で <InlineMath math="xQx^{-1} = Q" /> なので <InlineMath math="P \subset N_G(Q)" /> である。<InlineMath math="P" /> と <InlineMath math="Q" /> はどちらも群 <InlineMath math="N_G(Q)" /> の部分群で位数 <InlineMath math="p^k" /> であり、<InlineMath math="|N_G(Q)|" /> は <InlineMath math="|G|" /> の約数なので <InlineMath math="p^{k+1}" /> では割り切れない。よって <InlineMath math="P, Q" /> はともに <InlineMath math="N_G(Q)" /> のシロー <InlineMath math="p" />-部分群である。<InlineMath math="Q" /> は <InlineMath math="N_G(Q)" /> の正規部分群なので、群 <InlineMath math="N_G(Q)" /> に Corollary 3.3-1 を適用すると、そのシロー <InlineMath math="p" />-部分群は <InlineMath math="Q" /> だけであり、<InlineMath math="P = Q" /> である。</p>
                <p className="mt-4">したがって、この作用で固定される点は <InlineMath math="P" /> ただ 1 つである。<InlineMath math="P" /> は <InlineMath math="p" />-群なので、Proposition 1.4-1 より <InlineMath math="n_p = |\mathrm{Syl}_p(G)| \equiv 1 \pmod p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                第三定理の 2 つの条件だけで、<InlineMath math="n_p" /> が決まってしまうことがよくあります。
            </p>

            <ContentBox type="example" title="Example 3.3-3 (位数 15 の群)">
                <p><InlineMath math="|G| = 15 = 3 \times 5" /> とする。<InlineMath math="n_3" /> は 5 の約数で <InlineMath math="n_3 \equiv 1 \pmod 3" /> なので、<InlineMath math="n_3 \in \{1, 5\}" /> のうち条件を満たすのは <InlineMath math="n_3 = 1" /> だけである。<InlineMath math="n_5" /> は 3 の約数で <InlineMath math="n_5 \equiv 1 \pmod 5" /> なので <InlineMath math="n_5 = 1" /> である。Corollary 3.3-1 より、シロー 3-部分群とシロー 5-部分群はどちらも正規部分群である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.3-4 (<InlineMath math="S_4" /> のシロー部分群の個数)</span>}>
                <p><InlineMath math="|S_4| = 24 = 2^3 \times 3" /> とする。</p>
                <p>(1) <InlineMath math="n_3" /> は 8 の約数で <InlineMath math="n_3 \equiv 1 \pmod 3" /> なので <InlineMath math="n_3 \in \{1, 4\}" /> である。実際、3-巡回置換は 8 個あり、位数 3 の部分群はそれぞれ 2 個ずつ含むので <InlineMath math="n_3 = 4" /> である。</p>
                <p>(2) <InlineMath math="n_2" /> は 3 の約数で奇数なので <InlineMath math="n_2 \in \{1, 3\}" /> である。<InlineMath math="n_2 = 1" /> なら、Theorem 3.3-2 (1) より位数が 2 の冪の元はすべてただ 1 つのシロー 2-部分群（位数 8）に含まれる。しかし位数が 2 の冪の元は、恒等置換 1 個、互換 6 個、型 <InlineMath math="(2, 2)" /> の置換 3 個、4-巡回置換 6 個の計 16 個あるので矛盾する。よって <InlineMath math="n_2 = 3" /> である。実際、<InlineMath math="\{1, 2, 3, 4\}" /> を 2 個ずつの組に分ける 3 通りの分け方に <InlineMath math="S_4" /> は推移的に作用し、各分け方の固定部分群（位数 <InlineMath math="24/3 = 8" />）が 3 つのシロー 2-部分群である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                シローの定理が群論で果たした役割を振り返っておきます。
            </p>

            <ContentBox type="remark" title="シローの定理の歴史と証明">
                <p>この定理は、ノルウェーの数学者シロー（1872 年）が置換群について証明しました。コーシーの定理の大幅な一般化であり、有限群をその素因数ごとの「<InlineMath math="p" /> 部分」に分けて調べる道を開きました。ここで紹介した存在定理の証明は、ヴィーラント（1959 年）による、部分集合全体への作用を使うものです。第二・第三定理の証明は、<InlineMath math="p" />-群を剰余類やシロー部分群の集合に作用させ、不動点を <InlineMath math="p" /> を法として数えるという、第 1 章の考え方をそのまま使っています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「シローの定理（第一・第二・第三）」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §3.4 では「有限群の分類への応用」を扱います。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>シローの第一定理：シロー <InlineMath math="p" />-部分群は存在する。証明は <InlineMath math="p^k" /> 元部分集合への作用と <InlineMath math="\binom{p^km}{p^k} \equiv m \pmod p" /> による。</li>
                    <li>シローの第二定理：任意の <InlineMath math="p" />-部分群はあるシロー <InlineMath math="p" />-部分群に含まれ、シロー <InlineMath math="p" />-部分群はすべて共役である。</li>
                    <li>シロー <InlineMath math="p" />-部分群が正規であることは <InlineMath math="n_p = 1" /> と同値である。</li>
                    <li>シローの第三定理：<InlineMath math="n_p = [G : N_G(P)]" /> は <InlineMath math="m" /> の約数で、<InlineMath math="n_p \equiv 1 \pmod p" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
