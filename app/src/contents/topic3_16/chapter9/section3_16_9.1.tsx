import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CommaCategories() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">これまで、対象と射の組を「対象」とみなす議論が何度も現れました。普遍射や錐がその例です。本節では、この考え方をまとめるコンマ圏を定義し、随伴がいつ存在するかを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンマ圏</h2>
            <p className="leading-relaxed">行き先が同じ2つの関手があると、その間を結ぶ射の全体が圏になります。対象は、一方の関手の値から他方の関手の値への射です。射は、その両端を動かす射の組で、間にできる四角形が可換になるものです。</p>

            <ContentBox type="definition" title="Definition 9.1-1 (コンマ圏)">
                <p>関手 <InlineMath math="F \colon \mathcal{A} \to \mathcal{C}" />、<InlineMath math="G \colon \mathcal{B} \to \mathcal{C}" /> に対し、<b>コンマ圏（comma category）</b> <InlineMath math="(F \downarrow G)" /> を次で定める。対象は、<InlineMath math="a \in \mathcal{A}" />、<InlineMath math="b \in \mathcal{B}" /> と射 <InlineMath math="h \colon F a \to G b" /> の組 <InlineMath math="(a, b, h)" /> である。<InlineMath math="(a, b, h)" /> から <InlineMath math="(a', b', h')" /> への射は、<InlineMath math="u \colon a \to a'" /> と <InlineMath math="v \colon b \to b'" /> の組で、次を満たすものである。</p>
                <BlockMath math="G v \circ h = h' \circ F u" />
                <p>対象 <InlineMath math="A \in \mathcal{C}" /> は、1点圏からの関手とみなす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-1 (スライス圏と射の圏)">
                <p><InlineMath math="(\mathrm{Id}_{\mathcal{C}} \downarrow X)" /> は、射 <InlineMath math="A \to X" /> を対象とする<b>スライス圏（slice category、上の圏）</b> <InlineMath math="\mathcal{C}/X" /> である。<InlineMath math="(X \downarrow \mathrm{Id}_{\mathcal{C}})" /> は<b>余スライス圏（下の圏）</b> <InlineMath math="X/\mathcal{C}" /> で、たとえば <InlineMath math="1/\mathbf{Set}" /> は基点付き集合の圏である。<InlineMath math="(\mathrm{Id}_{\mathcal{C}} \downarrow \mathrm{Id}_{\mathcal{C}})" /> は、<InlineMath math="\mathcal{C}" /> の射を対象とする<b>射の圏（arrow category）</b>である。</p>
            </ContentBox>
            <p className="leading-relaxed">普遍射は、コンマ圏の特別な対象として言い表せます。</p>

            <ContentBox type="proposition" title="Proposition 9.1-1 (普遍射と始対象)">
                <p><InlineMath math="G \colon \mathcal{D} \to \mathcal{C}" /> と <InlineMath math="A \in \mathcal{C}" /> に対し、<InlineMath math="(R, \eta)" /> が <InlineMath math="A" /> から <InlineMath math="G" /> への普遍射であることと、<InlineMath math="(R, \eta)" /> がコンマ圏 <InlineMath math="(A \downarrow G)" /> の始対象であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(A \downarrow G)" /> の対象は <InlineMath math="(X, g \colon A \to G X)" /> で、<InlineMath math="(R, \eta)" /> から <InlineMath math="(X, g)" /> への射は <InlineMath math="G v \circ \eta = g" /> を満たす <InlineMath math="v \colon R \to X" /> である。このような射がただ1つであるという条件は、普遍射の定義（Definition 2.2-1）そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、普遍射の一意性は、始対象の一意性にほかなりません。また Theorem 6.1-2 より、<InlineMath math="G" /> が左随伴をもつことは、すべての <InlineMath math="(A \downarrow G)" /> が始対象をもつことと同値です。</p>

            <ContentBox type="example" title="Example 9.1-2 (自由モノイド)">
                <p>忘却関手 <InlineMath math="U \colon \mathbf{Mon} \to \mathbf{Set}" /> と集合 <InlineMath math="S" /> について、<InlineMath math="(S \downarrow U)" /> の対象は、モノイド <InlineMath math="M" /> と写像 <InlineMath math="S \to M" /> の組である。始対象は、<InlineMath math="S" /> の元の有限列がなすモノイドと、元を長さ1の列に送る写像である。</p>
            </ContentBox>
            <p className="leading-relaxed">そこで、始対象がいつ存在するかが問題になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般随伴関手定理</h2>
            <p className="leading-relaxed">完備な圏では、始対象に「近い」対象の集まりがあれば、始対象を作れます。始対象とは、どの対象へもただ 1 つの射が出ている対象でした。候補を集合の大きさに絞れれば、それらの直積をとり、さらに等化子で切り出すことで、射の一意性まで満たす対象が得られます。</p>

            <ContentBox type="lemma" title="Lemma 9.1-1 (始対象の構成)">
                <p>局所小な完備圏 <InlineMath math="\mathcal{E}" /> に、対象の集合 <InlineMath math="\{k_i\}_{i \in I}" /> で、どの対象 <InlineMath math="x" /> にもある <InlineMath math="k_i" /> から射があるものがあれば、<InlineMath math="\mathcal{E}" /> は始対象をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直積 <InlineMath math="\displaystyle w = \prod_i k_i" /> をとる。射影を通して、<InlineMath math="w" /> からどの対象へも射がある。<InlineMath math="w" /> の自己射の全体（集合）をすべて等しくする射を <InlineMath math="e \colon v \to w" /> とする（直積と等化子で作れる）。<InlineMath math="v" /> からどの対象へも射がある。</p>
                <p>一意性を示す。<InlineMath math="f, g \colon v \to x" /> の等化子を <InlineMath math="e' \colon u \to v" /> とし、射 <InlineMath math="s \colon w \to u" /> をとる。<InlineMath math="e e' s" /> は <InlineMath math="w" /> の自己射なので、<InlineMath math="e e' s e = \mathrm{id}_w e = e" /> である。<InlineMath math="e" /> はモノ射なので <InlineMath math="e' s e = \mathrm{id}_v" /> となる。よって次を得る。</p>
                <BlockMath math="\begin{aligned} f &= f e' s e \\ &= g e' s e = g \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これをコンマ圏に適用すると、随伴の存在定理が得られます。</p>

            <ContentBox type="theorem" title="Theorem 9.1-1 (一般随伴関手定理)">
                <p><InlineMath math="\mathcal{D}" /> を局所小な完備圏とし、<InlineMath math="G \colon \mathcal{D} \to \mathcal{C}" /> とする（<InlineMath math="\mathcal{C}" /> も局所小）。<InlineMath math="G" /> が左随伴をもつための必要十分条件は、<InlineMath math="G" /> が小さい極限を保存し、各 <InlineMath math="A" /> について次の<b>解集合条件（solution set condition）</b>が成り立つことである。すなわち、射 <InlineMath math="f_i \colon A \to G k_i" /> の集合があり、どの <InlineMath math="g \colon A \to G x" /> も、ある <InlineMath math="i" /> と <InlineMath math="t \colon k_i \to x" /> で <InlineMath math="g = G t \circ f_i" /> と書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性。右随伴は極限を保存する（Theorem 6.3-3）。解集合は、単位 <InlineMath math="\eta_A" /> の1つでよい。</p>
                <p>十分性。<InlineMath math="(A \downarrow G)" /> の図式 <InlineMath math="(x_j, g_j)" /> について、<InlineMath math="\mathcal{D}" /> で極限 <InlineMath math="\displaystyle x = \lim x_j" /> をとる。<InlineMath math="G x" /> は <InlineMath math="\displaystyle \lim G x_j" /> なので、<InlineMath math="g_j" /> たちは射 <InlineMath math="g \colon A \to G x" /> をただ1つ定め、<InlineMath math="(x, g)" /> が極限になる。よって <InlineMath math="(A \downarrow G)" /> は完備で、局所小である。解集合条件は Lemma 9.1-1 の仮定そのものなので、始対象がある。Proposition 9.1-1 と Theorem 6.1-2 より、左随伴がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">解集合条件は、候補を集合の大きさに抑えられることを要求しています。左随伴 <InlineMath math="F" /> があれば、<InlineMath math="FA" /> と単位の組 1 つだけで解集合になるので、この条件は必要条件でもあります。</p>

            <ContentBox type="example" title="Example 9.1-3 (自由群の存在)">
                <p>忘却関手 <InlineMath math="\mathbf{Grp} \to \mathbf{Set}" /> は極限を保存する。写像 <InlineMath math="g \colon S \to G" /> は、像が生成する部分群を経由する。その部分群の濃度は <InlineMath math="\max(|S|, \aleph_0)" /> 以下なので、そのような群の同型類は集合をなす。よって解集合条件が成り立ち、自由群が存在する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="順序集合の場合">
                <p>圏が順序集合のとき、この定理は「下限をすべて保つ単調写像は左随伴をもつ」という主張になり、解集合条件は自動的に成り立ちます。生成元を具体的に書かずに自由な対象の存在を示せることが、定理の利点です。ほかに、余生成対象を使う特殊随伴関手定理もあります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コンマ圏は、射 <InlineMath math="F a \to G b" /> を対象とする圏である。</li>
                    <li>普遍射は、コンマ圏 <InlineMath math="(A \downarrow G)" /> の始対象である。</li>
                    <li>完備な圏から出る関手は、極限の保存と解集合条件により左随伴をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
