import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExistenceAndUniquenessOfFiniteFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §4.1 で、有限体の位数は素数の冪 <InlineMath math="q = p^n" /> であることを示しました。この節では逆に、すべての素数冪 <InlineMath math="q" /> について位数 <InlineMath math="q" /> の体が存在し、しかもそれが同型を除いてただ 1 つであることを示します。鍵となるのは、§4.1 で得た等式 <InlineMath math="\displaystyle x^q - x = \prod_{a \in F}(x - a)" /> です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">存在</h2>

            <p className="leading-relaxed">
                位数 <InlineMath math="q" /> の体があれば、それは <InlineMath math="x^q - x" /> の根全体と一致するはずです。そこで逆に、この多項式の根全体を集めて体を作ります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (有限体の存在)">
                <p>素数 <InlineMath math="p" /> と <InlineMath math="n \geq 1" /> について、<InlineMath math="q = p^n" /> とする。<InlineMath math="x^q - x" /> の <InlineMath math="\mathbb{F}_p" /> 上の分解体 <InlineMath math="K" /> は、ちょうど <InlineMath math="q" /> 個の元からなる体である。特に、位数 <InlineMath math="q" /> の有限体が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = x^q - x" /> とし、<InlineMath math="K" /> における <InlineMath math="f" /> の根全体を <InlineMath math="R" /> とする。<InlineMath math="f' = q x^{q-1} - 1 = -1" />（<InlineMath math="q" /> は <InlineMath math="p" /> の倍数）なので <InlineMath math="\gcd(f, f') = 1" /> であり、Theorem 2.1-1 より <InlineMath math="f" /> は重根をもたない。よって <InlineMath math="|R| = q" /> である。</p>
                <p className="mt-2"><InlineMath math="R" /> が <InlineMath math="K" /> の部分体であることを示す。<InlineMath math="a, b \in R" /> とすると、Proposition 2.3-1 より</p>
                <BlockMath math="(a + b)^q = a^q + b^q = a + b, \quad (ab)^q = a^q b^q = ab" />
                <p>である。また <InlineMath math="(-b)^q = (-1)^q b" /> は、<InlineMath math="p" /> が奇数なら <InlineMath math="-b" />、<InlineMath math="p = 2" /> なら <InlineMath math="-b = b" /> なので、いずれも <InlineMath math="-b \in R" /> である。<InlineMath math="b \neq 0" /> なら <InlineMath math="(b^{-1})^q = (b^q)^{-1} = b^{-1}" /> である。<InlineMath math="0, 1 \in R" /> なので <InlineMath math="R" /> は部分体である。</p>
                <p className="mt-2"><InlineMath math="R" /> は <InlineMath math="\mathbb{F}_p" />（素体）と <InlineMath math="f" /> の根すべてを含む体なので、分解体の定義より <InlineMath math="K = \mathbb{F}_p(R) = R" /> である。よって <InlineMath math="|K| = q" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                実際の計算では、分解体を直接作る代わりに、次数 <InlineMath math="n" /> の既約多項式による剰余環で有限体を実現します。
            </p>

            <ContentBox type="example" title={<span>Example 4.2-1 (9 元体 <InlineMath math="\mathbb{F}_3[x]/(x^2 + 1)" />)</span>}>
                <p><InlineMath math="x^2 + 1" /> は <InlineMath math="\mathbb{F}_3" /> で値 <InlineMath math="1, 2, 2" />（<InlineMath math="x = 0, 1, 2" />）をとり根をもたないので、2 次式として既約である。よって <InlineMath math="K = \mathbb{F}_3[x]/(x^2 + 1) = \{a + bi \mid a, b \in \mathbb{F}_3\}" />（<InlineMath math="i = \bar{x}" />、<InlineMath math="i^2 = -1" />）は 9 元体である。</p>
                <p className="mt-2"><InlineMath math="1 + i" /> の冪を計算すると <InlineMath math="(1 + i)^2 = 1 + 2i + i^2 = 2i" />、<InlineMath math="(1 + i)^4 = (2i)^2 = -4 = 2" /> である。<InlineMath math="1 + i" /> の位数は <InlineMath math="|K^\times| = 8" /> の約数で、<InlineMath math="(1 + i)^4 \neq 1" /> なので 4 の約数ではない。よって位数は 8 であり、<InlineMath math="1 + i" /> は <InlineMath math="K^\times" /> の生成元である。一方 <InlineMath math="i" /> は <InlineMath math="i^4 = 1" /> なので生成元でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次の小節で示す一意性を先取りして、有限体の記号を定めます。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (有限体の記法)">
                <p>素数冪 <InlineMath math="q" /> について、位数 <InlineMath math="q" /> の有限体を <InlineMath math="\mathbb{F}_q" /> または <InlineMath math="\mathrm{GF}(q)" /> と書く。Theorem 4.2-2 により、このような体は同型を除いて一意なので、この記号は同型を除いて意味をもつ。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.2-2 (<InlineMath math="\mathbb{F}_8" /> の元の表示)</span>}>
                <p>Example 4.1-4 の <InlineMath math="\mathbb{F}_2(\alpha)" />（<InlineMath math="\alpha^3 = \alpha + 1" />）は <InlineMath math="\mathbb{F}_8" /> の 1 つの実現である。その元は <InlineMath math="a + b\alpha + c\alpha^2" />（<InlineMath math="a, b, c \in \mathbb{F}_2" />）と一意に書け、乗法群は位数 7 の巡回群なので、<InlineMath math="0" /> 以外の元は <InlineMath math="\alpha^k" />（<InlineMath math="0 \leq k \leq 6" />）と書ける。たとえば</p>
                <BlockMath math="\alpha^5 = \alpha \cdot \alpha^4 = \alpha^3 + \alpha^2 = \alpha^2 + \alpha + 1" />
                <p>である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一意性</h2>

            <p className="leading-relaxed">
                位数 <InlineMath math="q" /> の体はすべて <InlineMath math="x^q - x" /> の分解体なので、分解体の一意性から同型であることが従います。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (有限体の一意性)">
                <p>位数 <InlineMath math="q" /> の有限体はすべて互いに同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> を位数 <InlineMath math="q = p^n" /> の体とする。Proposition 4.1-1 より <InlineMath math="K" /> の素体は <InlineMath math="\mathbb{F}_p" /> と同型であり、これを <InlineMath math="\mathbb{F}_p" /> と同一視する。Proposition 4.1-2 (3) より <InlineMath math="\displaystyle x^q - x = \prod_{a \in K}(x - a)" /> なので、<InlineMath math="x^q - x" /> は <InlineMath math="K" /> で 1 次式の積に分解し、<InlineMath math="K" /> はその根全体で生成される。よって <InlineMath math="K" /> は <InlineMath math="x^q - x" /> の <InlineMath math="\mathbb{F}_p" /> 上の分解体である。位数 <InlineMath math="q" /> の 2 つの体はどちらも同じ多項式の <InlineMath math="\mathbb{F}_p" /> 上の分解体なので、Theorem 3.1-2 (1)（<InlineMath math="\sigma" /> は素体の間の同型）より同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                異なる既約多項式で作った 2 つの 8 元体の間に、具体的な同型を作ってみます。
            </p>

            <ContentBox type="example" title="Example 4.2-3 (2 つの 8 元体の同型)">
                <p><InlineMath math="K = \mathbb{F}_2[x]/(x^3 + x + 1)" />、<InlineMath math="K' = \mathbb{F}_2[y]/(y^3 + y^2 + 1)" /> とする（後者も根をもたない 3 次式なので既約）。<InlineMath math="\alpha = \bar{x} \in K" /> について、標数 2 では</p>
                <BlockMath math="\begin{aligned} &(\alpha + 1)^3 + (\alpha + 1)^2 + 1 \\ &= (\alpha^3 + \alpha^2 + \alpha + 1) + (\alpha^2 + 1) + 1 \\ &= \alpha^3 + \alpha + 1 = 0 \end{aligned}" />
                <p>なので、<InlineMath math="\alpha + 1" /> は <InlineMath math="y^3 + y^2 + 1" /> の根である。よって <InlineMath math="\mathbb{F}_2[y] \to K" />、<InlineMath math="y \mapsto \alpha + 1" /> は <InlineMath math="y^3 + y^2 + 1" /> を <InlineMath math="0" /> に移し、体の準同型 <InlineMath math="K' \to K" /> を誘導する。体の準同型は単射で、両辺とも 8 元なので、これは同型である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                有限体の存在定理から、有限体上の既約多項式の存在も従います。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (既約多項式の存在)">
                <p>素数 <InlineMath math="p" /> と <InlineMath math="n \geq 1" /> について、<InlineMath math="\mathbb{F}_p" /> 上の次数 <InlineMath math="n" /> の既約多項式が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.2-1 より位数 <InlineMath math="p^n" /> の体 <InlineMath math="K" /> があり、<InlineMath math="[K : \mathbb{F}_p] = n" /> である。乗法群 <InlineMath math="K^\times" /> の生成元 <InlineMath math="\gamma" /> をとると（Proposition 4.1-2 (1)）、<InlineMath math="K = \mathbb{F}_p(\gamma)" /> である。Theorem 1.3-2 より <InlineMath math="\mathrm{min}_{\mathbb{F}_p}(\gamma)" /> は次数 <InlineMath math="[K : \mathbb{F}_p] = n" /> の既約多項式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                次数が小さければ、既約多項式はすべて書き出せます。
            </p>

            <ContentBox type="example" title={<span>Example 4.2-4 (<InlineMath math="\mathbb{F}_2" /> 上の 2 次既約多項式)</span>}>
                <p><InlineMath math="\mathbb{F}_2" /> 上のモニックな 2 次式は次の 4 つである。</p>
                <BlockMath math="x^2, \quad x^2 + 1, \quad x^2 + x, \quad x^2 + x + 1" />
                <p>標数 2 では <InlineMath math="x^2 + 1 = (x + 1)^2" />、<InlineMath math="x^2 + x = x(x + 1)" /> なので、最初の 3 つは可約である。<InlineMath math="x^2 + x + 1" /> は <InlineMath math="0, 1" /> でともに値 <InlineMath math="1" /> をとり根をもたないので既約である。よって <InlineMath math="\mathbb{F}_2" /> 上の 2 次既約多項式は <InlineMath math="x^2 + x + 1" /> ただ 1 つであり、<InlineMath math="\mathbb{F}_4" /> の実現は（多項式の選び方としては）これしかない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一意性の定理は、計算の上での「実現の選び方」と体の「本質」を区別することを可能にします。
            </p>

            <ContentBox type="remark" title="有限体の実現の選び方">
                <p><InlineMath math="\mathbb{F}_8" /> は <InlineMath math="x^3 + x + 1" /> でも <InlineMath math="x^3 + x^2 + 1" /> でも実現でき、元の表示は既約多項式の選び方によって変わります。しかし Theorem 4.2-2 により、どれを選んでも同型な体が得られます。計算機で有限体を扱うときは、乗法群の生成元が <InlineMath math="\bar{x}" /> になるような既約多項式（原始多項式）を選ぶことが多く、こうすると乗算を指数の足し算に変換できて便利です。<InlineMath math="x^3 + x + 1" /> は <InlineMath math="\mathbb{F}_8^\times" /> の位数が素数 7 なので自動的に原始多項式です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="x^q - x" /> は重根をもたず、その根全体が体をなすので、<InlineMath math="\mathbb{F}_p" /> 上の分解体は位数 <InlineMath math="q = p^n" /> の体である。</li>
                    <li>位数 <InlineMath math="q" /> の体は <InlineMath math="x^q - x" /> の分解体なので、同型を除いて一意である。これを <InlineMath math="\mathbb{F}_q" /> と書く。</li>
                    <li>実際の計算では、<InlineMath math="n" /> 次既約多項式 <InlineMath math="P" /> による <InlineMath math="\mathbb{F}_p[x]/(P)" /> で <InlineMath math="\mathbb{F}_{p^n}" /> を実現する。</li>
                    <li>任意の <InlineMath math="n" /> について <InlineMath math="\mathbb{F}_p" /> 上の <InlineMath math="n" /> 次既約多項式が存在する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
