import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AlgebraicAndTranscendentalElements() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\sqrt{2}" /> は有理数係数の方程式 <InlineMath math="x^2 - 2 = 0" /> の解ですが、円周率 <InlineMath math="\pi" /> はどんな有理数係数の多項式方程式の解にもならないことが知られています。この節では、多項式の根になるかどうかで拡大体の元を 2 種類に分け、すべての元が多項式の根になる拡大（代数拡大）を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数的元と超越的元</h2>

            <p className="leading-relaxed">
                基礎体 <InlineMath math="F" /> の係数をもつ多項式に代入して <InlineMath math="0" /> になるかどうかで、元を分類します。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (代数的元と超越的元)">
                <p><InlineMath math="K/F" /> を体の拡大とし、<InlineMath math="\alpha \in K" /> とする。<InlineMath math="f(\alpha) = 0" /> となる <InlineMath math="0" /> でない多項式 <InlineMath math="f \in F[x]" /> が存在するとき、<InlineMath math="\alpha" /> は <InlineMath math="F" /> 上<b>代数的（algebraic）</b>であるという。そうでないとき、<InlineMath math="\alpha" /> は <InlineMath math="F" /> 上<b>超越的（transcendental）</b>であるという。</p>
                <p className="mt-2"><InlineMath math="\mathbb{Q}" /> 上代数的な複素数を<b>代数的数（algebraic number）</b>、<InlineMath math="\mathbb{Q}" /> 上超越的な複素数を<b>超越数（transcendental number）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (代数的数と超越数)">
                <p>(1) <InlineMath math="\sqrt{2}" />、<InlineMath math="i" />、<InlineMath math="\sqrt[3]{2}" /> はそれぞれ <InlineMath math="x^2 - 2" />、<InlineMath math="x^2 + 1" />、<InlineMath math="x^3 - 2" /> の根なので代数的数である。有理数 <InlineMath math="a" /> は <InlineMath math="x - a" /> の根なので代数的数である。</p>
                <p className="mt-2">(2) <InlineMath math="\alpha = \sqrt{2} + \sqrt{3}" /> とすると <InlineMath math="\alpha^2 = 5 + 2\sqrt{6}" /> なので <InlineMath math="(\alpha^2 - 5)^2 = 24" />、すなわち</p>
                <BlockMath math="\alpha^4 - 10\alpha^2 + 1 = 0" />
                <p>であり、<InlineMath math="\alpha" /> は代数的数である。</p>
                <p className="mt-2">(3) <InlineMath math="e" /> と <InlineMath math="\pi" /> は超越数であることが知られている（エルミート 1873 年、リンデマン 1882 年）。その証明は解析的で、本コースでは扱わない。</p>
                <p className="mt-2">(4) <InlineMath math="\pi" /> は <InlineMath math="\mathbb{Q}" /> 上超越的だが、<InlineMath math="\mathbb{R}" /> 上では <InlineMath math="x - \pi" /> の根なので代数的である。代数的かどうかは基礎体に依存する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                超越的な元を添加した体は、多項式の不定元を添加した体と区別がつきません。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (超越的元が生成する体)">
                <p><InlineMath math="\alpha \in K" /> が <InlineMath math="F" /> 上超越的なら、代入準同型 <InlineMath math="F[x] \to F[\alpha]" />、<InlineMath math="f \mapsto f(\alpha)" /> は環の同型であり、これは有理関数体からの同型</p>
                <BlockMath math="F(x) \xrightarrow{\ \sim\ } F(\alpha), \quad \frac{f}{g} \mapsto \frac{f(\alpha)}{g(\alpha)}" />
                <p>に延長される。特に <InlineMath math="1, \alpha, \alpha^2, \ldots" /> は <InlineMath math="F" /> 上一次独立で、<InlineMath math="[F(\alpha) : F] = \infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>代入準同型 <InlineMath math="\mathrm{ev}_\alpha" /> は全射で、超越性の定義から核は <InlineMath math="\{0\}" /> なので同型である。<InlineMath math="g \neq 0" /> なら <InlineMath math="g(\alpha) \neq 0" /> は体 <InlineMath math="K" /> の中で可逆なので、商体の普遍性（3-9 環論 の Theorem 4.3-2）により、<InlineMath math="\mathrm{ev}_\alpha" /> は <InlineMath math="f/g \mapsto f(\alpha)g(\alpha)^{-1}" /> という単射準同型 <InlineMath math="F(x) \to K" /> に延長される。その像は <InlineMath math="F" /> と <InlineMath math="\alpha" /> を含む体で、<InlineMath math="F(\alpha)" /> の元だけからなるので、<InlineMath math="F(\alpha)" /> に等しい。</p>
                <p className="mt-2"><InlineMath math="\displaystyle \sum_{k=0}^{n} c_k \alpha^k = 0" />（<InlineMath math="c_k \in F" />）なら、<InlineMath math="\alpha" /> は多項式 <InlineMath math="\sum c_k x^k" /> の根なので、超越性からこの多項式は <InlineMath math="0" />、すなわち全係数が <InlineMath math="0" /> である。よって <InlineMath math="1, \alpha, \alpha^2, \ldots" /> は一次独立で、<InlineMath math="[F(\alpha) : F] = \infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題を <InlineMath math="\pi" /> に当てはめます。
            </p>

            <ContentBox type="example" title={<span>Example 1.2-2 (<InlineMath math="\mathbb{Q}(\pi)" /> の構造)</span>}>
                <p><InlineMath math="\pi" /> は超越数なので、Proposition 1.2-1 より <InlineMath math="\mathbb{Q}(\pi) \cong \mathbb{Q}(x)" /> であり、<InlineMath math="\mathbb{Q}(\pi)" /> の元は <InlineMath math="\pi" /> の有理式としてただ一通りに書ける。たとえば <InlineMath math="\pi^2 + 1" /> と <InlineMath math="2\pi" /> はどちらも <InlineMath math="\mathbb{Q}(\pi)" /> の元で、等式 <InlineMath math="\pi^2 + 1 = 2\pi" /> は <InlineMath math="x^2 + 1 = 2x" /> が多項式として成り立たないので成り立たない（実際 <InlineMath math="(\pi - 1)^2 \neq 0" />）。また、<InlineMath math="[\mathbb{Q}(\pi) : \mathbb{Q}] = \infty" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="e" /> や <InlineMath math="\pi" /> の超越性の証明は難しいのですが、超越数が「存在する」ことだけなら、濃度の比較で簡単に示せます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (代数的数の可算性)">
                <p>代数的数全体の集合は可算集合である。特に、超越数は存在し、しかも非可算個ある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>代数的数は、分母を払うと整数係数の <InlineMath math="0" /> でない多項式の根になる。次数 <InlineMath math="n" /> の整数係数多項式は係数の組 <InlineMath math="(a_0, \ldots, a_n) \in \mathbb{Z}^{n+1}" /> で決まるので可算個であり、<InlineMath math="n" /> について合併しても可算個である。<InlineMath math="0" /> でない多項式の根は高々次数個（3-9 環論 の Corollary 4.2-1）なので、代数的数全体は可算集合の可算個の合併に含まれ、可算である。</p>
                <p className="mt-2"><InlineMath math="\mathbb{C}" /> は非可算なので、その補集合である超越数全体は空でなく、非可算である（可算集合 2 つの合併は可算だからである）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                超越的な元は数に限りません。有理関数体の不定元は、もっとも基本的な超越的元です。
            </p>

            <ContentBox type="example" title="Example 1.2-3 (有理関数体の元)">
                <p><InlineMath math="F(t)" /> を体 <InlineMath math="F" /> 上の有理関数体とする。</p>
                <p className="mt-2">(1) <InlineMath math="t" /> は <InlineMath math="F" /> 上超越的である。<InlineMath math="f(t) = 0" /> は <InlineMath math="f" /> が零多項式であることを意味するからである。</p>
                <p className="mt-2">(2) <InlineMath math="t^2" /> も <InlineMath math="F" /> 上超越的である。<InlineMath math="f(t^2) = 0" /> なら、<InlineMath math="f(t^2)" /> の <InlineMath math="t^{2k}" /> の係数は <InlineMath math="f" /> の <InlineMath math="x^k" /> の係数に等しいので、<InlineMath math="f = 0" /> である。</p>
                <p className="mt-2">(3) 一方 <InlineMath math="t" /> は <InlineMath math="F(t^2)" /> 上では <InlineMath math="x^2 - t^2 \in F(t^2)[x]" /> の根なので、<InlineMath math="F(t^2)" /> 上代数的である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数拡大</h2>

            <p className="leading-relaxed">
                すべての元が代数的であるような拡大を考えます。ガロア理論で扱うのは主にこの種類の拡大です。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (代数拡大)">
                <p>体の拡大 <InlineMath math="K/F" /> で、<InlineMath math="K" /> のすべての元が <InlineMath math="F" /> 上代数的であるものを<b>代数拡大（algebraic extension）</b>という。そうでない拡大を<b>超越拡大</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (代数拡大と超越拡大)">
                <p>(1) <InlineMath math="\mathbb{C}/\mathbb{R}" /> は代数拡大である。実際、<InlineMath math="z = a + bi" /> は</p>
                <BlockMath math="(x - z)(x - \bar{z}) = x^2 - 2a x + (a^2 + b^2)" />
                <p>という実数係数の多項式の根である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{R}/\mathbb{Q}" /> は超越数 <InlineMath math="\pi" /> を含むので代数拡大でない。Proposition 1.2-2 によれば、<InlineMath math="\mathbb{R}" /> の「ほとんどすべて」の元が <InlineMath math="\mathbb{Q}" /> 上超越的である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                有限次の拡大は自動的に代数拡大になります。証明は、有限次元のベクトル空間の中では元の冪が一次従属になる、という線形代数の議論です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (有限次拡大は代数拡大)">
                <p><InlineMath math="[K : F] = n < \infty" /> なら、<InlineMath math="K" /> の各元 <InlineMath math="\alpha" /> は、次数 <InlineMath math="n" /> 以下の <InlineMath math="0" /> でない多項式 <InlineMath math="f \in F[x]" /> の根である。特に <InlineMath math="K/F" /> は代数拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n + 1" /> 個の元 <InlineMath math="1, \alpha, \alpha^2, \ldots, \alpha^n" /> は <InlineMath math="n" /> 次元の <InlineMath math="F" />-ベクトル空間 <InlineMath math="K" /> の元なので、一次従属である。すなわち、すべては <InlineMath math="0" /> でない <InlineMath math="c_0, \ldots, c_n \in F" /> で</p>
                <BlockMath math="c_0 + c_1\alpha + \cdots + c_n\alpha^n = 0" />
                <p>となるものがある。<InlineMath math="\displaystyle f(x) = \sum_{k=0}^{n} c_k x^k" /> は次数 <InlineMath math="n" /> 以下の <InlineMath math="0" /> でない多項式で、<InlineMath math="f(\alpha) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の方法は、具体的な元の零化多項式を求める計算手順にもなっています。
            </p>

            <ContentBox type="example" title={<span>Example 1.2-5 (<InlineMath math="\sqrt{2} + \sqrt{6}" /> の零化多項式)</span>}>
                <p><InlineMath math="K = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> は <InlineMath math="[K : \mathbb{Q}] = 4" />（Example 1.1-4）なので、Theorem 1.2-1 より <InlineMath math="\beta = \sqrt{2} + \sqrt{6}" /> は次数 4 以下の多項式の根である。実際、</p>
                <BlockMath math="\beta^2 = 8 + 2\sqrt{12} = 8 + 4\sqrt{3}" />
                <p>なので <InlineMath math="(\beta^2 - 8)^2 = 48" />、すなわち <InlineMath math="\beta^4 - 16\beta^2 + 16 = 0" /> である。基底 <InlineMath math="\{1, \sqrt{2}, \sqrt{3}, \sqrt{6}\}" /> に関する座標で書くと、<InlineMath math="1, \beta^2, \beta^4" /> はそれぞれ <InlineMath math="(1, 0, 0, 0)" />、<InlineMath math="(8, 0, 4, 0)" />、<InlineMath math="(112, 0, 64, 0)" /> であり、<InlineMath math="(112, 0, 64, 0) = 16(8, 0, 4, 0) - 16(1, 0, 0, 0)" /> という一次関係が上の式に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 1.2-1 の逆、つまり「代数拡大は有限次か」という問いには否定的な答えがあります。
            </p>

            <ContentBox type="remark" title="無限次の代数拡大">
                <p>代数拡大は有限次とは限りません。代数的数全体の集合を <InlineMath math="\overline{\mathbb{Q}}" /> と書くと、§1.3 で示すように <InlineMath math="\overline{\mathbb{Q}}" /> は <InlineMath math="\mathbb{C}" /> の部分体であり、<InlineMath math="\overline{\mathbb{Q}}/\mathbb{Q}" /> は定義から代数拡大です。一方、すべての <InlineMath math="n" /> について <InlineMath math="\sqrt[n]{2} \in \overline{\mathbb{Q}}" /> であり、§1.3 で見るように <InlineMath math="[\mathbb{Q}(\sqrt[n]{2}) : \mathbb{Q}] = n" /> なので、連鎖律から <InlineMath math="[\overline{\mathbb{Q}} : \mathbb{Q}] = \infty" /> です。<InlineMath math="\overline{\mathbb{Q}}" /> は §3.3 で扱う代数閉包の典型例です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="F[x]" /> の <InlineMath math="0" /> でない多項式の根になる元を代数的、そうでない元を超越的という。</li>
                    <li>超越的な <InlineMath math="\alpha" /> については <InlineMath math="F(\alpha) \cong F(x)" /> であり、<InlineMath math="[F(\alpha) : F] = \infty" /> である。</li>
                    <li>代数的数全体は可算なので、超越数は非可算個存在する。</li>
                    <li>有限次拡大は代数拡大である。逆は成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
