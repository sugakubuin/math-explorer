import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FrobeniusAndPerfectClosure() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有理数体や実数体のような標数 <InlineMath math="0" /> の体では、既約多項式は重根をもちません。そのため、体論の基礎では分離性を意識する場面がほとんどありませんでした。</p>

            <p className="leading-relaxed">ところが標数が <InlineMath math="p > 0" /> の体では、<InlineMath math="p" /> 乗する写像が加法も保ちます。その結果、<InlineMath math="x^p - a" /> のように、すべての根が重なってしまう既約多項式が現れます。この章では、この写像が引き起こす「非分離性」を詳しく調べます。</p>

            <p className="leading-relaxed">以下、この章を通して <InlineMath math="p" /> は素数とし、特に断らない限り <InlineMath math="F" /> は標数 <InlineMath math="p" /> の体とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フロベニウス写像の反復</h2>

            <p className="leading-relaxed">フロベニウス写像 <InlineMath math="a \mapsto a^p" /> は体の準同型でした（3-10 体論I の Definition 2.3-1）。準同型を何回合成しても準同型なので、<InlineMath math="a \mapsto a^{p^e}" /> も同じ性質をもちます。この写像で動かない元が何かも調べておきます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (反復と固定される元)">
                <p>(1) 任意の <InlineMath math="n \geq 0" /> について、<InlineMath math="a \mapsto a^{p^n}" /> は <InlineMath math="F" /> から <InlineMath math="F" /> への体の準同型である。特に次が成り立つ。</p>
                <BlockMath math="(a + b)^{p^n} = a^{p^n} + b^{p^n}" />
                <p className="mt-2">(2) <InlineMath math="a^p = a" /> を満たす <InlineMath math="a \in F" /> の全体は、素体 <InlineMath math="\mathbb{F}_p" /> に一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) この写像はフロベニウス写像の <InlineMath math="n" /> 回の合成なので、体の準同型である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{F}_p^\times" /> は位数 <InlineMath math="p - 1" /> の群なので、<InlineMath math="\mathbb{F}_p" /> の元はすべて <InlineMath math="a^p = a" /> を満たす。一方、多項式 <InlineMath math="x^p - x" /> の根は <InlineMath math="F" /> に高々 <InlineMath math="p" /> 個しかない（3-9 環論 の Corollary 4.2-1）。よって根は <InlineMath math="\mathbb{F}_p" /> の <InlineMath math="p" /> 個の元で尽くされる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">加法を保つことは、多項式の因数分解に直接効いてきます。和の <InlineMath math="p" /> 乗が <InlineMath math="p" /> 乗の和になるので、ある種の多項式は 1 つの 1 次式の冪にまとまります。</p>

            <ContentBox type="example" title={<span>Example 2.1-1 (<InlineMath math="p" /> 乗の形の多項式)</span>}>
                <p><InlineMath math="b \in F" /> に対して、(1) から次の分解が得られる。</p>
                <BlockMath math="x^{p^n} - b^{p^n} = (x - b)^{p^n}" />
                <p className="mt-2">したがって <InlineMath math="x^{p^n} - b^{p^n}" /> の根は <InlineMath math="b" /> ただ 1 つである。たとえば <InlineMath math="\mathbb{F}_3" /> では <InlineMath math="x^3 - 1 = (x - 1)^3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">有限体ではフロベニウス写像は全単射で、自己同型になります。<InlineMath math="\mathbb{F}_{p^n}" /> の自己同型群がフロベニウス写像で生成される位数 <InlineMath math="n" /> の巡回群であることは、体論の基礎で示しました（3-10 体論I の Theorem 4.3-2）。</p>

            <p className="leading-relaxed">一方、無限体では全射とは限りません。全射かどうかが、完全体かどうかの分かれ目です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全体と有限次拡大</h2>

            <p className="leading-relaxed">全射でないとき、そのずれの大きさを測りたくなります。像 <InlineMath math="F^p" /> は <InlineMath math="F" /> の部分体なので、拡大次数 <InlineMath math="[F : F^p]" /> で測ることができます。有理関数体で確かめます。</p>

            <ContentBox type="example" title="Example 2.1-2 (全射でないフロベニウス写像)">
                <p>(1) <InlineMath math="F = \mathbb{F}_p(t)" /> では <InlineMath math="F^p = \mathbb{F}_p(t^p)" /> である。<InlineMath math="t" /> の <InlineMath math="F^p" /> 上の最小多項式は <InlineMath math="X^p - t^p" /> なので <InlineMath math="[F : F^p] = p" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="F = \mathbb{F}_p(s, t)" /> では <InlineMath math="F^p = \mathbb{F}_p(s^p, t^p)" /> で、<InlineMath math="s^i t^j" />（<InlineMath math="0 \leq i, j < p" />）が基底となり <InlineMath math="[F : F^p] = p^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この次数は、体の「非完全さ」を表す量です。有限次拡大をして体を大きくしても、<InlineMath math="F" /> と <InlineMath math="F^p" /> の両方が大きくなるので、次数は変わりません。</p>

            <ContentBox type="theorem" title={<span>Theorem 2.1-1 (有限次拡大と <InlineMath math="F" /> の <InlineMath math="F^p" /> 上の次数)</span>}>
                <p><InlineMath math="K/F" /> を標数 <InlineMath math="p" /> の体の有限次拡大とし、<InlineMath math="[F : F^p]" /> が有限であるとする。このとき次が成り立つ。</p>
                <BlockMath math="[K : K^p] = [F : F^p]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>フロベニウス写像は <InlineMath math="K" /> から <InlineMath math="K^p" /> への同型で、<InlineMath math="F" /> を <InlineMath math="F^p" /> に写すので、<InlineMath math="[K^p : F^p] = [K : F]" /> である。連鎖律を 2 通りに使うと</p>
                <BlockMath math="[K : K^p] [K^p : F^p] = [K : F] [F : F^p]" />
                <p className="mt-2">となる。両辺を有限な値 <InlineMath math="[K : F]" /> で割ればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特に、<InlineMath math="F" /> が完全体であることは、<InlineMath math="F" /> の有限次拡大が完全体であることと同値になります。有限次拡大をしても、完全さは得られも失われもしません。次の形では、有限次でない代数拡大にも使えます。</p>

            <ContentBox type="corollary" title="Corollary 2.1-1 (完全体の代数拡大)">
                <p>(1) 完全体の代数拡大は完全体である。</p>
                <p className="mt-2">(2) <InlineMath math="[F : F^p]" /> が有限で <InlineMath math="F" /> が完全体でなければ、<InlineMath math="F" /> の有限次拡大も完全体でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="F" /> が完全体で <InlineMath math="K/F" /> が代数拡大とする。<InlineMath math="\alpha \in K" /> に対して <InlineMath math="E = F(\alpha)" /> は有限次拡大である。<InlineMath math="[F : F^p] = 1" /> なので、Theorem 2.1-1 により <InlineMath math="[E : E^p] = 1" /> である。よって <InlineMath math="\alpha \in E^p \subset K^p" /> である。</p>
                <p className="mt-2">(2) Theorem 2.1-1 により <InlineMath math="[K : K^p] = [F : F^p] > 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果から、標数 <InlineMath math="p" /> の非完全体は、有限次拡大をいくら重ねても完全になりません。<InlineMath math="p" /> 乗根を 1 つ添加しても、その新しい元の <InlineMath math="p" /> 乗根がまた足りなくなります。</p>

            <ContentBox type="example" title="Example 2.1-3 (完全にならない拡大)">
                <p><InlineMath math="F = \mathbb{F}_p(t)" />、<InlineMath math="K = F(u)" />、<InlineMath math="u^p = t" /> とする。<InlineMath math="t" /> は <InlineMath math="K" /> で <InlineMath math="p" /> 乗根をもつが、<InlineMath math="K = \mathbb{F}_p(u)" /> は再び有理関数体で、<InlineMath math="u" /> は <InlineMath math="p" /> 乗根をもたない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全閉包</h2>

            <p className="leading-relaxed">完全な体にするには、<InlineMath math="p" /> 乗根を無限回添加する必要があります。どこに添加するかを定めるために、<InlineMath math="\Omega" /> を <InlineMath math="F" /> の代数閉包とし、その中で考えます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (完全閉包)">
                <p>次の集合を <InlineMath math="F" /> の<b>完全閉包（perfect closure）</b>という。</p>
                <BlockMath math="F^{p^{-\infty}} = \lbrace a \in \Omega \mid a^{p^n} \in F \text{ for some } n \rbrace" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-4 (有理関数体の完全閉包)">
                <p><InlineMath math="F = \mathbb{F}_p(t)" /> のとき、<InlineMath math="\Omega" /> の中で <InlineMath math="t" /> の <InlineMath math="p^n" /> 乗根を <InlineMath math="t^{p^{-n}}" /> と書くと、次が成り立つ。</p>
                <BlockMath math="F^{p^{-\infty}} = \bigcup_{n \geq 0} \mathbb{F}_p(t^{p^{-n}})" />
                <p className="mt-2">実際、<InlineMath math="a^{p^n} = f(t) \in F" /> なら、<InlineMath math="f(t^{p^{-n}})" /> の <InlineMath math="p^n" /> 乗は <InlineMath math="f(t)" /> で、<InlineMath math="p^n" /> 乗写像は単射なので <InlineMath math="a = f(t^{p^{-n}})" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">こうして作った体は、<InlineMath math="p" /> 乗根をとる操作で閉じているので完全体です。しかも、<InlineMath math="F" /> を含む完全体はすべての <InlineMath math="p" /> 冪乗根を含まなければならないので、これは最小の完全体です。</p>

            <ContentBox type="theorem" title="Theorem 2.1-2 (完全閉包の性質)">
                <p><InlineMath math="F^{p^{-\infty}}" /> は <InlineMath math="\Omega" /> の部分体で、完全体である。また、<InlineMath math="F" /> を含む <InlineMath math="\Omega" /> の完全な部分体は <InlineMath math="F^{p^{-\infty}}" /> を含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a^{p^m} \in F" />、<InlineMath math="b^{p^n} \in F" /> なら、<InlineMath math="k = \max(m, n)" /> に対して <InlineMath math="(a \pm b)^{p^k}" />、<InlineMath math="(ab)^{p^k}" /> は <InlineMath math="F" /> に入り、<InlineMath math="a \neq 0" /> なら <InlineMath math="(a^{-1})^{p^k}" /> も同様である。よって部分体である。</p>
                <p className="mt-2"><InlineMath math="a \in F^{p^{-\infty}}" /> に対して <InlineMath math="b \in \Omega" /> を <InlineMath math="b^p = a" /> となる元とすると、<InlineMath math="b^{p^{n+1}} = a^{p^n} \in F" /> なので <InlineMath math="b" /> もこの体に入る。よって完全体である。</p>
                <p className="mt-2"><InlineMath math="L \supset F" /> が完全体で <InlineMath math="a^{p^n} = c \in F" /> とする。<InlineMath math="L" /> では <InlineMath math="c = d^{p^n}" /> となる <InlineMath math="d" /> があり、<InlineMath math="p^n" /> 乗写像の単射性から <InlineMath math="a = d" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">代数閉包はもちろん完全体です。しかし完全閉包は <InlineMath math="p" /> 冪乗根しか加えないので、一般にはずっと小さい体です。分離的な方程式の解で <InlineMath math="F" /> にないものは含まれません。</p>

            <ContentBox type="example" title="Example 2.1-5 (完全閉包と代数閉包)">
                <p><InlineMath math="F = \mathbb{F}_2(t)" /> では、<InlineMath math="x^2 + x + t" /> の根は <InlineMath math="F^{2^{-\infty}}" /> に属さない。属すれば、ある <InlineMath math="n" /> で根は <InlineMath math="\mathbb{F}_2(u)" />（<InlineMath math="u = t^{2^{-n}}" />）に入り、次を満たす。</p>
                <BlockMath math="x^2 + x = u^{2^n}" />
                <p className="mt-2">分母と分子の整除性から <InlineMath math="x" /> は <InlineMath math="u" /> の多項式である。<InlineMath math="n \geq 1" /> のとき、<InlineMath math="y = x + u^{2^{n-1}}" /> は <InlineMath math="y^2 + y = u^{2^{n-1}}" /> を満たすので、<InlineMath math="n" /> を 1 つ下げられる。<InlineMath math="n = 0" /> では <InlineMath math="y^2 + y = u" /> となるが、左辺の次数は偶数なので解はない。</p>
            </ContentBox>

            <p className="leading-relaxed">完全閉包は、非分離性をすべて吸収した体といえます。いったんこの体に移れば、すべての代数拡大が分離的になるからです。</p>

            <ContentBox type="remark" title="完全閉包の役割">
                <p><InlineMath math="F^{p^{-\infty}}" /> は完全体なので、その上の代数拡大はすべて分離的です。非分離性が問題になる議論では、いったん基礎体を完全閉包に広げると見通しがよくなることがあります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、フロベニウス写像を使って完全体を調べ、完全閉包を構成しました。次の節では、非分離性の度合いを数で表す方法を考えます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="p^n" /> 乗写像は体の準同型で、<InlineMath math="a^p = a" /> の解は素体の元である。</li>
                    <li>有限次拡大では <InlineMath math="[K : K^p] = [F : F^p]" /> である。</li>
                    <li>完全体の代数拡大は完全体である。</li>
                    <li><InlineMath math="F" /> の完全閉包は、<InlineMath math="F" /> を含む最小の完全体である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
