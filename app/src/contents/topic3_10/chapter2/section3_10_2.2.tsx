import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SeparablePolynomialsAndExtensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §2.1 で、重根の有無が微分との最大公約数で判定できることを見ました。この節では、重根をもたない多項式を分離多項式と呼び、その根になる元からなる拡大を分離拡大として定義します。ガロア理論の基本定理は分離拡大に対して成り立つので、分離性はガロア理論の前提条件の 1 つです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分離多項式</h2>

            <p className="leading-relaxed">
                Theorem 2.1-1 (2) の条件に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (分離多項式)">
                <p><InlineMath math="0" /> でない多項式 <InlineMath math="f \in F[x]" /> が、どの拡大体においても重根をもたないとき、<InlineMath math="f" /> は<b>分離的（separable）</b>である、または<b>分離多項式</b>であるという。Theorem 2.1-1 より、これは <InlineMath math="\gcd(f, f') = 1" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (分離多項式とそうでない多項式)">
                <p>(1) <InlineMath math="x^2 - 2 \in \mathbb{Q}[x]" /> は、<InlineMath math="\tfrac{1}{2}x \cdot (2x) - (x^2 - 2) = 2" /> より <InlineMath math="\gcd(f, f') = 1" /> なので分離的である。</p>
                <p className="mt-2">(2) <InlineMath math="(x - 1)^2 \in \mathbb{Q}[x]" /> は重根 <InlineMath math="1" /> をもつので分離的でない。可約な多項式は、既約因子が分離的でも、同じ因子を 2 回含めば分離的でなくなる。</p>
                <p className="mt-2">(3) <InlineMath math="x^2 + x + 1 \in \mathbb{F}_2[x]" /> は微分が <InlineMath math="2x + 1 = 1" /> なので分離的である。一方 <InlineMath math="x^2 + t \in \mathbb{F}_2(t)[x]" /> は微分が <InlineMath math="2x = 0" /> で、既約（Example 2.1-5 と同じ理由）なので分離的でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                既約多項式に限ると、分離性は標数だけでほとんど決まります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (既約多項式の分離性)">
                <p>(1) 標数 0 の体上の既約多項式はすべて分離的である。</p>
                <p className="mt-2">(2) 標数 <InlineMath math="p" /> の体 <InlineMath math="F" /> 上の既約多項式 <InlineMath math="f" /> が分離的でないことと、ある <InlineMath math="g \in F[x]" /> によって <InlineMath math="f(x) = g(x^p)" /> と書けることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 2.1-1 より、既約な <InlineMath math="f = \sum a_k x^k" /> が分離的でないことは <InlineMath math="f' = 0" />、すなわちすべての <InlineMath math="k" /> で <InlineMath math="k a_k = 0" /> と同値である。</p>
                <p className="mt-2">(1) 標数 0 なら <InlineMath math="k \geq 1" /> で <InlineMath math="k \neq 0" /> なので <InlineMath math="a_k = 0" /> となり、<InlineMath math="f" /> は定数になる。既約多項式は定数でないので、<InlineMath math="f' \neq 0" /> であり、<InlineMath math="f" /> は分離的である。</p>
                <p className="mt-2">(2) 標数 <InlineMath math="p" /> では、<InlineMath math="k a_k = 0" /> は「<InlineMath math="p \mid k" /> または <InlineMath math="a_k = 0" />」と同値である。よって <InlineMath math="f' = 0" /> は、<InlineMath math="p" /> の倍数でない次数の係数がすべて <InlineMath math="0" /> であること、すなわち <InlineMath math="\displaystyle f = \sum_j a_{pj} x^{pj} = g(x^p)" />（<InlineMath math="\displaystyle g = \sum_j a_{pj} x^j" />）と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                命題 (2) の判定法を使った例を見ます。
            </p>

            <ContentBox type="example" title={<span>Example 2.2-2 (標数 <InlineMath math="p" /> の多項式の分離性)</span>}>
                <p>(1) <InlineMath math="F = \mathbb{F}_3(t)" /> 上の <InlineMath math="f = x^6 + t x^3 + t" /> は、素元 <InlineMath math="t" /> についてアイゼンシュタインの判定法の条件（最高次以外の係数が <InlineMath math="t" /> で割り切れ、定数項は <InlineMath math="t^2" /> で割り切れない）を満たすので既約である。<InlineMath math="f = g(x^3)" />（<InlineMath math="g = x^2 + tx + t" />）なので、Proposition 2.2-1 (2) より分離的でない。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{F}_p" /> 上の <InlineMath math="f = x^p - x - 1" /> は <InlineMath math="f' = px^{p-1} - 1 = -1" /> なので <InlineMath math="\gcd(f, f') = 1" /> であり、分離的である。<InlineMath math="f(x) = g(x^p)" /> の形ではないことからもわかる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分離拡大</h2>

            <p className="leading-relaxed">
                元の分離性は、その最小多項式の分離性で定めます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-2 (分離的な元と分離拡大)">
                <p><InlineMath math="K/F" /> を拡大とする。<InlineMath math="F" /> 上代数的な <InlineMath math="\alpha \in K" /> の最小多項式 <InlineMath math="\mathrm{min}_F(\alpha)" /> が分離的であるとき、<InlineMath math="\alpha" /> は <InlineMath math="F" /> 上<b>分離的</b>であるという。代数拡大 <InlineMath math="K/F" /> のすべての元が <InlineMath math="F" /> 上分離的であるとき、<InlineMath math="K/F" /> を<b>分離拡大（separable extension）</b>という。分離的でない代数拡大を<b>非分離拡大</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (分離拡大と非分離拡大)">
                <p>(1) 標数 0 の体上の代数拡大は、Proposition 2.2-1 (1) より最小多項式（既約）がすべて分離的なので、すべて分離拡大である。たとえば <InlineMath math="\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}" /> は分離拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="F = \mathbb{F}_p(t)" /> とし、<InlineMath math="x^p - t" /> の根 <InlineMath math="\beta" />（<InlineMath math="t^{1/p}" /> と書く）を添加した <InlineMath math="K = F(\beta)" /> を考える。Example 2.1-5 より <InlineMath math="\mathrm{min}_F(\beta) = x^p - t" /> は分離的でないので、<InlineMath math="\beta" /> は分離的でなく、<InlineMath math="K/F" /> は非分離拡大である。<InlineMath math="[K : F] = p" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                分離拡大の中間体を考えると、上下どちらの拡大も分離的です。鍵は、基礎体を大きくすると最小多項式が約数に変わることです。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (中間体への遺伝)">
                <p><InlineMath math="K/F" /> を分離拡大とし、<InlineMath math="E" /> をその中間体とする。このとき <InlineMath math="K/E" /> と <InlineMath math="E/F" /> はともに分離拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E/F" /> については、<InlineMath math="E" /> の元は <InlineMath math="K" /> の元として <InlineMath math="F" /> 上分離的なので明らかである。</p>
                <p className="mt-2"><InlineMath math="K/E" /> について、<InlineMath math="\alpha \in K" /> とし、<InlineMath math="m_F = \mathrm{min}_F(\alpha)" />、<InlineMath math="m_E = \mathrm{min}_E(\alpha)" /> とする。<InlineMath math="m_F \in F[x] \subset E[x]" /> は <InlineMath math="\alpha" /> を根にもつので、Theorem 1.3-1 (2)（基礎体 <InlineMath math="E" /> で適用）より <InlineMath math="m_E \mid m_F" /> である。<InlineMath math="m_F" /> はどの拡大体でも重根をもたないので、その約数 <InlineMath math="m_E" /> も重根をもたない。よって <InlineMath math="\alpha" /> は <InlineMath math="E" /> 上分離的であり、<InlineMath math="K/E" /> は代数拡大（<InlineMath math="m_E" /> が零化多項式）かつ分離拡大である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明に現れた「最小多項式が約数に変わる」現象を具体例で見ます。
            </p>

            <ContentBox type="example" title="Example 2.2-4 (基礎体を広げたときの最小多項式)">
                <p>(1) <InlineMath math="E = \mathbb{Q}(\sqrt{2})" /> とする。Example 1.1-4 で見たように <InlineMath math="\sqrt{3} \notin E" /> なので、<InlineMath math="x^2 - 3" /> は <InlineMath math="E" /> に根をもたず <InlineMath math="E" /> 上既約である。よって <InlineMath math="\mathrm{min}_E(\sqrt{3}) = x^2 - 3 = \mathrm{min}_\mathbb{Q}(\sqrt{3})" /> で、<InlineMath math="\sqrt{3}" /> は <InlineMath math="E" /> 上分離的である。</p>
                <p className="mt-2">(2) 一方 <InlineMath math="\alpha = \sqrt{2} + \sqrt{3}" /> については、<InlineMath math="\mathrm{min}_\mathbb{Q}(\alpha) = x^4 - 10x^2 + 1" />（Example 1.3-5）だが、<InlineMath math="E" /> 上では <InlineMath math="(\alpha - \sqrt{2})^2 = 3" /> より</p>
                <BlockMath math="\mathrm{min}_E(\alpha) = x^2 - 2\sqrt{2}\,x - 1" />
                <p>となる（<InlineMath math="E(\alpha) = E(\sqrt{3})" /> は <InlineMath math="E" /> 上 2 次なので、2 次のこの多項式が最小多項式である）。実際 <InlineMath math="x^4 - 10x^2 + 1 = (x^2 - 2\sqrt{2}x - 1)(x^2 + 2\sqrt{2}x - 1)" /> と分解する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 2.2-2 の逆向き、つまり分離性の推移性について注意しておきます。
            </p>

            <ContentBox type="remark" title="分離性の推移性">
                <p><InlineMath math="K/E" /> と <InlineMath math="E/F" /> がともに分離拡大なら <InlineMath math="K/F" /> も分離拡大である、という推移性も成り立ちます。また、分離的な元 <InlineMath math="\alpha_1, \ldots, \alpha_n" /> を添加した <InlineMath math="F(\alpha_1, \ldots, \alpha_n)/F" /> は分離拡大になります。これらの証明には「分離次数」という概念が必要なので、4-11 体論II で扱います。標数 0 や有限体の上ではすべての代数拡大が分離的なので（§2.3）、本コースで扱う例ではこれらの事実を使わずに済みます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>どの拡大体でも重根をもたない多項式を分離多項式といい、<InlineMath math="\gcd(f, f') = 1" /> と同値である。</li>
                    <li>標数 0 では既約多項式はすべて分離的であり、標数 <InlineMath math="p" /> では既約多項式が分離的でないのは <InlineMath math="f(x) = g(x^p)" /> の形のときに限る。</li>
                    <li>最小多項式が分離的な元を分離的な元といい、すべての元が分離的な代数拡大を分離拡大という。</li>
                    <li>分離拡大 <InlineMath math="K/F" /> の中間体 <InlineMath math="E" /> について、<InlineMath math="K/E" /> と <InlineMath math="E/F" /> は分離拡大である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
