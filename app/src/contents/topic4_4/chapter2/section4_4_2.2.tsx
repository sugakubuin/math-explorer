import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LaplaceMethod() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">大きなパラメータ <InlineMath math="x" /> をもつ指数型の積分 <InlineMath math="\int e^{x\phi(t)}g(t)\,dt" /> は、<InlineMath math="\phi" /> が最大になる点のごく近くだけで値が決まります。この考えを正確にしたものがラプラスの方法です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">指数の肩に大きな数が掛かると、被積分関数の値は場所によって桁違いになります。最大の点の付近が圧倒的に大きく、ほかの部分は全体に比べて無視できます。そのため、最大点の近くの情報だけで積分が近似できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ワトソンの補題</h2>
            <p className="leading-relaxed">まず、指数が <InlineMath math="-xt" /> という基本の場合を扱います。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (ワトソンの補題)">
                <p><InlineMath math="f" /> は <InlineMath math="(0, \infty)" /> で可測で <InlineMath math="|f(t)| \le Me^{ct}" />（<InlineMath math="t \ge 1" />）、<InlineMath math="(0,1)" /> で可積分とする。<InlineMath math="\lambda > 0" /> と係数 <InlineMath math="a_n" /> により、<InlineMath math="t \to 0" /> で <InlineMath math="\displaystyle f(t) = t^{\lambda-1}\bigl(\sum_{n \le N}a_nt^n + O(t^{N+1})\bigr)" /> がすべての <InlineMath math="N" /> で成り立つならば、<InlineMath math="x \to \infty" /> で次の漸近展開が成り立つ。</p>
                <BlockMath math="\int_0^\infty e^{-xt}f(t)\,dt \sim \sum_{n=0}^\infty\frac{a_n\,\Gamma(\lambda+n)}{x^{\lambda+n}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N" /> を固定し、<InlineMath math="\delta > 0" /> を <InlineMath math="(0, \delta)" /> で剰余が <InlineMath math="Ct^{\lambda+N}" /> 以下になるようにとる。<InlineMath math="t \ge \delta" /> の部分の積分は、指数的に小さい。<InlineMath math="(0, \delta)" /> の剰余の積分は</p>
                <BlockMath math="C\int_0^\infty t^{\lambda+N}e^{-xt}dt = \frac{C\,\Gamma(\lambda+N+1)}{x^{\lambda+N+1}}" />
                <p>以下である。主要な各項は、積分範囲を <InlineMath math="(0,\infty)" /> に広げても指数的に小さい誤差しか生じず、その値は Example 1.1-3 より <InlineMath math="a_n\Gamma(\lambda+n)/x^{\lambda+n}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">形式的には、<InlineMath math="f" /> の展開を代入して項別に積分した結果になります。</p>

            <ContentBox type="example" title="Example 2.2-1 (指数積分型)">
                <p><InlineMath math="\displaystyle f(t) = 1/(1+t) = \sum(-1)^nt^n" />、<InlineMath math="\lambda = 1" /> とすると次を得る。右辺は発散級数である。</p>
                <BlockMath math="\int_0^\infty\frac{e^{-xt}}{1+t}\,dt \sim \sum_{n=0}^\infty\frac{(-1)^n\,n!}{x^{n+1}}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (相補誤差関数)">
                <p><InlineMath math="s^2 = x^2 + x^2t" /> と置換すると、次の積分はワトソンの補題の形になる。</p>
                <BlockMath math="\int_x^\infty e^{-s^2}ds = \frac{x\,e^{-x^2}}{2}\int_0^\infty\frac{e^{-x^2t}}{\sqrt{1+t}}\,dt" />
                <p><InlineMath math="(1+t)^{-1/2} = 1 - t/2 + \cdots" /> より、右辺は <InlineMath math="\dfrac{e^{-x^2}}{2x}\left(1 - \dfrac{1}{2x^2} + \cdots\right)" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ワトソンの補題は、原点の近くでの関数の展開が、積分の大きなパラメータでの展開に翻訳されることを述べています。原点での指数が低い項ほど、展開の主要な項になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ラプラスの方法</h2>

            <ContentBox type="theorem" title="Theorem 2.2-2 (ラプラスの方法)">
                <p><InlineMath math="\phi" /> を区間 <InlineMath math="[a,b]" /> の <InlineMath math="C^2" /> 級関数、<InlineMath math="g" /> を連続関数とする。<InlineMath math="\phi" /> はただ1つの内点 <InlineMath math="c" /> で最大となり、<InlineMath math="\phi''(c) < 0" />、<InlineMath math="g(c) \ne 0" /> とする。このとき <InlineMath math="x \to \infty" /> で次が成り立つ。</p>
                <BlockMath math="\int_a^be^{x\phi(t)}g(t)\,dt \sim g(c)\,e^{x\phi(c)}\sqrt{\frac{2\pi}{x\,|\phi''(c)|}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\phi(c) = 0" /> としてよい。<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="c" /> の近傍 <InlineMath math="|t - c| < \delta" /> で</p>
                <BlockMath math="\begin{aligned} &\phi''(c) - \varepsilon \le \phi''(t) \le \phi''(c) + \varepsilon \\ &|g(t) - g(c)| \le \varepsilon \end{aligned}" />
                <p>となるようにとる。近傍の外では <InlineMath math="\phi \le -\eta < 0" /> なので、積分は <InlineMath math="O(e^{-\eta x})" /> である。近傍内ではテイラーの定理より、<InlineMath math="\phi(t)" /> は <InlineMath math="(\phi''(c) \pm \varepsilon)(t-c)^2/2" /> ではさまれる。ガウス積分を使い、<InlineMath math="x \to \infty" /> の後に <InlineMath math="\varepsilon \to 0" /> とすれば結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">内点で最大の場合、ピークの幅は <InlineMath math="x^{-1/2}" /> の程度です。その範囲では、指数の肩を2次式で置き換えられます。こうしてガウス積分に帰着することが、右辺に円周率の平方根が現れる理由です。</p>

            <p className="leading-relaxed">最大点が端にあると、形が少し変わります。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (端点で最大の場合)">
                <p><InlineMath math="\phi" /> が端点 <InlineMath math="a" /> でのみ最大で <InlineMath math="\phi'(a) < 0" />、<InlineMath math="g(a) \ne 0" /> なら、次が成り立つ。</p>
                <BlockMath math="\int_a^be^{x\phi(t)}g(t)\,dt \sim \frac{g(a)\,e^{x\phi(a)}}{x\,|\phi'(a)|}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.2-2 の証明と同じく、<InlineMath math="a" /> の近くだけが寄与する。そこで <InlineMath math="\phi(t) - \phi(a)" /> は <InlineMath math="(\phi'(a) \pm \varepsilon)(t-a)" /> ではさまれ、指数関数の積分 <InlineMath math="\displaystyle \int_0^\infty e^{-kxu}du = 1/(kx)" /> を使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">端点 <InlineMath math="a" /> で <InlineMath math="\phi'(a) = 0" />、<InlineMath math="\phi''(a) < 0" /> の場合は、ガウス積分の半分なので、Theorem 2.2-2 の右辺の <InlineMath math="1/2" /> 倍になります。</p>

            <ContentBox type="example" title="Example 2.2-3 (変形ベッセル関数)">
                <p><InlineMath math="\displaystyle I_0(x) = \dfrac1\pi\displaystyle\int_0^\pi e^{x\cos\theta}d\theta" /> では、<InlineMath math="\cos\theta" /> は端点 <InlineMath math="\theta = 0" /> で最大になる。上の注意より次を得る。</p>
                <BlockMath math="I_0(x) \sim \frac{e^x}{\sqrt{2\pi x}}" />
            </ContentBox>
            <p className="leading-relaxed">端点で最大で、そこでの傾きが <InlineMath math="0" /> でない場合は、ピークの幅が <InlineMath math="x^{-1}" /> の程度になり、指数関数の積分に帰着します。どの場合かによって、<InlineMath math="x" /> のべきが変わることに注意してください。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="統計学への応用">
                <p>ベイズ統計では、事後分布を最大点のまわりのガウス分布で近似する方法を、ラプラス近似と呼びます。データの数が <InlineMath math="x" /> の役割を果たします。1774年のラプラスの研究が、現代の計算手法の名前に残っています。</p>
            </ContentBox>
            <p className="leading-relaxed">ラプラスの方法は、最大点を見つけ、そのまわりで2次まで展開し、ガウス積分を行うという手順にまとめられます。次節では、この手順をガンマ関数の積分に適用します。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\int e^{-xt}f(t)\,dt" /> は、<InlineMath math="f" /> の原点での展開を項別積分して展開できる（Theorem 2.2-1）。</li>
                    <li>指数型積分の主要項は、指数が最大になる点で決まる（Theorem 2.2-2）。</li>
                    <li>最大点が端点なら、主要項の形が変わる（Proposition 2.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
