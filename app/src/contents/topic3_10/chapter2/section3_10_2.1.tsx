import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FormalDerivativeAndMultipleRoots() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ガロア理論では、多項式の根が「互いに異なる」ことが重要な役割を果たします。根を実際に求めなくても重根の有無を判定する方法として、微分積分学でおなじみの「重根では微分も 0 になる」という事実を、任意の体上で使えるように代数的に整備します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">形式的微分</h2>

            <p className="leading-relaxed">
                一般の体には極限の概念がないので、多項式の微分を係数の操作として定義します。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (形式的微分)">
                <p>体 <InlineMath math="F" /> 上の多項式 <InlineMath math="\displaystyle f = \sum_{k=0}^{n} a_k x^k \in F[x]" /> に対し、</p>
                <BlockMath math="f' = \sum_{k=1}^{n} k\, a_k x^{k-1}" />
                <p>を <InlineMath math="f" /> の<b>形式的微分（formal derivative）</b>という。ここで <InlineMath math="k a_k" /> は <InlineMath math="a_k" /> を <InlineMath math="k" /> 回足したものである。<InlineMath math="Df" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (形式的微分の計算)">
                <p>(1) <InlineMath math="\mathbb{Q}[x]" /> で <InlineMath math="(x^3 + 2x + 5)' = 3x^2 + 2" /> である。標数 0 の体では、実数の多項式の微分と同じ式になる。</p>
                <p className="mt-2">(2) 素数 <InlineMath math="p" /> について、<InlineMath math="\mathbb{F}_p[x]" /> で <InlineMath math="(x^p)' = p\,x^{p-1} = 0" /> である。また <InlineMath math="\mathbb{F}_3[x]" /> で <InlineMath math="(x^4 + x^3 + x)' = 4x^3 + 3x^2 + 1 = x^3 + 1" /> である。正標数では、定数でない多項式の微分が <InlineMath math="0" /> になったり、次数が 2 つ以上下がったりする。</p>
            </ContentBox>

            <p className="leading-relaxed">
                形式的微分は、解析学の微分と同じ計算規則を満たします。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (形式的微分の性質)">
                <p><InlineMath math="f, g \in F[x]" />、<InlineMath math="c \in F" />、<InlineMath math="n \geq 1" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="(f + g)' = f' + g'" />、<InlineMath math="(cf)' = cf'" />（線形性）。</p>
                <p className="mt-2">(2) <InlineMath math="(fg)' = f'g + fg'" />（ライプニッツ則）。</p>
                <p className="mt-2">(3) <InlineMath math="(f^n)' = n f^{n-1} f'" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は定義から明らかである。</p>
                <p className="mt-2">(2) 両辺は <InlineMath math="f" /> についても <InlineMath math="g" /> についても線形なので、<InlineMath math="f = x^k" />、<InlineMath math="g = x^l" /> の場合に示せばよい。このとき</p>
                <BlockMath math="\begin{aligned} (x^{k+l})' &= (k + l)x^{k+l-1} \\ &= kx^{k-1} \cdot x^l + x^k \cdot lx^{l-1} \end{aligned}" />
                <p>である（<InlineMath math="k = 0" /> や <InlineMath math="l = 0" /> の場合も成り立つ）。</p>
                <p className="mt-2">(3) <InlineMath math="n" /> についての帰納法による。<InlineMath math="n = 1" /> は明らかで、(2) より <InlineMath math="(f^{n+1})' = (f^n)'f + f^n f' = n f^{n-1}f' f + f^n f' = (n + 1)f^n f'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ライプニッツ則を、重根をもつ多項式に当てはめてみます。
            </p>

            <ContentBox type="example" title="Example 2.1-2 (重根をもつ多項式の微分)">
                <p><InlineMath math="f = (x - a)^2 g" />（<InlineMath math="g \in F[x]" />）とすると、Proposition 2.1-1 より</p>
                <BlockMath math="\begin{aligned} f' &= 2(x - a)g + (x - a)^2 g' \\ &= (x - a)\bigl(2g + (x - a)g'\bigr) \end{aligned}" />
                <p>なので、<InlineMath math="f'" /> も <InlineMath math="x - a" /> で割り切れ、<InlineMath math="f'(a) = 0" /> である。たとえば <InlineMath math="f = (x - 1)^2(x + 2) = x^3 - 3x + 2" /> なら <InlineMath math="f' = 3x^2 - 3 = 3(x - 1)(x + 1)" /> で、<InlineMath math="f'(1) = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">重根の判定</h2>

            <p className="leading-relaxed">
                重根の概念を定義します。多項式の根は基礎体の中にあるとは限らないので、拡大体の中の根も考えます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 (重根と重複度)">
                <p><InlineMath math="f \in F[x]" /> を <InlineMath math="0" /> でない多項式、<InlineMath math="K/F" /> を拡大、<InlineMath math="\alpha \in K" /> を <InlineMath math="f" /> の根とする。<InlineMath math="K[x]" /> で <InlineMath math="(x - \alpha)^m \mid f" /> となる最大の <InlineMath math="m" /> を根 <InlineMath math="\alpha" /> の<b>重複度（multiplicity）</b>という。重複度が 2 以上の根を<b>重根（multiple root）</b>、重複度 1 の根を<b>単根（simple root）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (重複度の計算)">
                <p><InlineMath math="f = x^3 - 3x + 2" /> は <InlineMath math="f(1) = 0" /> なので <InlineMath math="x - 1" /> で割れて <InlineMath math="f = (x - 1)(x^2 + x - 2) = (x - 1)^2(x + 2)" /> である。よって <InlineMath math="1" /> は重複度 2 の重根、<InlineMath math="-2" /> は単根である。また <InlineMath math="x^2 + 1 \in \mathbb{R}[x]" /> は <InlineMath math="\mathbb{R}" /> に根をもたないが、<InlineMath math="\mathbb{C}" /> では <InlineMath math="(x - i)(x + i)" /> となり、根 <InlineMath math="\pm i" /> はともに単根である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.1-2 の計算を一般化すると、重根は微分との共通根として特徴づけられます。さらに最大公約数を使うと、根を求めずに重根の有無が判定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (重根の判定)">
                <p><InlineMath math="f \in F[x]" /> を <InlineMath math="0" /> でない多項式とする。</p>
                <p className="mt-2">(1) 拡大体 <InlineMath math="K" /> の元 <InlineMath math="\alpha" /> が <InlineMath math="f" /> の重根であることと、<InlineMath math="f(\alpha) = f'(\alpha) = 0" /> は同値である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> がどの拡大体においても重根をもたないことと、<InlineMath math="F[x]" /> で <InlineMath math="\gcd(f, f') = 1" /> であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f(\alpha) = 0" /> とし、因数定理で <InlineMath math="f = (x - \alpha)g" />（<InlineMath math="g \in K[x]" />）と書く。ライプニッツ則より <InlineMath math="f' = g + (x - \alpha)g'" /> なので <InlineMath math="f'(\alpha) = g(\alpha)" /> である。<InlineMath math="\alpha" /> が重根 <InlineMath math="\iff (x - \alpha) \mid g \iff g(\alpha) = 0 \iff f'(\alpha) = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\gcd(f, f') = 1" /> とすると、ベズーの等式（3-9 環論 の Theorem 6.4-1）より <InlineMath math="uf + vf' = 1" /> となる <InlineMath math="u, v \in F[x]" /> がある。拡大体 <InlineMath math="K" /> の元 <InlineMath math="\alpha" /> が <InlineMath math="f(\alpha) = f'(\alpha) = 0" /> を満たすと、代入して <InlineMath math="0 = 1" /> となり矛盾する。よって (1) より <InlineMath math="f" /> はどの拡大体でも重根をもたない。</p>
                <p className="mt-2">逆に <InlineMath math="d = \gcd(f, f')" /> が定数でないとする。<InlineMath math="d" /> の既約因子 <InlineMath math="p" /> をとり、クロネッカーの構成（Proposition 1.3-1）で <InlineMath math="p" /> の根 <InlineMath math="\alpha" /> をもつ拡大体 <InlineMath math="K" /> を作る。<InlineMath math="p \mid f" /> かつ <InlineMath math="p \mid f'" /> なので <InlineMath math="f(\alpha) = f'(\alpha) = 0" /> であり、(1) より <InlineMath math="\alpha" /> は <InlineMath math="f" /> の重根である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) の判定法を、1 の冪根を与える多項式 <InlineMath math="x^n - 1" /> に使ってみます。結果は標数によって大きく異なります。
            </p>

            <ContentBox type="example" title={<span>Example 2.1-4 (<InlineMath math="x^n - 1" /> の重根)</span>}>
                <p>(1) 体 <InlineMath math="F" /> の標数が <InlineMath math="n" /> を割り切らないとする（標数 0 も含む）。このとき <InlineMath math="n \neq 0" /> は <InlineMath math="F" /> で可逆で、</p>
                <BlockMath math="x \cdot \frac{1}{n}(x^n - 1)' - (x^n - 1) = 1" />
                <p>なので <InlineMath math="\gcd(x^n - 1, nx^{n-1}) = 1" /> であり、<InlineMath math="x^n - 1" /> はどの拡大体でも重根をもたない。特に、その根（1 の <InlineMath math="n" /> 乗根）はちょうど <InlineMath math="n" /> 個ある。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{F}_p" /> 上では <InlineMath math="(x^p - 1)' = 0" /> である。実際、§2.3 で示す <InlineMath math="(a + b)^p = a^p + b^p" /> により <InlineMath math="x^p - 1 = (x - 1)^p" /> となり、<InlineMath math="1" /> は重複度 <InlineMath math="p" /> の根である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                既約多項式の場合、判定はさらに簡単になります。
            </p>

            <ContentBox type="corollary" title="Corollary 2.1-1 (既約多項式の重根)">
                <p>既約多項式 <InlineMath math="f \in F[x]" /> がある拡大体で重根をもつことと、<InlineMath math="f' = 0" /> であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \gcd(f, f')" /> は <InlineMath math="f" /> の約数なので、<InlineMath math="f" /> の既約性から <InlineMath math="d = 1" /> または <InlineMath math="d = f" />（モニックに正規化して定数倍を除く）である。Theorem 2.1-1 (2) より、重根をもつ <InlineMath math="\iff d = f \iff f \mid f'" /> である。<InlineMath math="f' \neq 0" /> なら <InlineMath math="\deg f' < \deg f" /> なので <InlineMath math="f \nmid f'" /> である。よって <InlineMath math="f \mid f' \iff f' = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                標数 <InlineMath math="p" /> では、既約なのに重根をもつ多項式が実際に存在します。
            </p>

            <ContentBox type="example" title={<span>Example 2.1-5 (<InlineMath math="\mathbb{F}_p(t)" /> 上の <InlineMath math="x^p - t" />)</span>}>
                <p><InlineMath math="F = \mathbb{F}_p(t)" /> を有理関数体とし、<InlineMath math="f = x^p - t \in F[x]" /> とする。<InlineMath math="t" /> は <InlineMath math="\mathbb{F}_p[t]" /> の素元で、<InlineMath math="f" /> は素元 <InlineMath math="t" /> についてアイゼンシュタインの判定法（3-9 環論 の Theorem 8.4-1）の条件を満たすので、<InlineMath math="F" /> 上既約である。一方 <InlineMath math="f' = p x^{p-1} = 0" /> なので、Corollary 2.1-1 より <InlineMath math="f" /> は重根をもつ。</p>
                <p className="mt-2">具体的には、<InlineMath math="f" /> の根 <InlineMath math="\beta" /> を 1 つとると <InlineMath math="\beta^p = t" /> であり、</p>
                <BlockMath math="x^p - t = x^p - \beta^p = (x - \beta)^p" />
                <p>となる（§2.3 の <InlineMath math="(a + b)^p = a^p + b^p" /> による）。<InlineMath math="f" /> は相異なる根を 1 つしかもたない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Corollary 2.1-1 により、既約多項式の重根の問題は「微分が <InlineMath math="0" /> になる多項式はどんなものか」に帰着します。
            </p>

            <ContentBox type="remark" title="微分が 0 になる多項式">
                <p><InlineMath math="f = \sum a_k x^k" /> について <InlineMath math="f' = 0" /> は、すべての <InlineMath math="k" /> で <InlineMath math="k a_k = 0" /> となることです。標数 0 では <InlineMath math="k \neq 0" /> なので <InlineMath math="a_k = 0" />（<InlineMath math="k \geq 1" />）、つまり <InlineMath math="f" /> は定数です。したがって標数 0 の体上の既約多項式は決して重根をもちません。標数 <InlineMath math="p" /> では、<InlineMath math="k a_k = 0" /> は「<InlineMath math="p \mid k" /> または <InlineMath math="a_k = 0" />」と同値なので、<InlineMath math="f' = 0" /> となるのは <InlineMath math="f(x) = g(x^p)" /> の形の多項式に限られます。この観察が次節の分離性の議論の出発点になります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>形式的微分 <InlineMath math="(\sum a_k x^k)' = \sum k a_k x^{k-1}" /> は線形性とライプニッツ則を満たす。</li>
                    <li><InlineMath math="\alpha" /> が重根 <InlineMath math="\iff f(\alpha) = f'(\alpha) = 0" /> であり、<InlineMath math="f" /> がどの拡大体でも重根をもたない <InlineMath math="\iff \gcd(f, f') = 1" /> である。</li>
                    <li>既約多項式が重根をもつのは <InlineMath math="f' = 0" /> のときに限り、それは標数 <InlineMath math="p" /> で <InlineMath math="f(x) = g(x^p)" /> の形のときにだけ起こる。</li>
                    <li><InlineMath math="\mathbb{F}_p(t)" /> 上の <InlineMath math="x^p - t" /> は既約だが重根をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
