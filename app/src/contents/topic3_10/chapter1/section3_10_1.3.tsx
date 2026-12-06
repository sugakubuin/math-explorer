import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MinimalPolynomial() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                代数的な元 <InlineMath math="\alpha" /> を根にもつ多項式は無数にあります（1 つあれば、その倍数はすべてそうです）。その中で次数が最も低いものが最小多項式で、<InlineMath math="\alpha" /> を添加した体 <InlineMath math="F(\alpha)" /> の構造を完全に決めます。この節では、最小多項式の性質を 3-9 環論の多項式環の理論から導き、単拡大を剰余環として記述します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小多項式の定義と特徴づけ</h2>

            <p className="leading-relaxed">
                <InlineMath math="\alpha" /> を根にもつモニック多項式の中で、次数が最小のものを考えます。そのようなものは 1 つしかありません。次数最小のものが 2 つあれば、その差は <InlineMath math="\alpha" /> を根にもつより低い次数の多項式になるからです（最高次係数で割ればモニックになります）。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (最小多項式)">
                <p><InlineMath math="K/F" /> を体の拡大とし、<InlineMath math="\alpha \in K" /> を <InlineMath math="F" /> 上代数的な元とする。<InlineMath math="\alpha" /> を根にもつ <InlineMath math="F[x]" /> のモニック多項式のうち、次数が最小のものを <InlineMath math="\alpha" /> の <InlineMath math="F" /> 上の<b>最小多項式（minimal polynomial）</b>といい、<InlineMath math="\mathrm{min}_F(\alpha)" />、<InlineMath math="\mathrm{min}_{\alpha, F}(x)" />、<InlineMath math="\mathrm{Irr}(\alpha, F)" /> などと書く。その次数を <InlineMath math="\alpha" /> の <InlineMath math="F" /> 上の次数という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (最小多項式と基礎体)">
                <p>(1) <InlineMath math="\sqrt{2}" /> は <InlineMath math="x^2 - 2" /> の根で、有理数ではないので 1 次のモニック多項式 <InlineMath math="x - a" />（<InlineMath math="a \in \mathbb{Q}" />）の根ではない。よって <InlineMath math="\mathrm{min}_\mathbb{Q}(\sqrt{2}) = x^2 - 2" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="i" /> の最小多項式は、同じ理由で <InlineMath math="\mathbb{Q}" /> 上でも <InlineMath math="\mathbb{R}" /> 上でも <InlineMath math="x^2 + 1" /> だが、<InlineMath math="\mathbb{C}" /> 上では <InlineMath math="x - i" /> である。最小多項式は基礎体によって変わる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最小多項式は、<InlineMath math="\alpha" /> を根にもつ多項式全体を「生成」しています。これは <InlineMath math="F[x]" /> で割り算ができることの帰結です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (最小多項式の特徴づけ)">
                <p><InlineMath math="\alpha" /> を <InlineMath math="F" /> 上代数的な元とし、<InlineMath math="m = \mathrm{min}_F(\alpha)" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="m" /> は <InlineMath math="F" /> 上既約である。</p>
                <p className="mt-2">(2) <InlineMath math="f \in F[x]" /> について、<InlineMath math="f(\alpha) = 0 \iff m \mid f" /> である。すなわち、代入準同型 <InlineMath math="\mathrm{ev}_\alpha : F[x] \to K" /> の核は主イデアル <InlineMath math="(m)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\alpha" /> を根にもつモニックな既約多項式は <InlineMath math="m" /> だけである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) <InlineMath math="m \mid f" /> なら <InlineMath math="f(\alpha) = 0" /> は明らかである。逆に <InlineMath math="f(\alpha) = 0" /> とし、除法の原理（3-9 環論 Theorem 4.1-2）で <InlineMath math="f = qm + r" />（<InlineMath math="r = 0" /> または <InlineMath math="\deg r < \deg m" />）と書く。代入すると <InlineMath math="r(\alpha) = f(\alpha) - q(\alpha)m(\alpha) = 0" /> である。<InlineMath math="r \neq 0" /> なら、<InlineMath math="r" /> を最高次係数で割ったものは <InlineMath math="\alpha" /> を根にもつ <InlineMath math="m" /> より低い次数のモニック多項式になり、最小性に反する。よって <InlineMath math="r = 0" /> で <InlineMath math="m \mid f" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="m = gh" />（<InlineMath math="g, h \in F[x]" />、ともに次数 1 以上）と分解したとする。<InlineMath math="0 = m(\alpha) = g(\alpha)h(\alpha)" /> で <InlineMath math="K" /> は体なので、<InlineMath math="g(\alpha) = 0" /> または <InlineMath math="h(\alpha) = 0" /> である。いずれも次数が <InlineMath math="\deg m" /> より小さいので、(2) で <InlineMath math="m" /> の倍数でなければならないことに反する。また <InlineMath math="\deg m \geq 1" /> なので、<InlineMath math="m" /> は既約である。</p>
                <p className="mt-2">(3) <InlineMath math="p" /> をモニックな既約多項式で <InlineMath math="p(\alpha) = 0" /> とする。(2) より <InlineMath math="m \mid p" /> であり、<InlineMath math="p" /> は既約で <InlineMath math="\deg m \geq 1" /> なので、<InlineMath math="p = cm" />（<InlineMath math="c \in F^\times" />）である。両方モニックなので <InlineMath math="c = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (3) により、最小多項式を求めるには「<InlineMath math="\alpha" /> を根にもつモニック多項式を 1 つ見つけ、それが既約であることを示す」だけで十分です。既約性の判定には 3-9 環論の判定法が使えます。
            </p>

            <ContentBox type="example" title="Example 1.3-2 (既約性による最小多項式の決定)">
                <p>(1) <InlineMath math="x^3 - 2" /> は素数 <InlineMath math="2" /> についてのアイゼンシュタインの判定法（3-9 環論 Theorem 8.4-1）で <InlineMath math="\mathbb{Q}" /> 上既約なので、<InlineMath math="\mathrm{min}_\mathbb{Q}(\sqrt[3]{2}) = x^3 - 2" /> である。同様に、任意の <InlineMath math="n \geq 1" /> で <InlineMath math="\mathrm{min}_\mathbb{Q}(\sqrt[n]{2}) = x^n - 2" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\omega = e^{2\pi i/3} = (-1 + \sqrt{-3})/2" /> は <InlineMath math="x^3 - 1" /> の根だが、<InlineMath math="x^3 - 1 = (x - 1)(x^2 + x + 1)" /> は既約でない。<InlineMath math="\omega \neq 1" /> より <InlineMath math="\omega^2 + \omega + 1 = 0" /> であり、<InlineMath math="x^2 + x + 1" /> は実根をもたないので <InlineMath math="\mathbb{Q}" /> 上既約である（2 次式が可約なら 1 次因子、すなわち有理根をもつ）。よって <InlineMath math="\mathrm{min}_\mathbb{Q}(\omega) = x^2 + x + 1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単拡大の構造</h2>

            <p className="leading-relaxed">
                最小多項式がわかると、単拡大 <InlineMath math="F(\alpha)" /> は多項式環の剰余環として完全に記述できます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (単拡大の構造)">
                <p><InlineMath math="\alpha" /> を <InlineMath math="F" /> 上代数的な元とし、<InlineMath math="m = \mathrm{min}_F(\alpha)" />、<InlineMath math="n = \deg m" /> とする。</p>
                <p className="mt-2">(1) 代入準同型は同型 <InlineMath math="F[x]/(m) \cong F[\alpha]" /> を誘導し、<InlineMath math="F[\alpha] = F(\alpha)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="1, \alpha, \ldots, \alpha^{n-1}" /> は <InlineMath math="F(\alpha)" /> の <InlineMath math="F" /> 上の基底であり、特に</p>
                <BlockMath math="[F(\alpha) : F] = \deg \mathrm{min}_F(\alpha)" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\mathrm{ev}_\alpha : F[x] \to K" /> の像は <InlineMath math="F[\alpha]" /> で、核は Theorem 1.3-1 (2) より <InlineMath math="(m)" /> である。第一同型定理（3-9 環論 Theorem 2.4-1）より <InlineMath math="F[x]/(m) \cong F[\alpha]" /> である。<InlineMath math="m" /> は既約で <InlineMath math="F[x]" /> は PID なので、<InlineMath math="(m)" /> は極大イデアルであり（3-9 環論 Corollary 6.3-1）、<InlineMath math="F[\alpha]" /> は体である。<InlineMath math="F(\alpha)" /> は <InlineMath math="F" /> と <InlineMath math="\alpha" /> を含む最小の体なので <InlineMath math="F(\alpha) \subset F[\alpha]" />、逆の包含は明らかなので <InlineMath math="F[\alpha] = F(\alpha)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="F[\alpha]" /> の元は <InlineMath math="f(\alpha)" />（<InlineMath math="f \in F[x]" />）と書ける。<InlineMath math="f = qm + r" />（<InlineMath math="\deg r < n" />）と割ると <InlineMath math="f(\alpha) = r(\alpha)" /> なので、<InlineMath math="1, \alpha, \ldots, \alpha^{n-1}" /> は <InlineMath math="F(\alpha)" /> を生成する。また <InlineMath math="\displaystyle \sum_{k=0}^{n-1} c_k \alpha^k = 0" /> なら、多項式 <InlineMath math="\sum c_k x^k" /> は次数 <InlineMath math="n" /> 未満で <InlineMath math="m" /> の倍数なので <InlineMath math="0" /> であり、一次独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (1) により、<InlineMath math="F(\alpha)" /> での逆元は多項式の計算で求められます。<InlineMath math="g(\alpha) \neq 0" /> なら <InlineMath math="\gcd(g, m) = 1" /> なので、ベズーの等式 <InlineMath math="ug + vm = 1" /> から <InlineMath math="g(\alpha)^{-1} = u(\alpha)" /> となります。
            </p>

            <ContentBox type="example" title={<span>Example 1.3-3 (<InlineMath math="\mathbb{Q}(\sqrt[3]{2})" /> での逆元)</span>}>
                <p><InlineMath math="\theta = \sqrt[3]{2}" /> とすると、Theorem 1.3-2 より <InlineMath math="\mathbb{Q}(\theta) = \{a + b\theta + c\theta^2 \mid a, b, c \in \mathbb{Q}\}" /> で、<InlineMath math="[\mathbb{Q}(\theta) : \mathbb{Q}] = 3" /> である。<InlineMath math="1 + \theta" /> の逆元を求める。恒等式 <InlineMath math="x^3 + 1 = (x + 1)(x^2 - x + 1)" /> に <InlineMath math="x = \theta" /> を代入すると <InlineMath math="3 = (1 + \theta)(\theta^2 - \theta + 1)" /> なので、</p>
                <BlockMath math="(1 + \sqrt[3]{2})^{-1} = \frac{1 - \sqrt[3]{2} + \sqrt[3]{4}}{3}" />
                <p>である。これは <InlineMath math="(1 + x) \cdot \frac{1}{3}(x^2 - x + 1) - \frac{1}{3}(x^3 - 2) = 1" /> というベズーの等式に対応している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでは、すでに大きな体 <InlineMath math="K" /> があり、その中の元 <InlineMath math="\alpha" /> を考えていました。逆に、既約多項式が与えられれば、その根を含む体を剰余環として作ることができます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (クロネッカーの構成)">
                <p><InlineMath math="p \in F[x]" /> を既約多項式とし、<InlineMath math="K = F[x]/(p)" /> とおく。このとき <InlineMath math="K" /> は体であり、<InlineMath math="a \mapsto a + (p)" /> により <InlineMath math="F" /> を <InlineMath math="K" /> の部分体とみなせる。<InlineMath math="x" /> の剰余類 <InlineMath math="\bar{x} = x + (p)" /> は <InlineMath math="p" /> の根であり、<InlineMath math="K = F(\bar{x})" />、<InlineMath math="[K : F] = \deg p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F[x]" /> は PID で <InlineMath math="p" /> は既約なので、<InlineMath math="(p)" /> は極大イデアルであり、<InlineMath math="K" /> は体である（3-9 環論 Corollary 6.3-1）。環準同型 <InlineMath math="F \to K" />、<InlineMath math="a \mapsto a + (p)" /> は、体からの準同型で <InlineMath math="1 \mapsto 1 \neq 0" /> なので単射である（核は <InlineMath math="F" /> のイデアルで <InlineMath math="F" /> 全体ではないから <InlineMath math="\{0\}" />）。<InlineMath math="p = \sum c_k x^k" /> とすると、剰余環の演算の定義から</p>
                <BlockMath math="p(\bar{x}) = \sum c_k \bar{x}^k = \overline{\textstyle\sum c_k x^k} = \bar{p} = 0" />
                <p>である。<InlineMath math="K" /> の元は <InlineMath math="\bar{f} = f(\bar{x})" /> と書けるので <InlineMath math="K = F[\bar{x}] = F(\bar{x})" /> である。<InlineMath math="p" /> を最高次係数で割ったものは <InlineMath math="\bar{x}" /> を根にもつモニック既約多項式なので、Theorem 1.3-1 (3) より <InlineMath math="\bar{x}" /> の最小多項式であり、Theorem 1.3-2 より <InlineMath math="[K : F] = \deg p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この構成は、複素数体や有限体を「作る」方法を与えます。
            </p>

            <ContentBox type="example" title="Example 1.3-4 (クロネッカーの構成の例)">
                <p>(1) <InlineMath math="x^2 + 1" /> は <InlineMath math="\mathbb{R}" /> 上既約なので、<InlineMath math="\mathbb{R}[x]/(x^2 + 1)" /> は <InlineMath math="\mathbb{R}" /> の 2 次拡大体で、<InlineMath math="\bar{x}^2 = -1" /> である。<InlineMath math="a + b\bar{x} \mapsto a + bi" /> は <InlineMath math="\mathbb{C}" /> との同型を与える。</p>
                <p className="mt-2">(2) <InlineMath math="x^2 + x + 1 \in \mathbb{F}_2[x]" /> は <InlineMath math="\mathbb{F}_2 = \{0, 1\}" /> に根をもたない（<InlineMath math="0 \mapsto 1" />、<InlineMath math="1 \mapsto 1" />）ので既約である。<InlineMath math="\mathbb{F}_2[x]/(x^2 + x + 1)" /> は <InlineMath math="\{0, 1, \omega, \omega + 1\}" />（<InlineMath math="\omega = \bar{x}" />）の 4 元からなる体で、<InlineMath math="\omega^2 = \omega + 1" /> である。たとえば <InlineMath math="\omega(\omega + 1) = \omega^2 + \omega = 1" /> なので <InlineMath math="\omega^{-1} = \omega + 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 1.3-2 と連鎖律を組み合わせると、代数的な元をいくつ添加しても有限次拡大になることがわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (有限生成な代数拡大)">
                <p>(1) <InlineMath math="\alpha_1, \ldots, \alpha_n \in K" /> が <InlineMath math="F" /> 上代数的なら、<InlineMath math="[F(\alpha_1, \ldots, \alpha_n) : F] < \infty" /> であり、特に <InlineMath math="F(\alpha_1, \ldots, \alpha_n)/F" /> は代数拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="K" /> の元で <InlineMath math="F" /> 上代数的なもの全体は、<InlineMath math="K" /> の部分体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="F_0 = F" />、<InlineMath math="F_k = F(\alpha_1, \ldots, \alpha_k)" /> とおくと <InlineMath math="F_k = F_{k-1}(\alpha_k)" /> である。<InlineMath math="\alpha_k" /> は <InlineMath math="F" /> 上代数的なので、同じ多項式によって <InlineMath math="F_{k-1}" /> 上でも代数的であり、Theorem 1.3-2 より <InlineMath math="[F_k : F_{k-1}] < \infty" /> である。連鎖律より <InlineMath math="\displaystyle [F_n : F] = \prod_k [F_k : F_{k-1}] < \infty" /> であり、Theorem 1.2-1 より代数拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="\alpha, \beta" /> が代数的なら、(1) より <InlineMath math="F(\alpha, \beta)/F" /> は代数拡大である。<InlineMath math="\alpha \pm \beta" />、<InlineMath math="\alpha\beta" />、<InlineMath math="\alpha^{-1}" />（<InlineMath math="\alpha \neq 0" />）はすべて <InlineMath math="F(\alpha, \beta)" /> に属するので代数的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                特に、代数的数全体 <InlineMath math="\overline{\mathbb{Q}}" /> は <InlineMath math="\mathbb{C}" /> の部分体です。この系と次数の計算を組み合わせると、多項式の既約性を示すこともできます。
            </p>

            <ContentBox type="example" title={<span>Example 1.3-5 (<InlineMath math="\sqrt{2} + \sqrt{3}" /> の最小多項式)</span>}>
                <p><InlineMath math="\alpha = \sqrt{2} + \sqrt{3}" /> とする。<InlineMath math="(\sqrt{3} + \sqrt{2})(\sqrt{3} - \sqrt{2}) = 1" /> より <InlineMath math="\alpha^{-1} = \sqrt{3} - \sqrt{2} \in \mathbb{Q}(\alpha)" /> なので、</p>
                <BlockMath math="\sqrt{3} = \frac{\alpha + \alpha^{-1}}{2}, \quad \sqrt{2} = \frac{\alpha - \alpha^{-1}}{2}" />
                <p>はともに <InlineMath math="\mathbb{Q}(\alpha)" /> に属する。よって <InlineMath math="\mathbb{Q}(\alpha) = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> であり、Example 1.1-4 より <InlineMath math="[\mathbb{Q}(\alpha) : \mathbb{Q}] = 4" /> である。<InlineMath math="\alpha" /> は 4 次のモニック多項式 <InlineMath math="x^4 - 10x^2 + 1" /> の根なので（Example 1.2-1）、Theorem 1.3-2 よりこれが最小多項式であり、特に <InlineMath math="x^4 - 10x^2 + 1" /> は <InlineMath math="\mathbb{Q}" /> 上既約である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、同じ最小多項式をもつ 2 つの元の関係を見ておきます。これは後の章の中心的な主題につながります。
            </p>

            <ContentBox type="remark" title="同じ最小多項式をもつ元">
                <p><InlineMath math="\alpha, \beta" /> が同じ最小多項式 <InlineMath math="m" /> をもつなら、Theorem 1.3-2 より</p>
                <BlockMath math="F(\alpha) \cong F[x]/(m) \cong F(\beta)" />
                <p>であり、この同型は <InlineMath math="\alpha \mapsto \beta" /> を満たし <InlineMath math="F" /> の元を動かしません。たとえば <InlineMath math="\mathbb{Q}(\sqrt[3]{2})" /> と <InlineMath math="\mathbb{Q}(\omega\sqrt[3]{2})" /> は、一方は <InlineMath math="\mathbb{R}" /> に含まれ他方は含まれないにもかかわらず、体として同型です。このような元 <InlineMath math="\alpha, \beta" /> を <InlineMath math="F" /> 上<b>共役</b>といいます。§3.1 ではこの同型を一般化して「同型の延長」を考え、第 5 章ではそれがガロア群の基礎になります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>代数的な <InlineMath math="\alpha" /> の最小多項式 <InlineMath math="\mathrm{min}_F(\alpha)" /> は、<InlineMath math="\alpha" /> を根にもつ次数最小のモニック多項式で、既約であり、<InlineMath math="\alpha" /> を根にもつ多項式をすべて割り切る。</li>
                    <li><InlineMath math="F(\alpha) = F[\alpha] \cong F[x]/(\mathrm{min}_F(\alpha))" /> であり、<InlineMath math="[F(\alpha) : F] = \deg \mathrm{min}_F(\alpha)" /> である。</li>
                    <li>既約多項式 <InlineMath math="p" /> に対し、<InlineMath math="F[x]/(p)" /> は <InlineMath math="p" /> の根を含む拡大体である（クロネッカーの構成）。</li>
                    <li>代数的な元を有限個添加した拡大は有限次であり、代数的な元全体は部分体をなす。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
