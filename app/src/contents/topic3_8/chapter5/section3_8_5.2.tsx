import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GroupPresentations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                Corollary 5.1-1 より、どの群も自由群の商群です。そこで、生成元の集合 <InlineMath math="S" /> と、単位元に等しいとみなす語の集合 <InlineMath math="R" /> を与えて群を指定する方法が考えられます。これが群の表示です。この節では表示の定義と基本定理を述べ、二面体群・四元数群・対称群の表示を求めます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">生成元と関係式</h2>

            <p className="leading-relaxed">
                語の集合 <InlineMath math="R" /> を単位元とみなすには、<InlineMath math="R" /> を含む正規部分群で割る必要があります。そのような最小のものが正規閉包 <InlineMath math="\langle\!\langle R \rangle\!\rangle" />（2-8 群論I の Definition 4.3-2）、すなわち <InlineMath math="R" /> の元の共役全体が生成する部分群です。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (群の表示)">
                <p>集合 <InlineMath math="S" /> と部分集合 <InlineMath math="R \subset F(S)" /> について、</p>
                <BlockMath math="\langle S \mid R \rangle = F(S) / \langle\!\langle R \rangle\!\rangle" />
                <p>を、生成元 <InlineMath math="S" /> と関係子 <InlineMath math="R" /> で表示された群という。<InlineMath math="R" /> の元を関係子（relator）という。群 <InlineMath math="G" /> が <InlineMath math="\langle S \mid R \rangle" /> と同型であるとき、これを <InlineMath math="G" /> の表示（presentation）という。関係子 <InlineMath math="uv^{-1}" /> を関係式 <InlineMath math="u = v" /> の形で書くこともある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (巡回群と自由アーベル群)">
                <p>(1) <InlineMath math="F(\{a\}) \cong \mathbb{Z}" />（<InlineMath math="a^m \mapsto m" />）であり、アーベル群なので <InlineMath math="a^n" /> の正規閉包は <InlineMath math="\langle a^n \rangle" />、すなわち <InlineMath math="n\mathbb{Z}" /> に対応する。よって <InlineMath math="\langle a \mid a^n \rangle \cong \mathbb{Z}/n\mathbb{Z}" /> である。</p>
                <p>(2) <InlineMath math="G = \langle a, b \mid aba^{-1}b^{-1} \rangle" /> では、<InlineMath math="a, b" /> の像 <InlineMath math="\bar{a}, \bar{b}" /> が可換で <InlineMath math="G" /> を生成するので、<InlineMath math="G" /> はアーベル群で、元はすべて <InlineMath math="\bar{a}^m\bar{b}^n" /> と書ける。一方、Theorem 5.1-1 による準同型 <InlineMath math="F_2 \to \mathbb{Z}^2" />（<InlineMath math="a \mapsto (1, 0)" />、<InlineMath math="b \mapsto (0, 1)" />）は、値域がアーベル群なので交換子とその共役をすべて <InlineMath math="0" /> に送り、<InlineMath math="G \to \mathbb{Z}^2" />、<InlineMath math="\bar{a}^m\bar{b}^n \mapsto (m, n)" /> を引き起こす。これは全単射なので <InlineMath math="G \cong \mathbb{Z}^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                表示された群から他の群への準同型は、生成元の行き先が関係式を満たすかどうかを確かめるだけで作れます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (フォン・ディックの定理)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="g_s" />（<InlineMath math="s \in S" />）について、<InlineMath math="s \mapsto g_s" /> から Theorem 5.1-1 で定まる準同型 <InlineMath math="\bar{f} : F(S) \to G" /> が <InlineMath math="R" /> のすべての元を <InlineMath math="e" /> に送るとする。このとき、<InlineMath math="s" /> の像を <InlineMath math="g_s" /> に送る準同型 <InlineMath math="\langle S \mid R \rangle \to G" /> がただ 1 つ存在する。<InlineMath math="g_s" /> たちが <InlineMath math="G" /> を生成するなら、この準同型は全射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\ker \bar{f}" /> は正規部分群で <InlineMath math="R" /> を含むので、<InlineMath math="R" /> の正規閉包を含む。よって <InlineMath math="\psi(w\langle\!\langle R \rangle\!\rangle) = \bar{f}(w)" /> は代表元の取り方によらずに定まり（<InlineMath math="w' = wn" />、<InlineMath math="n \in \langle\!\langle R \rangle\!\rangle" /> なら <InlineMath math="\bar{f}(w') = \bar{f}(w)" />）、準同型である。商群は <InlineMath math="s" /> の像で生成されるので、一意性が従う。像は <InlineMath math="g_s" /> たちが生成する部分群なので、それが <InlineMath math="G" /> なら全射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                表示された群がある群と同型であることを示すには、フォン・ディックの定理で全射を作り、関係式を使って元の個数を上から評価するのが典型的な方法です。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (クラインの四元群の表示)">
                <p><InlineMath math="G = \langle a, b \mid a^2, b^2, (ab)^2 \rangle" /> とする（像も同じ文字で書く）。<InlineMath math="G" /> では <InlineMath math="a^{-1} = a" />、<InlineMath math="b^{-1} = b" /> であり、<InlineMath math="abab = e" /> から <InlineMath math="ba = a^{-1}b^{-1} = ab" /> となる。よって <InlineMath math="G" /> はアーベル群で、元は <InlineMath math="a^ib^j" />（<InlineMath math="i, j \in \{0, 1\}" />）と書けるので <InlineMath math="|G| \leq 4" /> である。</p>
                <p>一方、<InlineMath math="V_4 = \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> の元 <InlineMath math="(1, 0)" />、<InlineMath math="(0, 1)" /> は関係式を満たし <InlineMath math="V_4" /> を生成するので、Theorem 5.2-1 より全射 <InlineMath math="G \to V_4" /> がある。<InlineMath math="|G| \geq 4" /> と合わせて、この全射は同型であり、<InlineMath math="G \cong V_4" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代表的な群の表示</h2>

            <p className="leading-relaxed">
                同じ方法で二面体群の表示を求めます。<InlineMath math="D_n" /> は回転 <InlineMath math="r" /> と鏡映 <InlineMath math="s" /> で生成され、<InlineMath math="srs^{-1} = r^{-1}" /> を満たすのでした（2-8 群論I の Proposition 7.3-1）。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (二面体群の表示)">
                <p><InlineMath math="n \geq 3" /> について <InlineMath math="D_n \cong \langle r, s \mid r^n, s^2, (sr)^2 \rangle" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="G" /> とする。<InlineMath math="D_n" /> の回転 <InlineMath math="r" /> と鏡映 <InlineMath math="s" /> は <InlineMath math="r^n = e" />、<InlineMath math="s^2 = e" /> を満たし、<InlineMath math="s = s^{-1}" /> と <InlineMath math="srs^{-1} = r^{-1}" /> より <InlineMath math="(sr)^2 = (srs^{-1})r = e" /> を満たす。<InlineMath math="r, s" /> は <InlineMath math="D_n" /> を生成するので、Theorem 5.2-1 より全射 <InlineMath math="G \to D_n" /> があり、<InlineMath math="|G| \geq 2n" /> である。</p>
                <p className="mt-4"><InlineMath math="G" /> では <InlineMath math="srsr = e" /> と <InlineMath math="s^{-1} = s" /> より <InlineMath math="sr = r^{-1}s" /> であり、繰り返して <InlineMath math="sr^i = r^{-i}s" /> を得る。よって <InlineMath math="r^{\pm 1}" /> と <InlineMath math="s" /> の任意の積は、<InlineMath math="s" /> を右へ移すことで <InlineMath math="r^is^j" /> の形にでき、<InlineMath math="r^n = s^2 = e" /> より <InlineMath math="0 \leq i < n" />、<InlineMath math="0 \leq j \leq 1" /> としてよい。したがって <InlineMath math="|G| \leq 2n" /> であり、全射 <InlineMath math="G \to D_n" /> は位数の等しい有限群の間の全射なので同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="n = 3" /> の場合を、置換で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 5.2-3 (<InlineMath math="D_3" /> と <InlineMath math="S_3" />)</span>}>
                <p><InlineMath math="S_3" /> で <InlineMath math="r = (1\,2\,3)" />、<InlineMath math="s = (2\,3)" /> とすると、<InlineMath math="r^3 = e" />、<InlineMath math="s^2 = e" /> であり、<InlineMath math="sr = (2\,3)(1\,2\,3)" /> は（右の置換を先に施して）<InlineMath math="1 \mapsto 3" />、<InlineMath math="3 \mapsto 1" />、<InlineMath math="2 \mapsto 2" /> となるので <InlineMath math="sr = (1\,3)" />、<InlineMath math="(sr)^2 = e" /> である。<InlineMath math="r, s" /> は <InlineMath math="S_3" /> を生成するので、Proposition 5.2-1 の証明と同様に <InlineMath math="\langle r, s \mid r^3, s^2, (sr)^2 \rangle \cong S_3" /> となり、<InlineMath math="D_3 \cong S_3" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                四元数群も、2 つの生成元と 3 つの関係子で表示できます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (四元数群の表示)">
                <p><InlineMath math="Q_8 \cong \langle i, j \mid i^4,\ i^2j^{-2},\ jij^{-1}i \rangle" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="G" /> とする。<InlineMath math="Q_8" /> では <InlineMath math="i^4 = 1" />、<InlineMath math="i^2 = j^2 = -1" /> であり、<InlineMath math="ji = -k" />、<InlineMath math="j^{-1} = -j" />、<InlineMath math="kj = -i" /> より <InlineMath math="jij^{-1} = kj = -i = i^{-1}" />、すなわち <InlineMath math="jij^{-1}i = 1" /> である。<InlineMath math="i, j" /> は <InlineMath math="Q_8" /> を生成するので（<InlineMath math="k = ij" />）、Theorem 5.2-1 より全射 <InlineMath math="G \to Q_8" /> があり、<InlineMath math="|G| \geq 8" /> である。</p>
                <p className="mt-4"><InlineMath math="G" /> では <InlineMath math="ji = i^{-1}j" /> なので、<InlineMath math="j" /> を右へ移すことで任意の元は <InlineMath math="i^aj^b" /> と書ける。<InlineMath math="j^2 = i^2" /> より <InlineMath math="j^2" /> を <InlineMath math="i^2" /> に置き換えられ、<InlineMath math="0 \leq a < 4" />、<InlineMath math="0 \leq b \leq 1" /> としてよい。よって <InlineMath math="|G| \leq 8" /> であり、全射 <InlineMath math="G \to Q_8" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                対称群は、互換を生成元とする表示をもちます。<InlineMath math="S_3" /> の場合を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 5.2-4 (<InlineMath math="S_3" /> の互換による表示)</span>}>
                <p><InlineMath math="G = \langle a, b \mid a^2, b^2, (ab)^3 \rangle" /> とする。<InlineMath math="S_3" /> の互換 <InlineMath math="(1\,2)" />、<InlineMath math="(2\,3)" /> は位数 2 で、積 <InlineMath math="(1\,2)(2\,3) = (1\,2\,3)" /> は位数 3 なので関係式を満たし、<InlineMath math="S_3" /> を生成する。よって全射 <InlineMath math="G \to S_3" /> がある。</p>
                <p><InlineMath math="G" /> で <InlineMath math="c = ab" /> とおくと、<InlineMath math="c^3 = e" /> で、<InlineMath math="aca^{-1} = a \cdot ab \cdot a = ba = (ab)^{-1} = c^{-1}" /> である。<InlineMath math="G" /> は <InlineMath math="a" /> と <InlineMath math="c" /> で生成されるので（<InlineMath math="b = a^{-1}c" />）、Proposition 5.2-1 の証明と同様に元は <InlineMath math="c^ia^j" />（<InlineMath math="0 \leq i < 3" />、<InlineMath math="0 \leq j \leq 1" />）と書け、<InlineMath math="|G| \leq 6" /> である。よって <InlineMath math="G \cong S_3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                表示は群を有限の情報で記述する強力な方法ですが、その情報から群の性質を読み取るのは一般には難しい問題です。
            </p>

            <ContentBox type="remark" title="コクセター表示と語の問題">
                <p>Example 5.2-4 は一般化され、<InlineMath math="S_n" /> は隣接互換 <InlineMath math="s_i = (i\ \ i{+}1)" />（<InlineMath math="1 \leq i \leq n - 1" />）を生成元とし、関係式 <InlineMath math="s_i^2 = e" />、<InlineMath math="(s_is_{i+1})^3 = e" />、<InlineMath math="|i - j| \geq 2" /> なら <InlineMath math="(s_is_j)^2 = e" /> で表示されます（コクセター表示）。一方、有限個の生成元と関係子で表示された群について、与えられた 2 つの語が同じ元を表すかを判定する問題を語の問題といいます。ノビコフとブーンは 1950 年代に、語の問題を解くアルゴリズムが存在しない有限表示群があることを示しました。表示から群がわかるとは限らないのです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「群の表示」を学びました。大切な点を次に整理します。続く §5.3 では「トッド＝コクセター法」に進みます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>表示 <InlineMath math="\langle S \mid R \rangle" /> は、自由群 <InlineMath math="F(S)" /> を関係子 <InlineMath math="R" /> の正規閉包で割った群である。</li>
                    <li>フォン・ディックの定理：生成元の行き先が関係式を満たせば、表示された群からの準同型が定まる。</li>
                    <li>全射の構成と、関係式による元の個数の上からの評価を組み合わせて、<InlineMath math="V_4" />、<InlineMath math="D_n" />、<InlineMath math="Q_8" />、<InlineMath math="S_3" /> の表示が得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
