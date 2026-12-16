import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SylowSubgroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                群の位数を <InlineMath math="|G| = p^km" />（<InlineMath math="p" /> は素数、<InlineMath math="p \nmid m" />）と分解したとき、位数がちょうど <InlineMath math="p^k" /> の部分群、つまり <InlineMath math="p" /> の冪の部分を「全部」もつ部分群をシロー <InlineMath math="p" />-部分群といいます。シロー部分群は、群を素数ごとに分けて調べるための基本的な部品です。この節ではシロー部分群を定義して例を調べ、§3.3 のシローの定理の準備として、<InlineMath math="p" />-群そのものの構造を詳しく見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シロー部分群の定義</h2>

            <p className="leading-relaxed">
                ラグランジュの定理より、<InlineMath math="p" />-群である部分群の位数は <InlineMath math="p^k" /> を超えられません。その上限に達するものに名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (シロー部分群)">
                <p><InlineMath math="G" /> を有限群、<InlineMath math="p" /> を素数とし、<InlineMath math="|G| = p^km" />（<InlineMath math="k \geq 0" />、<InlineMath math="p \nmid m" />）と書く。</p>
                <p>(1) <InlineMath math="p" />-群である部分群を <InlineMath math="G" /> の <b><InlineMath math="p" />-部分群（<InlineMath math="p" />-subgroup）</b>という。</p>
                <p>(2) 位数 <InlineMath math="p^k" /> の部分群を <b>シロー <InlineMath math="p" />-部分群（Sylow <InlineMath math="p" />-subgroup）</b>という。シロー <InlineMath math="p" />-部分群全体の集合を <InlineMath math="\mathrm{Syl}_p(G)" />、その個数を <InlineMath math="n_p = |\mathrm{Syl}_p(G)|" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.2-1 (<InlineMath math="S_3" /> と <InlineMath math="A_4" /> のシロー部分群)</span>}>
                <p>(1) <InlineMath math="|S_3| = 6 = 2 \times 3" /> なので、シロー 2-部分群は位数 2、シロー 3-部分群は位数 3 の部分群である。位数 2 の元は 3 つの互換なので、シロー 2-部分群は <InlineMath math="\{e, (1\,2)\}" />、<InlineMath math="\{e, (1\,3)\}" />、<InlineMath math="\{e, (2\,3)\}" /> の 3 つで <InlineMath math="n_2 = 3" /> である。位数 3 の元は <InlineMath math="(1\,2\,3)" /> と <InlineMath math="(1\,3\,2)" /> だけなので、シロー 3-部分群は <InlineMath math="A_3" /> だけで <InlineMath math="n_3 = 1" /> である。</p>
                <p>(2) <InlineMath math="|A_4| = 12 = 2^2 \times 3" /> とする。<InlineMath math="A_4" /> の位数 2 の元は型 <InlineMath math="(2, 2)" /> の 3 つの置換で、これらと <InlineMath math="e" /> はクラインの四元群 <InlineMath math="V_4" /> をなす。位数 4 の部分群は位数 1, 2, 4 の元しか含まず、<InlineMath math="A_4" /> に位数 4 の元はない（置換の位数は巡回置換の長さの最小公倍数）ので、<InlineMath math="V_4" /> がただ 1 つのシロー 2-部分群であり <InlineMath math="n_2 = 1" /> である。位数 3 の元は 8 個あり、各位数 3 の部分群は 2 個ずつ含むので、<InlineMath math="n_3 = 4" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (行列群のシロー部分群)">
                <p>素数 <InlineMath math="p" /> について、<InlineMath math="p" /> 元体 <InlineMath math="\mathbb{F}_p" /> 上の <InlineMath math="GL_2(\mathbb{F}_p)" /> の位数は（2-8 群論I の Theorem 7.5-1）</p>
                <BlockMath math="(p^2 - 1)(p^2 - p) = p(p - 1)^2(p + 1)" />
                <p>である。<InlineMath math="p" /> は <InlineMath math="p - 1" /> も <InlineMath math="p + 1" /> も割り切らないので、<InlineMath math="p" /> の冪の部分はちょうど <InlineMath math="p" /> である。行列</p>
                <BlockMath math="U = \Big\{\begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix} \Bigm| b \in \mathbb{F}_p\Big\}" />
                <p>は、<InlineMath math="b" /> 成分の行列と <InlineMath math="c" /> 成分の行列の積が <InlineMath math="b + c" /> 成分の行列になるので部分群であり、位数は <InlineMath math="p" /> である。よって <InlineMath math="U" /> はシロー <InlineMath math="p" />-部分群である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="p" />-群の構造</h2>

            <p className="leading-relaxed">
                シロー部分群は <InlineMath math="p" />-群なので、<InlineMath math="p" />-群の性質を知っておくことが大切です。<InlineMath math="p" />-群は、ラグランジュの定理の逆が完全に成り立つ、たいへん性質のよい群です。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 3.2-1 (<InlineMath math="p" />-群の正規部分群)</span>}>
                <p>位数 <InlineMath math="p^k" /> の群 <InlineMath math="G" /> は、各 <InlineMath math="0 \leq j \leq k" /> について、位数 <InlineMath math="p^j" /> の正規部分群をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で示す。<InlineMath math="k = 0" /> なら <InlineMath math="\{e\}" /> でよい。<InlineMath math="k \geq 1" /> とし、<InlineMath math="k - 1" /> まで成り立つとする。<InlineMath math="j = 0" /> については <InlineMath math="\{e\}" /> でよいので、<InlineMath math="1 \leq j \leq k" /> とする。</p>
                <p className="mt-4">Theorem 1.4-3 より <InlineMath math="|Z(G)|" /> は <InlineMath math="p" /> の倍数なので、Theorem 3.1-1 より位数 <InlineMath math="p" /> の元 <InlineMath math="z \in Z(G)" /> がある。<InlineMath math="z" /> はすべての元と可換なので <InlineMath math="gNg^{-1} = N" />（<InlineMath math="N = \langle z \rangle" />）であり、<InlineMath math="N" /> は位数 <InlineMath math="p" /> の正規部分群である。商群 <InlineMath math="G/N" /> の位数は <InlineMath math="p^{k-1}" /> なので、帰納法の仮定より位数 <InlineMath math="p^{j-1}" /> の正規部分群 <InlineMath math="\overline{M}" /> がある。対応定理（2-8 群論I の Theorem 6.4-1）より、<InlineMath math="\overline{M} = M/N" /> となる <InlineMath math="N \subset M" /> の正規部分群 <InlineMath math="M" /> があり、<InlineMath math="|M| = |N||M/N| = p \cdot p^{j-1} = p^j" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                位数 8 の二面体群で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 3.2-3 (<InlineMath math="D_4" /> の正規部分群の列)</span>}>
                <p><InlineMath math="D_4" /> の位数は <InlineMath math="2^3" /> である。Example 1.4-3 (2) より中心は <InlineMath math="\{e, r^2\}" /> で、これは位数 2 の正規部分群である。<InlineMath math="\langle r \rangle" /> は指数 2 なので正規で、位数 4 である。よって</p>
                <BlockMath math="\{e\} \subset \{e, r^2\} \subset \langle r \rangle \subset D_4" />
                <p>は、各位数 <InlineMath math="1, 2, 4, 8" /> の正規部分群の列である。ただし位数 2 の部分群 <InlineMath math="\{e, s\}" /> は、<InlineMath math="rsr^{-1} = r^2s" />（Example 1.4-3 (2)）より正規でない。Theorem 3.2-1 は各位数の正規部分群の存在を述べるが、その位数のすべての部分群が正規だとは言っていない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="p" />-群のもう 1 つの重要な性質は、真部分群の正規化群が必ず真に大きくなることです。この性質は第 6 章で冪零群を特徴づけるときに再び現れます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 3.2-1 (<InlineMath math="p" />-群における正規化群)</span>}>
                <p><InlineMath math="G" /> を <InlineMath math="p" />-群、<InlineMath math="H" /> を <InlineMath math="G" /> の真部分群とする。このとき <InlineMath math="H \subsetneq N_G(H)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H" /> を左剰余類の集合 <InlineMath math="G/H" /> に左乗法で作用させる（Example 1.1-5 の作用を <InlineMath math="H" /> に制限したもの）。剰余類 <InlineMath math="gH" /> がすべての <InlineMath math="h \in H" /> で固定されることは</p>
                <BlockMath math="\begin{aligned} hgH = gH \ (h \in H) &\iff g^{-1}hg \in H \ (h \in H) \\ &\iff g^{-1}Hg \subset H \end{aligned}" />
                <p>と同値である。<InlineMath math="g^{-1}Hg" /> と <InlineMath math="H" /> は位数が等しいので、最後の条件は <InlineMath math="g^{-1}Hg = H" />、すなわち <InlineMath math="g \in N_G(H)" /> と同値である。よって固定される剰余類の個数は <InlineMath math="N_G(H)" /> に含まれる <InlineMath math="H" /> の剰余類の個数 <InlineMath math="[N_G(H) : H]" /> である。</p>
                <p className="mt-4"><InlineMath math="H" /> は <InlineMath math="p" />-群なので、Proposition 1.4-1 より <InlineMath math="[N_G(H) : H] \equiv [G : H] \pmod p" /> である。<InlineMath math="H" /> は真部分群なので <InlineMath math="[G : H]" /> は 1 より大きい <InlineMath math="p" /> の冪であり、<InlineMath math="p" /> の倍数である。よって <InlineMath math="[N_G(H) : H]" /> も <InlineMath math="p" /> の倍数で、<InlineMath math="H \subset N_G(H)" /> より 1 以上なので、<InlineMath math="p" /> 以上である。したがって <InlineMath math="H \subsetneq N_G(H)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 3.2-3 で正規でなかった部分群について、正規化群を求めてみます。
            </p>

            <ContentBox type="example" title={<span>Example 3.2-4 (<InlineMath math="D_4" /> の鏡映が生成する部分群の正規化群)</span>}>
                <p><InlineMath math="G = D_4" />、<InlineMath math="H = \{e, s\}" /> とする。<InlineMath math="H" /> は位数 2 なので、<InlineMath math="g \in N_G(H)" /> は <InlineMath math="gsg^{-1} = s" /> と同値である。Example 1.4-3 (2) より <InlineMath math="s" /> の共役類は <InlineMath math="\{s, r^2s\}" /> で大きさ 2 なので、Corollary 1.4-1 より <InlineMath math="C_G(s)" /> の位数は 4 である。<InlineMath math="e, s" />、中心の元 <InlineMath math="r^2" />、その積 <InlineMath math="r^2s" /> は <InlineMath math="s" /> と可換なので</p>
                <BlockMath math="N_G(H) = \{e, s, r^2, r^2s\}" />
                <p>である。<InlineMath math="[N_G(H) : H] = 2" /> であり、Proposition 3.2-1 の証明のとおり <InlineMath math="[G : H] = 4" /> と 2 を法として合同である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="p" />-群は性質がよい一方で、その種類は非常に多いことが知られています。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="p" />-群の多様さ</span>}>
                <p>位数 <InlineMath math="p" /> と <InlineMath math="p^2" /> の群はすべてアーベル群（Corollary 1.4-2）ですが、位数が <InlineMath math="p^3" /> 以上になると非可換な群が現れ、その種類は急速に増えます。たとえば位数 <InlineMath math="2^n" /> の群（同型を除く）の個数は、<InlineMath math="n = 1, 2, \ldots, 8" /> に対して 1, 2, 5, 14, 51, 267, 2328, 56092 です。位数 2000 以下の群のうち、圧倒的大多数は位数 1024 の 2-群であることも知られています。有限群の分類が難しいのは、主にこの <InlineMath math="p" />-群の多様さのためです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「シロー部分群」の内容を、次にまとめます。続く §3.3 では「シローの定理（第一・第二・第三）」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="|G| = p^km" />（<InlineMath math="p \nmid m" />）のとき、位数 <InlineMath math="p^k" /> の部分群をシロー <InlineMath math="p" />-部分群といい、その全体を <InlineMath math="\mathrm{Syl}_p(G)" />、個数を <InlineMath math="n_p" /> と書く。</li>
                    <li><InlineMath math="S_3" /> では <InlineMath math="n_2 = 3, n_3 = 1" />、<InlineMath math="A_4" /> では <InlineMath math="n_2 = 1, n_3 = 4" /> である。</li>
                    <li>位数 <InlineMath math="p^k" /> の群は、位数 <InlineMath math="p^j" />（<InlineMath math="0 \leq j \leq k" />）の正規部分群をもつ。</li>
                    <li><InlineMath math="p" />-群の真部分群 <InlineMath math="H" /> について <InlineMath math="H \subsetneq N_G(H)" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
