import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AsymptoticExpansion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">テイラーの定理は、1点の近くで関数を多項式で近似するものでした。この考え方を、無限遠や特異点の近くまで広げたものが漸近展開です。本節では、近似の誤差の大きさを表す記号を整え、漸近展開を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ランダウの記号</h2>
            <p className="leading-relaxed">近似の良し悪しを述べるには、誤差がどの程度の速さで小さくなるかを表す言葉が必要です。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (ランダウの記号)">
                <p><InlineMath math="g(x) \neq 0" /> が <InlineMath math="a" /> の近く（<InlineMath math="a" /> は実数または <InlineMath math="\pm\infty" />）で成り立つとする。</p>
                <p>(1) <InlineMath math="f(x)/g(x) \to 0" />（<InlineMath math="x \to a" />）のとき <InlineMath math="f = o(g)" /> と書く。</p>
                <p>(2) <InlineMath math="a" /> の近くで <InlineMath math="|f(x)| \leq C |g(x)|" /> となる定数 <InlineMath math="C" /> があるとき <InlineMath math="f = O(g)" /> と書く。</p>
                <p>(3) <InlineMath math="f(x)/g(x) \to 1" /> のとき <InlineMath math="f \sim g" /> と書き、<InlineMath math="f" /> と <InlineMath math="g" /> は<b>漸近的に等しい（asymptotically equivalent）</b>という。</p>
                <p><InlineMath math="o" />、<InlineMath math="O" /> を<b>ランダウの記号（Landau symbol）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (記号の使い方)">
                <p><InlineMath math="x \to 0" /> では <InlineMath math="\sin x - x = O(x^3)" />、<InlineMath math="\sin x - x = o(x^2)" />、<InlineMath math="\sin x \sim x" /> である。<InlineMath math="x \to \infty" /> では <InlineMath math="x^2 + 3x = O(x^2)" />、<InlineMath math="x^2 + 3x \sim x^2" />、<InlineMath math="\log x = o(x)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">等号を使いますが、<InlineMath math="f = O(g)" /> は「<InlineMath math="f" /> がこの種類に属する」という意味で、左右を入れ替えることはできません。次に、複数の項で近似することを考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">漸近展開の定義と一意性</h2>
            <p className="leading-relaxed">誤差が最後の項より小さいことを、項を増やすたびに要求します。</p>

            <ContentBox type="definition" title="Definition 3.5-2 (漸近展開)">
                <p><InlineMath math="\varphi_0, \varphi_1, \varphi_2, \ldots" /> が各 <InlineMath math="n" /> で <InlineMath math="\varphi_{n+1} = o(\varphi_n)" />（<InlineMath math="x \to a" />）を満たすとする。このとき、すべての <InlineMath math="N" /> について次が成り立つならば、<InlineMath math="f" /> は<b>漸近展開（asymptotic expansion）</b>をもつといい、<InlineMath math="\displaystyle f \sim \sum c_n \varphi_n" /> と書く。</p>
                <BlockMath math="f(x) = \sum_{n=0}^{N} c_n \varphi_n(x) + o(\varphi_N(x))" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-2 (テイラー展開は漸近展開)">
                <p><InlineMath math="f" /> が <InlineMath math="0" /> の近くで <InlineMath math="C^{\infty}" /> 級のとき、テイラーの定理により <InlineMath math="\displaystyle f(x) = \sum_{n=0}^{N} f^{(n)}(0) x^n / n! + o(x^N)" /> である。よって <InlineMath math="\varphi_n = x^n" /> についての漸近展開が得られる。テイラー級数が収束しなくても、この関係は成り立つ。</p>
            </ContentBox>
            <p className="leading-relaxed">基準の関数列を決めれば、係数は関数から一通りに決まります。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (係数の一意性)">
                <p><InlineMath math="\displaystyle f \sim \sum c_n \varphi_n" /> のとき、係数は次の漸化式で定まる。</p>
                <BlockMath math="c_N = \lim_{x \to a} \frac{f(x) - \sum_{n < N} c_n \varphi_n(x)}{\varphi_N(x)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義の式を変形すると、分子は <InlineMath math="c_N \varphi_N(x) + o(\varphi_N(x))" /> である。<InlineMath math="\varphi_N" /> で割って <InlineMath math="x \to a" /> とすると <InlineMath math="c_N" /> になる。<InlineMath math="c_0" /> から順に定まるので、係数は一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆に、異なる関数が同じ漸近展開をもつことはあります。</p>

            <ContentBox type="example" title="Example 3.5-3 (指数的に小さい項)">
                <p><InlineMath math="x \to +0" /> で <InlineMath math="\varphi_n = x^n" /> とする。<InlineMath math="e^{-1/x} = o(x^N)" /> がすべての <InlineMath math="N" /> で成り立つので、<InlineMath math="f(x)" /> と <InlineMath math="f(x) + e^{-1/x}" /> は同じ漸近展開をもつ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束しない漸近展開</h2>
            <p className="leading-relaxed">漸近展開は、級数として収束しなくても役に立ちます。固定した項数で <InlineMath math="x \to a" /> とする近似だからです。</p>

            <ContentBox type="example" title="Example 3.5-4 (指数積分型の関数)">
                <p><InlineMath math="x > 0" /> に対し <InlineMath math="\displaystyle F(x) = \int_0^{\infty} e^{-t} / (x + t)\, dt" /> とする。部分積分を繰り返すと、次の式を得る。</p>
                <BlockMath math="\begin{aligned} F(x) &= \sum_{n=0}^{N-1} \frac{(-1)^n n!}{x^{n+1}} + R_N(x), \\ R_N(x) &= (-1)^N N! \int_0^{\infty} \frac{e^{-t}\, dt}{(x + t)^{N+1}} \end{aligned}" />
                <p><InlineMath math="|R_N(x)| \leq N! / x^{N+1}" /> なので、<InlineMath math="x \to \infty" /> で漸近展開 <InlineMath math="\displaystyle F(x) \sim \sum (-1)^n n! / x^{n+1}" /> が成り立つ。この級数は、どの <InlineMath math="x" /> でも項が <InlineMath math="0" /> に近づかないので発散する。</p>
            </ContentBox>
            <p className="leading-relaxed">それでも、<InlineMath math="x = 10" /> で最初の4項をとると <InlineMath math="0.1 - 0.01 + 0.002 - 0.0006 = 0.0914" /> となり、誤差は <InlineMath math="R_4" /> の評価から <InlineMath math="24 / 10^5 = 0.00024" /> 以下です。</p>

            <ContentBox type="remark" title="最良の打ち切り">
                <p>発散する漸近展開では、項を増やすほど良くなるわけではありません。上の例では、項の大きさ <InlineMath math="n!/x^{n+1}" /> は <InlineMath math="n" /> が <InlineMath math="x" /> 程度になるまで減少し、その後は増加します。最も小さい項の手前で打ち切るのが、よい近似を得るこつです。スターリングの公式の補正項も、このような漸近展開になっています。体系的な方法は 4-4 特殊関数論 で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="o" />、<InlineMath math="O" />、<InlineMath math="\sim" /> は、関数の増減の速さを比べる記号である。</li>
                    <li>漸近展開は、打ち切り誤差が最後の項より小さい近似の列である。</li>
                    <li>基準の関数列を決めれば、係数は一意である。</li>
                    <li>漸近展開は、収束しなくても数値近似に使える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
