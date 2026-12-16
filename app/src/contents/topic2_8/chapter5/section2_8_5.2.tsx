import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1 } from '../figures/Figures';

export default function KernelsAndNormalSubgroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §5.1 で、準同型の核が部分群になることを見ました。本節では、核がじつは正規部分群であることを示し、逆に任意の正規部分群が何らかの準同型の核として現れることを示します。正規部分群と核は同じ概念の二つの顔であり、この対応が Chapter 6 の準同型定理の土台になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">核は正規部分群</h2>

            <p>
                核の元は単位元に写るので、共役で挟んでも単位元に写ります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (核は正規部分群)">
                <p>準同型 <InlineMath math="f : G \to G'" /> の核 <InlineMath math="\mathrm{Ker}\, f" /> は <InlineMath math="G" /> の正規部分群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.1-3 より <InlineMath math="\mathrm{Ker}\, f \leq G" /> である。<InlineMath math="g \in G" />、<InlineMath math="k \in \mathrm{Ker}\, f" /> とすると、Proposition 5.1-1 より</p>
                <BlockMath math="\begin{aligned} f(gkg^{-1}) &= f(g)f(k)f(g)^{-1} \\ &= f(g)e'f(g)^{-1} = e' \end{aligned}" />
                <p className="mt-2">なので <InlineMath math="gkg^{-1} \in \mathrm{Ker}\, f" /> である。Proposition 4.1-1 (4) より <InlineMath math="\mathrm{Ker}\, f \trianglelefteq G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理により、正規部分群であることを示すには、それを核とする準同型を見つければよいことになります。逆に、正規でない部分群はどの準同型の核にもなりません。
            </p>

            <ContentBox type="example" title="Example 5.2-1 (核としての正規部分群)">
                <p>(1) <InlineMath math="SL_n(\mathbb{R}) = \mathrm{Ker}\, \det" /> なので、Theorem 5.2-1 より <InlineMath math="SL_n(\mathbb{R}) \trianglelefteq GL_n(\mathbb{R})" /> である。これは Example 4.1-3 の計算を準同型の言葉で述べ直したものである。</p>
                <p className="mt-2">(2) <InlineMath math="f : \mathbb{C}^{\times} \to \mathbb{C}^{\times}" />、<InlineMath math="f(z) = z^n" /> は準同型で、核は <InlineMath math="1" /> の <InlineMath math="n" /> 乗根の群 <InlineMath math="\mu_n" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\langle (1\,2) \rangle" /> は <InlineMath math="S_3" /> の正規部分群ではない（Example 4.1-1）ので、<InlineMath math="S_3" /> からのどの準同型の核にもならない。</p>

            </ContentBox>

            <p>
                核は、準同型の「値が等しくなる元どうし」の関係を完全に記述します。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (値が等しい元と核の剰余類)">
                <p>準同型 <InlineMath math="f : G \to G'" /> について <InlineMath math="K = \mathrm{Ker}\, f" /> とおく。<InlineMath math="a, b \in G" /> について</p>
                <BlockMath math="f(a) = f(b) \iff aK = bK" />
                <p className="mt-2">である。とくに、各 <InlineMath math="a \in G" /> について <InlineMath math="f^{-1}(f(a)) = aK" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(a) = f(b)" /> は、両辺に左から <InlineMath math="f(a)^{-1} = f(a^{-1})" /> を掛けて <InlineMath math="f(a^{-1}b) = e'" />、すなわち <InlineMath math="a^{-1}b \in K" /> と同値である。Corollary 3.1-1 より、これは <InlineMath math="aK = bK" /> と同値であり、さらに <InlineMath math="b \in aK" /> と同値である。よって <InlineMath math="f^{-1}(f(a)) = \{b \mid f(b) = f(a)\} = aK" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>核とファイバー（準同型 <InlineMath math="f : G \to G'" />）。<InlineMath math="\mathrm{Ker}\,f" /> は単位元 <InlineMath math="e'" /> の逆像であり、ほかのファイバーは、核の剰余類である。</>}>
                <Fig5_2_1 />
            </Figure>

            <p>
                行列式の例で、同じ値をとる行列全体が剰余類になっていることを確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (行列式が 2 の行列全体)">
                <p><InlineMath math="D = \mathrm{diag}(2, 1)" /> とすると <InlineMath math="\det D = 2" /> である。Proposition 5.2-1 より、<InlineMath math="\det A = 2" /> となる <InlineMath math="A \in GL_2(\mathbb{R})" /> 全体は剰余類</p>
                <BlockMath math="D\,SL_2(\mathbb{R}) = \left\{ \begin{pmatrix} 2a & 2b \\ c & d \end{pmatrix} \,\middle|\, ad - bc = 1 \right\}" />
                <p className="mt-2">に一致する。直接確かめると、<InlineMath math="\det A = 2" /> なら <InlineMath math="\det(D^{-1}A) = 1" /> なので <InlineMath math="A = D(D^{-1}A) \in D\,SL_2(\mathbb{R})" /> であり、逆も <InlineMath math="\det(DB) = 2\det B = 2" /> から従う。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規部分群は核</h2>

            <p>
                Theorem 5.2-1 の逆、すなわち任意の正規部分群が核になることを示すには、商群への自然な写像を使います。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (自然な射影)">
                <p><InlineMath math="N \trianglelefteq G" /> とする。写像</p>
                <BlockMath math="\pi : G \to G/N, \qquad g \mapsto gN" />
                <p className="mt-2">を<b>自然な射影（natural projection）</b>または<b>標準全射</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (自然な射影の例)">
                <p>(1) <InlineMath math="N = n\mathbb{Z}" /> のとき、自然な射影 <InlineMath math="\mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}" /> は <InlineMath math="a \mapsto \overline{a}" /> であり、Example 5.1-1 (3) の準同型 <InlineMath math="\pi" /> と一致する。</p>
                <p className="mt-2">(2) <InlineMath math="N = \mathbb{Z} \trianglelefteq \mathbb{R}" /> のとき、自然な射影 <InlineMath math="\mathbb{R} \to \mathbb{R}/\mathbb{Z}" /> は、実数をその小数部分の剰余類に写す写像である（Example 4.2-4）。たとえば <InlineMath math="2.3 \mapsto 0.3 + \mathbb{Z}" /> である。</p>

            </ContentBox>

            <p>
                自然な射影は、商群の演算の定義そのものによって準同型になります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (正規部分群は核)">
                <p><InlineMath math="N \trianglelefteq G" /> のとき、自然な射影 <InlineMath math="\pi : G \to G/N" /> は全射準同型であり、<InlineMath math="\mathrm{Ker}\, \pi = N" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>商群の演算の定義（Theorem 4.2-1）より <InlineMath math="\pi(ab) = abN = (aN)(bN) = \pi(a)\pi(b)" /> なので、<InlineMath math="\pi" /> は準同型である。<InlineMath math="G/N" /> の任意の元は <InlineMath math="gN = \pi(g)" /> の形なので全射である。<InlineMath math="G/N" /> の単位元は <InlineMath math="N" /> なので、Corollary 3.1-1 より <InlineMath math="\pi(g) = N \Leftrightarrow gN = eN \Leftrightarrow g \in N" /> であり、<InlineMath math="\mathrm{Ker}\, \pi = N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                二つの定理を合わせると、正規部分群が核という言葉で特徴づけられます。
            </p>

            <ContentBox type="corollary" title="Corollary 5.2-1 (正規部分群と核)">
                <p>群 <InlineMath math="G" /> の部分群 <InlineMath math="N" /> について、<InlineMath math="N \trianglelefteq G" /> であることと、<InlineMath math="N" /> が <InlineMath math="G" /> からある群への準同型の核であることは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N" /> が準同型の核なら、Theorem 5.2-1 より <InlineMath math="N \trianglelefteq G" /> である。逆に <InlineMath math="N \trianglelefteq G" /> なら、Theorem 5.2-2 より <InlineMath math="N" /> は自然な射影 <InlineMath math="G \to G/N" /> の核である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この系の意味を言葉で確認しておきます。
            </p>

            <ContentBox type="remark" title="正規部分群と核は同じもの">
                <p>§4.1 では、正規部分群を「左右の剰余類が一致する部分群」として定義しました。この定義だけを見ると、なぜこの条件が重要なのかはわかりにくいかもしれません。Corollary 5.2-1 は、正規性とは「準同型でつぶれて単位元になる部分」であるための条件にほかならないことを示しています。群を準同型で写すときに失われる情報は、いつも正規部分群の形をしているのです。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規部分群の像と逆像</h2>

            <p>
                準同型で正規部分群を写したり、引き戻したりすると、正規性は保たれるでしょうか。逆像については常に、像については全射のときに保たれます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (正規部分群の逆像と像)">
                <p><InlineMath math="f : G \to G'" /> を準同型とする。</p>
                <p className="mt-2">(1) <InlineMath math="N' \trianglelefteq G'" /> ならば <InlineMath math="f^{-1}(N') \trianglelefteq G" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> が全射で <InlineMath math="N \trianglelefteq G" /> ならば <InlineMath math="f(N) \trianglelefteq G'" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 5.1-3 より <InlineMath math="f^{-1}(N') \leq G" /> である。<InlineMath math="g \in G" />、<InlineMath math="x \in f^{-1}(N')" /> とすると、<InlineMath math="f(gxg^{-1}) = f(g)f(x)f(g)^{-1}" /> であり、<InlineMath math="f(x) \in N'" /> と <InlineMath math="N' \trianglelefteq G'" /> からこれは <InlineMath math="N'" /> に属する。よって <InlineMath math="gxg^{-1} \in f^{-1}(N')" /> である。</p>
                <p className="mt-2">(2) Proposition 5.1-3 より <InlineMath math="f(N) \leq G'" /> である。<InlineMath math="g' \in G'" />、<InlineMath math="y \in f(N)" /> とする。<InlineMath math="f" /> は全射なので <InlineMath math="g' = f(g)" /> となる <InlineMath math="g \in G" /> があり、<InlineMath math="y = f(n)" />（<InlineMath math="n \in N" />）と書ける。すると <InlineMath math="g'yg'^{-1} = f(gng^{-1})" /> であり、<InlineMath math="gng^{-1} \in N" /> なので <InlineMath math="f(N)" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                (2) で全射性の仮定を外すと、結論は成り立ちません。
            </p>

            <ContentBox type="example" title="Example 5.2-4 (全射性の必要性)">
                <p><InlineMath math="H = \langle (1\,2) \rangle" /> とし、包含写像 <InlineMath math="\iota : H \to S_3" />、<InlineMath math="\iota(x) = x" /> を考える。これは準同型である。<InlineMath math="H" /> はそれ自身の正規部分群だが、その像 <InlineMath math="\iota(H) = H" /> は <InlineMath math="S_3" /> の正規部分群ではない（Example 4.1-1）。<InlineMath math="\iota" /> は全射でないので、Proposition 5.2-2 (2) は適用できない。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「核と正規部分群」を学びました。大切な点を次に整理します。続く §5.3 では「同型写像」に進みます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>準同型の核は正規部分群であり、<InlineMath math="f(a) = f(b) \Leftrightarrow a\,\mathrm{Ker}\, f = b\,\mathrm{Ker}\, f" /> である。</li>
                    <li><InlineMath math="N \trianglelefteq G" /> のとき、自然な射影 <InlineMath math="\pi : G \to G/N" /> は核が <InlineMath math="N" /> の全射準同型である。</li>
                    <li>部分群が正規であることと、ある準同型の核であることは同値である。</li>
                    <li>正規部分群の逆像は正規部分群であり、全射準同型による正規部分群の像も正規部分群である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
