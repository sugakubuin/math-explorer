import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalExtensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Q}(\sqrt[3]{2})" /> は <InlineMath math="x^3 - 2" /> の根を 1 つ含みますが、残りの 2 つの虚根は含みません。このように「根の一部だけを含む」拡大では、根を入れ替える同型が拡大の中に収まらず、ガロア理論がうまく働きません。この節では、根を 1 つ含めば共役な根をすべて含む拡大を正規拡大として定義し、有限次の正規拡大がちょうど分解体であることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規拡大と分解体</h2>

            <p className="leading-relaxed">
                既約多項式の根に対する「全部か無か」の性質で、正規性を定義します。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (正規拡大)">
                <p>代数拡大 <InlineMath math="K/F" /> が次の条件を満たすとき、<b>正規拡大（normal extension）</b>という：<InlineMath math="F[x]" /> の既約多項式で <InlineMath math="K" /> に根を 1 つでももつものは、<InlineMath math="K[x]" /> で 1 次式の積に分解する。</p>
                <p className="mt-2">言い換えると、<InlineMath math="K" /> の各元 <InlineMath math="\alpha" /> について、最小多項式 <InlineMath math="\mathrm{min}_F(\alpha)" /> のすべての根（<InlineMath math="\alpha" /> の <InlineMath math="F" /> 上の共役）が <InlineMath math="K" /> に属する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (正規拡大とそうでない拡大)">
                <p>(1) <InlineMath math="\mathbb{Q}(\sqrt{2})/\mathbb{Q}" /> は正規拡大である。元 <InlineMath math="\alpha = a + b\sqrt{2}" />（<InlineMath math="b \neq 0" />）の最小多項式は <InlineMath math="(x - a)^2 - 2b^2" /> で、その根 <InlineMath math="a \pm b\sqrt{2}" /> はどちらも <InlineMath math="\mathbb{Q}(\sqrt{2})" /> に属する（<InlineMath math="b = 0" /> なら最小多項式は 1 次）。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}" /> は正規拡大でない。既約多項式 <InlineMath math="x^3 - 2" /> は根 <InlineMath math="\sqrt[3]{2}" /> をもつが、他の根 <InlineMath math="\omega\sqrt[3]{2}" />、<InlineMath math="\omega^2\sqrt[3]{2}" /> は実数でないので <InlineMath math="\mathbb{Q}(\sqrt[3]{2}) \subset \mathbb{R}" /> に属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義は「すべての既約多項式」について述べていて、直接確かめるのは大変です。有限次拡大の場合には、1 つの多項式の分解体であるかどうかで判定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (正規性の判定)">
                <p>有限次拡大 <InlineMath math="K/F" /> が正規拡大であることと、<InlineMath math="K" /> がある多項式 <InlineMath math="f \in F[x]" /> の <InlineMath math="F" /> 上の分解体であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（<InlineMath math="\Rightarrow" />）<InlineMath math="K" /> の <InlineMath math="F" /> 上の基底 <InlineMath math="\alpha_1, \ldots, \alpha_r" /> をとり、<InlineMath math="\displaystyle f = \prod_i \mathrm{min}_F(\alpha_i)" /> とする。各 <InlineMath math="\mathrm{min}_F(\alpha_i)" /> は既約で <InlineMath math="K" /> に根 <InlineMath math="\alpha_i" /> をもつので、正規性より <InlineMath math="K" /> で 1 次式の積に分解する。よって <InlineMath math="f" /> は <InlineMath math="K" /> で分解し、<InlineMath math="K = F(\alpha_1, \ldots, \alpha_r)" /> は <InlineMath math="f" /> の根で生成されるので、<InlineMath math="K" /> は <InlineMath math="f" /> の分解体である。</p>
                <p className="mt-2">（<InlineMath math="\Leftarrow" />）<InlineMath math="K" /> を <InlineMath math="f" /> の分解体とする。既約な <InlineMath math="p \in F[x]" /> が根 <InlineMath math="\alpha \in K" /> をもつとし、<InlineMath math="p" /> の <InlineMath math="K" /> 上の分解体 <InlineMath math="L" /> をとる。<InlineMath math="p" /> の任意の根 <InlineMath math="\beta \in L" /> が <InlineMath math="K" /> に属することを示せばよい。</p>
                <p className="mt-2">Lemma 3.1-1（<InlineMath math="\sigma = \mathrm{id}" />）より、<InlineMath math="F" /> 上の同型 <InlineMath math="\sigma_1 : F(\alpha) \to F(\beta)" />、<InlineMath math="\alpha \mapsto \beta" /> がある。<InlineMath math="K" /> は <InlineMath math="f" /> の <InlineMath math="F(\alpha)" /> 上の分解体であり、<InlineMath math="K(\beta)" /> は <InlineMath math="f = \sigma_1 f" /> の <InlineMath math="F(\beta)" /> 上の分解体である（<InlineMath math="K(\beta) = F(\beta)(f \text{ の根})" /> だから）。Theorem 3.1-2 (1) より <InlineMath math="\sigma_1" /> は同型 <InlineMath math="K \to K(\beta)" /> に延長され、特に <InlineMath math="[K : F(\alpha)] = [K(\beta) : F(\beta)]" /> である。<InlineMath math="[F(\alpha) : F] = [F(\beta) : F] = \deg p" /> と合わせて、連鎖律より</p>
                <BlockMath math="[K : F] = [K(\beta) : F]" />
                <p>である。<InlineMath math="K \subset K(\beta)" /> なので、Corollary 1.1-1 (2) より <InlineMath math="K(\beta) = K" />、すなわち <InlineMath math="\beta \in K" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この判定法により、分解体として作った体はすべて正規拡大です。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (分解体は正規拡大)">
                <p>(1) <InlineMath math="\mathbb{Q}(\sqrt[3]{2}, \omega)" /> は <InlineMath math="x^3 - 2" /> の分解体（Example 3.1-1）なので、<InlineMath math="\mathbb{Q}" /> 上の正規拡大である。たとえば <InlineMath math="\sqrt[3]{2} + \omega" /> の共役もすべてこの体に入る。</p>
                <p className="mt-2">(2) Example 1.3-4 の <InlineMath math="\mathbb{F}_4 = \mathbb{F}_2(\omega)" /> は、<InlineMath math="x^2 + x + 1 = (x - \omega)(x - \omega^2)" /> の分解体なので、<InlineMath math="\mathbb{F}_2" /> 上の正規拡大である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Q}(\sqrt{2}, \sqrt{3})" /> は <InlineMath math="(x^2 - 2)(x^2 - 3)" /> の分解体なので正規拡大である。したがって <InlineMath math="\mathrm{min}_\mathbb{Q}(\sqrt{2} + \sqrt{3}) = x^4 - 10x^2 + 1" /> の 4 つの根 <InlineMath math="\pm\sqrt{2} \pm \sqrt{3}" /> はすべてこの体に入る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規拡大の性質</h2>

            <p className="leading-relaxed">
                正規拡大の基本的な性質を 2 つ挙げます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (正規拡大の基本性質)">
                <p>(1) <InlineMath math="[K : F] = 2" /> なら、<InlineMath math="K/F" /> は正規拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="K/F" /> が正規拡大で <InlineMath math="E" /> がその中間体なら、<InlineMath math="K/E" /> は正規拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="K/F" /> は有限次なので代数拡大である。既約な <InlineMath math="p \in F[x]" /> が根 <InlineMath math="\alpha \in K" /> をもつとする。<InlineMath math="p" /> を定数倍して <InlineMath math="\mathrm{min}_F(\alpha)" /> とすると、その次数 <InlineMath math="[F(\alpha) : F]" /> は <InlineMath math="2" /> の約数である。1 次なら明らかに分解する。2 次なら <InlineMath math="p = x^2 + bx + c" /> と書け、もう 1 つの根は <InlineMath math="-b - \alpha \in K" /> なので、<InlineMath math="p = (x - \alpha)(x + b + \alpha)" /> と <InlineMath math="K" /> で分解する。</p>
                <p className="mt-2">(2) <InlineMath math="K/E" /> は代数拡大である。既約な <InlineMath math="q \in E[x]" /> が根 <InlineMath math="\alpha \in K" /> をもつとする。<InlineMath math="m = \mathrm{min}_F(\alpha) \in E[x]" /> は <InlineMath math="\alpha" /> を根にもつので、Theorem 1.3-1 (2)（基礎体 <InlineMath math="E" />）より <InlineMath math="q \mid m" /> である。<InlineMath math="K/F" /> は正規なので <InlineMath math="m" /> は <InlineMath math="K" /> で 1 次式の積に分解し、その約数 <InlineMath math="q" /> も分解する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) とは対照的に、正規性は推移的ではありません。2 次拡大を 2 回重ねた例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (正規性は推移的でない)">
                <p><InlineMath math="\theta = \sqrt[4]{2}" /> とし、塔 <InlineMath math="\mathbb{Q} \subset \mathbb{Q}(\sqrt{2}) \subset \mathbb{Q}(\theta)" /> を考える（<InlineMath math="\theta^2 = \sqrt{2}" />）。<InlineMath math="x^4 - 2" /> はアイゼンシュタインの判定法で既約なので <InlineMath math="[\mathbb{Q}(\theta) : \mathbb{Q}] = 4" /> であり、連鎖律より各段の次数はともに 2 である。Proposition 3.2-1 (1) より、<InlineMath math="\mathbb{Q}(\sqrt{2})/\mathbb{Q}" /> と <InlineMath math="\mathbb{Q}(\theta)/\mathbb{Q}(\sqrt{2})" /> はともに正規拡大である。</p>
                <p className="mt-2">しかし <InlineMath math="\mathbb{Q}(\theta)/\mathbb{Q}" /> は正規拡大でない。既約多項式 <InlineMath math="x^4 - 2" /> は根 <InlineMath math="\theta" /> をもつが、根 <InlineMath math="i\theta" /> は実数でなく、<InlineMath math="\mathbb{Q}(\theta) \subset \mathbb{R}" /> に属さないからである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正規でない拡大は、少し大きくすれば正規拡大にできます。
            </p>

            <ContentBox type="remark" title="正規閉包">
                <p>有限次拡大 <InlineMath math="K/F" /> に対し、<InlineMath math="K = F(\alpha_1, \ldots, \alpha_r)" /> と書いて、<InlineMath math="\displaystyle \prod_i \mathrm{min}_F(\alpha_i)" /> の <InlineMath math="K" /> 上の分解体 <InlineMath math="N" /> を作ると、<InlineMath math="N" /> は <InlineMath math="F" /> 上の分解体でもあるので <InlineMath math="N/F" /> は正規拡大です。これは <InlineMath math="K" /> を含む最小の正規拡大であり、<InlineMath math="K/F" /> の<b>正規閉包（normal closure）</b>と呼ばれます。たとえば <InlineMath math="\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}" /> の正規閉包は <InlineMath math="\mathbb{Q}(\sqrt[3]{2}, \omega)" />、<InlineMath math="\mathbb{Q}(\sqrt[4]{2})/\mathbb{Q}" /> の正規閉包は <InlineMath math="\mathbb{Q}(\sqrt[4]{2}, i)" /> です。正規閉包の一般論は 4-11 体論II で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="F[x]" /> の既約多項式が <InlineMath math="K" /> に根を 1 つもてば <InlineMath math="K" /> で完全に分解するとき、<InlineMath math="K/F" /> を正規拡大という。</li>
                    <li>有限次拡大が正規であることは、ある多項式の分解体であることと同値である。</li>
                    <li>次数 2 の拡大は正規であり、正規拡大 <InlineMath math="K/F" /> の中間体 <InlineMath math="E" /> について <InlineMath math="K/E" /> は正規である。</li>
                    <li>正規性は推移的でない（<InlineMath math="\mathbb{Q} \subset \mathbb{Q}(\sqrt{2}) \subset \mathbb{Q}(\sqrt[4]{2})" />）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
