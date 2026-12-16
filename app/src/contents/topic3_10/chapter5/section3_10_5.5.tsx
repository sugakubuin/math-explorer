import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GaloisTheoryExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節では、ガロアの基本定理を具体的な拡大に当てはめて、中間体をすべて求める計算を行います。まず、ガロア群が根の上に推移的に作用することと既約性の関係を示します。次に、ガロア群が位数 8 の二面体群になる <InlineMath math="x^4 - 2" /> の分解体を詳しく調べ、最後に有限体と円分体の例を見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガロア群の根への作用</h2>

            <p className="leading-relaxed">
                ガロア群は多項式の根を置換します（Proposition 5.1-1）。この作用の軌道は、多項式の既約因子と対応しています。
            </p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (推移的作用と既約性)">
                <p><InlineMath math="f \in F[x]" /> を重根をもたない多項式、<InlineMath math="K" /> をその分解体とし、<InlineMath math="G = \mathrm{Gal}(K/F)" /> とする。<InlineMath math="G" /> が <InlineMath math="f" /> の根の集合に推移的に作用すること（任意の 2 根 <InlineMath math="\alpha, \beta" /> について <InlineMath math="\sigma(\alpha) = \beta" /> となる <InlineMath math="\sigma \in G" /> があること）と、<InlineMath math="f" /> が <InlineMath math="F" /> 上既約であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> は分離的なので、<InlineMath math="K/F" /> はガロア拡大である（Proposition 5.1-2）。</p>
                <p className="mt-2">（<InlineMath math="\Leftarrow" />）<InlineMath math="f" /> が既約で、<InlineMath math="\alpha, \beta" /> がその根とする。Lemma 3.1-1 より、<InlineMath math="\alpha \mapsto \beta" /> となる <InlineMath math="F" /> 上の同型 <InlineMath math="F(\alpha) \to F(\beta)" /> がある。<InlineMath math="K" /> は <InlineMath math="f" /> の <InlineMath math="F(\alpha)" /> 上の分解体でもあり <InlineMath math="F(\beta)" /> 上の分解体でもあるので、Theorem 3.1-2 (1) よりこの同型は <InlineMath math="K \to K" /> の同型 <InlineMath math="\sigma" /> に延長される。<InlineMath math="\sigma \in G" /> で <InlineMath math="\sigma(\alpha) = \beta" /> である。</p>
                <p className="mt-2">（<InlineMath math="\Rightarrow" />）<InlineMath math="f = gh" />（<InlineMath math="g, h" /> は次数 1 以上）と分解したとする。<InlineMath math="g" /> の根 <InlineMath math="\alpha" /> と <InlineMath math="h" /> の根 <InlineMath math="\beta" /> をとる。<InlineMath math="f" /> は重根をもたないので <InlineMath math="\beta" /> は <InlineMath math="g" /> の根ではない。一方、Proposition 5.1-1 (1) より <InlineMath math="\sigma(\alpha)" /> は常に <InlineMath math="g" /> の根なので、<InlineMath math="\sigma(\alpha) = \beta" /> となる <InlineMath math="\sigma" /> はなく、作用は推移的でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                可約な多項式では、根の集合は既約因子ごとの軌道に分かれます。
            </p>

            <ContentBox type="example" title="Example 5.5-1 (軌道への分解)">
                <p><InlineMath math="f = (x^2 - 2)(x^2 - 3)" /> の分解体は <InlineMath math="K = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> で、ガロア群 <InlineMath math="\{\mathrm{id}, \sigma, \tau, \sigma\tau\}" />（Example 5.1-2）は 4 つの根を</p>
                <BlockMath math="\{\sqrt{2}, -\sqrt{2}\}, \quad \{\sqrt{3}, -\sqrt{3}\}" />
                <p>の 2 つの軌道に分ける。<InlineMath math="\sqrt{2}" /> を <InlineMath math="\sqrt{3}" /> に移す元はないので、作用は推移的でなく、実際 <InlineMath math="f" /> は可約である。一方、既約な <InlineMath math="x^4 - 10x^2 + 1" />（根 <InlineMath math="\pm\sqrt{2} \pm \sqrt{3}" />）の分解体も <InlineMath math="K" /> であり、この 4 根の上では同じ群が推移的に作用する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="x^4 - 2" /> のガロア対応</h2>

            <p className="leading-relaxed">
                ガロア群が位数 8 の二面体群になる、典型的な例を詳しく調べます。
            </p>

            <ContentBox type="example" title={<span>Example 5.5-2 (<InlineMath math="x^4 - 2" /> のガロア群)</span>}>
                <p><InlineMath math="\theta = \sqrt[4]{2} > 0" /> とすると、<InlineMath math="x^4 - 2" /> の根は <InlineMath math="\theta, i\theta, -\theta, -i\theta" /> で、分解体は <InlineMath math="K = \mathbb{Q}(\theta, i)" /> である。<InlineMath math="x^4 - 2" /> はアイゼンシュタインの判定法で既約なので <InlineMath math="[\mathbb{Q}(\theta) : \mathbb{Q}] = 4" /> であり、<InlineMath math="i \notin \mathbb{Q}(\theta) \subset \mathbb{R}" /> より <InlineMath math="[K : \mathbb{Q}(\theta)] = 2" />、よって <InlineMath math="[K : \mathbb{Q}] = 8" /> である。</p>
                <p className="mt-2"><InlineMath math="G = \mathrm{Gal}(K/\mathbb{Q})" /> の元は <InlineMath math="\theta \mapsto i^k\theta" />（4 通り）と <InlineMath math="i \mapsto \pm i" />（2 通り）で決まり、<InlineMath math="|G| = 8" /> なので 8 通りすべてが実現される。</p>
                <BlockMath math="\begin{aligned} r &: \theta \mapsto i\theta, \ i \mapsto i, \\ s &: \theta \mapsto \theta, \ i \mapsto -i \end{aligned}" />
                <p>とおくと、<InlineMath math="r" /> は位数 4、<InlineMath math="s" />（複素共役）は位数 2 で、<InlineMath math="srs(\theta) = sr(\theta) = s(i\theta) = -i\theta = r^{-1}(\theta)" />、<InlineMath math="srs(i) = i" /> より <InlineMath math="srs = r^{-1}" /> である。よって <InlineMath math="G = \langle r, s \rangle" /> は位数 8 の二面体群 <InlineMath math="D_4" /> である。根を <InlineMath math="1 : \theta, 2 : i\theta, 3 : -\theta, 4 : -i\theta" /> と番号付けると、<InlineMath math="r = (1\,2\,3\,4)" />、<InlineMath math="s = (2\,4)" /> であり、正方形の頂点の回転と鏡映にあたる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.5-3 (<InlineMath math="D_4" /> の部分群と中間体)</span>}>
                <p><InlineMath math="D_4" /> の部分群は 10 個ある。それぞれの固定体を、生成元で動かない元を探して求める（次数は Theorem 5.3-1 (3) で確かめる）。</p>
                <p className="mt-2">（位数 2）<InlineMath math="\langle r^2 \rangle \leftrightarrow \mathbb{Q}(\sqrt{2}, i)" />（<InlineMath math="r^2" /> は <InlineMath math="\theta^2 = \sqrt{2}" /> と <InlineMath math="i" /> を固定する）、<InlineMath math="\langle s \rangle \leftrightarrow \mathbb{Q}(\theta)" />、<InlineMath math="\langle r^2 s \rangle \leftrightarrow \mathbb{Q}(i\theta)" />、<InlineMath math="\langle rs \rangle \leftrightarrow \mathbb{Q}((1 + i)\theta)" />、<InlineMath math="\langle r^3 s \rangle \leftrightarrow \mathbb{Q}((1 - i)\theta)" />。たとえば</p>
                <BlockMath math="rs\bigl((1 + i)\theta\bigr) = (1 - i) \cdot i\theta = (1 + i)\theta" />
                <p>である。</p>
                <p className="mt-2">（位数 4）<InlineMath math="\langle r \rangle \leftrightarrow \mathbb{Q}(i)" />、<InlineMath math="\langle r^2, s \rangle \leftrightarrow \mathbb{Q}(\sqrt{2})" />、<InlineMath math="\langle r^2, rs \rangle \leftrightarrow \mathbb{Q}(\sqrt{-2})" />（<InlineMath math="rs(i\sqrt{2}) = (-i)(-\sqrt{2})" /> による）。</p>
                <p className="mt-2">（位数 1 と 8）<InlineMath math="\{\mathrm{id}\} \leftrightarrow K" />、<InlineMath math="G \leftrightarrow \mathbb{Q}" />。</p>
                <p className="mt-2"><InlineMath math="D_4" /> の正規部分群は <InlineMath math="\{\mathrm{id}\}" />、<InlineMath math="\langle r^2 \rangle" />（中心）、位数 4 の 3 つ、<InlineMath math="G" /> である。Theorem 5.4-1 より、<InlineMath math="\mathbb{Q}" /> 上正規な中間体は <InlineMath math="\mathbb{Q}(\sqrt{2}, i)" />、<InlineMath math="\mathbb{Q}(i)" />、<InlineMath math="\mathbb{Q}(\sqrt{2})" />、<InlineMath math="\mathbb{Q}(\sqrt{-2})" /> と <InlineMath math="\mathbb{Q}" />、<InlineMath math="K" /> であり、4 つの 4 次体 <InlineMath math="\mathbb{Q}(\theta)" /> などは正規でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限体と円分体の例</h2>

            <p className="leading-relaxed">
                ガロア群が巡回群になる 2 つの例を見ます。巡回群では部分群が位数ごとにただ 1 つなので、中間体の構造は特に単純です。
            </p>

            <ContentBox type="example" title={<span>Example 5.5-4 (<InlineMath math="\mathbb{F}_{16}/\mathbb{F}_2" />)</span>}>
                <p><InlineMath math="\mathrm{Gal}(\mathbb{F}_{16}/\mathbb{F}_2)" /> は <InlineMath math="\varphi(a) = a^2" /> で生成される位数 4 の巡回群である（Theorem 4.3-2）。部分群は <InlineMath math="\{\mathrm{id}\} \subset \langle \varphi^2 \rangle \subset \langle \varphi \rangle" /> の 3 つで、固定体は</p>
                <BlockMath math="\mathbb{F}_{16} \supset \{a \mid a^4 = a\} = \mathbb{F}_4 \supset \mathbb{F}_2" />
                <p>である。これは Theorem 4.3-1 の部分体の分類と一致する。ガロア群はアーベル群なので、すべての中間体が <InlineMath math="\mathbb{F}_2" /> 上ガロア拡大である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.5-5 (<InlineMath math="\mathbb{Q}(\zeta_5)/\mathbb{Q}" />)</span>}>
                <p><InlineMath math="\zeta = e^{2\pi i/5}" /> は <InlineMath math="\Phi(x) = x^4 + x^3 + x^2 + x + 1" /> の根であり、他の根は <InlineMath math="\zeta^2, \zeta^3, \zeta^4" /> なので、<InlineMath math="K = \mathbb{Q}(\zeta)" /> は <InlineMath math="\Phi" /> の分解体である。<InlineMath math="\Phi(x + 1)" /> はアイゼンシュタインの判定法（素数 5）で既約なので（3-9 環論 の Proposition 8.4-1）、<InlineMath math="[K : \mathbb{Q}] = 4" /> である。ガロア群の元は <InlineMath math="\sigma_a : \zeta \mapsto \zeta^a" />（<InlineMath math="a = 1, 2, 3, 4" />）で、<InlineMath math="\sigma_2" /> を繰り返すと <InlineMath math="\zeta \mapsto \zeta^2 \mapsto \zeta^4 \mapsto \zeta^8 = \zeta^3 \mapsto \zeta^6 = \zeta" /> なので、ガロア群は <InlineMath math="\sigma_2" /> で生成される位数 4 の巡回群である。</p>
                <p className="mt-2">ただ 1 つの位数 2 の部分群 <InlineMath math="\langle \sigma_4 \rangle" /> は複素共役 <InlineMath math="\zeta \mapsto \zeta^{-1}" /> で生成され、その固定体は <InlineMath math="\mathbb{Q}(\zeta + \zeta^{-1})" /> である。<InlineMath math="\zeta + \zeta^{-1} = 2\cos(2\pi/5) = (\sqrt{5} - 1)/2" />（Example 1.4-2）なので、</p>
                <BlockMath math="\mathbb{Q} \subset \mathbb{Q}(\sqrt{5}) \subset \mathbb{Q}(\zeta_5)" />
                <p>が中間体のすべてである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、ガロア群としてどんな群が現れるかという問題に触れておきます。
            </p>

            <ContentBox type="remark" title="逆ガロア問題">
                <p>与えられた有限群 <InlineMath math="G" /> に対して、<InlineMath math="\mathrm{Gal}(K/\mathbb{Q}) \cong G" /> となるガロア拡大 <InlineMath math="K/\mathbb{Q}" /> が存在するか、という問題を逆ガロア問題といいます。対称群 <InlineMath math="S_n" /> や可解群（シャファレヴィッチの定理）では存在が知られていますが、一般の有限群については未解決です。有理関数体 <InlineMath math="\mathbb{C}(t)" /> 上ではすべての有限群がガロア群として現れることが知られており、その証明にはリーマン面の理論が使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>重根のない多項式について、ガロア群が根に推移的に作用することと既約性は同値である。</li>
                    <li><InlineMath math="x^4 - 2" /> の分解体 <InlineMath math="\mathbb{Q}(\sqrt[4]{2}, i)" /> のガロア群は二面体群 <InlineMath math="D_4" /> で、10 個の部分群に 10 個の中間体が対応し、そのうち正規なものは 6 個である。</li>
                    <li><InlineMath math="\mathbb{F}_{16}/\mathbb{F}_2" /> と <InlineMath math="\mathbb{Q}(\zeta_5)/\mathbb{Q}" /> のガロア群は位数 4 の巡回群で、中間体はそれぞれ <InlineMath math="\mathbb{F}_4" /> と <InlineMath math="\mathbb{Q}(\sqrt{5})" /> のみである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
