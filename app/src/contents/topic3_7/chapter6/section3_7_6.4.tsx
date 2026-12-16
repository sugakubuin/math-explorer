import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConvergenceInDistribution() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                中心極限定理は「標準化した和の分布が正規分布に近づく」という主張で、個々の <InlineMath math="\omega" /> での値については何も述べていません。このような、分布だけに関する収束が分布収束です。これまでの 3 つの収束と違い、<InlineMath math="X_n" /> どうしが同じ確率空間上にある必要すらありません。この節では、分布関数による定義から始め、有界連続関数の期待値による特徴づけを、スコロホッドの表現定理を使って証明します。最後に、4 つの収束概念の関係をまとめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分布収束の定義</h2>

            <p className="leading-relaxed">
                分布は分布関数で決まるので（Theorem 2.2-2）、分布関数の各点収束で定義したくなります。ただし、極限の分布関数が不連続な点は除外します。その理由は直後の例で明らかになります。
            </p>

            <ContentBox type="definition" title="Definition 6.4-1 (分布収束)">
                <p>確率変数 <InlineMath math="X_n" />、<InlineMath math="X" /> の分布関数を <InlineMath math="F_n" />、<InlineMath math="F" /> とする。<InlineMath math="F" /> が連続であるすべての点 <InlineMath math="x" /> で</p>
                <BlockMath math="\lim_{n \to \infty} F_n(x) = F(x)" />
                <p>が成り立つとき、<InlineMath math="X_n" /> は <InlineMath math="X" /> に<b>分布収束（convergence in distribution、法則収束、弱収束）</b>するといい、<InlineMath math="X_n \xrightarrow{d} X" /> と書く。定義は分布だけによるので、<InlineMath math="X_n" /> と <InlineMath math="X" /> は異なる確率空間上にあってもよい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (定数列と不連続点)">
                <p><InlineMath math="X_n = 1/n" />（定数）とすると、<InlineMath math="F_n(x) = 1_{[1/n, \infty)}(x)" /> である。極限として期待される <InlineMath math="X = 0" /> の分布関数は <InlineMath math="F = 1_{[0, \infty)}" /> である。<InlineMath math="x > 0" /> なら <InlineMath math="n > 1/x" /> で <InlineMath math="F_n(x) = 1 = F(x)" />、<InlineMath math="x < 0" /> なら <InlineMath math="F_n(x) = 0 = F(x)" /> である。しかし <InlineMath math="x = 0" /> では <InlineMath math="F_n(0) = 0" /> で、<InlineMath math="F(0) = 1" /> に収束しない。<InlineMath math="0" /> は <InlineMath math="F" /> の不連続点なので、定義により <InlineMath math="X_n \xrightarrow{d} 0" /> である。不連続点を除外しなければ、<InlineMath math="1/n \to 0" /> という自然な収束さえ排除されてしまう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-2 (一様乱数の最大値の極限分布)">
                <p><InlineMath math="U_1, \ldots, U_n" /> を <InlineMath math="U(0, 1)" /> の i.i.d. 列、<InlineMath math="\displaystyle M_n = \max_i U_i" />、<InlineMath math="Y_n = n(1 - M_n)" /> とする。<InlineMath math="P(M_n \le x) = x^n" />（<InlineMath math="0 \le x \le 1" />）なので、<InlineMath math="0 \le y \le n" /> について</p>
                <BlockMath math="P(Y_n > y) = P\Big(M_n < 1 - \frac{y}{n}\Big) = \Big(1 - \frac{y}{n}\Big)^n \to e^{-y}" />
                <p>である。<InlineMath math="y < 0" /> では <InlineMath math="P(Y_n \le y) = 0" /> なので、すべての <InlineMath math="y" /> で <InlineMath math="Y_n" /> の分布関数は <InlineMath math="\mathrm{Exp}(1)" /> の分布関数 <InlineMath math="1 - e^{-y}" />（<InlineMath math="y \ge 0" />）に収束し、<InlineMath math="Y_n \xrightarrow{d} \mathrm{Exp}(1)" /> である。最大値が 1 に近づく速さは <InlineMath math="1/n" /> の程度で、その誤差を拡大すると指数分布が現れる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                分布収束は、これまでの収束の中で最も弱いものです。まず、確率収束から分布収束が従うことを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (確率収束ならば分布収束)">
                <p><InlineMath math="X_n \xrightarrow{P} X" /> なら <InlineMath math="X_n \xrightarrow{d} X" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="X_n \le x" /> なら、<InlineMath math="X \le x + \varepsilon" /> であるか、<InlineMath math="|X_n - X| > \varepsilon" /> である。また <InlineMath math="X \le x - \varepsilon" /> なら、<InlineMath math="X_n \le x" /> であるか、<InlineMath math="|X_n - X| > \varepsilon" /> である。よって</p>
                <BlockMath math="\begin{aligned} F_n(x) &\le F(x + \varepsilon) + P(|X_n - X| > \varepsilon), \\ F(x - \varepsilon) &\le F_n(x) + P(|X_n - X| > \varepsilon) \end{aligned}" />
                <p>である。<InlineMath math="n \to \infty" /> とすると</p>
                <BlockMath math="F(x - \varepsilon) \le \liminf_{n} F_n(x) \le \limsup_{n} F_n(x) \le F(x + \varepsilon)" />
                <p>となる。<InlineMath math="x" /> が <InlineMath math="F" /> の連続点なら、<InlineMath math="\varepsilon \to 0" /> で両端は <InlineMath math="F(x)" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                一般に逆は成り立ちませんが、極限が定数の場合に限っては、分布収束と確率収束は同じです。この事実は、大数の法則を特性関数で示すときに使います（§8.2）。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (定数への分布収束)">
                <p>定数 <InlineMath math="c" /> について、<InlineMath math="X_n \xrightarrow{d} c" /> と <InlineMath math="X_n \xrightarrow{P} c" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>確率収束から分布収束が従うことは Theorem 6.4-1 である。逆を示す。定数 <InlineMath math="c" /> の分布関数 <InlineMath math="1_{[c, \infty)}" /> は <InlineMath math="c" /> 以外の点で連続なので、<InlineMath math="\varepsilon > 0" /> について <InlineMath math="F_n(c - \varepsilon) \to 0" />、<InlineMath math="F_n(c + \varepsilon) \to 1" /> である。よって</p>
                <BlockMath math="P(|X_n - c| > \varepsilon) \le F_n(c - \varepsilon) + 1 - F_n(c + \varepsilon) \to 0" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                極限が定数でない場合には、分布が同じでも値がまったく違うことがありえます。
            </p>

            <ContentBox type="example" title="Example 6.4-3 (分布収束するが確率収束しない列)">
                <p><InlineMath math="X \sim \mathcal{N}(0, 1)" /> とし、すべての <InlineMath math="n" /> で <InlineMath math="X_n = -X" /> とする。標準正規分布は対称なので <InlineMath math="X_n" /> と <InlineMath math="X" /> は同じ分布をもち、<InlineMath math="X_n \xrightarrow{d} X" /> は自明に成り立つ。しかし <InlineMath math="|X_n - X| = 2|X|" /> なので、<InlineMath math="P(|X_n - X| > 1) = P(|X| > 1/2) \approx 0.617" /> は <InlineMath math="n" /> によらず、<InlineMath math="X_n" /> は <InlineMath math="X" /> に確率収束しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有界連続関数による特徴づけ</h2>

            <p className="leading-relaxed">
                分布収束は分布だけの性質なので、確率空間を取り替えて、同じ分布をもちながら概収束する列を作ることができます。構成には、分位点関数 <InlineMath math="F^{-1}(u) = \inf\{x : F(x) \ge u\}" />（Definition 2.2-2）と、その基本性質 <InlineMath math="F^{-1}(u) \le x \iff u \le F(x)" />（Lemma 2.2-1）を使います。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (スコロホッドの表現定理)">
                <p><InlineMath math="X_n \xrightarrow{d} X" /> とし、分布関数を <InlineMath math="F_n" />、<InlineMath math="F" /> とする。<InlineMath math="\Omega = (0, 1)" /> 上のルベーグ測度で <InlineMath math="Y_n(u) = F_n^{-1}(u)" />、<InlineMath math="Y(u) = F^{-1}(u)" /> とおくと、<InlineMath math="Y_n" /> は <InlineMath math="X_n" /> と、<InlineMath math="Y" /> は <InlineMath math="X" /> と同じ分布をもち、<InlineMath math="Y_n \to Y" /> a.s. である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 2.2-1 より <InlineMath math="P(Y \le x) = P(\{u : u \le F(x)\}) = F(x)" /> なので、<InlineMath math="Y" /> の分布関数は <InlineMath math="F" /> である。<InlineMath math="Y_n" /> も同様である。<InlineMath math="F" /> の不連続点は高々可算個なので（Proposition 2.2-1）、連続点は <InlineMath math="\mathbb{R}" /> で稠密である。<InlineMath math="u \in (0, 1)" /> を固定する。</p>
                <p>(a) <InlineMath math="x < F^{-1}(u)" /> を <InlineMath math="F" /> の連続点とする。Lemma 2.2-1 より <InlineMath math="F(x) < u" /> である。<InlineMath math="F_n(x) \to F(x)" /> なので、十分大きい <InlineMath math="n" /> では <InlineMath math="F_n(x) < u" />、すなわち <InlineMath math="F_n^{-1}(u) > x" /> となる。このような <InlineMath math="x" /> は <InlineMath math="F^{-1}(u)" /> にいくらでも近くとれるので、<InlineMath math="\displaystyle \liminf_n F_n^{-1}(u) \ge F^{-1}(u)" /> である。</p>
                <p>(b) <InlineMath math="u < u' < 1" /> とし、<InlineMath math="x > F^{-1}(u')" /> を <InlineMath math="F" /> の連続点とする。Lemma 2.2-1 より <InlineMath math="F(x) \ge u' > u" /> なので、十分大きい <InlineMath math="n" /> では <InlineMath math="F_n(x) > u" />、すなわち <InlineMath math="F_n^{-1}(u) \le x" /> となる。よって <InlineMath math="\displaystyle \limsup_n F_n^{-1}(u) \le F^{-1}(u')" /> である。</p>
                <p><InlineMath math="F^{-1}" /> は単調非減少なので、不連続点は高々可算個で、ルベーグ測度 0 である。<InlineMath math="F^{-1}" /> が <InlineMath math="u" /> で連続なら、(b) で <InlineMath math="u' \downarrow u" /> とすると <InlineMath math="\displaystyle \limsup_n F_n^{-1}(u) \le F^{-1}(u)" /> となり、(a) と合わせて <InlineMath math="Y_n(u) \to Y(u)" /> である。よって <InlineMath math="Y_n \to Y" /> a.s. である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この表現定理を使うと、分布収束を期待値の収束で特徴づけられます。この特徴づけは分布関数を使わないので、多次元や関数空間に値をとる確率変数にもそのまま一般化でき、現代の確率論では定義として採用されることもあります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-3 (有界連続関数による特徴づけ)">
                <p><InlineMath math="X_n \xrightarrow{d} X" /> であるための必要十分条件は、すべての有界連続関数 <InlineMath math="g : \mathbb{R} \to \mathbb{R}" /> について</p>
                <BlockMath math="\lim_{n \to \infty} E[g(X_n)] = E[g(X)]" />
                <p>が成り立つことである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：Theorem 6.4-2 の <InlineMath math="Y_n, Y" /> をとる。期待値は分布だけで決まるので（Theorem 3.1-1）<InlineMath math="E[g(X_n)] = E[g(Y_n)]" />、<InlineMath math="E[g(X)] = E[g(Y)]" /> である。<InlineMath math="g" /> の連続性より <InlineMath math="g(Y_n) \to g(Y)" /> a.s. であり、<InlineMath math="|g| \le C" /> なので、優収束定理より <InlineMath math="E[g(Y_n)] \to E[g(Y)]" /> である。</p>
                <p>十分性：<InlineMath math="x" /> を <InlineMath math="F" /> の連続点、<InlineMath math="\delta > 0" /> とする。<InlineMath math="(-\infty, x]" /> で 1、<InlineMath math="[x + \delta, \infty)" /> で 0、その間で 1 次関数となる連続関数を <InlineMath math="g" /> とし、<InlineMath math="g" /> を <InlineMath math="\delta" /> だけ左にずらしたものを <InlineMath math="h" /> とする。<InlineMath math="1_{(-\infty, x]} \le g \le 1_{(-\infty, x + \delta]}" />、<InlineMath math="1_{(-\infty, x - \delta]} \le h \le 1_{(-\infty, x]}" /> なので</p>
                <BlockMath math="\begin{aligned} \limsup_n F_n(x) &\le \lim_n E[g(X_n)] = E[g(X)] \le F(x + \delta), \\ \liminf_n F_n(x) &\ge \lim_n E[h(X_n)] = E[h(X)] \ge F(x - \delta) \end{aligned}" />
                <p>となる。<InlineMath math="\delta \to 0" /> とすれば、<InlineMath math="x" /> が連続点なので <InlineMath math="F_n(x) \to F(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                有界性の仮定は外せません。とくに、分布収束しても期待値が収束するとは限りません。
            </p>

            <ContentBox type="example" title="Example 6.4-4 (期待値が収束しない例)">
                <p><InlineMath math="P(X_n = n) = 1/n" />、<InlineMath math="P(X_n = 0) = 1 - 1/n" /> とする。Example 6.2-1 と同様に <InlineMath math="X_n \xrightarrow{P} 0" /> なので、Theorem 6.4-1 より <InlineMath math="X_n \xrightarrow{d} 0" /> である。しかし <InlineMath math="E[X_n] = 1" /> なので、非有界な連続関数 <InlineMath math="g(x) = x" /> については <InlineMath math="E[g(X_n)] \to E[g(0)] = 0" /> が成り立たない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束概念の相互関係</h2>

            <p className="leading-relaxed">
                ここまでの結果をまとめると、4 つの収束概念の間には次の関係があります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-2 (収束概念の関係)">
                <p><InlineMath math="p \ge q \ge 1" /> とする。</p>
                <p>(1) 概収束 <InlineMath math="\Rightarrow" /> 確率収束 <InlineMath math="\Rightarrow" /> 分布収束。</p>
                <p>(2) <InlineMath math="L^p" /> 収束 <InlineMath math="\Rightarrow" /> <InlineMath math="L^q" /> 収束 <InlineMath math="\Rightarrow" /> 確率収束。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は Theorem 6.2-1 と Theorem 6.4-1、(2) は Theorem 6.3-1 (2) と (1) である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                これらの矢印の逆がどれも成り立たないことは、これまでの例で確かめました。
            </p>

            <ContentBox type="example" title="Example 6.4-5 (逆が成り立たない例の一覧)">
                <p>(1) タイプライター列（Example 6.2-2、6.3-3）：すべての <InlineMath math="p" /> で <InlineMath math="L^p" /> 収束し、確率収束するが、概収束しない。</p>
                <p>(2) <InlineMath math="n 1_{[0, 1/n]}" />（Example 6.1-2、6.3-2）：概収束し、確率収束するが、<InlineMath math="L^1" /> 収束しない。</p>
                <p>(3) <InlineMath math="P(X_n = n) = 1/n^2" /> の列（Example 6.3-1）：<InlineMath math="L^1" /> 収束するが、<InlineMath math="L^2" /> 収束しない。</p>
                <p>(4) <InlineMath math="X_n = -X" />（Example 6.4-3）：分布収束するが、確率収束しない。</p>
                <p>ただし、極限が定数なら分布収束と確率収束は同値であり（Proposition 6.4-1）、一様可積分なら確率収束と <InlineMath math="L^1" /> 収束は同値である（Theorem 6.3-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                それぞれの収束概念は、確率論の代表的な極限定理と次のように対応しています。
            </p>

            <ContentBox type="remark" title="収束概念と極限定理の対応">
                <p>大数の法則は、標本平均 <InlineMath math="\bar{X}_n" /> が平均 <InlineMath math="\mu" /> に近づくという主張で、確率収束で述べたものが弱大数の法則（§8.2）、概収束で述べたものが強大数の法則（§8.3）です。中心極限定理（第 9 章）は、<InlineMath math="\sqrt{n}(\bar{X}_n - \mu)/\sigma" /> の分布が標準正規分布に近づくという分布収束の主張です。標準化した和は概収束も確率収束もしないので、分布収束でしか述べられません。<InlineMath math="L^2" /> 収束は、ビエネメの等式（Theorem 4.3-2）による <InlineMath math="E[(\bar{X}_n - \mu)^2] = \sigma^2/n \to 0" /> のように、分散の計算から直接得られる収束です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「分布収束（法則収束）」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §6.5 では「スルツキーの定理」を扱います。
            </p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分布収束は、極限の分布関数の連続点での分布関数の収束であり、分布だけに依存する。</li>
                    <li>確率収束ならば分布収束し、極限が定数なら両者は同値である。</li>
                    <li>スコロホッドの表現定理により、分布収束する列は概収束する列で表せる。これを使うと、分布収束はすべての有界連続関数 <InlineMath math="g" /> について <InlineMath math="E[g(X_n)] \to E[g(X)]" /> となることと同値である。</li>
                    <li>概収束・<InlineMath math="L^p" /> 収束 <InlineMath math="\Rightarrow" /> 確率収束 <InlineMath math="\Rightarrow" /> 分布収束であり、逆はいずれも一般には成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
