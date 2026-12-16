import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DominatedConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                単調収束定理は非負値の増大列にしか使えませんでした。符号を変える関数や単調でない列については、「列全体を1つの可積分関数で押さえられる」ことが、極限と積分を交換するための十分条件になります。これがルベーグの優収束定理で、解析学で最もよく使われる定理の1つです。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">優収束定理</h2>

            <p className="leading-relaxed">
                Example 3.4-1 のような「質量の逃亡」は、列全体を押さえる可積分関数があれば起こりません。証明では、非負値関数 <InlineMath math="2g - |f_n - f|" /> にファトゥの補題を適用します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.6-1 (ルベーグの優収束定理)">
                <p><InlineMath math="f_n, f" /> を実数値可測関数とし、<InlineMath math="f_n \to f" /> a.e. とする。可積分関数 <InlineMath math="g" /> があって、すべての <InlineMath math="n" /> について <InlineMath math="|f_n| \le g" /> a.e. であるとする。このとき <InlineMath math="f" /> は可積分であり、</p>
                <BlockMath math="\lim_{n \to \infty} \int |f_n - f| \, d\mu = 0" />
                <p>が成り立つ。特に <InlineMath math="\int f_n \, d\mu \to \int f \, d\mu" /> である。この定理を<b>優収束定理（dominated convergence theorem、DCT）</b>といい、<InlineMath math="g" /> を<b>優関数</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>収束しない点の集合と、<InlineMath math="|f_n| \le g" /> が成り立たない点の集合（可算個）の和を <InlineMath math="N" /> とすると、<InlineMath math="N" /> は零集合である。<InlineMath math="f_n, f, g" /> に <InlineMath math="\mathbf{1}_{N^c}" /> を掛けても、仮定と結論に現れる積分は変わらない（Proposition 3.5-1 (3)）。そこで、すべての点で <InlineMath math="f_n \to f" />、<InlineMath math="|f_n| \le g" /> であるとしてよい。</p>
                <p>極限をとると <InlineMath math="|f| \le g" /> なので、<InlineMath math="f" /> は可積分である。また <InlineMath math="|f_n - f| \le |f_n| + |f| \le 2g" /> なので、<InlineMath math="h_n = 2g - |f_n - f|" /> は非負値可測関数であり、各点で <InlineMath math="h_n \to 2g" /> である。ファトゥの補題（Lemma 3.4-1）より</p>
                <BlockMath math="\begin{aligned} \int 2g &= \int \liminf_{n \to \infty} h_n \le \liminf_{n \to \infty} \int h_n \\ &= \int 2g - \limsup_{n \to \infty} \int |f_n - f| \end{aligned}" />
                <p>である（最後の等号は線形性と <InlineMath math="\int 2g < \infty" /> による）。両辺から有限の値 <InlineMath math="\int 2g" /> を引くと <InlineMath math="\limsup \int |f_n - f| \le 0" /> となり、<InlineMath math="\int |f_n - f| \to 0" /> である。最後に、三角不等式（Proposition 3.5-1 (2)）より</p>
                <BlockMath math="\Bigl|\int f_n - \int f\Bigr| \le \int |f_n - f| \to 0" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                優収束定理を使うときの要点は、<InlineMath math="n" /> によらない優関数をうまく見つけることです。
            </p>

            <ContentBox type="example" title="Example 3.6-1 (優関数の選び方)">
                <p>次の極限を求める。</p>
                <BlockMath math="\lim_{n \to \infty} \int_0^\infty \frac{n \sin(x/n)}{x(1 + x^2)} \, dx" />
                <p>被積分関数を <InlineMath math="f_n(x)" /> とおく。</p>
                <p>(収束) <InlineMath math="x > 0" /> を固定すると、<InlineMath math="t = x/n \to 0" /> で <InlineMath math="\sin t / t \to 1" /> なので、<InlineMath math="n \sin(x/n)/x \to 1" /> であり、<InlineMath math="f_n(x) \to 1/(1 + x^2)" /> である。</p>
                <p>(優関数) <InlineMath math="|\sin t| \le |t|" /> より <InlineMath math="|n \sin(x/n)| \le x" /> なので、<InlineMath math="|f_n(x)| \le g(x) = 1/(1 + x^2)" /> である。<InlineMath math="g" /> は単調収束定理と Theorem 3.2-1 より <InlineMath math="\displaystyle \int_0^\infty g = \lim_n \arctan n = \pi/2 < \infty" /> で可積分である。</p>
                <p>優収束定理より、極限は <InlineMath math="\displaystyle \int_0^\infty \frac{dx}{1 + x^2} = \frac{\pi}{2}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-2 (極限計算への応用)">
                <p><InlineMath math="f_n(x) = (1 - x/n)^n \mathbf{1}_{[0, n]}(x)" /> とする。<InlineMath math="x \ge 0" /> を固定すると、<InlineMath math="n > x" /> で <InlineMath math="f_n(x) = (1 - x/n)^n \to e^{-x}" /> である。また <InlineMath math="0 \le t < 1" /> で <InlineMath math="\log(1 - t) \le -t" /> なので、<InlineMath math="0 \le x < n" /> では</p>
                <BlockMath math="\Bigl(1 - \frac{x}{n}\Bigr)^n = e^{n \log(1 - x/n)} \le e^{-x}" />
                <p>である（<InlineMath math="x = n" /> では左辺は <InlineMath math="0" />）。<InlineMath math="e^{-x}" /> は <InlineMath math="[0, \infty)" /> 上で可積分なので（Example 3.3-1）、優収束定理より</p>
                <BlockMath math="\lim_{n \to \infty} \int_0^n \Bigl(1 - \frac{x}{n}\Bigr)^n dx = \int_0^\infty e^{-x} \, dx = 1" />
                <p>である。左辺の積分は <InlineMath math="n/(n + 1)" /> と直接計算でき、確かに <InlineMath math="1" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-3 (優関数がない例)">
                <p><InlineMath math="f_n = n \mathbf{1}_{(0, 1/n)}" /> は各点で <InlineMath math="0" /> に収束するが、<InlineMath math="\int f_n = 1" /> なので、極限と積分は交換できない。優関数 <InlineMath math="g" /> があれば <InlineMath math="\displaystyle g \ge \sup_n f_n" /> a.e. である。<InlineMath math="0 < x < 1" /> について <InlineMath math="f_n(x) = n" /> となるのは <InlineMath math="n < 1/x" /> のときなので、<InlineMath math="\displaystyle \sup_n f_n(x) \ge 1/x - 1" /> である。</p>
                <BlockMath math="\int_{(0, 1)} \Bigl(\frac{1}{x} - 1\Bigr) dx = \infty" />
                <p>なので（Example 3.5-1 (2) と同様）、可積分な優関数は存在しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">優収束定理の応用</h2>

            <p className="leading-relaxed">
                有限測度空間では、定数関数が可積分なので、一様に有界な列には優収束定理がそのまま使えます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.6-1 (有限測度空間での有界収束定理)">
                <p><InlineMath math="\mu(X) < \infty" /> とし、可測関数の列 <InlineMath math="f_n" /> が <InlineMath math="f" /> に概収束し、定数 <InlineMath math="M" /> についてすべての <InlineMath math="n" /> で <InlineMath math="|f_n| \le M" /> a.e. であるとする。このとき <InlineMath math="\int f_n \, d\mu \to \int f \, d\mu" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定数関数 <InlineMath math="g = M" /> は <InlineMath math="\int g = M\mu(X) < \infty" /> なので可積分である。<InlineMath math="g" /> を優関数として Theorem 3.6-1 を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                一様収束しない列でも、有界でありさえすれば積分の極限を求められます。
            </p>

            <ContentBox type="example" title="Example 3.6-4 (有界収束定理の適用)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f_n(x) = x^n" /> は <InlineMath math="0" /> に概収束し（Example 2.4-1）、<InlineMath math="|f_n| \le 1" /> である。<InlineMath math="\lambda([0, 1]) = 1 < \infty" /> なので、有界収束定理より <InlineMath math="\displaystyle \int_0^1 x^n \, dx \to 0" /> である。実際 <InlineMath math="\displaystyle \int_0^1 x^n \, dx = 1/(n + 1)" /> である。この列は <InlineMath math="[0, 1)" /> 上で一様収束しない（Example 2.5-2）ので、リーマン積分の一様収束の定理は使えない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                優収束定理のもう1つの重要な応用は、パラメータを含む積分の微分です。微分も差分商の極限なので、優関数があれば積分記号の中で微分できます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.6-2 (積分記号下の微分)">
                <p><InlineMath math="I" /> を開区間とし、<InlineMath math="f: X \times I \to \mathbb{R}" /> が次の3条件を満たすとする。</p>
                <p>(1) 各 <InlineMath math="t \in I" /> について、<InlineMath math="x \mapsto f(x, t)" /> は可積分である。</p>
                <p>(2) 各 <InlineMath math="x \in X" /> について、<InlineMath math="t \mapsto f(x, t)" /> は <InlineMath math="I" /> 上で微分可能である。</p>
                <p>(3) 可積分関数 <InlineMath math="g" /> があって、すべての <InlineMath math="x, t" /> で <InlineMath math="|\partial_t f(x, t)| \le g(x)" /> である。</p>
                <p>このとき <InlineMath math="F(t) = \int f(x, t) \, d\mu(x)" /> は <InlineMath math="I" /> 上で微分可能であり、次が成り立つ。</p>
                <BlockMath math="F'(t) = \int \partial_t f(x, t) \, d\mu(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t \in I" /> を固定し、<InlineMath math="h_n \neq 0" />、<InlineMath math="h_n \to 0" />、<InlineMath math="t + h_n \in I" /> を満たす任意の数列をとる。</p>
                <BlockMath math="q_n(x) = \frac{f(x, t + h_n) - f(x, t)}{h_n}" />
                <p>は可測で、(2) より各 <InlineMath math="x" /> で <InlineMath math="q_n(x) \to \partial_t f(x, t)" /> である。特に <InlineMath math="\partial_t f(\cdot, t)" /> は可測である（Theorem 2.2-1）。平均値の定理より、<InlineMath math="t" /> と <InlineMath math="t + h_n" /> の間の <InlineMath math="\xi" /> があって <InlineMath math="q_n(x) = \partial_t f(x, \xi)" /> なので、(3) より <InlineMath math="|q_n(x)| \le g(x)" /> である。優収束定理と線形性より</p>
                <BlockMath math="\frac{F(t + h_n) - F(t)}{h_n} = \int q_n \, d\mu \to \int \partial_t f(x, t) \, d\mu(x)" />
                <p>である。数列 <InlineMath math="h_n" /> は任意なので、<InlineMath math="F" /> は <InlineMath math="t" /> で微分可能で、導関数は右辺に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的なパラメータ積分で、積分記号下の微分と直接計算が一致することを確かめます。
            </p>

            <ContentBox type="example" title="Example 3.6-5 (積分記号下の微分の計算)">
                <p><InlineMath math="\displaystyle F(t) = \int_0^\infty e^{-x} \cos(tx) \, dx" />（<InlineMath math="t \in \mathbb{R}" />）とする。部分積分を2回行うと <InlineMath math="F(t) = \frac{1}{1 + t^2}" /> が得られる。</p>
                <p><InlineMath math="f(x, t) = e^{-x}\cos(tx)" /> について <InlineMath math="\partial_t f = -xe^{-x}\sin(tx)" /> であり、</p>
                <BlockMath math="|\partial_t f(x, t)| \le g(x) = xe^{-x}" />
                <p>である。<InlineMath math="\displaystyle \int_0^\infty xe^{-x} \, dx = 1" />（Example 3.3-5）なので <InlineMath math="g" /> は可積分であり、Theorem 3.6-2 より</p>
                <BlockMath math="F'(t) = -\int_0^\infty xe^{-x}\sin(tx) \, dx" />
                <p>である。一方 <InlineMath math="F(t) = (1 + t^2)^{-1}" /> を直接微分すると <InlineMath math="F'(t) = -2t/(1 + t^2)^2" /> なので、</p>
                <BlockMath math="\int_0^\infty xe^{-x}\sin(tx) \, dx = \frac{2t}{(1 + t^2)^2}" />
                <p>が得られる。たとえば <InlineMath math="t = 1" /> では値は <InlineMath math="1/2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                優関数の仮定は十分条件ですが、まったく取り去ることはできません。
            </p>

            <ContentBox type="remark" title="優関数の存在が本質的であること">
                <p>Example 3.6-3 が示すように、各点収束だけでは積分の収束は保証されません。優関数の存在は、「質量が逃げない」ことを保証する条件です。ただし、優関数は必要条件ではありません。確率論では、より弱い<b>一様可積分性</b> <InlineMath math="\displaystyle \lim_{M \to \infty} \sup_n \int_{\{|f_n| > M\}} |f_n| = 0" /> を仮定すれば、有限測度空間で概収束（あるいは測度収束）から <InlineMath math="L^1" /> 収束が従うことが示されます（ヴィタリの収束定理、確率論）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ルベーグの優収束定理（DCT）」の内容を、次にまとめます。次の第4章では「<InlineMath math="L^p" />空間」を学びます。
            </p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>概収束する列が可積分な優関数で押さえられれば、<InlineMath math="\int |f_n - f| \to 0" /> であり、極限と積分を交換できる（優収束定理）。</li>
                    <li>証明は <InlineMath math="2g - |f_n - f|" /> にファトゥの補題を適用する。</li>
                    <li>有限測度空間では、一様に有界な列に対して有界収束定理が成り立つ。</li>
                    <li>偏導関数が可積分関数で押さえられれば、積分記号の下で微分できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
