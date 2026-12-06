import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EisensteinCriterion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                多項式が既約かどうかを判定するのは一般に難しい問題です。3 次以下なら根の有無で判定できますが、高次の多項式には別の方法が必要です。この節では、係数の素因数についての簡単な条件から既約性を結論するアイゼンシュタインの判定法と、変数変換や法 <InlineMath math="p" /> での還元を用いた判定の工夫を学びます。以下、<InlineMath math="D" /> は UFD、<InlineMath math="K" /> はその商体とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アイゼンシュタインの判定法</h2>

            <p className="leading-relaxed">
                最高次以外の係数がすべて素元 <InlineMath math="p" /> で割り切れ、定数項が <InlineMath math="p^2" /> で割り切れないなら、既約であるというのが判定法の内容です。
            </p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (アイゼンシュタインの判定法)">
                <p><InlineMath math="f = a_n x^n + a_{n-1}x^{n-1} + \cdots + a_0 \in D[x]" />（<InlineMath math="n \geq 1" />）と素元 <InlineMath math="p" /> が次を満たすとする。</p>
                <p className="mt-2">(1) <InlineMath math="p \nmid a_n" /></p>
                <p className="mt-2">(2) <InlineMath math="p \mid a_i" />（<InlineMath math="0 \leq i \leq n - 1" />）</p>
                <p className="mt-2">(3) <InlineMath math="p^2 \nmid a_0" /></p>
                <p className="mt-2">このとき <InlineMath math="f" /> は <InlineMath math="K[x]" /> で既約である。さらに <InlineMath math="f" /> が原始的なら、<InlineMath math="D[x]" /> でも既約である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = c(f)f_0" /> と書くと、<InlineMath math="c(f)" /> は <InlineMath math="a_n" /> を割るので <InlineMath math="p \nmid c(f)" /> であり、<InlineMath math="f_0" /> も条件 (1)〜(3) を満たす（<InlineMath math="p" /> は素元なので <InlineMath math="p \mid c(f) b" /> から <InlineMath math="p \mid b" /> が従う）。<InlineMath math="K[x]" /> での既約性は <InlineMath math="f" /> と <InlineMath math="f_0" /> で同じなので、<InlineMath math="f" /> は原始的としてよい。Corollary 8.2-1 より、<InlineMath math="D[x]" /> で <InlineMath math="f = gh" />（<InlineMath math="\deg g = k \geq 1" />、<InlineMath math="\deg h = n - k \geq 1" />）と分解できないことを示せばよい。</p>
                <p className="mt-2">そのような分解があったと仮定し、係数を <InlineMath math="\bar{D} = D/(p)" /> に還元する。(2) より <InlineMath math="\bar{f} = \bar{a}_n x^n" /> であり、(1) より <InlineMath math="\bar{a}_n \neq 0" /> である。<InlineMath math="g, h" /> の最高次係数の積が <InlineMath math="a_n" /> なので、それらも <InlineMath math="p" /> で割り切れず、<InlineMath math="\deg \bar{g} = k" />、<InlineMath math="\deg \bar{h} = n - k" /> である。<InlineMath math="\bar{D}" /> は整域なので、その商体 <InlineMath math="L" /> 上の多項式環 <InlineMath math="L[x]" />（UFD）で <InlineMath math="\bar{g}\bar{h} = \bar{a}_n x^n" /> を考えると、<InlineMath math="x" /> は既約元なので、分解の一意性より <InlineMath math="\bar{g} = b x^k" />、<InlineMath math="\bar{h} = c x^{n-k}" /> となる。<InlineMath math="k, n - k \geq 1" /> なので、<InlineMath math="\bar{g}, \bar{h}" /> の定数項は <InlineMath math="0" />、すなわち <InlineMath math="g, h" /> の定数項 <InlineMath math="g_0, h_0" /> は <InlineMath math="p" /> で割り切れる。すると <InlineMath math="a_0 = g_0 h_0" /> は <InlineMath math="p^2" /> で割り切れ、(3) に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                条件を確かめるだけで、高次の多項式の既約性が分かります。
            </p>

            <ContentBox type="example" title={<span>Example 8.4-1 (<InlineMath math="x^5 - 6x + 3" />)</span>}>
                <p><InlineMath math="f = x^5 - 6x + 3 \in \mathbb{Z}[x]" /> と <InlineMath math="p = 3" /> を考える。最高次係数 <InlineMath math="1" /> は <InlineMath math="3" /> で割り切れず、他の係数 <InlineMath math="0, 0, 0, -6, 3" /> はすべて <InlineMath math="3" /> で割り切れ、定数項 <InlineMath math="3" /> は <InlineMath math="9" /> で割り切れない。よって <InlineMath math="f" /> は <InlineMath math="\mathbb{Q}[x]" /> で既約であり、モニックなので <InlineMath math="\mathbb{Z}[x]" /> でも既約である。5 次式なので、根の有無だけでは既約性を判定できない例である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 8.4-2 (<InlineMath math="x^n - p" /> と累乗根の無理性)</span>}>
                <p>素数 <InlineMath math="p" /> と <InlineMath math="n \geq 1" /> について、<InlineMath math="x^n - p" /> は <InlineMath math="p" /> についてアイゼンシュタインの条件を満たすので、<InlineMath math="\mathbb{Q}[x]" /> で既約である。したがって <InlineMath math="\mathbb{Q}[x]" /> には任意の次数の既約多項式が存在する。<InlineMath math="n \geq 2" /> で <InlineMath math="\sqrt[n]{p}" /> が有理数なら、因数定理より <InlineMath math="x - \sqrt[n]{p}" /> が <InlineMath math="\mathbb{Q}[x]" /> での因子になり既約性に反するので、<InlineMath math="\sqrt[n]{p}" /> は無理数である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変数変換と法 <InlineMath math="p" /> での還元</h2>

            <p className="leading-relaxed">
                アイゼンシュタインの条件をそのままでは満たさない多項式でも、変数を平行移動すると満たすことがあります。
            </p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (平行移動と既約性)">
                <p><InlineMath math="a \in D" /> とする。<InlineMath math="f(x) \in D[x]" /> が既約であることと、<InlineMath math="f(x + a)" /> が既約であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多項式環の普遍性（Theorem 4.2-1）より、<InlineMath math="x \mapsto x + a" /> と <InlineMath math="x \mapsto x - a" /> で定まる環準同型 <InlineMath math="\sigma, \tau : D[x] \to D[x]" />（<InlineMath math="D" /> 上で恒等写像）がある。<InlineMath math="\tau\sigma" /> と <InlineMath math="\sigma\tau" /> は <InlineMath math="x \mapsto x" /> となるので、普遍性の一意性から恒等写像であり、<InlineMath math="\sigma" /> は環同型である。環同型は単元を単元に、積への分解を積への分解に写すので、既約性を保つ。<InlineMath math="\sigma(f) = f(x + a)" /> なので主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この方法の代表的な応用が、円分多項式の既約性です。
            </p>

            <ContentBox type="example" title={<span>Example 8.4-3 (円分多項式 <InlineMath math="\Phi_p" />)</span>}>
                <p>素数 <InlineMath math="p" /> について <InlineMath math="\Phi_p(x) = x^{p-1} + x^{p-2} + \cdots + x + 1 = \frac{x^p - 1}{x - 1}" /> とおく。<InlineMath math="x" /> を <InlineMath math="x + 1" /> に置き換えると、二項定理より</p>
                <BlockMath math="\begin{aligned} \Phi_p(x + 1) &= \frac{(x + 1)^p - 1}{x} = \sum_{k=1}^{p} \binom{p}{k} x^{k-1} \\ &= x^{p-1} + p\,x^{p-2} + \cdots + p \end{aligned}" />
                <p>である。<InlineMath math="1 \leq k \leq p - 1" /> で <InlineMath math="\binom{p}{k}" /> は <InlineMath math="p" /> で割り切れ、定数項 <InlineMath math="\binom{p}{1} = p" /> は <InlineMath math="p^2" /> で割り切れないので、アイゼンシュタインの条件を満たす。よって <InlineMath math="\Phi_p(x + 1)" /> は既約であり、Proposition 8.4-1 より <InlineMath math="\Phi_p(x)" /> も <InlineMath math="\mathbb{Z}[x]" /> および <InlineMath math="\mathbb{Q}[x]" /> で既約である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                もう 1 つの方法は、係数を法 <InlineMath math="p" /> で還元して有限体上で調べることです。有限体上では可能な因子が有限個しかないので、既約性を直接確かめられます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 8.4-2 (法 <InlineMath math="p" /> での還元)</span>}>
                <p><InlineMath math="f \in \mathbb{Z}[x]" /> をモニックな次数正の多項式、<InlineMath math="p" /> を素数とする。係数を法 <InlineMath math="p" /> で還元した <InlineMath math="\bar{f} \in \mathbb{F}_p[x]" /> が既約ならば、<InlineMath math="f" /> は <InlineMath math="\mathbb{Q}[x]" /> で既約である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が <InlineMath math="\mathbb{Q}[x]" /> で既約でないとすると、<InlineMath math="f" /> はモニックで原始的なので、Corollary 8.2-1 より <InlineMath math="f = gh" />（<InlineMath math="g, h \in \mathbb{Z}[x]" />、<InlineMath math="\deg g, \deg h \geq 1" />）と書ける。最高次係数の積は <InlineMath math="1" /> なので、符号を調整して <InlineMath math="g, h" /> はモニックとしてよい。還元すると <InlineMath math="\bar{f} = \bar{g}\bar{h}" /> で、<InlineMath math="\bar{g}, \bar{h}" /> はモニックなので次数は <InlineMath math="g, h" /> と等しく、ともに 1 以上である。これは <InlineMath math="\bar{f}" /> の既約性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                法 2 での還元を使った例を見ます。
            </p>

            <ContentBox type="example" title={<span>Example 8.4-4 (<InlineMath math="x^3 + 3x^2 + 4x + 7" /> の既約性)</span>}>
                <p><InlineMath math="f = x^3 + 3x^2 + 4x + 7" /> を法 2 で還元すると <InlineMath math="\bar{f} = x^3 + x^2 + 1 \in \mathbb{F}_2[x]" /> である。<InlineMath math="\bar{f}(0) = 1" />、<InlineMath math="\bar{f}(1) = 1 + 1 + 1 = 1" /> なので <InlineMath math="\bar{f}" /> は <InlineMath math="\mathbb{F}_2" /> に根をもたず、3 次式なので既約である。Proposition 8.4-2 より <InlineMath math="f" /> は <InlineMath math="\mathbb{Q}[x]" /> で既約である。なお、法 3 で還元すると <InlineMath math="x^3 + x + 1" /> となり <InlineMath math="x = 1" /> を根にもつ（<InlineMath math="1 + 1 + 1 = 3 \equiv 0" />）が、これは既約性の判定に使えないだけで矛盾ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                既約性の判定は、計算機による代数計算の基本的な課題でもあります。
            </p>

            <ContentBox type="remark" title="既約性判定のアルゴリズム">
                <p>有限体上の多項式の因数分解には、ベルレカンプのアルゴリズムなどの効率的な方法があります。整数係数の多項式は、法 <InlineMath math="p" /> での分解をヘンゼルの補題で <InlineMath math="p" /> の冪を法とする分解に持ち上げ、それを整数係数の分解と照合することで因数分解できます（ザッセンハウスのアルゴリズム）。これらは数式処理システムで実際に使われており、A-8 計算代数で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>アイゼンシュタインの判定法：<InlineMath math="p \nmid a_n" />、<InlineMath math="p \mid a_i" />（<InlineMath math="i < n" />）、<InlineMath math="p^2 \nmid a_0" /> なら <InlineMath math="K[x]" /> で既約である。</li>
                    <li><InlineMath math="x^n - p" /> は任意の <InlineMath math="n" /> で既約であり、<InlineMath math="\mathbb{Q}[x]" /> には任意の次数の既約多項式がある。</li>
                    <li>平行移動 <InlineMath math="x \mapsto x + a" /> は既約性を保ち、円分多項式 <InlineMath math="\Phi_p" /> の既約性が示せる。</li>
                    <li>モニックな整数係数多項式は、法 <InlineMath math="p" /> での還元が既約なら <InlineMath math="\mathbb{Q}[x]" /> で既約である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
