import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AlmostSureConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                大数の法則や中心極限定理は、確率変数の列がある極限に「収束する」という主張です。しかし確率変数は関数なので、収束の意味は 1 つではありません。この章では、概収束・確率収束・<InlineMath math="L^p" /> 収束・分布収束の 4 つの収束概念を導入し、それらの関係を明らかにします。この節では最も強い直感に近い概収束を扱います。これは、確率 0 の例外を除いて、各標本点で数列として収束するという意味の収束です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">概収束の定義</h2>

            <p className="leading-relaxed">
                測度論の「ほとんどいたるところ収束」を、確率空間で言い換えたものが概収束です。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (概収束)">
                <p>確率変数の列 <InlineMath math="X_1, X_2, \ldots" /> と確率変数 <InlineMath math="X" /> について</p>
                <BlockMath math="P\big(\{\omega : X_n(\omega) \to X(\omega)\ (n \to \infty)\}\big) = 1" />
                <p>が成り立つとき、<InlineMath math="X_n" /> は <InlineMath math="X" /> に<b>概収束（almost sure convergence、ほとんど確実に収束、a.s. 収束）</b>するといい、<InlineMath math="X_n \to X" /> a.s. と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.1-1 (<InlineMath math="\omega^n" /> の概収束)</span>}>
                <p><InlineMath math="\Omega = [0, 1]" />、<InlineMath math="P" /> をルベーグ測度とし、<InlineMath math="X_n(\omega) = \omega^n" /> とする。<InlineMath math="0 \le \omega < 1" /> なら <InlineMath math="\omega^n \to 0" /> であり、<InlineMath math="\omega = 1" /> では <InlineMath math="X_n(1) = 1" /> である。収束しない点の集合 <InlineMath math="\{1\}" /> は確率 0 なので、<InlineMath math="X_n \to 0" /> a.s. である。例外の点 1 では極限が 1 になるが、概収束の判定には影響しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義の中の集合 <InlineMath math="\{X_n \to X\}" /> の確率を考えるには、それが事象であることを確かめる必要があります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (収束する点の集合は事象)">
                <p>確率変数 <InlineMath math="X_n, X" /> について</p>
                <BlockMath math="\{X_n \to X\} = \bigcap_{k=1}^\infty \bigcup_{N=1}^\infty \bigcap_{n=N}^\infty \Big\{|X_n - X| \le \frac{1}{k}\Big\}" />
                <p>であり、これは事象である。同様に、<InlineMath math="X_n(\omega)" /> が（何らかの実数に）収束する <InlineMath math="\omega" /> の集合も事象である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X_n(\omega) \to X(\omega)" /> は、「任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="N" /> があり、<InlineMath math="n \ge N" /> なら <InlineMath math="|X_n(\omega) - X(\omega)| \le \varepsilon" />」ということである。<InlineMath math="\varepsilon" /> は <InlineMath math="1/k" />（<InlineMath math="k = 1, 2, \ldots" />）の形のものだけを考えれば十分なので、「任意の」を可算個の共通部分、「ある」を可算個の和に置き換えて上の表示を得る。<InlineMath math="|X_n - X|" /> は確率変数なので各集合 <InlineMath math="\{|X_n - X| \le 1/k\}" /> は事象であり、<InlineMath math="\sigma" />-加法族は可算個の和と共通部分で閉じているので、全体も事象である。</p>
                <p>後半は、実数列が収束することとコーシー列であることが同値なので</p>
                <BlockMath math="\bigcap_{k=1}^\infty \bigcup_{N=1}^\infty \bigcap_{m, n \ge N} \Big\{|X_n - X_m| \le \frac{1}{k}\Big\}" />
                <p>と表され、同じ理由で事象である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                概収束しても、期待値が収束するとは限りません。次の例は、この後の節でもくり返し登場します。
            </p>

            <ContentBox type="example" title={<span>Example 6.1-2 (<InlineMath math="n 1_{[0, 1/n]}" /> の概収束)</span>}>
                <p><InlineMath math="\Omega = [0, 1]" /> 上のルベーグ測度で、<InlineMath math="X_n = n 1_{[0, 1/n]}" /> とする。<InlineMath math="\omega > 0" /> なら、<InlineMath math="n > 1/\omega" /> で <InlineMath math="X_n(\omega) = 0" /> なので <InlineMath math="X_n(\omega) \to 0" /> である。<InlineMath math="\omega = 0" /> では <InlineMath math="X_n(0) = n \to \infty" /> だが、<InlineMath math="P(\{0\}) = 0" /> なので <InlineMath math="X_n \to 0" /> a.s. である。一方、すべての <InlineMath math="n" /> で <InlineMath math="E[X_n] = 1" /> であり、極限の期待値 0 とは一致しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                概収束の極限は、確率 0 の集合の上での値を除いて一意に決まります。
            </p>

            <ContentBox type="remark" title="概収束の極限の一意性">
                <p><InlineMath math="X_n \to X" /> a.s. かつ <InlineMath math="X_n \to Y" /> a.s. なら、確率 1 の 2 つの事象 <InlineMath math="\{X_n \to X\}" /> と <InlineMath math="\{X_n \to Y\}" /> の共通部分も確率 1 であり、その上では実数列の極限の一意性から <InlineMath math="X = Y" /> です。よって <InlineMath math="X = Y" /> a.s. です。逆に、<InlineMath math="X_n \to X" /> a.s. で <InlineMath math="X = Y" /> a.s. なら <InlineMath math="X_n \to Y" /> a.s. なので、極限はほとんど確実に等しい確率変数を同一視したうえで定まります。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">概収束の判定条件</h2>

            <p className="leading-relaxed">
                定義どおりに概収束を示すには、各 <InlineMath math="\omega" /> での収束を調べる必要があります。次の定理は、それを確率の極限の問題に言い換えます。証明では、確率測度の連続性（Theorem 1.3-1）を使います。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (概収束の判定条件)">
                <p><InlineMath math="X_n \to X" /> a.s. であるための必要十分条件は、各 <InlineMath math="\varepsilon > 0" /> について</p>
                <BlockMath math="\lim_{n \to \infty} P\Big(\sup_{k \ge n} |X_k - X| > \varepsilon\Big) = 0" />
                <p>が成り立つことである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle A_n(\varepsilon) = \{\sup_{k \ge n}|X_k - X| > \varepsilon\} = \bigcup_{k \ge n}\{|X_k - X| > \varepsilon\}" /> とおくと、これは事象で、<InlineMath math="n" /> について単調に減少する。その共通部分</p>
                <BlockMath math="A(\varepsilon) = \bigcap_{n=1}^\infty A_n(\varepsilon) = \limsup_{k \to \infty}\{|X_k - X| > \varepsilon\}" />
                <p>は「<InlineMath math="|X_k - X| > \varepsilon" /> となる <InlineMath math="k" /> が無限個ある」という事象である。確率測度の連続性より <InlineMath math="P(A_n(\varepsilon)) \to P(A(\varepsilon))" /> である。</p>
                <p>一方、<InlineMath math="X_n(\omega) \not\to X(\omega)" /> であることは、ある <InlineMath math="k" /> について <InlineMath math="\omega \in A(1/k)" /> となることと同値なので</p>
                <BlockMath math="\{X_n \to X\}^c = \bigcup_{k=1}^\infty A(1/k)" />
                <p>である。<InlineMath math="A(\varepsilon)" /> は <InlineMath math="\varepsilon" /> について単調に減少するので、<InlineMath math="P(\{X_n \to X\}^c) = 0" /> は「すべての <InlineMath math="\varepsilon > 0" /> について <InlineMath math="P(A(\varepsilon)) = 0" />」と同値であり、これは「すべての <InlineMath math="\varepsilon > 0" /> について <InlineMath math="P(A_n(\varepsilon)) \to 0" />」と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この判定条件から、実際に使いやすい十分条件が得られます。各 <InlineMath math="n" /> での「ずれる確率」が十分速く小さくなれば、概収束します。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (概収束の十分条件)">
                <p>各 <InlineMath math="\varepsilon > 0" /> について</p>
                <BlockMath math="\sum_{n=1}^\infty P(|X_n - X| > \varepsilon) < \infty" />
                <p>なら、<InlineMath math="X_n \to X" /> a.s. である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.1-1 の証明の記号で、可算劣加法性より</p>
                <BlockMath math="\begin{aligned} P(A_n(\varepsilon)) &= P\Big(\bigcup_{k \ge n}\{|X_k - X| > \varepsilon\}\Big) \\ &\le \sum_{k = n}^\infty P(|X_k - X| > \varepsilon) \end{aligned}" />
                <p>である。右辺は収束する級数の裾なので、<InlineMath math="n \to \infty" /> で 0 に収束する。Theorem 6.1-1 より <InlineMath math="X_n \to X" /> a.s. である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理は、確率変数どうしの独立性などを何も仮定しないことに注意してください。
            </p>

            <ContentBox type="example" title="Example 6.1-3 (ずれる確率が総和可能な列)">
                <p>各 <InlineMath math="n" /> について <InlineMath math="P(X_n = 1) = 1/n^2" />、<InlineMath math="P(X_n = 0) = 1 - 1/n^2" /> とする（<InlineMath math="X_n" /> どうしの関係は何でもよい）。<InlineMath math="0 < \varepsilon < 1" /> なら <InlineMath math="P(|X_n| > \varepsilon) = 1/n^2" />、<InlineMath math="\varepsilon \ge 1" /> なら 0 であり</p>
                <BlockMath math="\sum_{n=1}^\infty P(|X_n| > \varepsilon) \le \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6} < \infty" />
                <p>である。Theorem 6.1-2 より <InlineMath math="X_n \to 0" /> a.s. である。つまり、ほとんどすべての <InlineMath math="\omega" /> で、<InlineMath math="X_n(\omega) = 1" /> となるのは有限個の <InlineMath math="n" /> だけである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.1-2 の証明で使った議論は、確率論の中で何度も現れる基本的なものです。
            </p>

            <ContentBox type="remark" title="ボレル＝カンテリの補題とエゴロフの定理">
                <p>Theorem 6.1-2 の証明の本質は「<InlineMath math="\displaystyle \sum_n P(A_n) < \infty" /> なら、<InlineMath math="A_n" /> が無限回起こる確率は 0」という主張で、これは §8.1 のボレル＝カンテリの補題そのものです。また Theorem 6.1-1 は、概収束する列は、確率が小さい集合を除けば一様に収束するという、エゴロフの定理（3-3 測度論 §2.5）と深く関係しています。実際、<InlineMath math="P(A_n(\varepsilon)) \to 0" /> は、<InlineMath math="A_n(\varepsilon)" /> の外では <InlineMath math="k \ge n" /> について一様に <InlineMath math="|X_k - X| \le \varepsilon" /> であることを意味します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「概収束（a.s. 収束）」を学びました。大切な点を次に整理します。続く §6.2 では「確率収束」に進みます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>概収束は、確率 1 の事象の上で各標本点ごとに収束することであり、収束する点の集合は可算個の集合演算で表される事象である。</li>
                    <li>概収束の極限はほとんど確実に一意である。概収束しても期待値が収束するとは限らない（<InlineMath math="n 1_{[0,1/n]}" />）。</li>
                    <li>概収束は、各 <InlineMath math="\varepsilon > 0" /> について <InlineMath math="\displaystyle P(\sup_{k \ge n}|X_k - X| > \varepsilon) \to 0" /> となることと同値である。</li>
                    <li><InlineMath math="\displaystyle \sum_n P(|X_n - X| > \varepsilon) < \infty" /> が各 <InlineMath math="\varepsilon" /> で成り立てば、独立性なしに概収束する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
