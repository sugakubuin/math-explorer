import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function AsymptoticExpansions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">特殊関数の値は、変数が大きいところでは級数や積分の定義から直接には計算しにくくなります。そこで使うのが漸近展開です。漸近展開は、収束しなくても役に立つ近似を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">収束する級数は、項を増やせばいくらでも正確な値に近づきます。一方、本節で扱う展開は、項を増やすほど良くなるとは限りません。それでも、変数が大きければ、最初の数項が非常に良い近似を与えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定義</h2>
            <p className="leading-relaxed">関数のふるまいを比べるために、記号を2つ確認します。<InlineMath math="f = O(g)" /> は <InlineMath math="|f| \le C|g|" /> が十分大きい <InlineMath math="x" /> で成り立つこと、<InlineMath math="f \sim g" /> は <InlineMath math="f/g \to 1" /> を意味します。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (漸近展開)">
                <p><InlineMath math="x \to \infty" /> で定義された関数 <InlineMath math="f" /> に対し、すべての非負整数 <InlineMath math="N" /> で</p>
                <BlockMath math="f(x) - \sum_{n=0}^N\frac{a_n}{x^n} = O\left(x^{-N-1}\right)" />
                <p>が成り立つとき、右の形式的な級数を <InlineMath math="f" /> の<b>漸近展開（asymptotic expansion）</b>といい、次のように書く。</p>
                <BlockMath math="f(x) \sim \sum_{n=0}^\infty\frac{a_n}{x^n}" />
                <p>この形式的な級数を<b>漸近級数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (発散する漸近級数)">
                <p><InlineMath math="\displaystyle f(x) = \displaystyle\int_0^\infty\frac{e^{-t}}{1 + t/x}\,dt" /> を考える。有限の等比級数</p>
                <BlockMath math="\frac{1}{1+u} = \sum_{n=0}^N(-u)^n + \frac{(-u)^{N+1}}{1+u}" />
                <p>に <InlineMath math="u = t/x" /> を代入して積分すると、剰余の絶対値は <InlineMath math="(N+1)!/x^{N+1}" /> 以下である。よって <InlineMath math="\displaystyle f(x) \sim \sum(-1)^nn!\,x^{-n}" /> となる。この級数はどの <InlineMath math="x" /> でも発散する。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>漸近級数の部分和の誤差。</>}>
                <Fig2_1_1 />
            </Figure>
            <p className="leading-relaxed">収束級数では <InlineMath math="x" /> を固定して <InlineMath math="N \to \infty" /> としますが、漸近展開では <InlineMath math="N" /> を固定して <InlineMath math="x \to \infty" /> とします。この順序の違いが本質です。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (係数の一意性)">
                <p><InlineMath math="f" /> の漸近展開が存在すれば、係数はただ1通りに定まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義の式から <InlineMath math="\displaystyle a_0 = \lim f(x)" /> であり、<InlineMath math="N \ge 1" /> では次の極限で順に定まる。</p>
                <BlockMath math="a_N = \lim_{x\to\infty}x^N\left(f(x) - \sum_{n<N}\frac{a_n}{x^n}\right)" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆に、1つの漸近展開をもつ関数は1つではありません。</p>

            <ContentBox type="example" title="Example 2.1-2 (見えない項)">
                <p><InlineMath math="e^{-x}" /> はすべての <InlineMath math="N" /> で <InlineMath math="O(x^{-N})" /> なので、漸近展開の係数はすべて <InlineMath math="0" /> である。したがって <InlineMath math="f" /> と <InlineMath math="f + e^{-x}" /> は同じ漸近展開をもつ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">係数が一意に定まることは、どんな方法で展開を求めても同じ結果になることを意味します。部分積分で導いても、級数を形式的に積分して導いても、証明が正しければ係数は一致します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">演算</h2>

            <ContentBox type="theorem" title="Theorem 2.1-2 (漸近展開の演算)">
                <p><InlineMath math="\displaystyle f \sim \sum a_nx^{-n}" />、<InlineMath math="\displaystyle g \sim \sum b_nx^{-n}" /> とする。次が成り立つ。</p>
                <p>(1) <InlineMath math="f + g" /> と <InlineMath math="fg" /> の漸近展開は、級数の形式的な和と積である。</p>
                <p>(2) <InlineMath math="f" /> が連続で <InlineMath math="a_0 = a_1 = 0" /> なら、次の積分も項別に展開できる。</p>
                <BlockMath math="\int_x^\infty f(t)\,dt \sim \sum_{n=2}^\infty\frac{a_n}{(n-1)\,x^{n-1}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R_N" /> を第 <InlineMath math="N" /> 項までの剰余とする。(1) の和は剰余の和が <InlineMath math="O(x^{-N-1})" /> であることから従う。積は、2つの部分和の積のうち <InlineMath math="x^{-N-1}" /> 以上の項と、剰余を含む項がすべて <InlineMath math="O(x^{-N-1})" /> である。(2) は、<InlineMath math="\displaystyle f(t) = \sum_{n=2}^{N+1}a_nt^{-n} + O(t^{-N-2})" /> を項別に積分する。剰余の積分は <InlineMath math="O(x^{-N-1})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">一方、微分は一般には項別にできません。</p>

            <ContentBox type="example" title="Example 2.1-3 (微分できない例)">
                <p><InlineMath math="f(x) = e^{-x}\sin(e^x)" /> の漸近展開はすべて <InlineMath math="0" /> である。しかし <InlineMath math="f'(x) = -e^{-x}\sin(e^x) + \cos(e^x)" /> は <InlineMath math="x \to \infty" /> で振動し、漸近展開をもたない。<InlineMath math="f'" /> の展開の存在がわかっていれば、項別微分は正しい。</p>
            </ContentBox>
            <p className="leading-relaxed">和と積は自由に扱えますが、微分には注意が必要です。小さな誤差が激しく振動していると、導関数は小さいとは限りません。積分の方向は誤差をならすので安全ですが、微分の方向は誤差を拡大することがあるのです。</p>
            <p className="leading-relaxed">応用では、これらの性質を組み合わせて使います。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="最適な打ち切り">
                <p>Example 2.1-1 の級数で <InlineMath math="x = 10" /> とすると、項の大きさ <InlineMath math="n!/10^n" /> は <InlineMath math="n = 10" /> の付近で最小の約 <InlineMath math="4\times10^{-4}" /> になり、その後は増えます。最小の項の手前で打ち切ると、最もよい精度が得られます。<InlineMath math="x" /> が大きいほど到達できる精度は上がります。</p>
            </ContentBox>
            <p className="leading-relaxed">漸近展開は、収束の代わりに、誤差の大きさの順序を保証する展開です。次節では、実際に積分から漸近展開を作り出す、代表的な方法を学びます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>漸近展開は、<InlineMath math="N" /> を固定して <InlineMath math="x \to \infty" /> としたときの近似である（Definition 2.1-1）。</li>
                    <li>係数は一意だが、関数は展開から一意には定まらない（Theorem 2.1-1）。</li>
                    <li>和、積、積分は項別にできるが、微分は一般にはできない（Theorem 2.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
