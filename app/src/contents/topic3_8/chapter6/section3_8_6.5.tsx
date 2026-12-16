import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FiniteNilpotentGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                有限 <InlineMath math="p" />-群は冪零群であり（Theorem 6.4-2）、冪零群の直積は冪零群になります。この節では逆に、有限冪零群はシロー部分群の直積、すなわち <InlineMath math="p" />-群の直積に限ることを示します。これにより、有限冪零群の研究は <InlineMath math="p" />-群の研究に帰着します。後半では、可解群についてシロー部分群の類似を与えるホールの定理を紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シロー部分群の直積への分解</h2>

            <p className="leading-relaxed">
                冪零群では正規化群が真に大きくなること（Proposition 6.4-2）と、シロー部分群の正規化群についての次の性質を組み合わせます。
            </p>

            <ContentBox type="lemma" title="Lemma 6.5-1 (シロー部分群の正規化群)">
                <p>有限群 <InlineMath math="G" /> のシロー <InlineMath math="p" />-部分群 <InlineMath math="P" /> について、<InlineMath math="M = N_G(P)" /> とおくと <InlineMath math="N_G(M) = M" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M \subset N_G(M)" /> は明らかなので、逆を示す。<InlineMath math="g \in N_G(M)" /> とする。<InlineMath math="P \subset M" /> なので <InlineMath math="gPg^{-1} \subset gMg^{-1} = M" /> であり、<InlineMath math="gPg^{-1}" /> は <InlineMath math="P" /> と同じ位数をもつので <InlineMath math="M" /> のシロー <InlineMath math="p" />-部分群である。一方 <InlineMath math="P" /> は <InlineMath math="M = N_G(P)" /> の正規部分群なので、Corollary 3.3-1 を <InlineMath math="M" /> に適用すると、<InlineMath math="P" /> は <InlineMath math="M" /> のただ 1 つのシロー <InlineMath math="p" />-部分群である。よって <InlineMath math="gPg^{-1} = P" /> であり、<InlineMath math="g \in N_G(P) = M" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                これで有限冪零群の構造定理が証明できます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (有限冪零群の特徴づけ)">
                <p>有限群 <InlineMath math="G" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="G" /> は冪零群である。</p>
                <p>(2) <InlineMath math="G" /> のすべてのシロー部分群は正規部分群である。</p>
                <p>(3) <InlineMath math="|G|" /> の相異なる素因数を <InlineMath math="p_1, \ldots, p_k" /> とし、シロー <InlineMath math="p_i" />-部分群を <InlineMath math="P_i" /> とすると、<InlineMath math="G \cong P_1 \times \cdots \times P_k" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2)：<InlineMath math="P" /> をシロー部分群とし、<InlineMath math="M = N_G(P)" /> とおく。<InlineMath math="M \neq G" /> なら、Proposition 6.4-2 より <InlineMath math="M \subsetneq N_G(M)" /> となり、Lemma 6.5-1 に反する。よって <InlineMath math="M = G" /> であり、<InlineMath math="P" /> は正規である。</p>
                <p className="mt-4">(2) ならば (3)：<InlineMath math="|G| = p_1^{a_1} \cdots p_k^{a_k}" /> とする。正規部分群の積は正規部分群であり、位数が互いに素な部分群 <InlineMath math="A, B" /> について <InlineMath math="A \cap B = \{e\}" /> なので <InlineMath math="|AB| = |A||B|" /> である。これを繰り返すと、<InlineMath math="P_j" />（<InlineMath math="j \neq i" />）全体の積は位数 <InlineMath math="\displaystyle \prod_{j \neq i} p_j^{a_j}" /> の部分群で、<InlineMath math="P_i" /> との共通部分は位数が互いに素なので自明である。同様に <InlineMath math="P_1 \cdots P_k" /> の位数は <InlineMath math="|G|" /> なので <InlineMath math="G = P_1 \cdots P_k" /> である。Proposition 4.1-2 より <InlineMath math="G \cong P_1 \times \cdots \times P_k" /> である。</p>
                <p className="mt-4">(3) ならば (1)：群 <InlineMath math="A, B" /> について、成分ごとに <InlineMath math="[(a, b), (a', b')] = ([a, a'], [b, b'])" /> であることから、帰納法で <InlineMath math="\gamma_i(A \times B) = \gamma_i(A) \times \gamma_i(B)" /> がわかる（<InlineMath math="\supset" /> は <InlineMath math="([x, a], e)" /> と <InlineMath math="(e, [y, b])" /> が生成元に含まれることによる）。各 <InlineMath math="P_i" /> は Theorem 6.4-2 より冪零なので、Theorem 6.4-1 より十分大きな <InlineMath math="c" /> で <InlineMath math="\gamma_{c+1}(P_i) = \{e\}" /> がすべての <InlineMath math="i" /> について成り立つ。よって <InlineMath math="\gamma_{c+1}(G) = \{e\}" /> であり、<InlineMath math="G" /> は冪零である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定理を使うと、冪零かどうかはシロー部分群を調べるだけで判定できます。
            </p>

            <ContentBox type="example" title="Example 6.5-1 (冪零群とそうでない群)">
                <p>(1) <InlineMath math="\mathbb{Z}/12\mathbb{Z} \cong \mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" /> はシロー部分群の直積であり、冪零である（アーベル群なので当然でもある）。</p>
                <p>(2) <InlineMath math="D_4 \times \mathbb{Z}/3\mathbb{Z}" />（位数 24）は、2-群 <InlineMath math="D_4" /> と 3-群 <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> の直積なので冪零であり、非可換である。</p>
                <p>(3) <InlineMath math="S_3" /> ではシロー 2-部分群が 3 つあり（Example 3.2-1）、正規でないので、<InlineMath math="S_3" /> は冪零でない。これは Example 6.4-1 (3) と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                直積分解から、有限冪零群はアーベル群に近い性質をいくつももちます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.5-1 (有限冪零群の性質)">
                <p><InlineMath math="G" /> を有限冪零群とする。</p>
                <p>(1) 位数が互いに素な 2 つの元は可換である。</p>
                <p>(2) <InlineMath math="|G|" /> の任意の約数 <InlineMath math="d" /> について、位数 <InlineMath math="d" /> の部分群が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.5-1 より <InlineMath math="G = P_1 \times \cdots \times P_k" /> とみなす。</p>
                <p className="mt-4">(1) <InlineMath math="x = (x_1, \ldots, x_k)" /> の位数を <InlineMath math="m" /> とすると、<InlineMath math="m" /> は各 <InlineMath math="x_i" /> の位数（<InlineMath math="p_i" /> の冪）の最小公倍数なので（Proposition 4.1-1）、<InlineMath math="p_i \nmid m" /> なら <InlineMath math="x_i = e" /> である。<InlineMath math="y" /> の位数 <InlineMath math="n" /> が <InlineMath math="m" /> と互いに素なら、各 <InlineMath math="i" /> で <InlineMath math="x_i" /> と <InlineMath math="y_i" /> の少なくとも一方は <InlineMath math="e" /> であり、成分ごとに可換なので <InlineMath math="xy = yx" /> である。</p>
                <p className="mt-4">(2) <InlineMath math="d = p_1^{b_1} \cdots p_k^{b_k}" />（<InlineMath math="b_i \leq a_i" />）とする。Theorem 3.2-1 より <InlineMath math="P_i" /> は位数 <InlineMath math="p_i^{b_i}" /> の部分群 <InlineMath math="Q_i" /> をもち、<InlineMath math="Q_1 \times \cdots \times Q_k" /> は位数 <InlineMath math="d" /> の部分群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                系の (2) は、ラグランジュの定理の逆が冪零群では成り立つことを意味します。逆の対偶を使って、冪零でないことを示せます。
            </p>

            <ContentBox type="example" title={<span>Example 6.5-2 (<InlineMath math="A_4" /> は冪零でない)</span>}>
                <p><InlineMath math="A_4" /> は位数 12 の群で、6 は 12 の約数だが、位数 6 の部分群をもたない（2-8 群論I の Proposition 7.2-3）。よって Corollary 6.5-1 (2) より <InlineMath math="A_4" /> は冪零でない。Theorem 6.5-1 からも確かめられる：<InlineMath math="A_4" /> では <InlineMath math="n_3 = 4" /> であり（Example 3.2-1）、シロー 3-部分群は正規でない。一方 <InlineMath math="A_4" /> は可解である（Example 6.3-1）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホールの定理</h2>

            <p className="leading-relaxed">
                シロー部分群は、位数が 1 つの素数 <InlineMath math="p" /> の冪で、指数が <InlineMath math="p" /> と互いに素な部分群でした。これを素数の集合に一般化します。
            </p>

            <ContentBox type="definition" title="Definition 6.5-1 (ホール部分群)">
                <p>素数の集合 <InlineMath math="\pi" /> と有限群 <InlineMath math="G" /> について、部分群 <InlineMath math="H" /> の位数 <InlineMath math="|H|" /> の素因数がすべて <InlineMath math="\pi" /> に属し、指数 <InlineMath math="[G : H]" /> の素因数がどれも <InlineMath math="\pi" /> に属さないとき、<InlineMath math="H" /> を <InlineMath math="G" /> のホール <InlineMath math="\pi" />-部分群（Hall <InlineMath math="\pi" />-subgroup）という。<InlineMath math="\pi = \{p\}" /> のときはシロー <InlineMath math="p" />-部分群にほかならない。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.5-3 (<InlineMath math="A_4" /> のホール部分群)</span>}>
                <p><InlineMath math="|A_4| = 12 = 2^2 \times 3" /> である。</p>
                <p>(1) <InlineMath math="\pi = \{2\}" />：<InlineMath math="V" />（位数 4、指数 3）がホール <InlineMath math="\{2\}" />-部分群である。</p>
                <p>(2) <InlineMath math="\pi = \{3\}" />：位数 3 の部分群（指数 4）がホール <InlineMath math="\{3\}" />-部分群で、4 つある。</p>
                <p>(3) <InlineMath math="\pi = \{2, 3\}" />：<InlineMath math="A_4" /> 全体（指数 1）がホール <InlineMath math="\{2, 3\}" />-部分群である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                シローの定理はすべての有限群でシロー部分群の存在と共役性を保証しました。ホール部分群については、可解群に限って同様の結果が成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (ホールの定理)">
                <p>有限可解群 <InlineMath math="G" /> は、任意の素数の集合 <InlineMath math="\pi" /> についてホール <InlineMath math="\pi" />-部分群をもち、それらはすべて互いに共役である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="|G|" /> についての帰納法による。可解群 <InlineMath math="G \neq \{e\}" /> の極小な正規部分群 <InlineMath math="N" />（<InlineMath math="\{e\}" /> でない正規部分群で極小なもの）は、ある素数 <InlineMath math="p" /> について <InlineMath math="(\mathbb{Z}/p\mathbb{Z})^m" /> と同型である。帰納法の仮定より <InlineMath math="G/N" /> はホール <InlineMath math="\pi" />-部分群 <InlineMath math="K/N" /> をもつ。<InlineMath math="p \in \pi" /> なら <InlineMath math="K" /> 自身が <InlineMath math="G" /> のホール <InlineMath math="\pi" />-部分群である。<InlineMath math="p \notin \pi" /> なら、<InlineMath math="K" /> の中で <InlineMath math="N" /> の補群（位数が <InlineMath math="|K/N|" /> の部分群）を、位数が互いに素な拡大は分裂するというシューア＝ツァッセンハウスの定理（§4.4 の Remark）で見つける。共役性も同様に帰納法とシューア＝ツァッセンハウスの定理の共役性の部分から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                可解でない群では、ホール部分群が存在しないことがあります。
            </p>

            <ContentBox type="example" title={<span>Example 6.5-4 (<InlineMath math="A_5" /> のホール部分群の非存在)</span>}>
                <p><InlineMath math="|A_5| = 60 = 2^2 \times 3 \times 5" /> なので、ホール <InlineMath math="\{3, 5\}" />-部分群は位数 15 の部分群である。位数 15 の群は巡回群なので（Theorem 3.4-1）、存在すれば位数 15 の元を含む。しかし <InlineMath math="A_5" /> の元の巡回型は <InlineMath math="(1^5)" />、<InlineMath math="(2, 2, 1)" />、<InlineMath math="(3, 1, 1)" />、<InlineMath math="(5)" /> のいずれかで、位数は 1、2、3、5 のどれかである（2-8 群論I の Proposition 7.1-2）。よって <InlineMath math="A_5" /> はホール <InlineMath math="\{3, 5\}" />-部分群をもたない。<InlineMath math="A_5" /> は可解でないので、Theorem 6.5-2 の仮定は省けない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ホールの定理には、逆向きの主張も成り立ちます。
            </p>

            <ContentBox type="remark" title="ホールの定理の逆とバーンサイドの定理">
                <p>ホールは、すべての素数 <InlineMath math="p" /> について、<InlineMath math="p" /> 以外の素数全体の集合 <InlineMath math="\pi" /> に対するホール <InlineMath math="\pi" />-部分群をもつ有限群は可解であることも示しました。この証明には、位数 <InlineMath math="p^aq^b" />（<InlineMath math="p, q" /> は素数）の群は可解であるというバーンサイドの定理が使われます。バーンサイドの定理は、群の表現（群を行列で表すこと）の指標を使って証明されるもので、表現論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「有限冪零群」を学びました。大切な点を次に整理します。
            </p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>シロー部分群 <InlineMath math="P" /> について <InlineMath math="N_G(N_G(P)) = N_G(P)" /> である。</li>
                    <li>有限群が冪零であることは、すべてのシロー部分群が正規であること、シロー部分群の直積であることと同値である。有限冪零群では、位数の任意の約数を位数とする部分群が存在する。</li>
                    <li>ホール <InlineMath math="\pi" />-部分群はシロー部分群の一般化であり、有限可解群では存在して互いに共役である（ホールの定理）。<InlineMath math="A_5" /> は位数 15 の部分群をもたない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
