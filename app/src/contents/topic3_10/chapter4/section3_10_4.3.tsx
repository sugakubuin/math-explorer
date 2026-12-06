import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SubfieldStructureOfFiniteFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                有限体 <InlineMath math="\mathbb{F}_{p^n}" /> の中にはどんな部分体があるでしょうか。この節では、部分体が <InlineMath math="n" /> の約数とちょうど 1 対 1 に対応することを示し、それを使って有限体上の既約多項式を数えます。また、自己同型群がフロベニウス写像で生成される巡回群であることを示します。部分体と自己同型の対応は、第 5 章のガロア対応の最初の具体例です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分体と既約多項式</h2>

            <p className="leading-relaxed">
                部分体の位数は連鎖律で制限され、逆に許される位数ごとに部分体がちょうど 1 つ存在します。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (部分体の分類)">
                <p><InlineMath math="K = \mathbb{F}_{p^n}" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="K" /> の部分体の位数は <InlineMath math="p^d" />（<InlineMath math="d \mid n" />）の形である。</p>
                <p className="mt-2">(2) <InlineMath math="n" /> の各約数 <InlineMath math="d" /> について、位数 <InlineMath math="p^d" /> の部分体はちょうど 1 つあり、それは <InlineMath math="E_d = \{a \in K \mid a^{p^d} = a\}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 部分体 <InlineMath math="E" /> は素体 <InlineMath math="\mathbb{F}_p" /> を含む有限体なので、<InlineMath math="d = [E : \mathbb{F}_p]" /> とすると <InlineMath math="|E| = p^d" /> である。連鎖律より <InlineMath math="n = [K : E]\,d" /> なので <InlineMath math="d \mid n" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="E_d" /> は自己同型 <InlineMath math="\mathrm{Frob}^d" /> で動かない元の全体なので、部分体である（和・積・逆元が <InlineMath math="\mathrm{Frob}^d" /> と可換だから）。<InlineMath math="n = dm" /> と書くと、</p>
                <BlockMath math="p^n - 1 = (p^d - 1)\bigl(p^{d(m-1)} + \cdots + p^d + 1\bigr)" />
                <p>なので <InlineMath math="p^d - 1 \mid p^n - 1" /> であり、同様に <InlineMath math="x^{p^d - 1} - 1 \mid x^{p^n - 1} - 1" />、したがって <InlineMath math="x^{p^d} - x \mid x^{p^n} - x" /> である。Proposition 4.1-2 (3) より <InlineMath math="x^{p^n} - x" /> は <InlineMath math="K" /> で相異なる 1 次式の積に分解するので、その約数 <InlineMath math="x^{p^d} - x" /> も <InlineMath math="K" /> に相異なる <InlineMath math="p^d" /> 個の根をもつ。よって <InlineMath math="|E_d| = p^d" /> である。</p>
                <p className="mt-2">位数 <InlineMath math="p^d" /> の部分体 <InlineMath math="E" /> があれば、Proposition 4.1-2 (2) より <InlineMath math="E" /> のすべての元は <InlineMath math="a^{p^d} = a" /> を満たすので <InlineMath math="E \subset E_d" /> であり、元の個数が等しいので <InlineMath math="E = E_d" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                部分体の包含関係は、約数の整除関係とそのまま一致します。
            </p>

            <ContentBox type="example" title={<span>Example 4.3-1 (<InlineMath math="\mathbb{F}_{64}" /> の部分体)</span>}>
                <p><InlineMath math="64 = 2^6" /> で、6 の約数は <InlineMath math="1, 2, 3, 6" /> なので、<InlineMath math="\mathbb{F}_{64}" /> の部分体は <InlineMath math="\mathbb{F}_2, \mathbb{F}_4, \mathbb{F}_8, \mathbb{F}_{64}" /> の 4 つである。<InlineMath math="\mathbb{F}_{2^a} \subset \mathbb{F}_{2^b}" /> となるのは <InlineMath math="a \mid b" /> のときだけなので、<InlineMath math="\mathbb{F}_4" /> と <InlineMath math="\mathbb{F}_8" /> はどちらも <InlineMath math="\mathbb{F}_2" /> を含み <InlineMath math="\mathbb{F}_{64}" /> に含まれるが、<InlineMath math="\mathbb{F}_4 \not\subset \mathbb{F}_8" /> である。実際、<InlineMath math="\mathbb{F}_8" /> の部分体の次数は <InlineMath math="3" /> の約数なので、次数 2 の部分体はない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                部分体の分類を使うと、<InlineMath math="x^{q^n} - x" /> を既約多項式の積に分解できます。以下、<InlineMath math="q" /> は素数冪で、<InlineMath math="\mathbb{F}_q \subset \mathbb{F}_{q^n}" />（Theorem 4.3-1）とみなします。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 4.3-1 (<InlineMath math="x^{q^n} - x" /> の分解)</span>}>
                <p><InlineMath math="\mathbb{F}_q[x]" /> において、<InlineMath math="x^{q^n} - x" /> は、次数が <InlineMath math="n" /> を割り切るモニック既約多項式すべての積に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g = x^{q^n} - x" />、<InlineMath math="K = \mathbb{F}_{q^n}" /> とする。<InlineMath math="g' = -1" /> なので <InlineMath math="g" /> は重根をもたず、<InlineMath math="g" /> の既約因子分解に同じ因子は 2 回現れない。<InlineMath math="g" /> はモニックなので、<InlineMath math="d" /> 次のモニック既約多項式 <InlineMath math="P" /> について「<InlineMath math="P \mid g \iff d \mid n" />」を示せばよい。</p>
                <p className="mt-2"><InlineMath math="P \mid g" /> とする。<InlineMath math="g" /> は <InlineMath math="K" /> で 1 次式の積に分解するので、<InlineMath math="P" /> は根 <InlineMath math="\alpha \in K" /> をもつ。<InlineMath math="[\mathbb{F}_q(\alpha) : \mathbb{F}_q] = d" /> と連鎖律より <InlineMath math="d \mid [K : \mathbb{F}_q] = n" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="d \mid n" /> とし、クロネッカーの構成で <InlineMath math="P" /> の根 <InlineMath math="\alpha" /> を添加した体 <InlineMath math="L = \mathbb{F}_q(\alpha)" /> を作る。<InlineMath math="|L| = q^d" /> なので <InlineMath math="\alpha^{q^d} = \alpha" /> であり、これを <InlineMath math="n/d" /> 回繰り返すと <InlineMath math="\alpha^{q^n} = \alpha" />、すなわち <InlineMath math="g(\alpha) = 0" /> である。<InlineMath math="P" /> は <InlineMath math="\alpha" /> の最小多項式なので、Theorem 1.3-1 (2) より <InlineMath math="P \mid g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="q = 2" />、<InlineMath math="n = 3" /> の場合を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 4.3-2 (<InlineMath math="\mathbb{F}_2" /> 上での <InlineMath math="x^8 - x" /> の分解)</span>}>
                <p>3 の約数は 1 と 3 なので、<InlineMath math="x^8 - x" /> は 1 次と 3 次のモニック既約多項式の積である。1 次は <InlineMath math="x, x + 1" /> である。3 次式 <InlineMath math="x^3 + ax^2 + bx + c" /> が既約であることは根をもたないことと同値で、<InlineMath math="0" /> が根でないことから <InlineMath math="c = 1" />、<InlineMath math="1" /> が根でないことから <InlineMath math="a + b = 1" /> である。よって 3 次既約多項式は <InlineMath math="x^3 + x + 1" /> と <InlineMath math="x^3 + x^2 + 1" /> の 2 つで、</p>
                <BlockMath math="x^8 - x = x(x + 1)(x^3 + x + 1)(x^3 + x^2 + 1)" />
                <p>となる。実際、後の 2 つの積は <InlineMath math="x^6 + x^5 + \cdots + x + 1 = (x^7 - 1)/(x - 1)" /> であり、<InlineMath math="x(x + 1)" /> を掛けると <InlineMath math="x(x^7 - 1)" /> になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自己同型群と既約多項式の個数</h2>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{F}_{q^n}" /> の自己同型のうち、部分体 <InlineMath math="\mathbb{F}_q" /> の元を動かさないものを調べます。<InlineMath math="q = p^m" /> なら <InlineMath math="\varphi(a) = a^q" /> はフロベニウス写像の <InlineMath math="m" /> 乗で、<InlineMath math="\mathbb{F}_q" /> の元を固定します（Proposition 4.1-2 (2)）。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (有限体の自己同型群)">
                <p><InlineMath math="K = \mathbb{F}_{q^n}" /> の自己同型で <InlineMath math="\mathbb{F}_q" /> の元をすべて固定するもの全体は、<InlineMath math="\varphi(a) = a^q" /> で生成される位数 <InlineMath math="n" /> の巡回群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> は分離多項式 <InlineMath math="x^{q^n} - x" /> の <InlineMath math="\mathbb{F}_q" /> 上の分解体であり（Theorem 4.2-2 の証明と同様）、<InlineMath math="[K : \mathbb{F}_q] = n" /> である。Theorem 3.1-2 (2) を <InlineMath math="\sigma = \mathrm{id}" /> に適用すると、<InlineMath math="\mathbb{F}_q" /> を固定する <InlineMath math="K" /> の自己同型はちょうど <InlineMath math="n" /> 個ある。</p>
                <p className="mt-2"><InlineMath math="\varphi" /> は <InlineMath math="\mathbb{F}_q" /> を固定する自己同型である。<InlineMath math="1 \leq k < n" /> で <InlineMath math="\varphi^k = \mathrm{id}" /> なら、<InlineMath math="K" /> の <InlineMath math="q^n" /> 個の元がすべて <InlineMath math="x^{q^k} - x" /> の根になり、根の個数 <InlineMath math="q^k < q^n" /> に反する。一方 <InlineMath math="\varphi^n(a) = a^{q^n} = a" /> である。よって <InlineMath math="\varphi" /> の位数は <InlineMath math="n" /> であり、<InlineMath math="n" /> 個の元からなる群は <InlineMath math="\varphi" /> で生成される巡回群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                基礎体を <InlineMath math="\mathbb{F}_p" /> 以外にとった例も見ておきます。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (自己同型群の例)">
                <p>(1) <InlineMath math="\mathbb{F}_4/\mathbb{F}_2" /> では、<InlineMath math="\mathbb{F}_2" /> を固定する自己同型は恒等写像と <InlineMath math="a \mapsto a^2" />（<InlineMath math="\omega \leftrightarrow \omega^2" />）の 2 つである。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{F}_{64}/\mathbb{F}_4" /> では、<InlineMath math="64 = 4^3" /> なので、<InlineMath math="\mathbb{F}_4" /> を固定する自己同型は <InlineMath math="\varphi(a) = a^4" /> で生成される位数 3 の巡回群 <InlineMath math="\{\mathrm{id}, \varphi, \varphi^2\}" /> である。<InlineMath math="\mathbb{F}_{64}" /> の自己同型全体は <InlineMath math="a \mapsto a^2" /> で生成される位数 6 の巡回群で、<InlineMath math="\varphi" /> はその 2 乗である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 4.3-1 の両辺の次数を比べると、既約多項式の個数についての等式が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (既約多項式の個数)">
                <p><InlineMath math="\mathbb{F}_q" /> 上の <InlineMath math="d" /> 次モニック既約多項式の個数を <InlineMath math="N_d" /> とすると、すべての <InlineMath math="n \geq 1" /> について</p>
                <BlockMath math="\sum_{d \mid n} d\, N_d = q^n" />
                <p>が成り立つ。特に <InlineMath math="N_n \geq 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.3-1 の左辺 <InlineMath math="x^{q^n} - x" /> の次数は <InlineMath math="q^n" />、右辺は <InlineMath math="d \mid n" /> ごとに次数 <InlineMath math="d" /> の多項式 <InlineMath math="N_d" /> 個の積なので、次数は <InlineMath math="\displaystyle \sum_{d \mid n} d N_d" /> である。また <InlineMath math="d < n" /> の項の和は <InlineMath math="\displaystyle \sum_{d \mid n, d < n} d N_d \leq \sum_{k=1}^{n-1} q^k < q^n" />（各 <InlineMath math="d N_d \leq q^d" /> は <InlineMath math="n = d" /> の等式から）なので、<InlineMath math="n N_n > 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="n = 1, 2, \ldots" /> と順に使うと、<InlineMath math="N_n" /> が次々に計算できます。
            </p>

            <ContentBox type="example" title={<span>Example 4.3-4 (<InlineMath math="\mathbb{F}_2" /> 上の既約多項式の個数)</span>}>
                <p><InlineMath math="q = 2" /> とする。</p>
                <BlockMath math="\begin{aligned} n = 1 &: \ N_1 = 2, \\ n = 2 &: \ N_1 + 2N_2 = 4, \ N_2 = 1, \\ n = 3 &: \ N_1 + 3N_3 = 8, \ N_3 = 2, \\ n = 4 &: \ N_1 + 2N_2 + 4N_4 = 16, \ N_4 = 3 \end{aligned}" />
                <p>である。<InlineMath math="N_2 = 1" /> は Example 4.2-4、<InlineMath math="N_3 = 2" /> は Example 4.3-2 と一致する。4 次の既約多項式は <InlineMath math="x^4 + x + 1" />、<InlineMath math="x^4 + x^3 + 1" />、<InlineMath math="x^4 + x^3 + x^2 + x + 1" /> の 3 つである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で得た 2 つの結果、部分体の分類と自己同型群の構造を並べてみると、興味深い対応が見えてきます。
            </p>

            <ContentBox type="remark" title="部分体の束と部分群の束">
                <p><InlineMath math="\mathbb{F}_{p^n}" /> の部分体は <InlineMath math="n" /> の約数 <InlineMath math="d" /> と対応し、<InlineMath math="\mathbb{F}_{p^d} \subset \mathbb{F}_{p^e} \iff d \mid e" /> でした。一方、自己同型群 <InlineMath math="G = \langle \mathrm{Frob} \rangle" /> は位数 <InlineMath math="n" /> の巡回群なので、その部分群も <InlineMath math="n" /> の約数と対応します。実際、部分体 <InlineMath math="\mathbb{F}_{p^d} = E_d" /> は部分群 <InlineMath math="\langle \mathrm{Frob}^d \rangle" />（位数 <InlineMath math="n/d" />）で動かない元の全体です。部分体が大きいほど対応する部分群は小さく、包含関係は逆転します。これが第 5 章のガロアの基本定理が述べる対応の、最初の具体例です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbb{F}_{p^n}" /> の部分体は、<InlineMath math="n" /> の各約数 <InlineMath math="d" /> についての <InlineMath math="\mathbb{F}_{p^d} = \{a \mid a^{p^d} = a\}" /> に限る。</li>
                    <li><InlineMath math="\mathbb{F}_q" /> 上で <InlineMath math="x^{q^n} - x" /> は、次数が <InlineMath math="n" /> を割り切るモニック既約多項式すべての積である。</li>
                    <li><InlineMath math="\mathbb{F}_{q^n}" /> の <InlineMath math="\mathbb{F}_q" /> 上の自己同型群は、<InlineMath math="a \mapsto a^q" /> で生成される位数 <InlineMath math="n" /> の巡回群である。</li>
                    <li><InlineMath math="d" /> 次モニック既約多項式の個数 <InlineMath math="N_d" /> は <InlineMath math="\displaystyle \sum_{d \mid n} d N_d = q^n" /> を満たす。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
