import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SeparableClosure() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">代数閉包は、すべての多項式が 1 次式に分解する体でした。標数 <InlineMath math="p" /> では、その中に非分離な元も含まれていて、ガロア理論の対象にはなりません。</p>

            <p className="leading-relaxed">分離的な元だけを集めると、ガロア理論に適した「最大の分離拡大」が得られます。この節では任意の標数の体 <InlineMath math="F" /> と、その代数閉包 <InlineMath math="\Omega" /> を考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分離閉包</h2>

            <ContentBox type="definition" title="Definition 2.4-1 (分離閉包)">
                <p><InlineMath math="F" /> 上分離的な <InlineMath math="\Omega" /> の元の全体を <InlineMath math="F" /> の<b>分離閉包（separable closure）</b>といい、<InlineMath math="F^{\mathrm{sep}}" /> と書く。<InlineMath math="F_s" /> とも書く。また、分離代数拡大が自明なものに限る体を<b>分離閉体（separably closed field）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (分離閉包の例)">
                <p>(1) <InlineMath math="F" /> が完全体なら、すべての代数的な元が分離的なので <InlineMath math="F^{\mathrm{sep}} = \Omega" /> である。特に <InlineMath math="\mathbb{Q}^{\mathrm{sep}} = \overline{\mathbb{Q}}" />、<InlineMath math="\mathbb{F}_p^{\mathrm{sep}} = \overline{\mathbb{F}_p}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="F = \mathbb{F}_p(t)" /> では <InlineMath math="t^{1/p} \notin F^{\mathrm{sep}}" /> なので、<InlineMath math="F^{\mathrm{sep}} \neq \Omega" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">分離閉包は、その名のとおり、分離的な拡大についてこれ以上大きくできない体です。分離的な多項式はすべてこの体の中で分解します。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (分離閉包の性質)">
                <p>(1) <InlineMath math="F^{\mathrm{sep}}" /> は体で、<InlineMath math="F^{\mathrm{sep}}/F" /> は分離かつ正規な拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="F^{\mathrm{sep}}" /> は分離閉体である。</p>
                <p className="mt-2">(3) <InlineMath math="\Omega / F^{\mathrm{sep}}" /> は、標数 <InlineMath math="p > 0" /> のとき純非分離拡大であり、標数 <InlineMath math="0" /> のとき <InlineMath math="\Omega = F^{\mathrm{sep}}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 2.3-2 を <InlineMath math="K = \Omega" /> に適用すると、体であり分離的であることがわかる（標数 <InlineMath math="0" /> では <InlineMath math="F^{\mathrm{sep}} = \Omega" /> である）。<InlineMath math="\alpha \in F^{\mathrm{sep}}" /> の共役は同じ最小多項式の根なので分離的であり、<InlineMath math="F^{\mathrm{sep}}" /> に入る。よって正規である。</p>
                <p className="mt-2">(2) <InlineMath math="\alpha \in \Omega" /> が <InlineMath math="F^{\mathrm{sep}}" /> 上分離的なら、<InlineMath math="F^{\mathrm{sep}}(\alpha)/F^{\mathrm{sep}}" /> と <InlineMath math="F^{\mathrm{sep}}/F" /> が分離的なので、Corollary 2.2-2 により <InlineMath math="\alpha" /> は <InlineMath math="F" /> 上分離的である。よって <InlineMath math="\alpha \in F^{\mathrm{sep}}" /> である。</p>
                <p className="mt-2">(3) 標数 <InlineMath math="p" /> では Theorem 2.3-2 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分離閉包は、代数閉包と同じように、同型を除いて 1 つに定まります。完全体では代数閉包と一致します。有限体の場合を具体的に見ます。</p>

            <ContentBox type="example" title="Example 2.4-2 (有限体の分離閉包)">
                <p><InlineMath math="\mathbb{F}_p^{\mathrm{sep}} = \overline{\mathbb{F}_p}" /> の元は有限次拡大に入る。したがって、<InlineMath math="\overline{\mathbb{F}_p}" /> は各 <InlineMath math="n" /> の部分体 <InlineMath math="\mathbb{F}_{p^n}" /> の合併である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数閉包との関係</h2>

            <p className="leading-relaxed">定義は代数閉包 <InlineMath math="\Omega" /> の選び方に依存しているように見えます。異なる代数閉包から作った分離閉包が同型になることを確かめておきます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (分離閉包の一意性と埋め込み)">
                <p>(1) <InlineMath math="F" /> の分離閉包は、<InlineMath math="F" /> 上の同型を除いて一意である。</p>
                <p className="mt-2">(2) 任意の分離代数拡大 <InlineMath math="K/F" /> に対して、<InlineMath math="F" /> 上の埋め込み <InlineMath math="K \to F^{\mathrm{sep}}" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 2 つの代数閉包 <InlineMath math="\Omega, \Omega'" /> の間の <InlineMath math="F" /> 上の同型（3-10 体論I の Theorem 3.3-1）は、元の最小多項式を保つので、分離的な元を分離的な元に写す。</p>
                <p className="mt-2">(2) <InlineMath math="\Omega_K" /> を <InlineMath math="K" /> の代数閉包とすると、これは <InlineMath math="F" /> の代数閉包でもある。同型 <InlineMath math="\Omega_K \to \Omega" /> を <InlineMath math="K" /> に制限すれば <InlineMath math="\Omega" /> への埋め込みが得られ、その像は分離的な元からなる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">自己同型を考えるときには、代数閉包と分離閉包のどちらを使っても同じ群が得られます。純非分離な部分の上では、自己同型の延び方が 1 通りしかないからです。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (自己同型群の一致)">
                <p>制限 <InlineMath math="\sigma \mapsto \sigma|_{F^{\mathrm{sep}}}" /> は、次の群の同型を与える。</p>
                <BlockMath math="\mathrm{Aut}(\Omega / F) \cong \mathrm{Aut}(F^{\mathrm{sep}} / F)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F^{\mathrm{sep}}/F" /> は正規なので、制限は <InlineMath math="F^{\mathrm{sep}}" /> の自己同型になり、群の準同型である。</p>
                <p className="mt-2">単射性：<InlineMath math="\sigma" /> が <InlineMath math="F^{\mathrm{sep}}" /> 上恒等写像とする。標数 <InlineMath math="p" /> では、<InlineMath math="\alpha \in \Omega" /> は <InlineMath math="\alpha^{p^n} \in F^{\mathrm{sep}}" /> を満たすので <InlineMath math="\sigma(\alpha)^{p^n} = \alpha^{p^n}" /> となり、<InlineMath math="\sigma(\alpha) = \alpha" /> である。</p>
                <p className="mt-2">全射性：<InlineMath math="\tau \in \mathrm{Aut}(F^{\mathrm{sep}}/F)" /> をとる。<InlineMath math="\Omega" /> は、包含写像によっても <InlineMath math="\tau" /> と包含の合成によっても <InlineMath math="F^{\mathrm{sep}}" /> の代数閉包になる。代数閉包の一意性（3-10 体論I の Theorem 3.3-1）により、<InlineMath math="\sigma|_{F^{\mathrm{sep}}} = \tau" /> となる自己同型 <InlineMath math="\sigma" /> がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この群は、<InlineMath math="F" /> のすべての分離拡大の情報をまとめてもっています。個々の拡大のガロア群は、この大きな群の商として現れます。実数体の場合はとても小さな群になります。</p>

            <ContentBox type="example" title="Example 2.4-3 (実数体の絶対ガロア群)">
                <p><InlineMath math="\mathbb{R}^{\mathrm{sep}} = \mathbb{C}" /> で、<InlineMath math="\mathrm{Aut}(\mathbb{C}/\mathbb{R})" /> は恒等写像と複素共役からなる位数 <InlineMath math="2" /> の群である。</p>
            </ContentBox>

            <p className="leading-relaxed">この自己同型群は、第4章の主役になります。有理数体の場合、その構造は現代の数論の中心的な研究対象です。</p>

            <ContentBox type="remark" title="絶対ガロア群">
                <p><InlineMath math="\mathrm{Gal}(F^{\mathrm{sep}}/F)" /> を <InlineMath math="F" /> の<b>絶対ガロア群</b>といい、<InlineMath math="G_F" /> と書きます。多くの場合これは無限群で、有限次のガロア理論をそのまま適用することはできません。第4章で、位相を入れることで基本定理が復活することを示します。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、非分離性を分離次数と純非分離拡大で分析し、分離閉包を構成しました。次の章では、有限次ガロア理論に戻り、その道具をさらに発展させます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分離閉包 <InlineMath math="F^{\mathrm{sep}}" /> は、代数閉包の中の分離的な元の全体である。</li>
                    <li><InlineMath math="F^{\mathrm{sep}}/F" /> は分離かつ正規で、<InlineMath math="F^{\mathrm{sep}}" /> は分離閉体である。</li>
                    <li><InlineMath math="\mathrm{Aut}(\Omega/F)" /> と <InlineMath math="\mathrm{Aut}(F^{\mathrm{sep}}/F)" /> は同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
