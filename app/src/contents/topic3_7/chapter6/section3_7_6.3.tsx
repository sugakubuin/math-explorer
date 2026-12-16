import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LpConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                概収束と確率収束は「ずれが起こる確率」に注目しましたが、ずれの大きさの平均に注目する収束もあります。それが <InlineMath math="L^p" /> 収束で、とくに <InlineMath math="p = 2" /> の平均 2 乗収束は、推定量の誤差評価などで自然に現れます。この節では、<InlineMath math="L^p" /> 収束と確率収束の関係を調べ、確率収束に何を加えれば <InlineMath math="L^1" /> 収束になるかを答えます。その鍵が一様可積分性です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^p" /> 収束の定義</h2>

            <p className="leading-relaxed">
                <InlineMath math="E|X|^p < \infty" /> となる確率変数の全体を <InlineMath math="L^p" /> と書きます（測度論の <InlineMath math="L^p" /> 空間を確率空間で考えたものです）。
            </p>

            <ContentBox type="definition" title={<span>Definition 6.3-1 (<InlineMath math="L^p" /> 収束)</span>}>
                <p><InlineMath math="p \ge 1" /> とし、<InlineMath math="X_n, X \in L^p" /> とする。</p>
                <BlockMath math="\lim_{n \to \infty} E\big[|X_n - X|^p\big] = 0" />
                <p>が成り立つとき、<InlineMath math="X_n" /> は <InlineMath math="X" /> に <b><InlineMath math="L^p" /> 収束</b>（<InlineMath math="p" /> 次平均収束）するという。<InlineMath math="p = 2" /> のときは<b>平均 2 乗収束（mean square convergence）</b>ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.3-1 (<InlineMath math="L^1" /> 収束するが <InlineMath math="L^2" /> 収束しない列)</span>}>
                <p><InlineMath math="P(X_n = n) = 1/n^2" />、<InlineMath math="P(X_n = 0) = 1 - 1/n^2" /> とする。</p>
                <BlockMath math="E|X_n| = n \cdot \frac{1}{n^2} = \frac{1}{n} \to 0, \qquad E[X_n^2] = n^2 \cdot \frac{1}{n^2} = 1" />
                <p>なので、<InlineMath math="X_n" /> は 0 に <InlineMath math="L^1" /> 収束するが、<InlineMath math="L^2" /> 収束しない。まれに起こる大きな値が、2 乗の平均には効いてくる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="L^p" /> 収束は、マルコフの不等式（Theorem 3.2-3）により確率収束を導きます。また、<InlineMath math="p" /> が大きいほど強い条件です。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 6.3-1 (<InlineMath math="L^p" /> 収束と確率収束)</span>}>
                <p><InlineMath math="p \ge 1" /> とし、<InlineMath math="X_n" /> が <InlineMath math="X" /> に <InlineMath math="L^p" /> 収束するとする。</p>
                <p>(1) <InlineMath math="X_n \xrightarrow{P} X" /> である。</p>
                <p>(2) <InlineMath math="1 \le q \le p" /> なら、<InlineMath math="X_n" /> は <InlineMath math="X" /> に <InlineMath math="L^q" /> 収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) マルコフの不等式を <InlineMath math="|X_n - X|^p" /> に適用すると</p>
                <BlockMath math="P(|X_n - X| > \varepsilon) \le \frac{E|X_n - X|^p}{\varepsilon^p} \to 0" />
                <p>である。</p>
                <p>(2) リアプノフの不等式（Proposition 3.4-1）より <InlineMath math="(E|X_n - X|^q)^{1/q} \le (E|X_n - X|^p)^{1/p} \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="L^p" /> 収束と概収束の間には、どちら向きにも包含関係がありません。2 つの例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.3-2 (概収束するが <InlineMath math="L^1" /> 収束しない列)</span>}>
                <p>Example 6.1-2 の <InlineMath math="X_n = n 1_{[0, 1/n]}" /> は 0 に概収束し、したがって確率収束する。しかし <InlineMath math="E|X_n - 0| = 1" /> なので 0 に <InlineMath math="L^1" /> 収束しない。ほかの <InlineMath math="Y" /> に <InlineMath math="L^1" /> 収束することもない。もしそうなら、Theorem 6.3-1 より <InlineMath math="X_n \xrightarrow{P} Y" /> となり、部分列の概収束（Theorem 6.2-2）と極限の一意性から <InlineMath math="Y = 0" /> a.s. となって矛盾するからである。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.3-3 (<InlineMath math="L^p" /> 収束するが概収束しない列)</span>}>
                <p>Example 6.2-2 のタイプライター列 <InlineMath math="X_n = 1_{I_n}" />（<InlineMath math="I_n" /> の長さ <InlineMath math="2^{-m}" />）では、すべての <InlineMath math="p \ge 1" /> について <InlineMath math="E|X_n|^p = 2^{-m} \to 0" /> なので、0 に <InlineMath math="L^p" /> 収束する。しかし、どの点でも収束しないので概収束しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一様可積分性</h2>

            <p className="leading-relaxed">
                Example 6.3-2 で <InlineMath math="L^1" /> 収束が失われたのは、確率の小さい集合の上で大きな値をとり、そこに期待値の質量が逃げていったからです。この「質量の逃げ」を族全体で一様に禁止する条件が一様可積分性です。
            </p>

            <ContentBox type="definition" title="Definition 6.3-2 (一様可積分性)">
                <p>可積分な確率変数の族 <InlineMath math="\{X_i\}_{i \in I}" /> が</p>
                <BlockMath math="\lim_{M \to \infty} \sup_{i \in I} E\big[|X_i| 1_{\{|X_i| > M\}}\big] = 0" />
                <p>を満たすとき、<b>一様可積分（uniformly integrable）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-4 (一様可積分である族とそうでない族)">
                <p>(1) 可積分な <InlineMath math="Y" /> があって、すべての <InlineMath math="i" /> で <InlineMath math="|X_i| \le Y" /> なら一様可積分である。実際 <InlineMath math="E[|X_i| 1_{\{|X_i| > M\}}] \le E[Y 1_{\{Y > M\}}]" /> であり、右辺は優収束定理により <InlineMath math="M \to \infty" /> で 0 に収束する。とくに、有限個の可積分な確率変数からなる族は（<InlineMath math="\displaystyle Y = \sum_i |X_i|" /> として）一様可積分である。</p>
                <p>(2) <InlineMath math="X_n = n 1_{[0, 1/n]}" /> では、<InlineMath math="n > M" /> なら <InlineMath math="E[X_n 1_{\{X_n > M\}}] = E[X_n] = 1" /> である。よって <InlineMath math="\displaystyle \sup_n E[X_n 1_{\{X_n > M\}}] = 1" /> がすべての <InlineMath math="M" /> で成り立ち、一様可積分でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一様可積分性を確かめるには、より高次のモーメントの有界性を使うのが便利です。また、一様可積分な族は、小さい確率の集合の上での積分が一様に小さいという性質をもちます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (一様可積分性の十分条件と性質)">
                <p>(1) ある <InlineMath math="p > 1" /> と <InlineMath math="K" /> について <InlineMath math="\displaystyle \sup_i E|X_i|^p \le K" /> なら、<InlineMath math="\{X_i\}" /> は一様可積分である。</p>
                <p>(2) <InlineMath math="\{X_i\}" /> が一様可積分なら、<InlineMath math="\displaystyle \sup_i E|X_i| < \infty" /> であり、さらに任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="\delta > 0" /> があって、<InlineMath math="P(A) < \delta" /> なら <InlineMath math="\displaystyle \sup_i E[|X_i| 1_A] < \varepsilon" /> となる（一様絶対連続性）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="|X_i| > M" /> の上では <InlineMath math="|X_i| \le |X_i|^p / M^{p-1}" /> なので</p>
                <BlockMath math="E\big[|X_i| 1_{\{|X_i| > M\}}\big] \le \frac{E|X_i|^p}{M^{p-1}} \le \frac{K}{M^{p-1}} \to 0" />
                <p>である（<InlineMath math="p > 1" /> を使った）。</p>
                <p>(2) 事象 <InlineMath math="A" /> を <InlineMath math="\{|X_i| \le M\}" /> と <InlineMath math="\{|X_i| > M\}" /> の部分に分けると</p>
                <BlockMath math="E\big[|X_i| 1_A\big] \le M\,P(A) + E\big[|X_i| 1_{\{|X_i| > M\}}\big]" />
                <p>である。<InlineMath math="A = \Omega" /> とし、第 2 項が 1 以下になる <InlineMath math="M" /> をとれば <InlineMath math="\displaystyle \sup_i E|X_i| \le M + 1" /> となる。また <InlineMath math="\varepsilon > 0" /> に対して、第 2 項が <InlineMath math="i" /> によらず <InlineMath math="\varepsilon/2" /> 未満になる <InlineMath math="M" /> をとり、<InlineMath math="\delta = \varepsilon/(2M)" /> とすれば、<InlineMath math="P(A) < \delta" /> のとき右辺は <InlineMath math="\varepsilon" /> 未満である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                次の定理が、この節の主結果です。確率収束に一様可積分性を加えたものが、ちょうど <InlineMath math="L^1" /> 収束になります。支配収束定理（Theorem 3.2-2 (3)）を、支配関数なしで述べ直したものとみることもできます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (ヴィタリの収束定理)">
                <p><InlineMath math="X_n" /> は可積分で、<InlineMath math="X_n \xrightarrow{P} X" /> とする。次の 2 条件は同値である。</p>
                <p>(1) <InlineMath math="\{X_n\}" /> は一様可積分である。</p>
                <p>(2) <InlineMath math="X" /> は可積分で、<InlineMath math="X_n" /> は <InlineMath math="X" /> に <InlineMath math="L^1" /> 収束する。</p>
                <p>とくにこのとき <InlineMath math="E[X_n] \to E[X]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：Theorem 6.2-2 より、部分列で <InlineMath math="X_{n_k} \to X" /> a.s. となる。ファトゥの補題（Theorem 3.2-2 (2)）と Proposition 6.3-1 (2) より</p>
                <BlockMath math="E|X| \le \liminf_{k \to \infty} E|X_{n_k}| \le \sup_n E|X_n| < \infty" />
                <p>なので、<InlineMath math="X" /> は可積分である。次に <InlineMath math="\varepsilon > 0" /> を固定し、<InlineMath math="A_n = \{|X_n - X| > \varepsilon\}" /> とおくと</p>
                <BlockMath math="E|X_n - X| \le \varepsilon + E\big[|X_n| 1_{A_n}\big] + E\big[|X| 1_{A_n}\big]" />
                <p>である。Proposition 6.3-1 (2) を <InlineMath math="\{X_n\}" /> と（一様可積分な）<InlineMath math="\{X\}" /> に適用して <InlineMath math="\delta" /> を選ぶと、<InlineMath math="P(A_n) \to 0" /> なので、十分大きい <InlineMath math="n" /> では <InlineMath math="P(A_n) < \delta" /> となり、右辺の第 2 項と第 3 項はそれぞれ <InlineMath math="\varepsilon" /> 未満になる。よって <InlineMath math="\displaystyle \limsup_n E|X_n - X| \le 3\varepsilon" /> であり、<InlineMath math="\varepsilon" /> は任意なので <InlineMath math="L^1" /> 収束する。</p>
                <p>(2) <InlineMath math="\Rightarrow" /> (1)：<InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="n > N" /> で <InlineMath math="E|X_n - X| < \varepsilon" /> となる <InlineMath math="N" /> をとる。<InlineMath math="L^1" /> 収束する列は <InlineMath math="L^1" /> 有界なので <InlineMath math="\displaystyle C = \sup_n E|X_n| < \infty" /> であり、マルコフの不等式より <InlineMath math="P(|X_n| > M) \le C/M" /> である。<InlineMath math="\{X\}" /> に Proposition 6.3-1 (2) を適用して <InlineMath math="\delta" /> を選び、<InlineMath math="C/M < \delta" /> となる <InlineMath math="M" /> をとると、<InlineMath math="n > N" /> について</p>
                <BlockMath math="\begin{aligned} E\big[|X_n| 1_{\{|X_n| > M\}}\big] &\le E|X_n - X| + E\big[|X| 1_{\{|X_n| > M\}}\big] \\ &< 2\varepsilon \end{aligned}" />
                <p>となる。残りの有限個 <InlineMath math="X_1, \ldots, X_N" /> は一様可積分なので（Example 6.3-4 (1)）、<InlineMath math="M" /> をさらに大きくとれば、すべての <InlineMath math="n" /> で左辺は <InlineMath math="2\varepsilon" /> 未満になる。よって一様可積分である。</p>
                <p>最後の主張は <InlineMath math="|E[X_n] - E[X]| \le E|X_n - X|" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 6.3-1 (1) と組み合わせると、期待値の収束を示すための実用的な判定法が得られます。
            </p>

            <ContentBox type="example" title={<span>Example 6.3-5 (<InlineMath math="L^2" /> 有界な列の期待値)</span>}>
                <p><InlineMath math="X_n \xrightarrow{P} X" /> で <InlineMath math="\displaystyle \sup_n E[X_n^2] < \infty" /> なら、Proposition 6.3-1 (1) より <InlineMath math="\{X_n\}" /> は一様可積分であり、Theorem 6.3-2 より <InlineMath math="E[X_n] \to E[X]" /> である。たとえば <InlineMath math="\Omega = [0, 1]" /> 上で <InlineMath math="X_n = \sqrt{n}\,1_{[0, 1/n]}" /> とすると、<InlineMath math="X_n \to 0" /> a.s.、<InlineMath math="E[X_n^2] = 1" /> であり、実際 <InlineMath math="E[X_n] = 1/\sqrt{n} \to 0" /> となる。これに対し <InlineMath math="n 1_{[0, 1/n]}" /> では <InlineMath math="E[X_n^2] = n" /> が有界でなく、期待値は 0 に収束しない（Example 6.3-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一様可積分性は、この先の確率論でも重要な役割を果たします。
            </p>

            <ContentBox type="remark" title="支配関数の代わりとしての一様可積分性">
                <p>優収束定理は、すべての <InlineMath math="X_n" /> を 1 つの可積分な関数で抑えることを要求しますが、そのような関数が見つからない場合も多くあります。一様可積分性は、支配関数がなくても期待値と極限を交換できる、ちょうど必要十分な条件です（Theorem 6.3-2）。マルチンゲールの収束定理では、マルチンゲールが <InlineMath math="L^1" /> 収束するための条件として一様可積分性が中心的な役割を果たします。これはより進んだ確率論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「<InlineMath math="L^p" />収束」の内容を、次にまとめます。続く §6.4 では「分布収束（法則収束）」に進みます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="L^p" /> 収束は <InlineMath math="E|X_n - X|^p \to 0" /> であり、確率収束と、<InlineMath math="q \le p" /> での <InlineMath math="L^q" /> 収束を導く。</li>
                    <li><InlineMath math="L^p" /> 収束と概収束の間には、どちら向きの包含関係もない。</li>
                    <li>一様可積分性は、確率の小さい集合への期待値の質量の逃げを一様に禁止する条件で、<InlineMath math="p > 1" /> での <InlineMath math="L^p" /> 有界性から従う。</li>
                    <li>ヴィタリの収束定理：確率収束する列について、一様可積分性と <InlineMath math="L^1" /> 収束は同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
