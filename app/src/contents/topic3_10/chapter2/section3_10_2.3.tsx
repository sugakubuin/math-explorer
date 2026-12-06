import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PerfectFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §2.2 で見たように、非分離拡大は標数 <InlineMath math="p" /> の体の上でしか起こりません。それでは、標数 <InlineMath math="p" /> の体のうち、どれが非分離拡大をもつのでしょうか。この節では標数 <InlineMath math="p" /> に特有の <InlineMath math="p" /> 乗写像（フロベニウス写像）を導入し、すべての代数拡大が分離的になる体（完全体）をこの写像で特徴づけます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フロベニウス写像</h2>

            <p className="leading-relaxed">
                標数 <InlineMath math="p" /> の世界では、二項展開の中間の項がすべて消えます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 2.3-1 (標数 <InlineMath math="p" /> の二項定理)</span>}>
                <p><InlineMath math="p" /> を素数とし、<InlineMath math="R" /> を標数 <InlineMath math="p" /> の可換環とする。<InlineMath math="a, b \in R" /> について</p>
                <BlockMath math="(a + b)^p = a^p + b^p" />
                <p>が成り立つ。帰納法により、<InlineMath math="(a_1 + \cdots + a_n)^p = a_1^p + \cdots + a_n^p" /> および <InlineMath math="(a + b)^{p^k} = a^{p^k} + b^{p^k}" /> も成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>二項定理より <InlineMath math="\displaystyle (a + b)^p = \sum_{k=0}^{p} \binom{p}{k} a^k b^{p-k}" /> である。<InlineMath math="0 < k < p" /> のとき、</p>
                <BlockMath math="\binom{p}{k} = \frac{p!}{k!\,(p - k)!}" />
                <p>の分子は素数 <InlineMath math="p" /> で割り切れ、分母は <InlineMath math="p" /> より小さい数の積なので <InlineMath math="p" /> で割り切れない。よって <InlineMath math="\binom{p}{k}" /> は <InlineMath math="p" /> の倍数であり、標数 <InlineMath math="p" /> の環では <InlineMath math="0" /> になる。残るのは <InlineMath math="k = 0, p" /> の項だけである。<InlineMath math="n" /> 項の場合は <InlineMath math="n" /> についての帰納法、<InlineMath math="p^k" /> 乗の場合は <InlineMath math="p" /> 乗を <InlineMath math="k" /> 回繰り返せばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                小さな例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.3-1 (二項係数の消滅)">
                <p>(1) <InlineMath math="\mathbb{F}_3[x]" /> で <InlineMath math="(x + 1)^3 = x^3 + 3x^2 + 3x + 1 = x^3 + 1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{F}_p" /> では、フェルマーの小定理より <InlineMath math="a^p = a" /> なので、<InlineMath math="(a + b)^p = a + b = a^p + b^p" /> となり、命題と整合する。</p>
                <p className="mt-2">(3) 標数 0 の <InlineMath math="\mathbb{Z}" /> では <InlineMath math="(1 + 1)^2 = 4 \neq 2 = 1^2 + 1^2" /> であり、命題は成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 2.3-1 は、<InlineMath math="p" /> 乗写像が和を保つことを意味します。積を保つことは明らかなので、<InlineMath math="p" /> 乗写像は環準同型になります。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (フロベニウス写像)">
                <p>標数 <InlineMath math="p" /> の体 <InlineMath math="F" /> について、写像</p>
                <BlockMath math="\mathrm{Frob} : F \to F, \quad a \mapsto a^p" />
                <p>を<b>フロベニウス写像（Frobenius map）</b>という。これは環準同型であり、体からの準同型なので単射である。その像を <InlineMath math="F^p = \{a^p \mid a \in F\}" /> と書く。<InlineMath math="F^p" /> は <InlineMath math="F" /> の部分体である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (フロベニウス写像の像)">
                <p>(1) <InlineMath math="\mathbb{F}_p" /> 上では、フェルマーの小定理より <InlineMath math="\mathrm{Frob}" /> は恒等写像である。</p>
                <p className="mt-2">(2) 有理関数体 <InlineMath math="F = \mathbb{F}_p(t)" /> では、<InlineMath math="\mathbb{F}_p" /> の係数は <InlineMath math="p" /> 乗で変わらないので、Proposition 2.3-1 より <InlineMath math="(u(t)/v(t))^p = u(t^p)/v(t^p)" /> であり、<InlineMath math="F^p = \mathbb{F}_p(t^p)" /> である。<InlineMath math="t \notin \mathbb{F}_p(t^p)" /> である。実際 <InlineMath math="t = u(t^p)/v(t^p)" /> なら <InlineMath math="t\,v(t^p) = u(t^p)" /> となるが、左辺に現れる <InlineMath math="t" /> の指数は <InlineMath math="p" /> で割って 1 余り、右辺の指数は <InlineMath math="p" /> の倍数なので、両辺とも <InlineMath math="0" /> でなければならず矛盾する。よって <InlineMath math="\mathrm{Frob}" /> は全射でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全体</h2>

            <p className="leading-relaxed">
                非分離拡大をもたない体に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 2.3-2 (完全体)">
                <p>体 <InlineMath math="F" /> 上の既約多項式がすべて分離的であるとき、<InlineMath math="F" /> を<b>完全体（perfect field）</b>という。最小多項式は既約なので、これは <InlineMath math="F" /> のすべての代数拡大が分離拡大であることと同値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (完全体と不完全体)">
                <p>(1) Proposition 2.2-1 (1) より、<InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{R}" />、<InlineMath math="\mathbb{C}" /> など標数 0 の体はすべて完全体である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{F}_p(t)" /> 上の既約多項式 <InlineMath math="x^p - t" /> は分離的でない（Example 2.1-5）ので、<InlineMath math="\mathbb{F}_p(t)" /> は完全体でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.3-2 と Example 2.3-3 を見比べると、フロベニウス写像が全射かどうかが完全性と関係していそうです。実際、それが正確な判定条件になります。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (完全体の判定)">
                <p>(1) 標数 0 の体は完全体である。</p>
                <p className="mt-2">(2) 標数 <InlineMath math="p" /> の体 <InlineMath math="F" /> が完全体であることと、フロベニウス写像が全射であること（<InlineMath math="F^p = F" />）は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は Proposition 2.2-1 (1) である。</p>
                <p className="mt-2">(2) <InlineMath math="F^p = F" /> と仮定し、既約多項式 <InlineMath math="f" /> が分離的でないとする。Proposition 2.2-1 (2) より <InlineMath math="\displaystyle f = \sum_j b_j x^{pj}" /> と書ける。仮定より <InlineMath math="b_j = c_j^p" />（<InlineMath math="c_j \in F" />）とでき、Proposition 2.3-1 を <InlineMath math="F[x]" /> で使うと</p>
                <BlockMath math="f = \sum_j c_j^p (x^j)^p = \Bigl(\sum_j c_j x^j\Bigr)^p" />
                <p>となる。<InlineMath math="p \geq 2" /> なので <InlineMath math="f" /> は既約でなく、矛盾する。よって <InlineMath math="F" /> は完全体である。</p>
                <p className="mt-2">逆に <InlineMath math="a \in F \setminus F^p" /> があるとし、<InlineMath math="f = x^p - a" /> を考える。<InlineMath math="f" /> の既約因子の根をクロネッカーの構成で添加し、<InlineMath math="f" /> の根 <InlineMath math="\beta" /> を含む拡大体 <InlineMath math="K" /> をとる。<InlineMath math="\beta^p = a" /> なので、<InlineMath math="K[x]" /> で <InlineMath math="f = x^p - \beta^p = (x - \beta)^p" /> である。<InlineMath math="f" /> の <InlineMath math="F[x]" /> におけるモニックな約数 <InlineMath math="g" /> は、<InlineMath math="K[x]" /> での分解の一意性から <InlineMath math="(x - \beta)^k" />（<InlineMath math="0 \leq k \leq p" />）の形である。<InlineMath math="0 < k < p" /> なら、<InlineMath math="g" /> の <InlineMath math="x^{k-1}" /> の係数 <InlineMath math="-k\beta" /> が <InlineMath math="F" /> に属し、<InlineMath math="k" /> は <InlineMath math="F" /> で可逆なので <InlineMath math="\beta \in F" />、すなわち <InlineMath math="a = \beta^p \in F^p" /> となって矛盾する。よって <InlineMath math="f" /> は <InlineMath math="F" /> 上既約で、<InlineMath math="f' = 0" /> なので分離的でなく、<InlineMath math="F" /> は完全体でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の後半の議論を、標数 2 の具体例でたどってみます。
            </p>

            <ContentBox type="example" title={<span>Example 2.3-4 (<InlineMath math="\mathbb{F}_2(t)" /> 上の <InlineMath math="x^2 - t" />)</span>}>
                <p><InlineMath math="F = \mathbb{F}_2(t)" /> では Example 2.3-2 より <InlineMath math="t \notin F^2" /> である。<InlineMath math="x^2 - t = x^2 + t" /> が可約なら 1 次因子をもち、<InlineMath math="F" /> に根 <InlineMath math="\beta" />、すなわち <InlineMath math="\beta^2 = t" /> となる元があることになるが、それは <InlineMath math="t \in F^2" /> を意味するので矛盾する。よって <InlineMath math="x^2 + t" /> は既約で、根 <InlineMath math="\sqrt{t}" /> を添加すると <InlineMath math="x^2 + t = (x + \sqrt{t})^2" /> となる。標数 2 では <InlineMath math="\sqrt{t}" /> と <InlineMath math="-\sqrt{t}" /> が一致することが、重根の原因である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                有限体では、単射と全射が同値になります。これにより、有限体はすべて完全体です。
            </p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (有限体は完全体)">
                <p>有限体は完全体である。特に、有限体上の代数拡大はすべて分離拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有限体 <InlineMath math="F" /> の標数は 0 ではない（標数 0 なら <InlineMath math="1, 1 + 1, \ldots" /> がすべて異なり無限集合になる）ので、素数 <InlineMath math="p" /> である（3-9 環論 Proposition 2.4-2）。フロベニウス写像 <InlineMath math="F \to F" /> は単射で、<InlineMath math="F" /> は有限集合なので全射でもある。Theorem 2.3-1 (2) より <InlineMath math="F" /> は完全体である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                4 元体でフロベニウス写像を書き出してみます。
            </p>

            <ContentBox type="example" title={<span>Example 2.3-5 (<InlineMath math="\mathbb{F}_4" /> のフロベニウス写像)</span>}>
                <p>Example 1.3-4 の 4 元体 <InlineMath math="\mathbb{F}_4 = \{0, 1, \omega, \omega^2\}" />（<InlineMath math="\omega^2 = \omega + 1" />、<InlineMath math="\omega^3 = 1" />）を考える。フロベニウス写像 <InlineMath math="a \mapsto a^2" /> は</p>
                <BlockMath math="0 \mapsto 0, \quad 1 \mapsto 1, \quad \omega \mapsto \omega^2, \quad \omega^2 \mapsto \omega^4 = \omega" />
                <p>であり、<InlineMath math="\omega" /> と <InlineMath math="\omega^2" /> を入れ替える全単射である。<InlineMath math="\mathbb{F}_4" /> の元はすべて平方数なので、<InlineMath math="\mathbb{F}_4" /> は完全体である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                完全でない体の上で何が起こるかについて、簡単に触れておきます。
            </p>

            <ContentBox type="remark" title="不完全体と非分離拡大">
                <p>本コースで主に扱う <InlineMath math="\mathbb{Q}" /> とその拡大、および有限体は、すべて完全体です。したがって分離性の仮定は、これらの体の上では自動的に満たされます。一方、<InlineMath math="\mathbb{F}_p(t)" /> のような不完全体の上では、<InlineMath math="\mathbb{F}_p(t^{1/p})/\mathbb{F}_p(t)" /> のように、どの元も（基礎体の元を除いて）分離的でない拡大（純非分離拡大）が現れます。代数拡大を分離的な部分と純非分離的な部分に分解する理論は、代数幾何学などで重要になり、4-11 体論II で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>標数 <InlineMath math="p" /> の可換環では <InlineMath math="(a + b)^p = a^p + b^p" /> であり、<InlineMath math="p" /> 乗写像（フロベニウス写像）は単射な環準同型である。</li>
                    <li>既約多項式がすべて分離的な体を完全体という。</li>
                    <li>標数 0 の体は完全体であり、標数 <InlineMath math="p" /> の体が完全体であることはフロベニウス写像が全射であることと同値である。</li>
                    <li>有限体は完全体である。一方 <InlineMath math="\mathbb{F}_p(t)" /> は完全体でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
