import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function ConvergenceTests() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                無限級数は部分和の極限として定義されますが、多くの場合、部分和 <InlineMath math="S_n" /> をきれいな式で表すことはできず、直接極限を計算できません。
                そこで、<strong>「和が具体的にいくらになるかは分からなくても、収束するか・発散するかだけを判定する」</strong>ための多くの定理（収束判定法）が存在します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 正項級数の収束判定（比較判定法）
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">正項級数の収束判定（比較判定法）</h2>

            <p className="leading-relaxed">
                まず、項がすべて <InlineMath math="0" /> 以上の級数を考えます。このとき部分和は減ることがないので、扱いがやさしくなります。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 （正項級数）">
                <p>
                    すべての <InlineMath math="n" /> について <InlineMath math="a_n \geq 0" /> である級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty a_n" /> を<strong>正項級数</strong>（せいこうきゅうすう）という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 （正項級数の例）">
                <p>
                    <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{n}" />、<InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{2^n}" />、<InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{2^n}{n!}" /> は正項級数である。
                    <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}" /> は負の項を含むので、正項級数ではない。
                </p>
            </ContentBox>

            <p className="leading-relaxed">正項級数の部分和 <InlineMath math="S_n" /> は <InlineMath math="S_{n+1} = S_n + a_{n+1} \geq S_n" /> をみたすので、単調増加です。単調増加で上に有界な数列は必ず収束します（Theorem 1.2-2）。したがって、正項級数では、和がいくらになるかを知らなくても、部分和が無限に大きくならないことを示せば、収束が分かります。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 （比較判定法 / Comparison test）">
                <p>
                    2つの正項級数 <InlineMath math="\displaystyle \sum a_n" /> と <InlineMath math="\displaystyle \sum b_n" /> について、ある番号 <InlineMath math="N" /> 以降のすべての <InlineMath math="n" /> で <InlineMath math="0 \le a_n \le b_n" /> が成り立つとする。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>大きい方 <InlineMath math="\displaystyle \sum b_n" /> が<strong>収束する</strong>ならば、小さい方 <InlineMath math="\displaystyle \sum a_n" /> も<strong>収束する</strong>。</li>
                    <li>小さい方 <InlineMath math="\displaystyle \sum a_n" /> が<strong>発散する</strong>ならば、大きい方 <InlineMath math="\displaystyle \sum b_n" /> も<strong>発散する</strong>。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="\sum b_n" /> が収束し、その和を <InlineMath math="M" /> とする。<InlineMath math="b_n \geq 0" /> なので、<InlineMath math="\sum b_n" /> の部分和はどれも <InlineMath math="M" /> 以下である。
                    <InlineMath math="n \geq N" /> では <InlineMath math="a_n \le b_n" /> なので、<InlineMath math="n \geq N" /> のとき
                </p>
                <BlockMath math="\sum_{k=1}^n a_k \leq \sum_{k=1}^{N-1} a_k + \sum_{k=N}^n b_k \leq \sum_{k=1}^{N-1} a_k + M" />
                <p>
                    となり、<InlineMath math="\sum a_n" /> の部分和は上に有界である。正項級数の部分和は単調増加なので、Theorem 1.2-2 より収束する。
                </p>
                <p>後半は前半の対偶である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">比較判定法を使うには、収束・発散がわかっている比べる相手が必要です。等比級数のほかに、次の級数がよく使われます。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 （調和級数と p 級数）">
                <p>
                    (1) <strong>調和級数</strong>（ちょうわきゅうすう）<InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{n} = 1 + \frac{1}{2} + \frac{1}{3} + \cdots" /> は発散する（部分和が限りなく大きくなる）。
                </p>
                <p>
                    (2) 実数 <InlineMath math="p" /> に対し、<strong><InlineMath math="p" /> 級数</strong> <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{n^p}" /> は、次のようになる。
                </p>
                <BlockMath math="\begin{aligned} &p > 1 \text{ のとき収束}, \\ &p \le 1 \text{ のとき発散} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    (1) 項を <InlineMath math="1" /> 個、<InlineMath math="1" /> 個、<InlineMath math="2" /> 個、<InlineMath math="4" /> 個、… とまとめると、<InlineMath math="2^{k-1}" /> 個の項からなる組 <InlineMath math="\frac{1}{2^{k-1}+1} + \cdots + \frac{1}{2^k}" /> の各項は <InlineMath math="1/2^k" /> 以上なので、組の和は <InlineMath math="1/2" /> 以上である。よって
                </p>
                <BlockMath math="S_{2^m} \geq 1 + \frac{m}{2}" />
                <p>であり、部分和は限りなく大きくなる。</p>
                <p>
                    (2) <InlineMath math="p \leq 1" /> のときは <InlineMath math="1/n^p \geq 1/n" /> なので、(1) と比較判定法より発散する。
                    <InlineMath math="p > 1" /> のとき、<InlineMath math="n \geq 2" /> と <InlineMath math="n - 1 \leq x \leq n" /> に対し <InlineMath math="1/n^p \leq 1/x^p" /> なので、Proposition 3.2-2 より <InlineMath math="\displaystyle \frac{1}{n^p} \leq \int_{n-1}^n \frac{dx}{x^p}" /> である。これを足すと
                </p>
                <BlockMath math="\begin{aligned} S_n &\leq 1 + \int_1^n \frac{dx}{x^p} = 1 + \frac{1 - n^{1-p}}{p - 1} \\ &< 1 + \frac{1}{p - 1} \end{aligned}" />
                <p>となり、部分和は上に有界である。正項級数なので収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">調和級数は、項が <InlineMath math="0" /> に近づくのに発散する代表例です。これらを比べる相手にして、他の級数の収束を判定してみます。</p>

            <ContentBox type="example" title="Example 4.2-2 （比較判定法の利用）">
                <p>
                    <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{n^2 + n + 1}" /> は、<InlineMath math="\dfrac{1}{n^2 + n + 1} \leq \dfrac{1}{n^2}" /> であり、<InlineMath math="\displaystyle \sum \frac{1}{n^2}" /> が収束する（<InlineMath math="p = 2" />）ので、収束する。
                </p>
                <p>
                    <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{\sqrt{n}}" /> は、<InlineMath math="\dfrac{1}{\sqrt{n}} \geq \dfrac{1}{n}" /> であり、調和級数が発散するので、発散する。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 ダランベールの比判定法
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">比判定法と根判定法</h2>

            <p>
                隣り合う項の「比」や、第 <InlineMath math="n" /> 項の「<InlineMath math="n" />乗根」をとることで、等比級数（幾何級数）の公比と比較する強力な判定法です。
            </p>

            <p className="leading-relaxed">比較判定法を使うには、比べる相手の級数を自分で見つける必要があります。次の2つの判定法は、相手として等比級数を自動的に選ぶ方法で、級数の項そのものだけから計算できます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 （ダランベールの比判定法 / Ratio test）">
                <p>
                    すべての <InlineMath math="n" /> に対して <InlineMath math="a_n > 0" /> となる正項級数において、
                </p>
                <BlockMath math="\lim_{n \to \infty} \frac{a_{n+1}}{a_n} = L" />
                <p>が存在するとする。このとき：</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="L < 1" /> ならば、級数は<strong>収束する</strong>。</li>
                    <li><InlineMath math="L > 1" /> （または <InlineMath math="L = \infty" />）ならば、級数は<strong>発散する</strong>。</li>
                    <li><InlineMath math="L = 1" /> のときは、<strong>判定不能</strong>（収束する場合も発散する場合もある）である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="L < 1" /> のとき、<InlineMath math="L < r < 1" /> となる <InlineMath math="r" /> を1つとる。比 <InlineMath math="a_{n+1}/a_n" /> は <InlineMath math="L" /> に近づくので、ある番号 <InlineMath math="N" /> 以降は <InlineMath math="a_{n+1}/a_n < r" /> となる。これを繰り返し使うと、<InlineMath math="n \geq N" /> で
                </p>
                <BlockMath math="a_n \leq a_N r^{n - N}" />
                <p>
                    である。右辺を項とする級数は公比 <InlineMath math="r" /> の等比級数で収束する（Theorem 4.1-2）ので、比較判定法（Theorem 4.2-1）より元の級数も収束する。
                </p>
                <p>
                    <InlineMath math="L > 1" /> のとき、ある番号 <InlineMath math="N" /> 以降は <InlineMath math="a_{n+1}/a_n > 1" />、つまり <InlineMath math="a_{n+1} > a_n" /> となる。よって <InlineMath math="n \geq N" /> で <InlineMath math="a_n \geq a_N > 0" /> であり、<InlineMath math="a_n" /> は <InlineMath math="0" /> に近づかない。Theorem 4.1-1 より級数は発散する。
                </p>
                <p>
                    <InlineMath math="L = 1" /> のときは、<InlineMath math="\sum 1/n" />（発散）と <InlineMath math="\sum 1/n^2" />（収束）がどちらも <InlineMath math="L = 1" /> となるので、判定できない。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">比判定法を、階乗を含む級数に使ってみます。</p>

            <ContentBox type="example" title="Example 4.2-3 （比判定法の適用）">
                <p>
                    無限級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{2^n}{n!}" /> の収束を調べよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    <InlineMath math="a_n = \frac{2^n}{n!}" /> とおき、隣接項の比の極限を計算する。
                </p>
                <BlockMath math="\begin{aligned} \lim_{n \to \infty} \frac{a_{n+1}}{a_n} &= \lim_{n \to \infty} \frac{\frac{2^{n+1}}{(n+1)!}}{\frac{2^n}{n!}} \\ &= \lim_{n \to \infty} \frac{2^{n+1}}{2^n} \cdot \frac{n!}{(n+1)!} \\ &= \lim_{n \to \infty} \frac{2}{n+1} = 0 \end{aligned}" />
                <p>
                    極限は <InlineMath math="L = 0 < 1" /> となるので、ダランベールの比判定法によりこの級数は<strong>収束する</strong>。
                </p>
            </ContentBox>

            <p className="leading-relaxed">階乗やべきを含む項では、隣り合う項の比をとると、多くの因子が約分されます。そのため、比判定法と相性がよいのです。ただし、極限が <InlineMath math="1" /> になる場合は、この方法では何も結論できないので、別の判定法を使います。</p>

            <ContentBox type="theorem" title="Theorem 4.2-3 （コーシーの根判定法 / Root test）">
                <p>
                    <InlineMath math="a_n \ge 0" /> の正項級数において、
                </p>
                <BlockMath math="\lim_{n \to \infty} \sqrt[n]{a_n} = L" />
                <p>が存在するとする。このとき：</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="L < 1" /> ならば、級数は<strong>収束する</strong>。</li>
                    <li><InlineMath math="L > 1" /> ならば、級数は<strong>発散する</strong>。</li>
                    <li><InlineMath math="L = 1" /> のときは、<strong>判定不能</strong>である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="L < 1" /> のとき、<InlineMath math="L < r < 1" /> となる <InlineMath math="r" /> をとると、ある番号 <InlineMath math="N" /> 以降は <InlineMath math="\sqrt[n]{a_n} < r" />、すなわち <InlineMath math="a_n < r^n" /> となる。公比 <InlineMath math="r" /> の等比級数と比較して（Theorem 4.2-1）、級数は収束する。
                </p>
                <p>
                    <InlineMath math="L > 1" /> のとき、ある番号以降は <InlineMath math="\sqrt[n]{a_n} > 1" />、すなわち <InlineMath math="a_n > 1" /> となり、<InlineMath math="a_n" /> は <InlineMath math="0" /> に近づかない。Theorem 4.1-1 より発散する。
                </p>
                <p>
                    <InlineMath math="L = 1" /> のときは、<InlineMath math="\sum 1/n" />（発散）と <InlineMath math="\sum 1/n^2" />（収束）がどちらも <InlineMath math="L = 1" /> となるので、判定できない。
                    実際、<InlineMath math="\sqrt[n]{n} = e^{(\log n)/n}" /> であり、ロピタルの定理（Theorem 2.6-1）より <InlineMath math="\displaystyle \lim_{x \to \infty} \frac{\log x}{x} = \lim_{x \to \infty} \frac{1/x}{1} = 0" /> なので <InlineMath math="\sqrt[n]{n} \to 1" />、<InlineMath math="\sqrt[n]{n^2} = (\sqrt[n]{n})^2 \to 1" /> である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">根判定法は、項全体が <InlineMath math="n" /> 乗の形をしているときに便利です。</p>

            <ContentBox type="example" title="Example 4.2-4 （根判定法の適用）">
                <p>
                    <InlineMath math="\displaystyle \sum_{n=1}^\infty \left( \frac{n + 1}{3n} \right)^n" /> について、
                </p>
                <BlockMath math="\sqrt[n]{a_n} = \frac{n + 1}{3n} = \frac{1}{3}\left(1 + \frac{1}{n}\right) \to \frac{1}{3}" />
                <p>
                    である。<InlineMath math="L = 1/3 < 1" /> なので、根判定法により収束する。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 交代級数と絶対収束
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">交代級数と絶対収束</h2>

            <p>
                これまではすべて正の数である級数（正項級数）を扱ってきました。
                ここからは、正と負が混ざる級数を扱います。
            </p>

            <p className="leading-relaxed">正と負の項が混ざると、部分和は増えたり減ったりするので、有界であるだけでは収束しません。一方で、正負が打ち消し合うことによって、絶対値の和は発散するのに、級数は収束する、という現象も起こります。</p>

            <ContentBox type="theorem" title="Theorem 4.2-4 （ライプニッツの定理 / Alternating Series Test）">
                <p>
                    項の符号が交互に入れ替わる級数（<strong>交代級数</strong>）
                </p>
                <BlockMath math="\sum_{n=1}^\infty (-1)^{n-1} a_n = a_1 - a_2 + a_3 - a_4 + \dots" />
                <p>
                    について、正の数列 <InlineMath math="\{a_n\}" /> が以下の2条件を満たすならば、この交代級数は<strong>収束する</strong>。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-1">
                    <li><strong>単調減少:</strong> <InlineMath math="a_{n+1} \le a_n" /> （すべての <InlineMath math="n" /> に対して）</li>
                    <li><strong>0に収束:</strong> <InlineMath math="\displaystyle \lim_{n \to \infty} a_n = 0" /></li>
                </ol>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    偶数番目の部分和 <InlineMath math="S_{2m}" /> と奇数番目の部分和 <InlineMath math="S_{2m+1}" /> を分けて考える。
                </p>
                <BlockMath math="\begin{aligned} S_{2m} &= (a_1 - a_2) + (a_3 - a_4) \\ &\quad + \dots + (a_{2m-1} - a_{2m}) \end{aligned}" />
                <p>
                    条件1よりかっこ内はすべて <InlineMath math="0" /> 以上なので、<InlineMath math="\{S_{2m}\}" /> は単調増加である。また
                </p>
                <BlockMath math="\begin{aligned} S_{2m} &= a_1 - (a_2 - a_3) - \cdots \\ &\quad - (a_{2m-2} - a_{2m-1}) - a_{2m} \end{aligned}" />
                <p>
                    と書くとかっこ内も <InlineMath math="a_{2m}" /> も <InlineMath math="0" /> 以上なので、<InlineMath math="S_{2m} \le a_1" /> である。上に有界な単調増加数列なので、<InlineMath math="S_{2m}" /> はある値 <InlineMath math="S" /> に収束する（Theorem 1.2-2）。
                </p>
                <p>
                    一方、<InlineMath math="S_{2m+1} = S_{2m} + a_{2m+1}" /> であり、条件2より <InlineMath math="a_{2m+1} \to 0" /> なので、
                </p>
                <BlockMath math="\lim_{m \to \infty} S_{2m+1} = \lim_{m \to \infty} S_{2m} + 0 = S" />
                <p>となる。偶数番目と奇数番目の部分和がともに <InlineMath math="S" /> に収束するので、<InlineMath math="S_n \to S" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ライプニッツの定理により、交代調和級数 <InlineMath math="\displaystyle 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots" /> は収束します。一方で、各項の絶対値をとった級数は調和級数であり、発散します。このように、正負の打ち消し合いに頼って収束しているかどうかで、収束を2種類に分けます。</p>

            <ContentBox type="definition" title="Definition 4.2-2 （絶対収束と条件収束）">
                <p>
                    一般の級数 <InlineMath math="\displaystyle \sum a_n" /> に対して、各項の絶対値をとった正項級数 <InlineMath math="\displaystyle \sum |a_n|" /> を考える。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>
                        <InlineMath math="\displaystyle \sum |a_n|" /> が収束するとき、元の級数 <InlineMath math="\displaystyle \sum a_n" /> は<strong>絶対収束する (Absolutely Convergent)</strong> という。
                    </li>
                    <li>
                        元の級数 <InlineMath math="\displaystyle \sum a_n" /> は収束するが、絶対値の級数 <InlineMath math="\displaystyle \sum |a_n|" /> が発散するとき、
                        元の級数は<strong>条件収束する (Conditionally Convergent)</strong> という。
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-5 （絶対収束と条件収束の例）">
                <p>
                    <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n^2}" /> は、絶対値の級数 <InlineMath math="\displaystyle \sum \frac{1}{n^2}" /> が収束するので、絶対収束する。
                    <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}" /> は、上で見たように収束するが絶対値の級数が発散するので、条件収束する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">定義では、絶対収束する級数がそもそも収束することを前提にしていません。実際には、絶対収束すれば必ず収束します。</p>

            <ContentBox type="proposition" title="Proposition 4.2-2 （絶対収束は収束を含意する）">
                <p>
                    級数 <InlineMath math="\displaystyle \sum a_n" /> が<strong>絶対収束</strong>するならば、元の級数 <InlineMath math="\displaystyle \sum a_n" /> も（通常の意味で）<strong>収束する</strong>。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="0 \le a_n + |a_n| \le 2|a_n|" /> である。
                    仮定より <InlineMath math="\sum |a_n|" /> が収束するので、<InlineMath math="\sum 2|a_n|" /> も収束する（部分和が2倍になるだけである）。
                    比較判定法（Theorem 4.2-1）より、正項級数 <InlineMath math="\sum (a_n + |a_n|)" /> も収束する。
                </p>
                <p>
                    元の級数の部分和は
                </p>
                <BlockMath math="\sum_{k=1}^n a_k = \sum_{k=1}^n (a_k + |a_k|) - \sum_{k=1}^n |a_k|" />
                <p>
                    と、収束する2つの数列の差に書けるので、収束する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限個の和では、足す順序を変えても結果は同じです。しかし、無限級数の和は部分和の極限なので、順序を変えると部分和の列そのものが別のものになります。交代調和級数の項を、正の項を1つ、負の項を2つの順に並べ替えてみます。</p>

            <ContentBox type="example" title="Example 4.2-6 （項の入れ替えで和が変わる級数）">
                <p>交代調和級数</p>
                <BlockMath math="S = 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots" />
                <p className="mt-2">は、ライプニッツの定理（Theorem 4.2-4）より収束し、調和級数は発散するので、条件収束する。2項ずつまとめると各組は正で、最初の組は <InlineMath math="\frac{1}{2}" /> だから、<InlineMath math="S \geq \frac{1}{2} > 0" /> である。</p>
                <p className="mt-4">同じ項を、正の項を1つ、負の項を2つの順に並べ替える。</p>
                <BlockMath math="\begin{aligned} &1 - \frac{1}{2} - \frac{1}{4} + \frac{1}{3} - \frac{1}{6} - \frac{1}{8} \\ &\quad + \frac{1}{5} - \frac{1}{10} - \frac{1}{12} + \cdots \end{aligned}" />
                <p className="mt-2">分母が奇数の正の項と、分母が偶数の負の項は、どれもちょうど1回ずつ現れる。<InlineMath math="k" /> 番目の3項の和は</p>
                <BlockMath math="\begin{aligned} &\frac{1}{2k-1} - \frac{1}{4k-2} - \frac{1}{4k} \\ &= \frac{1}{4k-2} - \frac{1}{4k} \\ &= \frac{1}{2} \left( \frac{1}{2k-1} - \frac{1}{2k} \right) \end{aligned}" />
                <p className="mt-2">である。したがって、もとの級数の部分和を <InlineMath math="S_n" />、並べ替えた級数の部分和を <InlineMath math="T_n" /> とすると</p>
                <BlockMath math="T_{3N} = \frac{1}{2} S_{2N} \to \frac{S}{2}" />
                <p className="mt-2">となる。<InlineMath math="T_{3N+1}" /> と <InlineMath math="T_{3N+2}" /> は、<InlineMath math="T_{3N}" /> との差が <InlineMath math="0" /> に収束するので、同じ極限をもつ。よって、並べ替えた級数の和は <InlineMath math="\frac{S}{2}" /> であり、<InlineMath math="S > 0" /> なので、もとの和 <InlineMath math="S" /> とは異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">足している数の集まりはまったく同じなのに、和は半分になりました。並べ替えた級数では、負の項を正の項の2倍の速さで使っているためです。条件収束する級数の和は、項の集まりだけでは決まらず、足す順序を含めて決まる値だということになります。一方、絶対収束する級数は、どのように並べ替えても和が変わらないことが知られています（実解析で扱います）。</p>

            <ContentBox type="remark" title="判定法の使い分け">
                <p>
                    級数の収束を調べるときは、まず項が <InlineMath math="0" /> に近づくかを確かめます（近づかなければ発散です）。
                    次に、階乗や <InlineMath math="r^n" /> を含む項には比判定法、項全体が <InlineMath math="n" /> 乗の形なら根判定法、分数式の項には <InlineMath math="p" /> 級数との比較判定法が向いています。
                    符号が交互に変わる級数は、絶対収束するかを先に調べ、しなければライプニッツの定理を試します。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正項級数の収束判定は、大きな収束級数や小さな発散級数と比べる<strong>比較判定法</strong>が基本（Theorem 4.2-1）。比べる相手には等比級数や <InlineMath math="p" /> 級数を使う。</li>
                    <li>部分和を取らずに式の形から収束を判定できる強力な道具が、<strong>ダランベールの比判定法</strong>や<strong>コーシーの根判定法</strong>（<InlineMath math="L<1" />なら収束）。</li>
                    <li>符号が交互に変わる交代級数は、<InlineMath math="a_n \searrow 0" /> ならば収束する（<strong>ライプニッツの定理</strong>）。</li>
                    <li>絶対値をとって作った級数が収束することを<strong>絶対収束</strong>といい、絶対収束する級数は元の状態でも必ず収束する（Proposition 4.2-2）。</li>
                    <li>条件収束する級数は、項の順序を入れ替えると和が変わることがある（Example 4.2-6）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
